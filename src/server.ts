import fastify from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { registerTeamRoutes } from "./routes/teams";
import { registerDriverRoutes } from "./routes/drivers";
import fastifyCors from "@fastify/cors";

const server = fastify({ logger: true, ajv: { customOptions: { coerceTypes: true } } }).withTypeProvider<TypeBoxTypeProvider>();

const start = async () => {
    try {
        // enable CORS for public access (safe for a public read-only API)
        await server.register(fastifyCors, {
            origin: true,
            methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization"]
        });

        // register route groups after plugins
        registerTeamRoutes(server);
        registerDriverRoutes(server);

        await server.listen({ port: 3333, host: '0.0.0.0' });
        console.log('Server init');
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();