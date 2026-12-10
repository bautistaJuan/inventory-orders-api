import express from "express";
import router from "./routes/product.routes";

const app = express();
app.set("json spaces", 2)
app.use(express.json());

app.use("/products", router);

export default app;