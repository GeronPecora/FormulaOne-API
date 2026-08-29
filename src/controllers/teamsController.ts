import { FastifyReply, FastifyRequest } from "fastify";
import { teams, drivers } from "../data";
import { parseIdParam } from "../utils/helpers";

export const getAllTeams = async (request: FastifyRequest, reply: FastifyReply) => {
    reply.type("application/json").code(200).send({ teams });
};

export const getTeamById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const id = parseIdParam(request);
    if (id === null) {
        reply.type("application/json").code(400).send({ error: "Invalid id" });
        return;
    }

    const team = teams.find(t => t.id === id);

    if (!team) {
        reply.type("application/json").code(404).send({ error: "Team not found" });
        return;
    }

    const teamDrivers = drivers.filter(d => d.teamId === team.id);

    reply.type("application/json").code(200).send({ team, drivers: teamDrivers });
};
