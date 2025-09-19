import { MessageForm } from "./MessageForm";
import { useState } from "react";
import type { CreateMessageDTO } from "../dto/create-message.dto";
import { messageApiService } from "../service/message.service";
import "./SendMessagePage.css";

export const SendMessagePage = () => {
  const [formLoading, setFormLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateMessage = async (data: CreateMessageDTO) => {
    setFormLoading(true);
    setError(null);

    try {
      const newMessage = await messageApiService.createMessage(data);
      console.log(newMessage);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "send message error";
      setError(errorMessage);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div>
      <MessageForm onSubmit={handleCreateMessage} loading={formLoading} />

      {error && <div className="error-message">Error: {error}</div>}
    </div>
  );
};
