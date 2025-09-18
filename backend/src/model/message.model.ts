import { model, Schema, Types } from "mongoose";
import { MessageConstants } from "../validation/message-schema";

export type MessageType = {
  name: string;
  phone: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
};

const MessageSchema = new Schema<MessageType>(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      minLength: [
        MessageConstants.nameLength.min,
        `min name length = ${MessageConstants.nameLength.min}`,
      ],
      maxLength: [
        MessageConstants.nameLength.max,
        `max name length = ${MessageConstants.nameLength.max}`,
      ],
    },
    phone: {
      type: String,
      required: [true, "phone is required"],
      match: [MessageConstants.phoneRegex, "enter a valid phone number"],
    },
    message: {
      type: String,
      required: [true, "message is required"],
      minlength: [
        MessageConstants.messageLength.min,
        `min message length = ${MessageConstants.messageLength.min}`,
      ],
      maxlength: [
        MessageConstants.messageLength.max,
        `max message length = ${MessageConstants.messageLength.min}`,
      ],
    },
  },
  { timestamps: true }
);

export const Message = model<MessageType>("Message", MessageSchema);
