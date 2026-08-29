import { Type, Static } from "typebox";

export const Team = Type.Object({
    id: Type.Number(),
    name: Type.String(),
    base: Type.String(),
    country: Type.Optional(Type.String()),
    founded: Type.Optional(Type.Number()),
    championships: Type.Optional(Type.Number()),
    teamPrincipal: Type.Optional(Type.String())
});

export type Team = Static<typeof Team>;

export const Driver = Type.Object({
    id: Type.Number(),
    name: Type.String(),
    teamId: Type.Number(),
    number: Type.Number(),
    nationality: Type.String(),
    championships: Type.Number()
});

export type Driver = Static<typeof Driver>;

export const ParamsId = Type.Object({ id: Type.Number() });
