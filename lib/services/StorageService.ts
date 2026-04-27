export class StorageService {
  private static instance: StorageService;
  private prefix: string = 'reading_shelf_';

  private constructor() {}

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  // Check if we're in the browser
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  public set<T>(key: string, value: T): void {
    if (!this.isBrowser()) return;
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(this.prefix + key, serialized);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  public get<T>(key: string): T | null {
    if (!this.isBrowser()) return null;
    try {
      const serialized = localStorage.getItem(this.prefix + key);
      if (!serialized) return null;
      return JSON.parse(serialized) as T;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  public remove(key: string): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem(this.prefix + key);
  }

  public clear(): void {
    if (!this.isBrowser()) return;
    Object.keys(localStorage)
      .filter(key => key.startsWith(this.prefix))
      .forEach(key => localStorage.removeItem(key));
  }
}