import { authorRepository } from "../repository/author.repo.js";
import { bookRepository } from "../repository/book.repo.js";
import { ServiceResult } from "../types/api.js";
import { Book } from "../types/book.js";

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
      message: `Book not found`,
      data: undefined,
    };

  return {
    ok: true,
    code: 200,
    message: `Book id: ${id} found`,
    data: book,
  };
};

export const booksByAuthorIdService = (
  author_id: number,
): ServiceResult<Book[]> => {
  const author = authorRepository.findById(author_id);

  if (!author)
    return {
      ok: false,
      code: 404,
      message: `The author not found`,
      data: undefined,
    };

  const books = bookRepository.findBooksByAuthorId(author_id);

  if (!books || books.length === 0)
    return {
      ok: true,
      code: 200,
      message: `No books found for author ${author_id}`,
      data: [],
    };

  return {
    ok: true,
    code: 200,
    message: `Books found`,
    data: books,
  };
};

export const createBookService = (
  title: string,
  author_id: number,
): ServiceResult<Book> => {
  const author = authorRepository.findById(author_id);

  if (!author)
    return {
      ok: false,
      code: 404,
      message: `The author not found`,
      data: undefined,
    };

  const existingBook = bookRepository.findByTitle(title);

  if (existingBook)
    return {
      ok: false,
      code: 400,
      message: `Book title: ${existingBook.title} already exists`,
      data: undefined,
    };

  const newBook = bookRepository.create({ title, author_id });
  return {
    ok: true,
    code: 201,
    message: `Book title:${newBook.title} created`,
    data: newBook,
  };
};
