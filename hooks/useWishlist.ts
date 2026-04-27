import { useEffect, useState, useCallback } from 'react';
import { WishlistManager } from '@/lib/models/WishlistManager';
import { Book } from '@/lib/models/Book';

let wishlistManager: WishlistManager | null = null;

export function useWishlist() {
  const [wishlist, setWishlist] = useState<Book[]>([]);
  const [size, setSize] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  // Initialize only on client side
  useEffect(() => {
    setIsClient(true);
    
    if (!wishlistManager && typeof window !== 'undefined') {
      wishlistManager = new WishlistManager();
    }
    
    const updateState = () => {
      if (wishlistManager) {
        setWishlist(wishlistManager.getWishlist());
        setSize(wishlistManager.getSize());
      }
    };
    
    updateState();
    
    const listener = () => updateState();
    wishlistManager?.addListener(listener);
    
    return () => {
      wishlistManager?.removeListener(listener);
    };
  }, []);

  const addBook = useCallback((book: Book) => {
    if (typeof window !== 'undefined' && wishlistManager) {
      wishlistManager.addBook(book);
    }
  }, []);

  const removeBook = useCallback((bookId: number) => {
    if (typeof window !== 'undefined' && wishlistManager) {
      wishlistManager.removeBook(bookId);
    }
  }, []);

  const isInWishlist = useCallback((bookId: number) => {
    if (typeof window !== 'undefined' && wishlistManager) {
      return wishlistManager.isInWishlist(bookId);
    }
    return false;
  }, []);

  const clearAll = useCallback(() => {
    if (typeof window !== 'undefined' && wishlistManager) {
      wishlistManager.clearAll();
    }
  }, []);

  // Return default values during SSR
  if (!isClient) {
    return {
      wishlist: [],
      size: 0,
      addBook: () => {},
      removeBook: () => {},
      isInWishlist: () => false,
      clearAll: () => {},
    };
  }

  return {
    wishlist,
    size,
    addBook,
    removeBook,
    isInWishlist,
    clearAll,
  };
}