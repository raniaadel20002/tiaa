export type ReviewProject = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string; // Optional - not displayed in UI
  comment: string;
  rate: number;
  createdAt: string;
};

export type ReviewProjectListParams = {
  pageNumber: number;
  pageSize: number;
  rating?: number;
  search?: string;
};

export type ReviewProjectStats = {
  totalReviews: number;
  averageRating: number;
  recentCount: number;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string | null;
  data: TData;
};
