export type APIResponse = {
  status: "success" | "failed";
  message: string;
  data: unknown;
};

export type ServiceResult<T> = {
  ok: boolean;
  code: number;
  message: string;
  data: T | undefined;
};
