import { z } from "zod";

export const createBookSchema = z.object({
  title: z.string().min(1, "title is required"),
  author: z.string().min(1, "author is required"),
});

export const bookIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});
