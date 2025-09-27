import z from "zod";

const PaymentInfoSchema = z.object({
    purpose: z.string().min(1, "Purpose is required"),
    price: z
        .number("Price must be a valid number")
        .positive("Price must be greater than 0")
        .nullable()
        .refine((v) => v !== null, "Price is required"),
});

type PaymentInfo = z.infer<typeof PaymentInfoSchema>

export type { PaymentInfo }

export { PaymentInfoSchema }