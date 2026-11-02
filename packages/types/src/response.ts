type EmptyResponse = {
  message: string;
};

type PaginatedResponse<RSchema> = {
  results: RSchema[];
  limit: number;
  page: number;
  totalPages: number;
  totalResults: number;
};

type ApiErrorResponse = {
  status: number;
  data: {
    message: string;
  };
};

export type { EmptyResponse, PaginatedResponse, ApiErrorResponse };
