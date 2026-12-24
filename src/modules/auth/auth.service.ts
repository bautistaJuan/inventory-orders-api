import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {db as prisma} from "../../prisma/db";
import {env} from "../../config/env";
import type {LoginInput, RegisterInput} from "./auth.schema";

const usersQuery = prisma.orm.public.User;

export const registerUser = async (data: RegisterInput) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await usersQuery.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: "CUSTOMER",
    });

    const {password: _, ...userWithoutPassword} = user;
    return userWithoutPassword;
};

export const loginUser = async (data: LoginInput) => {
    const user = await usersQuery.where({email: data.email}).first();
    if (!user) return null;

    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) return null;

    const token = jwt.sign(
        {id: user.id, email: user.email, role: user.role},
        env.JWT_SECRET,
        {expiresIn: "8h"}
    );

    const {password: _, ...userWithoutPassword} = user;
    return {user: userWithoutPassword, token};
};
