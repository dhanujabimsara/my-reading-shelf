// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { WishlistButton } from './WishlistButton';
import { useState } from 'react';
import { WishlistSidebar } from './WishlistSidebar';

export function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <i className="fas fa-book-open text-amber-600 text-xl group-hover:scale-110 transition"></i>
              <span className="font-bold text-xl bg-gradient-to-r from-stone-800 to-stone-600 bg-clip-text text-transparent">
                Reading Shelf
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="/wishlist"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-stone-600 hover:bg-stone-100 transition text-sm"
              >
                <i className="fas fa-list"></i>
                <span>My Wishlist</span>
              </Link>
              <WishlistButton onClick={() => setIsSidebarOpen(true)} />
            </div>
          </div>
        </div>
      </nav>
      <WishlistSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}