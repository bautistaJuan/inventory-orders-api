import {db as prisma} from "../prisma/db";

const productsQuery = prisma.orm.public.Product;

// Función interna del servicio (no exportada)
const normalizeText = (text: string): string =>
    text.trim().replace(/\s+/g, " ").toLowerCase();

export interface CreateProductInput {
    name: string;
    description?: string | null;
    price: number;
    stock?: number;
}

export interface UpdateProductInput {
    name?: string;
    description?: string | null;
    price?: number;
    stock?: number;
}

export const getAllProducts = async () => {
    return await productsQuery.all();
};

export const getProductById = async (id: number) => {
    return await productsQuery.where({id}).first();
};

export const createProduct = async (data: CreateProductInput) => {
    const cleanName = data.name.trim().replace(/\s+/g, " ");
    const allProducts = await productsQuery.all();

    const exists = allProducts.some(
        (p) => normalizeText(p.name) === normalizeText(cleanName)
    );

    if (exists) {
        return {error: "DUPLICATE" as const};
    }

    const product = await productsQuery.create({
        name: cleanName,
        description: data.description?.trim() ?? null,
        price: Number(data.price),
        stock: data.stock !== undefined ? Number(data.stock) : 0,
    });

    return {product};
};

export const updateProduct = async (id: number, data: UpdateProductInput) => {
    const existing = await getProductById(id);
    if (!existing) {
        return {error: "NOT_FOUND" as const};
    }

    const updatePayload: UpdateProductInput = {...data};

    if (data.name !== undefined) {
        const cleanName = data.name.trim().replace(/\s+/g, " ");
        const allProducts = await productsQuery.all();

        const duplicate = allProducts.some(
            (p) => p.id !== id && normalizeText(p.name) === normalizeText(cleanName)
        );

        if (duplicate) {
            return {error: "DUPLICATE" as const};
        }

        updatePayload.name = cleanName;
    }

    if (data.description !== undefined && data.description !== null) {
        updatePayload.description = data.description.trim();
    }

    await productsQuery.where({id}).update(updatePayload);
    const updatedProduct = await getProductById(id);

    return {product: updatedProduct};
};

export const deleteProduct = async (id: number) => {
    const existing = await getProductById(id);
    if (!existing) return null;

    await productsQuery.where({id}).delete();
    return existing;
};