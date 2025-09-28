import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ chapterId: string }> }
) {
  try {
    const { chapterId } = await params;
    
    if (!chapterId) {
      return NextResponse.json({ error: 'Chapter ID is required' }, { status: 400 });
    }

    // Get the server URL and chapter data for images directly from at-home server
    const serverResponse = await fetch(`https://api.mangadex.org/at-home/server/${chapterId}`);
    
    if (!serverResponse.ok) {
      return NextResponse.json({ error: 'Chapter not found or image server not available' }, { status: 404 });
    }

    const serverData = await serverResponse.json();
    
    if (serverData.result !== 'ok') {
      return NextResponse.json({ error: 'Failed to get chapter data' }, { status: 404 });
    }

    const { baseUrl, chapter } = serverData;
    const { hash, data } = chapter;

    if (!hash || !data || data.length === 0) {
      return NextResponse.json({ error: 'No images found for this chapter' }, { status: 404 });
    }

    // Build full image URLs
    const pages = data.map((filename: string) => 
      `${baseUrl}/data/${hash}/${filename}`
    );

    return NextResponse.json({
      id: chapterId,
      hash,
      pages,
      baseUrl
    });

  } catch (error) {
    console.error('Error fetching chapter images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chapter images' },
      { status: 500 }
    );
  }
}