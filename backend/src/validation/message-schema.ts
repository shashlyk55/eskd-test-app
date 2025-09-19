import { z } from "zod";

export const MessageConstants = {
  nameLength: {
    min: 2,
    max: 20,
  },
  messageLength: {
    min: 2,
    max: 100,
  },
  phoneRegex: /^(?:\+375\d{9}|80\d{9})$/,
};

export const messageValidationSchema = z.object({
  name: z
    .string()
    .min(MessageConstants.nameLength.min, {
      message: `Name must be at least ${MessageConstants.nameLength.min} characters`,
    })
    .max(MessageConstants.nameLength.max, {
      message: `Name cannot exceed ${MessageConstants.nameLength.max} characters`,
    }),
  phone: z.string().regex(MessageConstants.phoneRegex, {
    message: "enter valid phone number",
  }),
  message: z
    .string()
    .min(MessageConstants.messageLength.min, {
      message: `Message must be at least ${MessageConstants.messageLength.min} characters`,
    })
    .max(MessageConstants.messageLength.max, {
      message: `Message cannot exceed ${MessageConstants.messageLength.max} characters`,
    }),
});
