import { Request, Response } from "express";
import { auth_register, auth_login } from "../schemas/auth_schemas";
import { hash_it, verify_it } from "../helpers/auth_helpers";
import { prisma } from "../configs/db";
import { create_tokens } from "../helpers/jwt_helpers";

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
    const user = await prisma.user.findUnique(
        {
            where: {
                email: email
            }
        }
    )

    if (!user) {
        res.status(422).json({
            'success': false,
            'message': 'email or password incorrect kindly check it.',
        })
        return;
    }
    const isVerified = await verify_it(user!.password, password)

    if (!isVerified) {
        res.status(422).json({
            'success': false,
            'message': 'email or password incorrect kindly check it.',
        })
        return;
    }

    const { refresh_token, access_token } = create_tokens(
        {
            'user_id': user!.user_id,
            'email': user!.email,
            'phone_number': user!.phone_number
        }
    )

    const hast_refresh = await hash_it(refresh_token)

    await prisma.refresh.create({
        data: {
            refresh_toke: hast_refresh
        }
    });

    res.status(201).json({
        'success': true,
        'message': 'login successfully',
        'data': {
            refresh_token, access_token
        }
    })
}

export const uploadProfile = async (req: Request, res: Response): Promise<void> => {
    const profile = req.file?.path;
    if (!profile) {
        res.status(200).json({
            "success": false,
            "message": "profile does't updated."
        })
        return;
    }
    const user = await prisma.user.update({
        where: {
            user_id: req.user?.user_id
        },
        data: {
            profile
        }
    })

    res.status(201).json({
        ...user,
        password: undefined
    })
}
