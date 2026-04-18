import { Request, Response } from "express";
import { bookIdParamSchema, createBookSchema } from "../schemas/book.schema.js";
import {
  bookAllService,
  bookIdService,
  createBookService,
} from "../service/books.service.js";
import { APIResponse } from "../types/api.js";

export const getAllBooks = (_req: Request, res: Response<APIResponse>) => {
  const { ok, code, message, data } = bookAllService();

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: data,
  };

  return res.status(code).json(response);
};

export const getBookById = (
  req: Request<{ id: number }>,
  res: Response<APIResponse>,
) => {
  const parsedIdParam = bookIdParamSchema.safeParse(req.params);

  if (!parsedIdParam.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid book id",
      data: null,
    };

    return res.status(400).json(response);
  }

  const { id } = parsedIdParam.data;

  const { ok, code, message, data } = bookIdService(id);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: data,
  };

  return res.status(code).json(response);
};

export const createBook = (req: Request, res: Response<APIResponse>) => {
  const parsedBody = createBookSchema.safeParse(req.body);

  if (!parsedBody.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid request body",
      data: null,
    };

    return res.status(400).json(response);
  }

  const { title, author } = parsedBody.data;

  const { ok, code, message, data: newBook } = createBookService(title, author);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: newBook,
  };

  return res.status(code).json(response);
};
