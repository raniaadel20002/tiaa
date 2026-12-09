export type AdminSetting = {
  id: string;
  key: string;
  value: string;
  createdAt: string;
  updatedAt: string;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};

export type SettingFormValues = {
  key: string;
  value: string;
};

export type UpdateSettingValues = SettingFormValues & {
  id: string;
};
