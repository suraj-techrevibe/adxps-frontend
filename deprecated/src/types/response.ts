export type EmptyResponse = {
  message: string;
};

export type PaginatedResponse<RSchema> = {
  results: RSchema[];
  limit: number;
  page: number;
  totalPages: number;
  totalResults: number;
};

export type ErrorResponse = {
  message?: string;
};
