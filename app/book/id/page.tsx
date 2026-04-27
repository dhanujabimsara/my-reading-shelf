import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { BookService } from '@/lib/services/BookService';
import { WishlistButton } from '@/components/WishlistButton';

interface BookPageProps {
  params: {
    id: string;
  };
}

const bookService = BookService.getInstance();

export default async function BookPage({ params }: BookPageProps) {
  const bookId = parseInt(params.id, 10);
  const book = bookService.getBookById(bookId);

  if (!book) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-stone-50 to-amber-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 hover:bg-white rounded-full text-stone-600 hover:text-stone-900 transition-all shadow-sm border border-stone-200 group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Search
          </Link>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-stone-100">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
            <div className="flex justify-center md:justify-start">
              <div className="relative w-64 md:w-80 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={book.getCoverUrl()}
                  alt={`Cover of ${book.title}`}
                  width={320}
                  height={480}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full text-amber-700 text-xs font-medium mb-3">
                  <i className="fas fa-book-open text-xs"></i>
                  <span>Book Details</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-stone-800 mb-2">{book.title}</h1>
                <p className="text-lg text-stone-500 flex items-center gap-2">
                  <i className="fas fa-user-pen text-amber-500"></i>
                  {book.author}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100">
                <div>
                  <p className="text-xs text-stone-400 uppercase tracking-wide">Publication Year</p>
                  <p className="text-lg font-semibold text-stone-700">{book.publicationYear}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-400 uppercase tracking-wide">Genre</p>
                  <p className="text-lg font-semibold text-stone-700">{book.genre}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-stone-400 uppercase tracking-wide mb-2">Description</p>
                <p className="text-stone-600 leading-relaxed">{book.description}</p>
              </div>

              <div className="pt-4">
                <WishlistButton book={book} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}