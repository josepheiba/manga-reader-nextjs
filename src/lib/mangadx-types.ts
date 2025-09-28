// MangaDx API Types
export interface MangaDxResponse<T> {
  result: string;
  response: string;
  data: T[];
  limit: number;
  offset: number;
  total: number;
}

export interface MangaDxManga {
  id: string;
  type: 'manga';
  attributes: {
    title: Record<string, string>;
    description: Record<string, string>;
    status: 'ongoing' | 'completed' | 'hiatus' | 'cancelled';
    tags: MangaDxTag[];
    updatedAt: string;
    createdAt: string;
  };
  relationships: MangaDxRelationship[];
}

export interface MangaDxTag {
  id: string;
  type: 'tag';
  attributes: {
    name: Record<string, string>;
    group: string;
  };
}

export interface MangaDxRelationship {
  id: string;
  type: 'author' | 'artist' | 'cover_art';
  attributes?: {
    name?: string;
    fileName?: string;
  };
}

export interface MangaDxChapter {
  id: string;
  type: 'chapter';
  attributes: {
    title?: string;
    chapter?: string;
    pages: number;
    publishAt: string;
    readableAt: string;
    createdAt: string;
    updatedAt: string;
  };
  relationships: MangaDxRelationship[];
}