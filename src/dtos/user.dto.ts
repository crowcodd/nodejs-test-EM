import { z } from "zod";
import { UserRole } from "../types/user.types";

export const updateUserSchema = z.object({
  email: z.string().email("Invalid email address").optional(),
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  patronymic: z.string().optional(),
  birthDate: z.string().datetime("Invalid date format").optional(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .optional(),
  role: z.enum(UserRole).optional(),
  isActive: z.boolean().optional(),
});
