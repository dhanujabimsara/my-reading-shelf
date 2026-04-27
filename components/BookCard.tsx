'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/models/Book';
import { useWishlist } from '@/hooks/useWishlist';
import { useState, useEffect } from 'react';

interface BookCardProps {
  book: Book;
  onBookClick?: (book: Book) => void;
}

export function BookCard({ book, onBookClick }: BookCardProps) {
  const { isInWishlist, addBook, removeBook } = useWishlist();
  const [isSaved, setIsSaved] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && book) {
      setIsSaved(isInWishlist(book.id));
    }
  }, [isClient, book, isInWishlist]);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaved) {
      removeBook(book.id);
      setIsSaved(false);
    } else {
      addBook(book);
      setIsSaved(true);
    }
  };

  const handleClick = () => {
    if (onBookClick) {
      onBookClick(book);
    }
  };

  if (!book) return null;

  return (
    <div 
      className="group relative bg-white rounded-xl overflow-hidden shadow-md border border-stone-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col cursor-pointer"
      onClick={handleClick}
    >
      <button
        onClick={handleWishlistToggle}
        className={`absolute top-2 right-2 z-10 p-1.5 rounded-full backdrop-blur-sm transition-all duration-200 ${
          isSaved 
            ? 'bg-amber-500 text-white shadow-lg scale-110' 
            : 'bg-white/90 text-stone-500 hover:bg-amber-100 hover:text-amber-600'
        }`}
        aria-label={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <i className={`${isSaved ? 'fas fa-bookmark' : 'far fa-bookmark'} text-xs`}></i>
      </button>

      {/* Fixed image container - smaller and consistent */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden bg-gradient-to-br from-stone-100 to-stone-200">
        <img
          src={book.getCoverUrl()}
          alt={book.title}
          className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = book.fallback;
          }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition duration-200" />
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <h3 className="font-bold text-stone-800 text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
          {book.getDisplayTitle()}
        </h3>
        <div className="flex items-center gap-1 mt-1 text-amber-600">
          <i className="fas fa-user-pen text-xs opacity-80"></i>
          <p className="text-xs font-medium text-stone-500 tracking-wide truncate">{book.author}</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-stone-400 flex items-center gap-1">
            <i className="far fa-calendar-alt text-xs"></i> {book.publicationYear}
          </span>
          {book.isClassic() && (
            <span className="text-xs bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded-full">Classic</span>
          )}
        </div>
      </div>
    </div>
  );
}