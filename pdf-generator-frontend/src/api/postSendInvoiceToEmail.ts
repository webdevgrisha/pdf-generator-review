import z from "zod";
import type { PDFInfo } from "../types/interfaces";
import { apiConfig } from "./apiConfig";
import { ApiResponseSchema, type ApiResponse } from "./apiSchemas";

async function postSendInvoiceToEmail(pdfInfo: PDFInfo): Promise<ApiResponse> {
    const url: string = `${apiConfig.address}/email-send`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
        },
        credentials: apiConfig.credentials,
        body: JSON.stringify(pdfInfo)
    });

    const json = await response.json();

    const parsed = await ApiResponseSchema.safeParseAsync(json);

    if (!parsed.success) {
        console.error("Invalid API response", z.prettifyError(parsed.error));
        throw new Error("Invalid API response");
    }

    return await json as ApiResponse;
}

export { postSendInvoiceToEmail }