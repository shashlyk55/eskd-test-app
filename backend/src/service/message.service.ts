import { CreateMessageDTO } from "../dto/create-message.dto";
import { Message } from "../model/message.model";

export class MessageService {
  static async create(createMessageDto: CreateMessageDTO) {
    try {
      const message = new Message(createMessageDto);
      return await message.save();
    } catch (err) {
      throw new Error("create message error");
    }
  }

  static async getAll() {
    try {
      return await Message.find().exec();
    } catch (err) {
      throw new Error("get messages error");
    }
  }
}
