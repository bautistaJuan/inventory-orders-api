import express from "express";
import {db as prisma} from "./prisma/db";
import {validateId} from "./middlewares/validateId";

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

app.get("/products/:id", validateId, async (req, res) => {
    try {
        const productId = Number(req.params.id);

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

app.patch("/products/:id", validateId, async (req, res) => {
    try {
        const productId = Number(req.params.id);

        const {name, description, price, stock} = req.body;

        const updateData: {
            name?: string;
            description?: string | null;
            price?: number;
            stock?: number;
        } = {};

        if (name !== undefined) updateData.name = name;
        if (description !== undefined) updateData.description = description;
        if (price !== undefined) updateData.price = Number(price);
        if (stock !== undefined) updateData.stock = Number(stock);

        if (Object.keys(updateData).length === 0) {
            res.status(400).json({error: "Debes enviar al menos un campo para actualizar"});
            return;
        }

        const existing = await productsQuery.where({id: productId}).first();
        if (!existing) {
            res.status(404).json({error: "Producto no encontrado"});
            return;
        }

        await productsQuery.where({id: productId}).update(updateData);

        const updatedProduct = await productsQuery.where({id: productId}).first();
        res.json(updatedProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al actualizar el producto"});
    }
});

app.delete("/products/:id", validateId, async (req, res) => {
    try {
        const productId = Number(req.params.id);

        const existing = await productsQuery.where({id: productId}).first();
        if (!existing) {
            res.status(404).json({error: "Producto no encontrado"});
            return;
        }

        await productsQuery.where({id: productId}).delete();

        res.json({
            message: "Producto eliminado correctamente",
            product: existing,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al eliminar el producto"});
    }
});

export default app;