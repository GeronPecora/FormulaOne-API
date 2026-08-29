import { FastifyInstance } from "fastify";
import { getAllTeams, getTeamById } from "../controllers/teamsController";
import { Team, Driver, ParamsId } from "../types/schemas";
import { Type } from "typebox";

export const registerTeamRoutes = (server: FastifyInstance) => {
    server.get(
        "/teams",
        {
            schema: {
                response: {
                    200: Type.Object({ teams: Type.Array(Team) })
                }
            }
        },
        getAllTeams
    );

    server.get(
        "/teams/:id",
        {
            schema: {
                params: ParamsId,
                response: {
                    200: Type.Object({ team: Team, drivers: Type.Array(Driver) }),
                    400: Type.Object({ error: Type.String() }),
                    404: Type.Object({ error: Type.String() })
                }
            }
        },
        getTeamById
    );
};
