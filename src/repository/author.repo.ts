import { authors } from "../data/author.data.js";
import { Author, CreateAuthorBody } from "../types/author.js";

export class AuthorRepository {
  findAll(): Author[] {
    return authors;
  }

  findById(id: number): Author | null {
    return authors.find((b) => b.id === id) ?? null;
  }

  findByName(name: string): Author | null {
    const normalizedName = name.trim().toLowerCase();

    return (
      authors.find((a) => a.name.trim().toLowerCase() === normalizedName) ??
      null
    );
  }

  findByCountry(country: string): Author[] {
    const normalizedCountry = country.trim().toUpperCase();

    return authors.filter(
      (a) => a.country.trim().toUpperCase() === normalizedCountry,
    );
  }

  create(author: CreateAuthorBody): Author {
    const maxId = authors.length ? Math.max(...authors.map((b) => b.id)) : 0;

    const newAuthor: Author = {
      id: maxId + 1,
      name: author.name.trim(),
      bio: author.bio.trim(),
      country: author.country.trim().toUpperCase(),
    };

    authors.push(newAuthor);

    return newAuthor;
  }
}

export const authorRepository = new AuthorRepository();
