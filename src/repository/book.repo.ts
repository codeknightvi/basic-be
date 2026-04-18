import { books } from "../data/book.data.js";
import { Book } from "../types/book.js";

export class BookRepository {
  findAll(): Book[] {
    return books;
  }

  findById(id: number): Book | null {
    return books.find((b) => b.id === id) ?? null;
  }

  findBooksByAuthorId(author_id: number): Book[] | null {
    return books.filter((b) => b.author_id === author_id) ?? null;
  }

  findByTitle(title: string): Book | null {
    return books.find((b) => b.title === title) ?? null;
  }

  create(book: Omit<Book, "id">): Book {
    const maxBookId = books.length ? Math.max(...books.map((b) => b.id)) : 0;

    const newBook: Book = { id: maxBookId + 1, ...book };
    books.push(newBook);

    return newBook;
  }
}

export const bookRepository = new BookRepository();
