export type ReviewProjectPublic = {
  id: number;
  firstName: string;
  lastName: string;
  comment: string;
  rate: number;
  createdAt: string;
};

export type SubmitReviewFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  comment: string;
  rate: number;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string | null;
  data: TData;
};
