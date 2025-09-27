import z from "zod";
import type { InvoiceTemplate } from "../types/enums";
import { apiConfig } from "./apiConfig";
import { GenerateInvoiceResponseSchema, type GenerateInvoiceResponse } from "./apiSchemas";

interface PostInvoiceProps<FormDataT> {
    invoiceTemplate: InvoiceTemplate;
    data: FormDataT;
}

async function postGenerateInvoice<FormDataT>({ invoiceTemplate, data }: PostInvoiceProps<FormDataT>): Promise<GenerateInvoiceResponse> {
    const url: string = `${apiConfig.address}/pdf-generator/${invoiceTemplate}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
        },
        credentials: apiConfig.credentials,
        body: JSON.stringify(data)
    });

    const json = await response.json();

    const parsed = await GenerateInvoiceResponseSchema.safeParseAsync(json);

    if (!parsed.success) {
        console.error("Invalid API response", z.prettifyError(parsed.error));
        throw new Error("Invalid API response");
    }

    return await json as GenerateInvoiceResponse;
}

export { postGenerateInvoice }