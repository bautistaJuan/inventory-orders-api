import express from "express";
import {db as prisma} from "./prisma/db";

const app = express();
app.set("json spaces", 2)
app.use(express.json());

const productsQuery = prisma.orm.public.Product;

app.get("/health", (_req, res) => {
    res.json({status: "ok", message: "Server is running"});
});

app.get("/products", async (_req, res) => {
    try {
        const products = await productsQuery.all();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al obtener los productos"});
    }
});


app.post("/products", async (req, res) => {
    try {
        const {name, description, price, stock} = req.body;
        if (!name || price === undefined) {
            res.status(400).json({error: "El nombre y el precio son obligatorios"});
            return;
        }
        const createProduct = await productsQuery.create({name, description, price, stock});
        res.status(201).json(createProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al crear el producto"});
    }
});

// TODO: Crear endpoint GET /products/:id para recuperar un producto por ID

export default app;