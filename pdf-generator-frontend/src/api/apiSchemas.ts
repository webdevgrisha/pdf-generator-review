import z from "zod";


const ApiResponseSchema = z.object({
    ok: z.boolean(),
    message: z.string(),
})

const GenerateInvoiceResponseSchema = ApiResponseSchema.extend({
    fileName: z.string().min(1, "Empty fileName"),
    pdfBase64: z.string().regex(/^[A-Za-z0-9+/=\s]+$/, "Invalid base64"),
})

type ApiResponse = z.infer<typeof ApiResponseSchema>
type GenerateInvoiceResponse = z.infer<typeof GenerateInvoiceResponseSchema>

export type { ApiResponse, GenerateInvoiceResponse }

export { ApiResponseSchema, GenerateInvoiceResponseSchema }
