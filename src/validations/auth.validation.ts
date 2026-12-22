import { boolean, email, object, string } from "zod";

export const loginSchema = object({
  email: string()
    .trim()
    .min(1, "Please enter your email address")
    .pipe(string().email("Enter a valid email address")),
  password: string().trim().nonempty("Please enter your password"),
});

export const signUpSchema = object({
  email: string()
    .trim()
    .min(1, "Please enter your email address")
    .pipe(string().email("Enter a valid email address")),
  password: string()
    .trim()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character.",
    ),
  confirmPassword: string().min(1, "Please confirm your password"),
}).refine(
  (data) => !data.confirmPassword || data.password === data.confirmPassword,
  {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  },
);

export const verifyEmailSchema = object({
  email: string()
    .trim()
    .min(1, "Please enter your email address")
    .pipe(string().email("Enter a valid email address")),
  otp: string().trim().min(6, "Please input your 6-digit verification code"),
});

export const forgetPasswordSchema = object({
  email: string()
    .trim()
    .min(1, "Please enter your email address")
    .pipe(string().email("Enter a valid email address")),
});

export const resetPasswordSchema = object({
  resetToken: string(),
  newPassword: string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character.",
    ),
  confirmPassword: string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const changePasswordSchema = object({
  currentPassword: string().trim().min(1, "Enter your password"),
  newPassword: string()
    .min(8, "New password must be at least 8 characters.")
    .regex(/[a-z]/, "New password must contain at least one lowercase letter.")
    .regex(/[A-Z]/, "New password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "New password must contain at least one number.")
    .regex(
      /[^A-Za-z0-9]/,
      "New password must contain at least one special character.",
    ),
  confirmNewPassword: string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Passwords do not match.",
  path: ["confirmNewPassword"],
});


export const deleteAccountSchema = object({
  fullName: string().trim().nonempty("Please enter your full name"),
  password: string().trim().nonempty("Please enter your password"),
  acknowledged: boolean().refine((acknowledged) => acknowledged, {
    message: "Please confirm that you understand the consequences.",
  }),
});
