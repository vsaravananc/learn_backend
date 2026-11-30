import { Response } from "express";

export const prisma_error_handler = (res: Response, code: string) => {

    let status: number;
    let message: string;

    switch (code) {
        case "P2002":
            status = 409;
            message = "Record already exists";
            break;

        case "P2025":
            status = 404;
            message = "Record not found";
            break;

        case "P2003":
            status = 409;
            message = "Foreign key constraint failed";
            break;

        case "P2004":
            status = 400;
            message = "Database constraint violation";
            break;

        default:
            status = 500;
            message = "Database operation failed";
            break;
    }

    return res.status(status).json({
        success: false,
        message
    });
};