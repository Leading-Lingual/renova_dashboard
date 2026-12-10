import { array, number, object, string } from "zod";

export const onboardingSchema = object({
  accountType: string().min(1,
   "Please select an account type",
  ),
  activities: array(string())
    .min(1, "Select at least one activity"),
  fullName: string()
    .trim()
    .min(1, "Enter full name")
    .min(2, "Full name cannot be less than 2 characters"),
  phoneNumber: string()
    .trim()
    .min(1, "Enter a valid phone number")
    .min(15, "Phone number cannot be more or less than 11 digits").max(
      15, "Phone number cannot be more or less than 11 digits"
    ),
  location: object({
    country: string().trim().min(1, "Country is required"),
    state: string().trim().min(1, "State is required"),
    city: string().optional(),
    formattedAddress: string().trim().min(1, "Address is required"),
    placeId: string().optional(),
    latitude: number().optional(),
    longitude: number().optional(),
    source: string(),
  }),

  referralCode: string().optional(),
});
