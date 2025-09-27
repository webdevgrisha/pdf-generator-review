import { z } from "zod";
import { BaseSchema, PaymentInfoSchema } from "../commonSchemas";

const CopartFormDataSchema = z.object({
    member: z
        .string()
        .regex(/^[1-9][0-9]{5}$/, "Member/Buyer must be 6 digits without leading zeros"),
    payments: z
        .array(PaymentInfoSchema)
        .max(1, "No more than 1 payments"),
})
    .extend(BaseSchema.shape)

type CopartFormData = z.infer<typeof CopartFormDataSchema>;

export { CopartFormDataSchema }

export type { CopartFormData }
