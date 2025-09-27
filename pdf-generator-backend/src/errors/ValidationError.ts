import { AppError } from "./AppError.js";

class ValidationError<TDetails> extends AppError {
    public details?: TDetails;

    constructor(message = 'Validation failed', details?: TDetails) {
        super(message, 422);
        this.details = details;
    }
}

export { ValidationError }