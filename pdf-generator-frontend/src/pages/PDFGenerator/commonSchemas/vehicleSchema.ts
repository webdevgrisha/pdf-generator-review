import z from "zod";

const VehicleSchema = z.object({
    vinNum: z
        .string()
        .min(5, "VIN number is too short (minimum 5 characters)")
        .max(17, "VIN number is too long (maximum 17 characters)")
        .regex(/^[A-Za-z0-9]+$/, "VIN number can only contain letters and numbers")
        .transform((s) => s.toUpperCase()),
    lotNum: z
        .string()
        .regex(/^[1-9][0-9]{7}$/, "Lot / stock number must be 8 digits without leading zeros"),
    carInfo: z
        .string()
        .min(1, "Car info is required"),
})

type Vehicle = z.infer<typeof VehicleSchema>

export type { Vehicle }

export { VehicleSchema }