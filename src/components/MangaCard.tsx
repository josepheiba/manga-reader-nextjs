'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Manga } from '@/lib/types';

interface MangaCardProps {
  manga: Manga;
  showDescription?: boolean;
}

export default function MangaCard({ manga, showDescription = false }: MangaCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  return (
    <Link href={`/manga/${manga.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-200 group-hover:scale-105 group-hover:shadow-lg">
        <div className="relative aspect-[3/4] bg-gray-200">
          {manga.coverImage && !imageError ? (
            <>
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              )}
              <Image
                src={manga.coverImage}
                alt={manga.title}
                fill
                className={`object-cover transition-opacity duration-300 ${
                  imageLoading ? 'opacity-0' : 'opacity-100'
                }`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                onLoad={() => setImageLoading(false)}
                onError={() => {
                  setImageError(true);
                  setImageLoading(false);
                }}
                priority={false}
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <div className="text-center">
                <div className="text-2xl mb-2">📚</div>
                <span className="text-sm">No Image</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
            {manga.title}
          </h3>
          
          {manga.author && (
            <p className="text-sm text-gray-600 mb-2">
              by {manga.author}
            </p>
          )}
          
          {showDescription && manga.description && (
            <p className="text-sm text-gray-700 line-clamp-3 mb-3">
              {manga.description}
            </p>
          )}
          
          {manga.genres && manga.genres.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {manga.genres.slice(0, 3).map((genre) => (
                <span
                  key={genre}
                  className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            {manga.status && (
              <span className={`capitalize ${
                manga.status === 'completed' ? 'text-green-600' :
                manga.status === 'ongoing' ? 'text-blue-600' :
                'text-yellow-600'
              }`}>
                {manga.status}
              </span>
            )}
            
            {manga.totalChapters && (
              <span>{manga.totalChapters} chapters</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}