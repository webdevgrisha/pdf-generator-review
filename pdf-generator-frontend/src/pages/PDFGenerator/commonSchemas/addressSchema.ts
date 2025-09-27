import z from "zod";

const AddressSchema = z.object({
    streetName: z
        .string()
        .min(1, "Street is required"),
    houseNum: z
        .string()
        .min(1, "House number is required"),
    room: z
        .string()
        .optional(),
    index: z
        .string()
        .min(1, "Postal code is required"),
    city: z
        .string()
        .min(1, "City is required"),
    country: z
        .string()
        .min(1, "Country is required"),
})

type Address = z.infer<typeof AddressSchema>

export type { Address }

export { AddressSchema }