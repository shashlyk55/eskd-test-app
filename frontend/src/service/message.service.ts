import axios from "axios";
import type { CreateMessageDTO } from "../dto/create-message.dto";
import type { ApiResponse } from "../types/api-response";
import type { MessageType } from "../model/message.model";

const API_BASE_URL = "http://localhost/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const messageApiService = {
  getAllMessages: async () => {
    const response = await api.get<ApiResponse<MessageType[]>>("/messages");

    if (!response.data.success) {
      throw new Error(response.data.message || "get messages error");
    }
    return response.data.data;
  },

  createMessage: async (data: CreateMessageDTO) => {
    const response = await api.post<ApiResponse<MessageType[]>>(
      "/messages",
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || "create message error");
    }
    return response.data.data;
  },
};
