import { FastifyInstance } from "fastify";
import { getAllDrivers, getDriverById } from "../controllers/driversController";
import { Driver, Team, ParamsId } from "../types/schemas";
import { Type } from "typebox";

export const registerDriverRoutes = (server: FastifyInstance) => {
    server.get(
        "/drivers",
        {
            schema: {
                response: { 200: Type.Object({ drivers: Type.Array(Driver) }) }
            }
        },
        getAllDrivers
    );

    server.get(
        "/drivers/:id",
        {
            schema: {
                params: ParamsId,
                response: {
                    200: Type.Object({ driver: Type.Object({ ...Driver.properties, team: Type.Optional(Team) }) }),
                    400: Type.Object({ error: Type.String() }),
                    404: Type.Object({ error: Type.String() })
                }
            }
        },
        getDriverById
    );
};
