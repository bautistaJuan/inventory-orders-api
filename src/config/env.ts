import "dotenv/config";
import {z} from "zod";

const envSchema = z.object({
    PORT: z.string().default("3000"),
    DATABASE_URL: z.string().min(1, "DATABASE_URL es obligatoria"),
    JWT_SECRET: z.string().min(10, "JWT_SECRET debe tener al menos 10 caracteres"),
});

export const env = envSchema.parse(process.env);
