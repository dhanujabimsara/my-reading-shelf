import { useState, useCallback, useMemo } from 'react';
import { BookService } from '@/lib/services/BookService';
import { Book } from '@/lib/models/Book';

const bookService = BookService.getInstance();

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('');

  const searchResults: Book[] = useMemo(() => {
    let results = bookService.searchBooks(searchQuery);
    
    if (selectedGenre && selectedGenre !== 'All') {
      results = results.filter((book: Book) => book.genre === selectedGenre);
    }
    
    return results;
  }, [searchQuery, selectedGenre]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleGenreFilter = useCallback((genre: string) => {
    setSelectedGenre(genre);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSelectedGenre('');
  }, []);

  const getAllGenres = useCallback((): string[] => {
    const genres = new Set(bookService.getAllBooks().map((book: Book) => book.genre));
    return ['All', ...Array.from(genres)];
  }, []);

  return {
    searchQuery,
    searchResults,
    selectedGenre,
    handleSearch,
    handleGenreFilter,
    clearSearch,
    getAllGenres,
  };
}