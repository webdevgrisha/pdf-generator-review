import { AppError } from "./AppError.js";

class EmailSendError extends AppError {
    constructor(message: string) {
        super(message, 502);
    }
}

export { EmailSendError }