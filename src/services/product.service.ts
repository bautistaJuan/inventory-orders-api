import {db as prisma} from "../prisma/db";

const productsQuery = prisma.orm.public.Product;

// Función interna del servicio
// const normalizeText = (text: string): string =>
//     text.trim().replace(/\s+/g, " ").toLowerCase();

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
const cleanText = (text: string) => {
    return text.trim().replace(/\s+/g, " ")
}
export const getProductById = async (id: number) => {
    return await productsQuery.where({id}).first();
};

export const createProduct = async (data: CreateProductInput) => {
    const cleanName = cleanText(data.name);
    const cleanDescription = data.description ? cleanText(data.description) : null;
    const price = Number(data.price);
    const stock = data.stock !== undefined ? Number(data.stock) : 0;

    return await productsQuery.create({
        name: cleanName,
        description: cleanDescription,
        price,
        stock
    });
};

export const updateProduct = async (id: number, data: UpdateProductInput) => {
    const updatePayload: UpdateProductInput = {};

    if (data.name !== undefined) {
        updatePayload.name = cleanText(data.name);
    }

    if (data.description !== undefined) {
        updatePayload.description =
            data.description !== null ? cleanText(data.description) : null;
    }

    if (data.price !== undefined) {
        updatePayload.price = Number(data.price);
    }

    if (data.stock !== undefined) {
        updatePayload.stock = Number(data.stock);
    }

    if (Object.keys(updatePayload).length === 0) {
        return await getProductById(id);
    }

    await productsQuery.where({id}).update(updatePayload);
    return await getProductById(id);
};

export const deleteProduct = async (id: number) => {
    const existing = await getProductById(id);
    if (!existing) return null;

    await productsQuery.where({id}).delete();
    return existing;
};