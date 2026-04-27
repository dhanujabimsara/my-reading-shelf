'use client';

import { Book } from '@/lib/models/Book';
import { BookCard } from './BookCard';
import { BookModal } from './BookModal';
import { useState } from 'react';

interface BookGridProps {
  books: Book[];
  title?: string;
}

export function BookGrid({ books, title }: BookGridProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-4 rounded-2xl bg-white/40 backdrop-blur-sm border border-dashed border-stone-200">
        <i className="fas fa-book-open text-4xl text-stone-300 mb-3"></i>
        <h3 className="text-lg font-semibold text-stone-600">No books found</h3>
        <p className="text-stone-400 text-sm max-w-sm mt-1">Try adjusting your search or browse our collection ✨</p>
      </div>
    );
  }

  return (
    <>
      {title && (
        <div className="mb-4">
          <h2 className="text-xl font-bold text-stone-800">{title}</h2>
          <p className="text-stone-500 text-sm mt-1">{books.length} books available</p>
        </div>
      )}
      
      {/* Responsive grid with smaller card sizes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 auto-rows-fr">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onBookClick={setSelectedBook} />
        ))}
      </div>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}