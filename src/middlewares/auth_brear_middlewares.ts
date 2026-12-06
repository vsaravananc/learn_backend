import { Request, Response, NextFunction } from "express";
import { decod_token } from "../helpers/jwt_helpers";

export const brear_token_middleware = async (req: Request, res: Response, next: NextFunction) => {
    let token = req.headers.authorization;
    token = token?.split(" ")[1];
    console.log(token)
    if (!token) {
        return res.status(422).json({
            "success": false,
            "message": "brear token required"
        })
    }
    const decoded = decod_token(token)
    if (!decoded) {
        return res.status(401).json({
            "success": false,
            "message": "Session get expired."
        })
    }
    const { user_id, email, phone_number } = decoded
    req.user = { user_id: Number(user_id), email: email, phone_number: phone_number };
    next();
}

