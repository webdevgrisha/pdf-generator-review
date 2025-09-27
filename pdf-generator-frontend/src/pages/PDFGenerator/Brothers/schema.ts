import { z } from "zod";
import { InvoiceType } from "../../../types/enums";
import { BaseSchema, PaymentInfoSchema } from "../commonSchemas";

const BrothersFormDataSchema = z.object({
    invoiceType: z
        .enum(InvoiceType),
    passportId: z
        .string()
        .min(1, "Passport/ID is required"),
    payments: z
        .array(PaymentInfoSchema)
        .min(1, "At least one payment")
        .max(5, "No more than 5 payments"),
}).extend(BaseSchema.shape)

type BrothersFormData = z.infer<typeof BrothersFormDataSchema>;

export { BrothersFormDataSchema }

export type { BrothersFormData }
