'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Manga, Chapter } from '@/lib/types';
import { MangaAPI } from '@/lib/manga-api';

export default function MangaDetailPage() {
  const params = useParams();
  const mangaId = params.id as string;
  
  const [manga, setManga] = useState<Manga | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [chaptersLoading, setChaptersLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const loadMangaDetails = async () => {
      try {
        const mangaData = await MangaAPI.getManga(mangaId);
        if (mangaData) {
          setManga(mangaData);
        } else {
          setError('Manga not found');
        }
      } catch (err) {
        setError('Failed to load manga details');
        console.error('Error loading manga:', err);
      } finally {
        setLoading(false);
      }
    };

    const loadChapters = async () => {
      try {
        const chaptersData = await MangaAPI.getMangaChapters(mangaId);
        setChapters(chaptersData);
      } catch (err) {
        console.error('Error loading chapters:', err);
      } finally {
        setChaptersLoading(false);
      }
    };

    if (mangaId) {
      loadMangaDetails();
      loadChapters();
    }
  }, [mangaId]);

  const toggleFavorite = () => {
    if (!manga) return;
    
    const favorites = JSON.parse(localStorage.getItem('manga-favorites') || '[]');
    const isFavorite = favorites.includes(manga.id);
    
    if (isFavorite) {
      const newFavorites = favorites.filter((id: string) => id !== manga.id);
      localStorage.setItem('manga-favorites', JSON.stringify(newFavorites));
    } else {
      favorites.push(manga.id);
      localStorage.setItem('manga-favorites', JSON.stringify(favorites));
    }
    
    // Force re-render
    setManga({ ...manga });
  };

  const isFavorite = manga ? JSON.parse(localStorage.getItem('manga-favorites') || '[]').includes(manga.id) : false;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="w-full lg:w-80">
                <div className="bg-gray-300 rounded-lg aspect-[3/4]"></div>
              </div>
              <div className="flex-1">
                <div className="h-8 bg-gray-300 rounded mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
                <div className="h-32 bg-gray-300 rounded mb-4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !manga) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Manga not found'}
          </h1>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-blue-600 hover:text-blue-800 mr-4">
                ← Back
              </Link>
              <h1 className="text-xl font-bold text-gray-900 truncate">
                {manga.title}
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link>
              <Link href="/favorites" className="text-gray-500 hover:text-gray-900">Favorites</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Manga Details */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="flex flex-col lg:flex-row gap-8 p-6">
            {/* Cover Image */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <div className="relative aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden">
                {manga.coverImage && !imageError ? (
                  <Image
                    src={manga.coverImage}
                    alt={manga.title}
                    fill
                    className="object-cover"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <div className="text-center">
                      <div className="text-4xl mb-2">📚</div>
                      <span className="text-sm">No Image</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Action Buttons */}
              <div className="mt-4 space-y-2">
                <button
                  onClick={toggleFavorite}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                    isFavorite
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                </button>
              </div>
            </div>

            {/* Manga Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{manga.title}</h1>
              
              {manga.author && (
                <p className="text-lg text-gray-600 mb-4">
                  <span className="font-medium">Author:</span> {manga.author}
                </p>
              )}

              {manga.status && (
                <p className="text-lg text-gray-600 mb-4">
                  <span className="font-medium">Status:</span>{' '}
                  <span className={`capitalize ${
                    manga.status === 'completed' ? 'text-green-600' :
                    manga.status === 'ongoing' ? 'text-blue-600' :
                    'text-yellow-600'
                  }`}>
                    {manga.status}
                  </span>
                </p>
              )}

              {manga.genres && manga.genres.length > 0 && (
                <div className="mb-4">
                  <span className="font-medium text-gray-700">Genres:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {manga.genres.map((genre) => (
                      <span
                        key={genre}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {manga.description && (
                <div className="mb-6">
                  <h3 className="font-medium text-gray-700 mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{manga.description}</p>
                </div>
              )}

              {manga.totalChapters && (
                <p className="text-gray-600">
                  <span className="font-medium">Total Chapters:</span> {manga.totalChapters}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Chapters List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Chapters</h2>
          </div>
          
          {chaptersLoading ? (
            <div className="p-6">
              <div className="animate-pulse space-y-3">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div key={index} className="h-12 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          ) : chapters.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {chapters.map((chapter) => (
                <Link
                  key={chapter.id}
                  href={`/manga/${mangaId}/chapter/${chapter.id}`}
                  className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">
                        Chapter {chapter.number}
                        {chapter.title && `: ${chapter.title}`}
                      </h3>
                      {chapter.publishedAt && (
                        <p className="text-sm text-gray-500">
                          {new Date(chapter.publishedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="text-blue-600">→</div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <p>No chapters available yet.</p>
              <p className="text-sm mt-2">Check back later for updates!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}