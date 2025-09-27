import { NextFunction, Request, Response } from "express";
import path from "path";

function authErrorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(200).sendFile(path.resolve('static/authError/index.html'));
}

export { authErrorHandler };