import { authorRepository } from "../repository/author.repo.js";
import { ServiceResult } from "../types/api.js";
import { Author } from "../types/author.js";

export const authorAllService = (): ServiceResult<Author[]> => {
  const authors = authorRepository.findAll();

  return {
    ok: true,
    code: 200,
    message: "All authors fetched",
    data: authors,
  };
};

export const authorIdService = (
  id: number,
): ServiceResult<Author | undefined> => {
  const author = authorRepository.findById(id);

  if (!author)
    return {
      ok: false,
      code: 404,
      message: "Author not found",
      data: undefined,
    };

  return {
    ok: true,
    code: 200,
    message: `Author id: ${id} found`,
    data: author,
  };
};

export const authorCountryService = (
  country: string,
): ServiceResult<Author[] | undefined> => {
  const authors = authorRepository.findByCountry(country);

  if (authors?.length === 0)
    return {
      ok: false,
      code: 404,
      message: `No authors found from this country`,
      data: undefined,
    };

  return {
    ok: true,
    code: 200,
    message: `Author found`,
    data: authors,
  };
};

export const createAuthorService = (
  name: string,
  bio: string,
  country: string,
): ServiceResult<Author | undefined> => {
  const existingAuthor = authorRepository.findByName(name);

  if (existingAuthor) {
    return {
      ok: false,
      code: 400,
      message: "Author already exists",
      data: undefined,
    };
  }

  const newAuthor = authorRepository.create({
    name,
    bio,
    country,
  });

  return {
    ok: true,
    code: 201,
    message: "Author created",
    data: newAuthor,
  };
};
