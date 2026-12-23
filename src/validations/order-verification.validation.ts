import { z } from "zod";

const optionalAnswer = z.enum(["yes", "no"]).optional();

export const orderVerificationSchema = z
  .object({
    role: z.enum(["BUYER", "SELLER"]),
    materialMatches: optionalAnswer,
    evidence: z.array(z.instanceof(File)),
    message: z.string().max(1000, "Message must be 1000 characters or fewer."),
    confirmed: z.boolean(),
    receivedFullQuantity: optionalAnswer,
    quantityReceived: z.number().optional(),
    materialCondition: z.enum(["good", "acceptable", "damaged"]).optional(),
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
      requireAnswer(values.receivedFullQuantity, "receivedFullQuantity", "Choose whether you received the full quantity.");
      if (values.quantityReceived === undefined || values.quantityReceived <= 0) {
        context.addIssue({ code: "custom", path: ["quantityReceived"], message: "Enter the quantity received." });
      }
      requireAnswer(values.materialCondition, "materialCondition", "Select the material condition.");
      return;
    }

    requireAnswer(values.handedOver, "handedOver", "Choose whether the materials were handed over.");
    if (values.quantityHandedOver === undefined || values.quantityHandedOver <= 0) {
      context.addIssue({ code: "custom", path: ["quantityHandedOver"], message: "Enter the quantity handed over." });
    }
    requireAnswer(values.recipient, "recipient", "Choose who received the materials.");
  });

export type OrderVerificationFormValues = z.infer<typeof orderVerificationSchema>;
