import z from "zod";
import { AddressSchema } from "./addressSchema";
import { VehicleSchema } from "./vehicleSchema";

const BaseSchema = z.object({
    fullName: z
        .string()
        .min(1, "Full name is required")
        .regex(/^[A-Za-z\s'-]+$/, "Full name must contain only letters, spaces, apostrophes and hyphens"),
    invoiceNum: z
        .string()
        .regex(/^[1-9][0-9]{9}$/, "Invoice number must be 10 digits without leading zeros"),
    date: z
        .string()
        .min(1, "Date is required")
        .refine((s) => !Number.isNaN(Date.parse(s)), "Invalid date"),
    vehicle: VehicleSchema,
    address: AddressSchema
})

type Base = z.infer<typeof BaseSchema>

export type { Base }
export { BaseSchema }