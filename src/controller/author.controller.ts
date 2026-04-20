import { Request, Response } from "express";

import { APIResponse } from "../types/api.js";
import {
  createAuthorSchema,
  authorCountryParamSchema,
  authorIdParamSchema,
} from "../schemas/author.schema.js";
import {
  authorAllService,
  authorCountryService,
  authorIdService,
  createAuthorService,
} from "../service/author.service.js";

export const getAllAuthor = (_req: Request, res: Response<APIResponse>) => {
  const { ok, code, message, data } = authorAllService();

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: data,
  };

  return res.status(code).json(response);
};

export const getAuthorById = (
  req: Request<{ id: number }>,
  res: Response<APIResponse>,
) => {
  const parsedIdParam = authorIdParamSchema.safeParse(req.params);

  if (!parsedIdParam.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid author id",
      data: undefined,
    };

    return res.status(400).json(response);
  }

  const { id } = parsedIdParam.data;

  const { ok, code, message, data } = authorIdService(id);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: data,
  };

  return res.status(code).json(response);
};

export const getAuthorByCountry = (
  req: Request<{ string: number }>,
  res: Response<APIResponse>,
) => {
  const parsedCountryQuery = authorCountryParamSchema.safeParse(req.query);

  if (!parsedCountryQuery.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid country",
      data: undefined,
    };

    return res.status(400).json(response);
  }

  const { country } = parsedCountryQuery.data;

  const { ok, code, message, data } = authorCountryService(country);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: data,
  };

  return res.status(code).json(response);
};

export const createAuthor = (req: Request, res: Response<APIResponse>) => {
  const parsedBody = createAuthorSchema.safeParse(req.body);

  if (!parsedBody.success) {
    const response: APIResponse = {
      status: "failed",
      message: "Invalid request body",
      data: undefined,
    };

    return res.status(400).json(response);
  }

  const { name, bio, country } = parsedBody.data;
  const normalizedName = name.trim();
  const normalizedBio = bio.trim();
  const normalizedCountry = country.trim().toUpperCase();

  const {
    ok,
    code,
    message,
    data: newAuthor,
  } = createAuthorService(normalizedName, normalizedBio, normalizedCountry);

  const response: APIResponse = {
    status: ok ? "success" : "failed",
    message: message,
    data: newAuthor,
  };

  return res.status(code).json(response);
};
