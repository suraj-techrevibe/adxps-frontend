export type PaginatedData<D> = {
  results: D[];
  limit: number;
  page: number;
  totalPages: number;
  totalResults: number;
};
