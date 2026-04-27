import { Book } from './Book';
import { StorageService } from '../services/StorageService';

export class WishlistManager {
  private wishlist: Map<number, Book> = new Map();
  private storageService: StorageService;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.storageService = StorageService.getInstance();
    // Only load if in browser
    if (typeof window !== 'undefined') {
      this.loadFromStorage();
    }
  }

  private loadFromStorage(): void {
    const saved = this.storageService.get<Book[]>('wishlist');
    if (saved && Array.isArray(saved)) {
      saved.forEach(bookData => {
        const book = new Book(bookData as any);
        this.wishlist.set(book.id, book);
      });
    }
  }

  private saveToStorage(): void {
    if (typeof window === 'undefined') return;
    const wishlistArray = Array.from(this.wishlist.values()).map(book => book.toJSON());
    this.storageService.set('wishlist', wishlistArray);
    this.notifyListeners();
  }

  public addBook(book: Book): boolean {
    if (this.wishlist.has(book.id)) {
      return false;
    }
    this.wishlist.set(book.id, book);
    this.saveToStorage();
    return true;
  }

  public removeBook(bookId: number): boolean {
    const removed = this.wishlist.delete(bookId);
    if (removed) {
      this.saveToStorage();
    }
    return removed;
  }

  public isInWishlist(bookId: number): boolean {
    return this.wishlist.has(bookId);
  }

  public getWishlist(): Book[] {
    return Array.from(this.wishlist.values());
  }

  public getSize(): number {
    return this.wishlist.size;
  }

  public clearAll(): void {
    this.wishlist.clear();
    this.saveToStorage();
  }

  public addListener(callback: () => void): void {
    this.listeners.add(callback);
  }

  public removeListener(callback: () => void): void {
    this.listeners.delete(callback);
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }
}