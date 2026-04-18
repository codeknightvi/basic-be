import { z } from "zod";

export const createBookSchema = z.object({
  title: z.string().min(1, "title is required"),
  author_id: z.coerce.number().int().positive(),
});

export const bookIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const bookByAuthorParamSchema = z.object({
  author_id: z.coerce.number().int().positive(),
});
