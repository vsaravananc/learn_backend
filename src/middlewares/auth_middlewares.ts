import { Request, Response, NextFunction } from "express";
import j from 'joi'

export const auth_error_middleware = (
    error: Error,
    req: Request,
    res: Response, next: NextFunction,
) => {
    console.log(error)
    if (error instanceof j.ValidationError) {
        
        return res.status(422).json({
            message: error.message.replaceAll('"', '')
        });
    }

    return res.status(500).json({
        message: "Internal server error"
    });
}
