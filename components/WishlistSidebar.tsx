// components/WishlistSidebar.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from '@/hooks/useWishlist';

interface WishlistSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WishlistSidebar({ isOpen, onClose }: WishlistSidebarProps) {
  const { wishlist, removeBook, size } = useWishlist();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 transition-opacity" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-stone-200 bg-gradient-to-r from-amber-50 to-stone-50">
          <div className="flex items-center gap-2">
            <i className="fas fa-bookmark text-amber-600 text-xl"></i>
            <h2 className="text-lg font-bold text-stone-800">Want to Read</h2>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{size}</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-200 transition">
            <i className="fas fa-times text-stone-500"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scroll">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <i className="fas fa-book-open text-5xl text-stone-300 mb-4"></i>
              <p className="text-stone-400">Your wishlist is empty</p>
              <p className="text-stone-300 text-sm mt-1">Click the bookmark button on any book to add it here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {wishlist.map((book) => (
                <div key={book.id} className="flex gap-3 p-3 bg-stone-50 rounded-xl hover:shadow-md transition group">
                  <Link href={`/book/${book.id}`} onClick={onClose} className="flex-shrink-0">
                    <div className="relative w-16 h-24 rounded-md overflow-hidden bg-stone-200">
                      <Image
                        src={book.getCoverUrl()}
                        alt={book.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/book/${book.id}`} onClick={onClose}>
                      <h3 className="font-semibold text-stone-800 text-sm line-clamp-2 hover:text-amber-600 transition">
                        {book.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-stone-400 mt-1">{book.author}</p>
                    <button
                      onClick={() => removeBook(book.id)}
                      className="text-xs text-red-400 hover:text-red-600 mt-2 transition flex items-center gap-1"
                    >
                      <i className="fas fa-trash-alt text-xs"></i> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-stone-200 bg-stone-50">
          <Link
            href="/wishlist"
            onClick={onClose}
            className="block w-full text-center py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-medium transition shadow-sm"
          >
            View Full Wishlist Page
          </Link>
        </div>
      </div>
    </>
  );
}