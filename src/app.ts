import type {NextFunction, Request, Response} from "express";
import express from "express";
import router from "./routes/product.routes";
import authRouter from "./modules/auth/auth.routes";

const app = express();
app.set("json spaces", 2)
app.use(express.json());

app.use("/products", router);
app.use("/auth", authRouter);


app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if ((err as { sqlState?: string })?.sqlState === "23505") {
        res.status(409).json({error: "Ya existe un registro con ese valor único"});
        return;
    }

    console.error(err);
    res.status(500).json({error: "Error interno del servidor"});
});
export default app;