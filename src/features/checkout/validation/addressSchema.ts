import { z } from "zod";

export const addressSchema = z.object({
  fullName: z.string().trim().min(3, "Full name is required"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),

  addressLine: z.string().trim().min(10, "Please enter your full address"),

  city: z.string().trim().min(2, "City is required"),

  state: z.string().trim().min(2, "State is required"),

  pincode: z
    .string()
    .regex(/^\d{6}$/, "Invalid pincode"),
});

export type AddressFormData = z.infer<typeof addressSchema>;