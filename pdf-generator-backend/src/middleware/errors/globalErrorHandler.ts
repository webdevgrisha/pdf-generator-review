import { NextFunction, Request, Response } from "express";
import { AppError } from "../../errors/AppError.js";

function globalErrorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            ok: false,
            error: err.name,
            message: err.message
        })
    } else {
        res.status(500).json({
            ok: false,
            error: (err instanceof Error ? err.name : 'Error'),
            message: 'Internal server error.'
        })
    }

}

export { globalErrorHandler }