export type Author = {
  id: number;
  name: string;
  bio: string;
  country: string;
};

export type CreateAuthorBody = Omit<Author, "id">;
