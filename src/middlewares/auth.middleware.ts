import type {NextFunction, Request, Response} from "express";
import jwt from "jsonwebtoken";
import {env} from "../config/env";
import {db as prisma} from "../prisma/db";

interface AuthPayload {
    id: number;
    email: string;
    role: "ADMIN" | "CUSTOMER";
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
        res.status(401).json({error: "Autenticación requerida"});
        return;
    }

    const token = authorization.slice("Bearer ".length);

    try {
        const payload = jwt.verify(token, env.JWT_SECRET);
        if (typeof payload === "string") {
            res.status(401).json({error: "Token inválido"});
            return;
        }

        const tokenPayload = payload as Partial<AuthPayload>;
        if (!Number.isInteger(tokenPayload.id) || typeof tokenPayload.email !== "string") {
            res.status(401).json({error: "Token inválido"});
            return;
        }

        const user = await prisma.orm.public.User.where({id: tokenPayload.id}).first();
        if (!user || user.email !== tokenPayload.email) {
            res.status(401).json({error: "Usuario no autorizado"});
            return;
        }
        if (user.role !== "ADMIN" && user.role !== "CUSTOMER") {
            res.status(401).json({error: "Usuario no autorizado"});
            return;
        }

        res.locals.user = {
            id: user.id,
            email: user.email,
            role: user.role,
        } satisfies AuthPayload;
        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            res.status(401).json({error: "Token inválido o expirado"});
            return;
        }
        throw error;
    }
};

export const requireRole = (...roles: AuthPayload["role"][]) => {
    return (_req: Request, res: Response, next: NextFunction) => {
        const user = res.locals.user as AuthPayload | undefined;
        if (!user || !roles.includes(user.role)) {
            res.status(403).json({error: "No tienes permisos para realizar esta acción"});
            return;
        }
        next();
    };
};
