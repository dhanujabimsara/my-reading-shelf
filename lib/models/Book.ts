// lib/models/Book.ts
export interface IBook {
  id: number;
  title: string;
  author: string;
  cover: string;
  fallback: string;
  publicationYear: number;
  genre: string;
  description: string;
}

export class Book implements IBook {
  public readonly id: number;
  public title: string;
  public author: string;
  public cover: string;
  public fallback: string;
  public publicationYear: number;
  public genre: string;
  public description: string;

  constructor(data: IBook) {
    this.id = data.id;
    this.title = data.title;
    this.author = data.author;
    this.cover = data.cover;
    this.fallback = data.fallback;
    this.publicationYear = data.publicationYear;
    this.genre = data.genre;
    this.description = data.description;
  }

  // OOP Methods
  public getDisplayTitle(): string {
    return this.title.length > 30 ? `${this.title.substring(0, 27)}...` : this.title;
  }

  public getAuthorFull(): string {
    return `by ${this.author}`;
  }

  public getBookAge(): number {
    const currentYear = new Date().getFullYear();
    return currentYear - this.publicationYear;
  }

  public isClassic(): boolean {
    return this.getBookAge() > 50;
  }

  public getCoverUrl(): string {
    return this.cover || this.fallback;
  }

  public toJSON(): IBook {
    return {
      id: this.id,
      title: this.title,
      author: this.author,
      cover: this.cover,
      fallback: this.fallback,
      publicationYear: this.publicationYear,
      genre: this.genre,
      description: this.description,
    };
  }
}