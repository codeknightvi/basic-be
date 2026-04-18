import { books } from "../data/book.js";
import { Book } from "../types/user.js";

export class BookRepository {
  findAll(): Book[] {
    return books;
  }

  findById(id: number): Book | null {
    return books.find((b) => b.id === id) ?? null;
  }

  findByTitle(title: string): Book | null {
    return books.find((b) => b.title === title) ?? null;
  }

  create(book: Omit<Book, "id">): Book {
    const maxId = books.length ? Math.max(...books.map((b) => b.id)) : 0;

    const newBook: Book = { id: maxId + 1, ...book };
    books.push(newBook);

    return newBook;
  }
}

export const bookRepository = new BookRepository();
