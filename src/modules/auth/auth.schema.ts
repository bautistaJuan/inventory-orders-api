import {z} from "zod";

export const registerSchema = z.object({
    name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.email("Debe ingresar un email valido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    role: z.enum(["ADMIN", "CUSTOMER"]).optional().default("CUSTOMER"),
});

export const loginSchema = z.object({
    email: z.email("Email inválido"),
    password: z.string().min(1, "La contraseña es obligatoria"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;