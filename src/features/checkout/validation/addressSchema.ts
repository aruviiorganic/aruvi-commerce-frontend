import { z } from "zod";

export const addressSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),

  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid phone number"),

  addressLine: z.string().min(10, "Address is too short"),

  city: z.string().min(2),

  state: z.string().min(2),

  pincode: z
    .string()
    .regex(/^\d{6}$/, "Invalid pincode"),
});

export type AddressFormData = z.infer<typeof addressSchema>;