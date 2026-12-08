import express from "express";
import {db as prisma} from "./prisma/db";

const app = express();
app.set("json spaces", 2)
app.use(express.json());

const productsQuery = prisma.orm.public.Product;

// app.get("/health", (_req, res) => {
//     res.json({status: "ok", message: "Server is running"});
// });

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

app.get("/products/:id", async (req, res) => {
    try {
        const productId = Number(req.params.id);
        // O en el Frontend declarar el tipo de dato que se espera y solamente Number.
        if (Number.isNaN(productId)) {
            res.status(400).json({error: "El ID debe ser un número válido"});
            return;
        }

        const product = await productsQuery.where({id: productId}).first();
        if (!product) {
            res.status(404).json({error: "Producto no encontrado"});
            return;
        }

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al obtener el producto"});
    }
});

export default app;