import { FastifyReply, FastifyRequest } from "fastify";
import { drivers, teams } from "../data";
import { parseIdParam } from "../utils/helpers";

export const getAllDrivers = async (request: FastifyRequest, reply: FastifyReply) => {
    reply.type("application/json").code(200).send({ drivers });
};

export const getDriverById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const id = parseIdParam(request);
    if (id === null) {
        reply.type("application/json").code(400).send({ error: "Invalid id" });
        return;
    }

    const driver = drivers.find(d => d.id === id);

    if (!driver) {
        reply.type("application/json").code(404).send({ error: "Driver not found" });
        return;
    }

    // resolve team info if available
    const team = teams.find(t => t.id === driver.teamId) || null;

    reply.type("application/json").code(200).send({ driver: { ...driver, team } });
};
