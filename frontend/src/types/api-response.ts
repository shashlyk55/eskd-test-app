import type { ResponseError } from "./response-error";

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ResponseError[];
};
