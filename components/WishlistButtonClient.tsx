// components/WishlistButtonClient.tsx
'use client';

import { Book } from '@/lib/models/Book';
import { useWishlist } from '@/hooks/useWishlist';

interface WishlistButtonClientProps {
  book: Book;
}

export function WishlistButtonClient({ book }: WishlistButtonClientProps) {
  const { isInWishlist, addBook, removeBook } = useWishlist();
  const isSaved = isInWishlist(book.id);

  const handleClick = () => {
    if (isSaved) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  };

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