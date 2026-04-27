'use client';

import { Navbar } from '@/components/Navbar';
import { SearchBar } from '@/components/SearchBar';
import { BookGrid } from '@/components/BookGrid';
import { useSearch } from '@/hooks/useSearch';

export default function HomePage() {
  const { searchResults } = useSearch();

  return (
    <main className="min-h-screen bg-linear-to-br from-stone-50 to-amber-50/30">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-sm border border-amber-200/50 mb-5">
            <i className="fas fa-book-open text-amber-600 text-sm"></i>
            <span className="text-xs font-medium text-stone-600 tracking-wide">curated reading list</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-linear-to-r from-stone-800 via-stone-700 to-amber-800 bg-clip-text text-transparent mb-4">
            Discover Your Next Chapter
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-base md:text-lg">
            Search by title or author, save books you want to read, and build your personal wishlist.
          </p>
        </header>

        <SearchBar />
        <BookGrid books={searchResults} />

        <footer className="mt-20 text-center border-t border-stone-200/60 pt-8 pb-6 text-stone-400 text-sm">
          <div className="flex justify-center gap-5 mb-3">
            <i className="fas fa-bookmark text-amber-400/70"></i>
            <i className="fas fa-feather-alt text-stone-400/70"></i>
            <i className="fas fa-shelf text-amber-500/60"></i>
          </div>
          <p>📚 Reading Shelf — your personal library explorer.</p>
        </footer>
      </div>
    </main>
  );
}