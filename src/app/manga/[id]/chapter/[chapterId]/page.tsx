'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Chapter, ChapterImages } from '@/lib/types';
import { MangaAPI } from '@/lib/manga-api';

export default function ChapterReaderPage() {
  const params = useParams();
  const router = useRouter();
  const mangaId = params.id as string;
  const chapterId = params.chapterId as string;
  
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [chapterImages, setChapterImages] = useState<ChapterImages | null>(null);
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadChapterData = async () => {
      try {
        // Load all chapters to get navigation context
        const chaptersData = await MangaAPI.getMangaChapters(mangaId);
        setAllChapters(chaptersData);
        
        // Find current chapter
        const currentChapter = chaptersData.find(ch => ch.id === chapterId);
        if (currentChapter) {
          setChapter(currentChapter);
        }
        
        // Load chapter images
        const imagesData = await MangaAPI.getChapterImages(chapterId);
        if (imagesData) {
          setChapterImages(imagesData);
        } else {
          setError('Chapter images not found');
        }
      } catch (err) {
        setError('Failed to load chapter');
        console.error('Error loading chapter:', err);
      } finally {
        setLoading(false);
      }
    };

    if (mangaId && chapterId) {
      loadChapterData();
    }
  }, [mangaId, chapterId]);

  const handleImageError = (pageIndex: number) => {
    setImageError(prev => new Set([...prev, pageIndex]));
  };

  const goToPage = useCallback((pageNumber: number) => {
    if (chapterImages && pageNumber >= 1 && pageNumber <= chapterImages.pages.length) {
      setCurrentPage(pageNumber);
      // Scroll to top when changing pages
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [chapterImages]);

  const goToPrevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (chapterImages && currentPage < chapterImages.pages.length) {
      goToPage(currentPage + 1);
    }
  };

  const getCurrentChapterIndex = () => {
    return allChapters.findIndex(ch => ch.id === chapterId);
  };

  const getPrevChapter = () => {
    const currentIndex = getCurrentChapterIndex();
    return currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  };

  const getNextChapter = () => {
    const currentIndex = getCurrentChapterIndex();
    return currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          if (currentPage > 1) {
            goToPage(currentPage - 1);
          }
          break;
        case 'ArrowRight':
          if (chapterImages && currentPage < chapterImages.pages.length) {
            goToPage(currentPage + 1);
          }
          break;
        case 'Escape':
          router.push(`/manga/${mangaId}`);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, chapterImages, mangaId, router, goToPage]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading chapter...</p>
        </div>
      </div>
    );
  }

  if (error || !chapter || !chapterImages) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">
            {error || 'Chapter not found'}
          </h1>
          <Link
            href={`/manga/${mangaId}`}
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            ← Back to Manga
          </Link>
        </div>
      </div>
    );
  }

  const currentImage = chapterImages.pages[currentPage - 1];
  const totalPages = chapterImages.pages.length;
  const prevChapter = getPrevChapter();
  const nextChapter = getNextChapter();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link 
                href={`/manga/${mangaId}`}
                className="text-blue-400 hover:text-blue-300"
              >
                ← Back
              </Link>
              <div>
                <h1 className="text-lg font-medium">
                  Chapter {chapter.number}
                  {chapter.title && `: ${chapter.title}`}
                </h1>
                <p className="text-sm text-gray-400">
                  Page {currentPage} of {totalPages}
                </p>
              </div>
            </div>
            
            {/* Page Navigation */}
            <div className="flex items-center space-x-2">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 rounded"
              >
                ← Prev
              </button>
              <span className="text-sm px-2">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 rounded"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Current Page Image */}
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)] p-4">
          {currentImage && !imageError.has(currentPage - 1) ? (
            <div className="relative max-w-full max-h-[calc(100vh-8rem)]">
              <Image
                src={currentImage}
                alt={`Page ${currentPage}`}
                width={800}
                height={1200}
                className="max-w-full max-h-full object-contain"
                onError={() => handleImageError(currentPage - 1)}
                priority
              />
            </div>
          ) : (
            <div className="flex items-center justify-center h-96 bg-gray-800 rounded-lg">
              <div className="text-center text-gray-400">
                <div className="text-4xl mb-2">📄</div>
                <span>Unable to load page {currentPage}</span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-900 bg-opacity-90 rounded-lg p-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:text-gray-400 rounded font-medium"
            >
              ← Previous
            </button>
            
            <select
              value={currentPage}
              onChange={(e) => goToPage(parseInt(e.target.value))}
              className="px-3 py-2 bg-gray-700 text-white rounded"
            >
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <option key={page} value={page}>
                  Page {page}
                </option>
              ))}
            </select>
            
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:text-gray-400 rounded font-medium"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Chapter Navigation */}
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {prevChapter && (
            <Link
              href={`/manga/${mangaId}/chapter/${prevChapter.id}`}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm"
            >
              ← Ch. {prevChapter.number}
            </Link>
          )}
          {nextChapter && (
            <Link
              href={`/manga/${mangaId}/chapter/${nextChapter.id}`}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm"
            >
              Ch. {nextChapter.number} →
            </Link>
          )}
        </div>
      </main>

      {/* Instructions */}
      <div className="fixed top-20 right-4 bg-gray-900 bg-opacity-90 rounded-lg p-3 text-sm text-gray-300">
        <p>Use ← → arrow keys to navigate</p>
        <p>Press ESC to go back</p>
      </div>
    </div>
  );
}