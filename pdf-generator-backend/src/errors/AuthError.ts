import { AppError } from "./AppError.js";

class AuthError extends AppError {
    constructor(message: string) {
        super(message, 500);
    }
}

export { AuthError }