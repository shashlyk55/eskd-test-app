import { Request, Response } from "express";
import { MessageService } from "../service/message.service";
import { MessageResponseDTO } from "../dto/message-reponse.dto";

export class MessageController {
  static async create(req: Request, res: Response) {
    try {
      const message = await MessageService.create(req.body);
      const messageResponseDto = new MessageResponseDTO(message);

      return res.status(201).json({
        success: true,
        data: messageResponseDto,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err instanceof Error ? err.message : "Internal server error",
      });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const messages = await MessageService.getAll();
      const messageResponseDto = messages.map((m) => new MessageResponseDTO(m));
      //console.log(messageResponseDto);
      //console.log(messages);

      return res.status(200).json({
        success: true,
        data: messageResponseDto,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err instanceof Error ? err.message : "Internal server error",
      });
    }
  }
}
