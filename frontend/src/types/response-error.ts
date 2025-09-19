export type ResponseError = {
  origin: string;
  code: string;
  message: string;
  path: string[];
  minimum?: number;
  inclusive?: boolean;
  format?: string;
  pattern?: string;
};
