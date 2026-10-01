import z from "zod";

export const resetPasswordValidationSchema = z
  .object({
    password: z
      .string({ message: "Password is required" })
      .min(6, "Confirm Password must be at least 6 characters"),
    confirmPassword: z
      .string({ message: "Password is required" })
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
