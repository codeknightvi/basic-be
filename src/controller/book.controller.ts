import { Request, Response } from "express";
import {
  bookByAuthorParamSchema,
  bookIdParamSchema,
  createBookSchema,
} from "../schemas/book.schema.js";
import {
  bookAllService,
  bookIdService,
  booksByAuthorIdService,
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
      data: undefined,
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

export const getBooksByAuthorId = (
  req: Request<{ author_id: number }>,
  res: Response<APIResponse>,
) => {
  const parsedParams = bookByAuthorParamSchema.safeParse(req.params);

  if (!parsedParams.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid author id",
      data: undefined,
    };

    return res.status(400).json(response);
  }

  const { author_id } = parsedParams.data;

  const { ok, code, message, data } = booksByAuthorIdService(author_id);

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
      data: undefined,
    };

    return res.status(400).json(response);
  }

  const { title, author_id } = parsedBody.data;

  const {
    ok,
    code,
    message,
    data: newBook,
  } = createBookService(title, author_id);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: newBook,
  };

  return res.status(code).json(response);
};
