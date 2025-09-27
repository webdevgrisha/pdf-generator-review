import { ErrorObject } from "ajv";

interface AjvErrorsItem {
    field: string;
    message: string;
}

function formatAjvErrors(errors: ErrorObject[] | null | undefined): AjvErrorsItem[] {
    if (!errors) {
        return [];
    }

    const formattedErrors: AjvErrorsItem[] = errors.map(err => {
        return {
            field: err.instancePath.slice(1),
            message: err.message || "Invalid value"
        }
    });

    return formattedErrors;
}

export {
    formatAjvErrors
}