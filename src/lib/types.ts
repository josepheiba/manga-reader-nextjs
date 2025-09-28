export interface Manga {
  id: string;
  title: string;
  author?: string;
  description?: string;
  coverImage?: string;
  genres?: string[];
  status?: 'ongoing' | 'completed' | 'hiatus';
  totalChapters?: number;
  lastUpdated?: string;
}

export interface Chapter {
  id: string;
  mangaId: string;
  number: number;
  title?: string;
  pages: Page[];
  publishedAt?: string;
}

export interface Page {
  id: string;
  chapterId: string;
  pageNumber: number;
  imageUrl: string;
  width?: number;
  height?: number;
}

export interface ChapterImages {
  id: string;
  hash: string;
  pages: string[];
  baseUrl: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  favorites: string[]; // Array of manga IDs
}

export interface ReadingProgress {
  mangaId: string;
  currentChapter: number;
  currentPage: number;
  lastRead: string;
}