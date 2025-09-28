'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MangaAPI } from '@/lib/manga-api';
import { Manga } from '@/lib/types';
import MangaCard from '@/components/MangaCard';
import SearchBar from '@/components/SearchBar';

export default function Home() {
  const [popularManga, setPopularManga] = useState<Manga[]>([]);
  const [searchResults, setSearchResults] = useState<Manga[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPopularManga();
  }, []);

  const loadPopularManga = async () => {
    try {
      const manga = await MangaAPI.getPopularManga();
      setPopularManga(manga);
    } catch (error) {
      console.error('Failed to load popular manga:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setSearchQuery(query);
    try {
      const results = await MangaAPI.searchManga(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const displayedManga = searchQuery ? searchResults : popularManga;
  const title = searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Manga';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">
              Manga Reader
            </h1>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link>
              <Link href="/favorites" className="text-gray-500 hover:text-gray-900">Favorites</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} isLoading={isSearching} />
          {searchQuery && (
            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={clearSearch}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                ← Back to Popular Manga
              </button>
              <p className="text-gray-600 text-sm">
                {searchResults.length} results found
              </p>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">{title}</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-300 rounded-lg aspect-[3/4] mb-3"></div>
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : displayedManga.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {displayedManga.map((manga) => (
                <MangaCard key={manga.id} manga={manga} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                {searchQuery ? 'No manga found for your search.' : 'No manga available.'}
              </p>
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
