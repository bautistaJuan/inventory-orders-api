import {z} from "zod";

export const createProductSchema = z.object({
    name: z.string().trim().min(1, "El nombre es obligatorio"),
    description: z.string().trim().nullable().optional(),
    price: z.number().finite().min(0, "El precio no puede ser negativo"),
    stock: z.number().int("El stock debe ser un número entero").min(0, "El stock no puede ser negativo").optional(),
});

export const updateProductSchema = z.object({
    name: z.string().trim().min(1, "El nombre no puede estar vacío").optional(),
    description: z.string().trim().nullable().optional(),
    price: z.number().finite().min(0, "El precio no puede ser negativo").optional(),
    stock: z.number().int("El stock debe ser un número entero").min(0, "El stock no puede ser negativo").optional(),
}).refine(
    (value) => Object.values(value).some((field) => field !== undefined),
    "Debes enviar al menos un campo para actualizar",
);
