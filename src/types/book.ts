export type Book = {
  id: number;
  title: string;
  author_id: number;
};

export type CreateBookBody = {
  title: string;
  author_id: number;
};
