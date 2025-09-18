export class MessageResponseDTO {
  id!: string;
  name!: string;
  phone!: string;
  message!: string;
  createdAt!: Date;

  constructor(message: any) {
    this.id = message._id.toString();
    this.name = message.name;
    this.phone = message.phone;
    this.message = message.message;
    this.createdAt = message.createdAt;
  }
}
