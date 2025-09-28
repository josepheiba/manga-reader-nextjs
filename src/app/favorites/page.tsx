'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Manga } from '@/lib/types';
import { MangaAPI } from '@/lib/manga-api';
import MangaCard from '@/components/MangaCard';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const favoriteIds = JSON.parse(localStorage.getItem('manga-favorites') || '[]');
      
      if (favoriteIds.length === 0) {
        setLoading(false);
        return;
      }

      // Load details for each favorite manga
      const favoritePromises = favoriteIds.map((id: string) => MangaAPI.getManga(id));
      const favoriteResults = await Promise.all(favoritePromises);
      
      // Filter out any null results (manga that couldn't be loaded)
      const validFavorites = favoriteResults.filter((manga): manga is Manga => manga !== null);
      
      setFavorites(validFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearAllFavorites = () => {
    if (window.confirm('Are you sure you want to remove all favorites?')) {
      localStorage.setItem('manga-favorites', '[]');
      setFavorites([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-blue-600 hover:text-blue-800 mr-4">
                ← Back to Home
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">
                My Favorites
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link>
              <Link href="/favorites" className="text-blue-600">Favorites</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}
          </h2>
          
          {favorites.length > 0 && (
            <button
              onClick={clearAllFavorites}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              Clear All
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-300 rounded-lg aspect-[3/4] mb-3"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {favorites.map((manga) => (
              <MangaCard key={manga.id} manga={manga} showDescription={false} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💔</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No favorites yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start browsing manga and add some to your favorites!
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Browse Manga
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}