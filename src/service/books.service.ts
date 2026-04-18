import { bookRepository } from "../repository/book_route.js";
import { ServiceResult } from "../types/api.js";
import { Book } from "../types/user.js";

export const bookAllService = (): ServiceResult<Book[]> => {
  const books = bookRepository.findAll();

  return {
    ok: true,
    code: 200,
    message: "All books fetched",
    data: books,
  };
};

export const bookIdService = (id: number): ServiceResult<Book> => {
  const book = bookRepository.findById(id);

  if (!book)
    return {
      ok: false,
      code: 404,
      message: `Book id: ${id} not found`,
      data: null,
    };

  return {
    ok: true,
    code: 200,
    message: `Book id: ${id} found`,
    data: book,
  };
};

export const createBookService = (
  title: string,
  author: string,
): ServiceResult<Book> => {
  const existing = bookRepository.findByTitle(title);

  if (existing)
    return {
      ok: false,
      code: 400,
      message: `Book title: ${existing.title} already have na`,
      data: null,
    };

  const newBook = bookRepository.create({ title, author });
  return {
    ok: true,
    code: 201,
    message: `Book title:${newBook.title} created`,
    data: newBook,
  };
};
