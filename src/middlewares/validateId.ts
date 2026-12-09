import type {NextFunction, Request, Response} from "express";

export const validateId = (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id) || id <= 0 || !Number.isInteger(id)) {
        res.status(400).json({error: "El ID debe ser un número entero válido"});
        return;
    }

    next();
};