import { z } from "zod";

export const individualKycSchema = z.object({
  nin: z
    .string()
    .min(1, "Please enter your 11 digit NIN")
    .min(11, "Your NIN should be 11 digit long")
    .max(11, "Your NIN should be 11 digit long"),
});

export const businessKycSchema = z.object({
  rcNumber: z.string().min(1, "Please enter your company RC number"),
  companyName: z.string().min(1, "Please enter your company name"),
});
