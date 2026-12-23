import { z } from "zod";

const optionalAnswer = z.enum(["yes", "no"]).optional();

export const orderVerificationSchema = z
  .object({
    role: z.enum(["BUYER", "SELLER"]),
    materialMatches: optionalAnswer,
    evidence: z.array(z.instanceof(File)),
    message: z.string().max(1000, "Message must be 1000 characters or fewer."),
    confirmed: z.boolean(),
    quantityReceived: z.number().optional(),
    materialCondition: z.enum(["good", "fair", "poor", "contaminated", "damaged"]).optional(),
    handedOver: optionalAnswer,
    quantityHandedOver: z.number().optional(),
    recipient: z.enum(["buyer", "representative", "nobody"]).optional(),
  })
  .superRefine((values, context) => {
    const requireAnswer = (value: unknown, path: string, message: string) => {
      if (value === undefined || value === "") {
        context.addIssue({ code: "custom", path: [path], message });
      }
    };

    requireAnswer(values.materialMatches, "materialMatches", "Choose whether the material matches the order.");
    if (!values.confirmed) {
      context.addIssue({ code: "custom", path: ["confirmed"], message: "Please confirm the information before submitting." });
    }

    if (values.role === "BUYER") {
      if (values.quantityReceived === undefined || values.quantityReceived < 0) {
        context.addIssue({ code: "custom", path: ["quantityReceived"], message: "Enter the quantity received." });
      }
      if ((values.quantityReceived ?? 0) > 0) {
        requireAnswer(values.materialMatches, "materialMatches", "Choose whether the material matches the order.");
        requireAnswer(values.materialCondition, "materialCondition", "Select the material condition.");
      }
      return;
    }

    requireAnswer(values.handedOver, "handedOver", "Choose whether the materials were handed over.");
    if (values.quantityHandedOver === undefined || values.quantityHandedOver < 0) {
      context.addIssue({ code: "custom", path: ["quantityHandedOver"], message: "Enter the quantity handed over." });
    }
    requireAnswer(values.recipient, "recipient", "Choose who received the materials.");
    if (values.handedOver === "yes" && values.quantityHandedOver === 0) {
      context.addIssue({ code: "custom", path: ["quantityHandedOver"], message: "Enter the quantity handed over." });
    }
  });

export type OrderVerificationFormValues = z.infer<typeof orderVerificationSchema>;
