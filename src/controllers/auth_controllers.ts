import { Request, Response } from "express";
import { auth_register, auth_login } from "../schemas/auth_schemas";
import { hash_it } from "../helpers/auth_helpers";
import { prisma } from "../configs/db";

export const register_user = async (req: Request, res: Response): Promise<void> => {
    const schema = await auth_register.validateAsync(req.body);
    const { password } = schema;
    const hashed_password = await hash_it(password);
    const user = await prisma.user.create({
        data: {
            ...schema,
            password: hashed_password
        }, select: {
            user_id: true,
            first_name: true,
            last_name: true,
            email: true,
            phone_number: true
        }
    })
    res.status(201).json({
        message: "Registration successful",
        data: {
            ...user,
        }
    });
}

export const login_user = async (req: Request, res: Response): Promise<void> => {
    const schema = await auth_login.validateAsync(req.body);
    const { email, password } = schema;
    const user = await prisma.user.findUniqueOrThrow(
        {
            where: {
                email: email
            }
        }
    )
    res.status(201).json(schema)
}

