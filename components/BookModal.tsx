'use client';

import { Book } from '@/lib/models/Book';
import Image from 'next/image';
import { useWishlist } from '@/hooks/useWishlist';
import { useEffect, useState } from 'react';

interface BookModalProps {
  book: Book | null;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  const { isInWishlist, addBook, removeBook } = useWishlist();
  const [isSaved, setIsSaved] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (isClient && book) {
      setIsSaved(isInWishlist(book.id));
    }
  }, [isClient, book, isInWishlist]);

  if (!book) return null;

  const handleWishlistToggle = () => {
    if (isSaved) {
      removeBook(book.id);
      setIsSaved(false);
    } else {
      addBook(book);
      setIsSaved(true);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-6">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="text-stone-400 hover:text-stone-600 text-xl leading-none"
            >
              &times;
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            {/* Smaller modal image */}
            <div className="flex-shrink-0 w-32 sm:w-40 mx-auto sm:mx-0">
              <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden shadow-md">
                <img
                  src={book.getCoverUrl()}
                  alt={book.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = book.fallback;
                  }}
                />
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-800">{book.title}</h2>
                <p className="text-amber-600 font-medium text-sm mt-1">{book.getAuthorFull()}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-stone-100 px-2 py-0.5 rounded-full text-xs">
                  📅 {book.publicationYear}
                </span>
                <span className="bg-stone-100 px-2 py-0.5 rounded-full text-xs">
                  🏷️ {book.genre}
                </span>
                {book.isClassic() && (
                  <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-xs">
                    📚 Classic ({book.getBookAge()} years)
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-stone-700 text-sm mb-1">Description</h3>
                <p className="text-stone-600 text-sm leading-relaxed line-clamp-4">{book.description}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleWishlistToggle}
                  className={`px-4 py-2 rounded-full font-medium transition flex items-center gap-2 text-sm ${
                    isSaved
                      ? 'bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-200'
                      : 'bg-amber-600 hover:bg-amber-700 text-white shadow-md'
                  }`}
                >
                  <i className={`${isSaved ? 'fas fa-check' : 'far fa-bookmark'} text-xs`}></i>
                  {isSaved ? 'Saved' : 'Want to Read'}
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-stone-300 rounded-full hover:border-amber-400 transition text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}