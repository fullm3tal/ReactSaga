import { z } from "zod";

/**
 * Information Detail form schema
 * - Validates user-provided profile information
 */
export const InformationDetailSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters"),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone must be at least 7 characters")
    .max(20, "Phone must be at most 20 characters")
    .regex(/^[0-9+\-()\s]*$/, "Phone can contain numbers and + - ( ) spaces only"),
  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters"),
});

export type InformationDetailForm = z.infer<typeof InformationDetailSchema>;
