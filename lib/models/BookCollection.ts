import { Book, IBook } from './Book';

export class BookCollection {
  private books: Map<number, Book> = new Map();
  private static instance: BookCollection;

  private constructor() {}

  public static getInstance(): BookCollection {
    if (!BookCollection.instance) {
      BookCollection.instance = new BookCollection();
    }
    return BookCollection.instance;
  }

  public addBook(bookData: IBook): void {
    const book = new Book(bookData);
    this.books.set(book.id, book);
  }

  public addBooks(booksData: IBook[]): void {
    booksData.forEach(bookData => this.addBook(bookData));
  }

  public getBook(id: number): Book | undefined {
    return this.books.get(id);
  }

  public getAllBooks(): Book[] {
    return Array.from(this.books.values());
  }

  public searchBooks(query: string): Book[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllBooks().filter(book =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery)
    );
  }

  public getBooksByGenre(genre: string): Book[] {
    return this.getAllBooks().filter(book =>
      book.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  public getBooksByAuthor(author: string): Book[] {
    return this.getAllBooks().filter(book =>
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  public getSize(): number {
    return this.books.size;
  }

  public clear(): void {
    this.books.clear();
  }
}