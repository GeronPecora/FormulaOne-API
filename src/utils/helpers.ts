import { FastifyRequest } from "fastify";

export const parseIdParam = (request: FastifyRequest<{ Params: { id?: string } }>): number | null => {
    const raw = request.params?.id;
    if (!raw) return null;
    const id = parseInt(raw, 10);
    return Number.isNaN(id) ? null : id;
};
