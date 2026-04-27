'use client';

import { Book } from '@/lib/models/Book';
import { useWishlist } from '@/hooks/useWishlist';
import { useState, useEffect } from 'react';

interface WishlistButtonProps {
  book: Book;
}

export function WishlistButton({ book }: WishlistButtonProps) {
  const { isInWishlist, addBook, removeBook } = useWishlist();
  const [isSaved, setIsSaved] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Wait for client-side hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && book) {
      setIsSaved(isInWishlist(book.id));
    }
  }, [isClient, book, isInWishlist]);

  if (!book) return null;

  const handleClick = () => {
    if (isSaved) {
      removeBook(book.id);
      setIsSaved(false);
    } else {
      addBook(book);
      setIsSaved(true);
    }
  };

  // Show a placeholder during SSR
  if (!isClient) {
    return (
      <button className="px-6 py-2.5 rounded-full font-medium transition shadow-md flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white">
        <i className="far fa-bookmark"></i>
        Want to Read
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`px-6 py-2.5 rounded-full font-medium transition shadow-md flex items-center gap-2 ${
        isSaved
          ? 'bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-200'
          : 'bg-amber-600 hover:bg-amber-700 text-white'
      }`}
    >
      <i className={`${isSaved ? 'fas fa-check' : 'far fa-bookmark'}`}></i>
      {isSaved ? 'Saved to Wishlist' : 'Want to Read'}
    </button>
  );
}