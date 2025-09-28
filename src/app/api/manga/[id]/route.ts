import { NextRequest, NextResponse } from 'next/server';
import { Manga } from '@/lib/types';
import { MangaDxManga, MangaDxRelationship, MangaDxTag } from '@/lib/mangadx-types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // MangaDx API individual manga endpoint
    const response = await fetch(
      `https://api.mangadex.org/manga/${id}?includes[]=cover_art&includes[]=author`,
      {
        headers: {
          'User-Agent': 'MangaReader/1.0',
        },
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: 'Manga not found' }, { status: 404 });
      }
      throw new Error('Failed to fetch from MangaDx API');
    }

    const data: { data: MangaDxManga } = await response.json();
    const item = data.data;
    
    // Transform MangaDx data to our format
    const attributes = item.attributes;
    const coverArt = item.relationships?.find((rel: MangaDxRelationship) => rel.type === 'cover_art');
    const author = item.relationships?.find((rel: MangaDxRelationship) => rel.type === 'author');
    
    const manga: Manga = {
      id: item.id,
      title: attributes.title.en || attributes.title.ja || Object.values(attributes.title)[0] || 'Unknown Title',
      author: author?.attributes?.name,
      description: attributes.description?.en || attributes.description?.ja || Object.values(attributes.description || {})[0],
      coverImage: coverArt ? `https://uploads.mangadex.org/covers/${item.id}/${coverArt.attributes?.fileName}` : undefined,
      genres: attributes.tags?.filter((tag: MangaDxTag) => tag.attributes.group === 'genre').map((tag: MangaDxTag) => tag.attributes.name.en) || [],
      status: attributes.status as 'ongoing' | 'completed' | 'hiatus',
      lastUpdated: attributes.updatedAt,
    };

    return NextResponse.json(manga);
  } catch (error) {
    console.error('Manga details API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch manga details' },
      { status: 500 }
    );
  }
}