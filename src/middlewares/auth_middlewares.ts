import { Request, Response, NextFunction } from "express";
import { Prisma } from "../generated/prisma/client";
import j from 'joi'
import { prisma_error_handler } from "../helpers/prisma_error_helper";
import multer from "multer";

export const auth_error_middleware = (
    error: Error,
    req: Request,
    res: Response, 
    next: NextFunction,
) => {
    if (error instanceof j.ValidationError) {
        return res.status(422).json({
            message: error.message.replaceAll('"', '')
        });
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        prisma_error_handler(res,error.code)
    }
    if (error instanceof multer.MulterError) {
        return res.status(400).json(
            {
                'succes': false,
                'message': error.message,
            }
        )
    }

    if (error instanceof Error) {
        return res.status(400).json(
            {
                'succes': false,
                'message': error.message,
            }
        )
    }

    if (res.headersSent) {
        return next(error)
    }
    return res.status(500).json({
        message: "Internal server error"
    });
}
