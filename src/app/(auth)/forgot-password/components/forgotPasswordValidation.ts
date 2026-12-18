import z from "zod";

export const forgetPasswordValidationSchema = z.object({
  email: z
    .string({ message: "Provide your email or phone" })
    .min(1, { message: "Please provide your email or phone" })
    .refine(
      (val) =>
        z.string().email().safeParse(val).success || /^\d{11}$/.test(val),
      {
        message: "Must be a valid email or a 11-digit phone number",
      }
    ),
});
