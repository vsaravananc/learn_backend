import { Request, Response } from "express";
import { auth_register , auth_login } from "../schemas/auth_schemas";
import { hash_it } from "../helpers/auth_helpers";

export const register_user = async (req: Request, res: Response): Promise<void> => {
    const schema = await auth_register.validateAsync(req.body);
    const { password } = schema;
    const hashed_password = await hash_it(password);
    res.status(201).json({
        message: "Registration successful",
        data: {
            ...schema,
            password: undefined,
        }
    });
}

export const login_user = async (req: Request, res: Response): Promise<void> => {
    const schema = await auth_login.validateAsync(req.body);
    res.status(201).json(schema)
}

