import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { messageValidationSchema } from "../validation/message-schema";

export type MessageDTO = z.infer<typeof messageValidationSchema>;

export function validateMessage(schema: z.ZodSchema<any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: JSON.parse(result.error.message),
      });
    }

    req.body = result.data;
    next();
  };
}
