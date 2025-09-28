import { Manga, Chapter, ChapterImages } from './types';

export class MangaAPI {
  static async searchManga(query: string): Promise<Manga[]> {
    try {
      const response = await fetch(`/api/manga/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Failed to search manga');
      return response.json();
    } catch (error) {
      console.error('Search manga error:', error);
      return [];
    }
  }

  static async getManga(id: string): Promise<Manga | null> {
    try {
      const response = await fetch(`/api/manga/${id}`);
      if (!response.ok) throw new Error('Failed to get manga');
      return response.json();
    } catch (error) {
      console.error('Get manga error:', error);
      return null;
    }
  }

  static async getMangaChapters(mangaId: string): Promise<Chapter[]> {
    try {
      const response = await fetch(`/api/manga/${mangaId}/chapters`);
      if (!response.ok) throw new Error('Failed to get chapters');
      return response.json();
    } catch (error) {
      console.error('Get chapters error:', error);
      return [];
    }
  }

  static async getChapter(chapterId: string): Promise<Chapter | null> {
    try {
      const response = await fetch(`/api/chapters/${chapterId}`);
      if (!response.ok) throw new Error('Failed to get chapter');
      return response.json();
    } catch (error) {
      console.error('Get chapter error:', error);
      return null;
    }
  }

  static async getPopularManga(): Promise<Manga[]> {
    try {
      const response = await fetch('/api/manga/popular');
      if (!response.ok) throw new Error('Failed to get popular manga');
      return response.json();
    } catch (error) {
      console.error('Get popular manga error:', error);
      return [];
    }
  }

  static async getRecentManga(): Promise<Manga[]> {
    try {
      const response = await fetch('/api/manga/recent');
      if (!response.ok) throw new Error('Failed to get recent manga');
      return response.json();
    } catch (error) {
      console.error('Get recent manga error:', error);
      return [];
    }
  }

  static async getChapterImages(chapterId: string): Promise<ChapterImages | null> {
    try {
      const response = await fetch(`/api/chapters/${chapterId}/images`);
      if (!response.ok) throw new Error('Failed to get chapter images');
      return response.json();
    } catch (error) {
      console.error('Get chapter images error:', error);
      return null;
    }
  }
}