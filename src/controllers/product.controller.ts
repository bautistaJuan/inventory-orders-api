import type {Request, Response} from 'express';
import * as productService from '../services/product.service';

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await productService.getAllProducts();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al obtener los productos"});
    }
};


export const getProduct = async (req: Request, res: Response) => {
    try {
        const productId = Number(req.params.id);
        const product = await productService.getProductById(productId);

        if (!product) {
            res.status(404).json({error: "Producto no encontrado"});
            return;
        }

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al obtener el producto"});
    }
};

export const createProduct = async (req: Request, res: Response) => {
    const {name, description, price, stock} = req.body;

    if (!name || price === undefined) {
        res.status(400).json({error: "El nombre y el precio son obligatorios"});
        return;
    }

    const newProduct = await productService.createProduct({
        name,
        description,
        price,
        stock,
    });

    res.status(201).json(newProduct);
};

export const updateProduct = async (req: Request, res: Response) => {
    const productId = Number(req.params.id);
    const {name, description, price, stock} = req.body;

    if (
        name === undefined &&
        description === undefined &&
        price === undefined &&
        stock === undefined
    ) {
        res.status(400).json({error: "Debes enviar al menos un campo para actualizar"});
        return;
    }

    const updated = await productService.updateProduct(productId, {
        name,
        description,
        price,
        stock,
    });

    if (!updated) {
        res.status(404).json({error: "Producto no encontrado"});
        return;
    }

    res.json(updated);
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const productId = Number(req.params.id);
        const deleted = await productService.deleteProduct(productId);

        if (!deleted) {
            res.status(404).json({error: "Producto no encontrado"});
            return;
        }

        res.json({
            message: "Producto eliminado correctamente",
            product: deleted,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error interno al eliminar el producto"});
    }
};

