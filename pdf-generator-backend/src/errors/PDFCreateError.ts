import { AppError } from "./AppError.js";

class PDFCreateError extends AppError {
    constructor(message: string) {
        super(message, 500);
    }
}

export { PDFCreateError }