import { z } from "zod";

export const createAuthorSchema = z.object({
  name: z.string().min(1, "title is required"),
  bio: z.string().min(1, "bio is required"),
  country: z.string().min(1, "country is required"),
});

export const authorIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const authorCountryParamSchema = z.object({
  country: z.string().min(1, "country is required"),
});
