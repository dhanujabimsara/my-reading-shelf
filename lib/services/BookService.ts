import { BookCollection } from '../models/BookCollection';
import { Book } from '../models/Book';
import { booksData } from '../data/booksData';

export class BookService {
  private static instance: BookService;
  private bookCollection: BookCollection;

  private constructor() {
    this.bookCollection = BookCollection.getInstance();
    this.initializeBooks();
  }

  public static getInstance(): BookService {
    if (!BookService.instance) {
      BookService.instance = new BookService();
    }
    return BookService.instance;
  }

  private initializeBooks(): void {
    if (this.bookCollection.getSize() === 0) {
      this.bookCollection.addBooks(booksData);
    }
  }

  public getAllBooks(): Book[] {
    return this.bookCollection.getAllBooks();
  }

  public getBookById(id: number): Book | undefined {
    return this.bookCollection.getBook(id);
  }

  public searchBooks(query: string): Book[] {
    if (!query.trim()) {
      return this.getAllBooks();
    }
    return this.bookCollection.searchBooks(query);
  }

  public getBooksByGenre(genre: string): Book[] {
    return this.bookCollection.getBooksByGenre(genre);
  }

  public getBooksByAuthor(author: string): Book[] {
    return this.bookCollection.getBooksByAuthor(author);
  }
}