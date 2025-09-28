import { NextRequest, NextResponse } from 'next/server';
import { Chapter } from '@/lib/types';
import { MangaDxResponse, MangaDxChapter } from '@/lib/mangadx-types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // MangaDx API chapters endpoint
    const response = await fetch(
      `https://api.mangadex.org/manga/${id}/feed?limit=100&order[chapter]=desc&translatedLanguage[]=en`,
      {
        headers: {
          'User-Agent': 'MangaReader/1.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from MangaDx API');
    }

    const data: MangaDxResponse<MangaDxChapter> = await response.json();
    
    // Transform MangaDx data to our format
    const chapters: Chapter[] = data.data.map((item: MangaDxChapter) => {
      const attributes = item.attributes;
      
      return {
        id: item.id,
        mangaId: id,
        number: parseFloat(attributes.chapter || '0'),
        title: attributes.title || undefined,
        pages: [], // We'll populate this when loading individual chapters
        publishedAt: attributes.publishAt,
      };
    });

    // Sort by chapter number
    chapters.sort((a, b) => a.number - b.number);

    return NextResponse.json(chapters);
  } catch (error) {
    console.error('Chapters API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chapters' },
      { status: 500 }
    );
  }
}