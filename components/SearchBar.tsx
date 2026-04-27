'use client';

import { useSearch } from '@/hooks/useSearch';

export function SearchBar() {
  const { searchQuery, handleSearch, clearSearch, searchResults, getAllGenres, selectedGenre, handleGenreFilter } = useSearch();

  return (
    <div className="max-w-2xl mx-auto w-full mb-8">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <i className="fas fa-search text-stone-400 group-focus-within:text-indigo-500 transition-colors"></i>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by book title or author..."
          className="w-full pl-12 pr-24 py-4 rounded-2xl border border-stone-200 bg-white/80 backdrop-blur-sm shadow-sm text-stone-700 placeholder-stone-400 focus:bg-white transition-all duration-200 text-base md:text-lg font-medium focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none"
        />
        {searchQuery && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            <button
              onClick={clearSearch}
              className="text-stone-400 hover:text-stone-600 p-2 rounded-full transition"
              aria-label="Clear search"
            >
              <i className="fas fa-times-circle text-lg"></i>
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <i className="fas fa-filter text-xs text-stone-400"></i>
          <select
            value={selectedGenre}
            onChange={(e) => handleGenreFilter(e.target.value)}
            className="text-xs bg-white/80 border border-stone-200 rounded-full px-3 py-1.5 text-stone-600 focus:outline-none focus:ring-2 focus:ring-amber-200"
          >
            {getAllGenres().map((genre: string) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
        <p className="text-xs text-stone-400">
          <i className="fas fa-lightbulb mr-1"></i> {searchResults.length} books found
        </p>
      </div>
    </div>
  );
}