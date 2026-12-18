import type {Request, Response} from "express";
import * as authService from "./auth.service";

export const register = async (req: Request, res: Response) => {
    const user = await authService.registerUser(req.body);
    res.status(201).json(user);
};

export const login = async (req: Request, res: Response) => {
    const result = await authService.loginUser(req.body);

    if (!result) {
        res.status(401).json({error: "Credenciales inválidas"});
        return;
    }

    res.json(result);
};
