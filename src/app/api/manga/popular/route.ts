import { NextResponse } from 'next/server';
import { Manga } from '@/lib/types';
import { MangaDxResponse, MangaDxManga, MangaDxRelationship, MangaDxTag } from '@/lib/mangadx-types';

export async function GET() {
  try {
    // MangaDex API popular manga endpoint
    const response = await fetch(
      'https://api.mangadex.org/manga?limit=20&order[followedCount]=desc&includes[]=cover_art',
      {
        headers: {
          'User-Agent': 'MangaReader/1.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from MangaDex API');
    }

    const data: MangaDxResponse<MangaDxManga> = await response.json();
    
    // Transform MangaDx data to our format
    const mangaList: Manga[] = data.data.map((item: MangaDxManga) => {
      const attributes = item.attributes;
      const coverArt = item.relationships?.find((rel: MangaDxRelationship) => rel.type === 'cover_art');
      
      return {
        id: item.id,
        title: attributes.title.en || attributes.title.ja || Object.values(attributes.title)[0] || 'Unknown Title',
        author: item.relationships?.find((rel: MangaDxRelationship) => rel.type === 'author')?.attributes?.name,
        description: attributes.description?.en || attributes.description?.ja || Object.values(attributes.description || {})[0],
        coverImage: coverArt ? `https://uploads.mangadex.org/covers/${item.id}/${coverArt.attributes?.fileName}` : undefined,
        genres: attributes.tags?.filter((tag: MangaDxTag) => tag.attributes.group === 'genre').map((tag: MangaDxTag) => tag.attributes.name.en) || [],
        status: attributes.status as 'ongoing' | 'completed' | 'hiatus',
        lastUpdated: attributes.updatedAt,
      };
    });

    return NextResponse.json(mangaList);
  } catch (error) {
    console.error('Popular manga API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch popular manga' },
      { status: 500 }
    );
  }
}