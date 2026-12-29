import { z } from "zod";

export const contactNumberSchema = z
  .string()
  .trim()
  .min(7, { message: "Enter a valid contact number" })
  .max(30, { message: "Contact number must be 30 characters or fewer" })
  .regex(/^[+()0-9 .-]+$/, { message: "Enter a valid contact number" })
  .refine((value) => {
    const digitCount = value.replace(/\D/g, "").length;
    return digitCount >= 7 && digitCount <= 15;
  }, { message: "Contact number must contain 7 to 15 digits" });