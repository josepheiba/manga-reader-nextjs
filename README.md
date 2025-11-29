# Manga Reader - Educational Next.js Project

A modern manga reader application demonstrating full-stack Next.js development with TypeScript, external API integration, and client-side state management. This educational project showcases real-world patterns for building a production-ready web application.

## Key Learning Objectives

This project demonstrates:

### 1. **MangaDex API Integration**
- Fetches real manga data from the [MangaDex API](https://api.mangadex.org/docs/)
- Implements server-side API routes as a proxy to avoid CORS issues
- Handles API responses with proper TypeScript typing
- Transforms external API data structures to match application needs

### 2. **Client-Side State Management (No Database Required)**
- **Favorites system uses browser LocalStorage** - no backend database needed
- Demonstrates persistent client-side data storage
- Shows how to build stateful features without server infrastructure
- Favorites persist across browser sessions automatically

### 3. **Next.js App Router Architecture**
- Server-side rendering (SSR) for optimal performance
- API Routes pattern for backend functionality
- Modern React Server Components
- File-based routing system

### 4. **TypeScript for Type Safety**
- Fully typed application with custom interfaces
- External API type definitions (`mangadx-types.ts`)
- Type-safe API client methods
- Prevents runtime errors with compile-time checks

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **External API**: MangaDex API (free, no authentication required)
- **State Management**: Browser LocalStorage (no database)
- **Deployment**: Vercel-ready

## Architecture & File Structure

```
src/
├── app/                           # Next.js App Router
│   ├── api/                       # Backend API Routes (Proxy Layer)
│   │   ├── manga/
│   │   │   ├── popular/route.ts   # Fetches popular manga from MangaDex
│   │   │   ├── search/route.ts    # Search endpoint
│   │   │   └── [id]/
│   │   │       ├── route.ts       # Get manga details
│   │   │       └── chapters/route.ts  # Get chapters for manga
│   │   └── chapters/
│   │       └── [chapterId]/
│   │           └── images/route.ts    # Get chapter images
│   ├── manga/[id]/                # Dynamic manga detail page
│   │   └── chapter/[chapterId]/   # Manga reader interface
│   ├── favorites/                 # Favorites page (uses LocalStorage)
│   └── page.tsx                   # Homepage
├── components/
│   ├── MangaCard.tsx              # Reusable manga display component
│   └── SearchBar.tsx              # Search input with debouncing
└── lib/
    ├── manga-api.ts               # Client-side API wrapper
    ├── types.ts                   # Application type definitions
    └── mangadex-types.ts          # MangaDex API response types
```

### Why API Routes as a Proxy?

The API routes act as a **backend proxy layer** that:
1. **Solves CORS issues** - Browser can't directly call MangaDex API due to CORS restrictions
2. **Transforms data** - Converts MangaDex API format to simpler application format
3. **Adds flexibility** - Can cache, modify, or combine data before sending to client
4. **Security** - Can add rate limiting or authentication in the future

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm (comes with Node.js)

### Installation & Running

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd manga-reader-nextjs
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

3. **Open browser:** Navigate to [http://localhost:3000](http://localhost:3000)

**No environment variables or API keys needed** - the MangaDex API is free and public!

### Available Commands
- `npm run dev` - Development server with hot reload
- `npm run build` - Production build
- `npm run start` - Start production server (after build)
- `npm run lint` - Check code for errors

## Key Features & Implementation Details

### 1. Favorites System (LocalStorage - No Database)

**Location:** `src/app/favorites/page.tsx`

The favorites feature demonstrates client-side persistence without a database:

```typescript
// Saving a favorite
const favoriteIds = JSON.parse(localStorage.getItem('manga-favorites') || '[]');
favoriteIds.push(mangaId);
localStorage.setItem('manga-favorites', JSON.stringify(favoriteIds));

// Loading favorites
const favoriteIds = JSON.parse(localStorage.getItem('manga-favorites') || '[]');
```

**How it works:**
- Stores manga IDs as JSON array in browser's LocalStorage
- Persists across browser sessions (not deleted on refresh)
- No backend or database required
- Data is user-specific and stored locally on their device

**Educational Value:** Shows how to build stateful features without server infrastructure, perfect for prototypes or client-side apps.

### 2. MangaDex API Proxy Pattern

**Example:** `src/app/api/manga/popular/route.ts`

```typescript
// Server-side API Route
export async function GET() {
  const response = await fetch('https://api.mangadex.org/manga?limit=20...');
  const data = await response.json();
  // Transform and return
  return NextResponse.json(transformedData);
}
```

**Why this pattern:**
- Browser CORS policies prevent direct API calls
- Next.js API routes run on server - no CORS restrictions
- Allows data transformation and simplification
- Can add caching, error handling, rate limiting

### 3. API Endpoints

All endpoints proxy to MangaDex API:

- `GET /api/manga/popular` - Get popular manga (sorted by followers)
- `GET /api/manga/search?q={query}` - Search manga by title
- `GET /api/manga/[id]` - Get specific manga details
- `GET /api/manga/[id]/chapters` - Get chapters for a manga
- `GET /api/chapters/[chapterId]/images` - Get chapter page images

### 4. TypeScript Type Safety

**Two-layer type system:**

1. **MangaDex API types** (`mangadx-types.ts`) - Matches external API structure
2. **Application types** (`types.ts`) - Simplified internal format

```typescript
// External API type (complex)
interface MangaDxManga {
  id: string;
  attributes: { title: { en?: string; ja?: string; /* ... */ }; /* ... */ };
  relationships: MangaDxRelationship[];
}

// Application type (simple)
interface Manga {
  id: string;
  title: string;
  coverImage?: string;
  /* ... */
}
```

This separation makes the codebase easier to maintain and modify.

## Learning Resources

### Concepts Demonstrated

1. **Next.js App Router**
   - File-based routing (`app/manga/[id]/page.tsx`)
   - Server Components vs Client Components
   - API Routes for backend logic

2. **External API Integration**
   - Fetching data from third-party APIs
   - Handling async operations
   - Error handling and loading states

3. **Client-Side State Management**
   - LocalStorage for persistence
   - React hooks (`useState`, `useEffect`)
   - Managing favorites without a database

4. **TypeScript Best Practices**
   - Interface definitions
   - Type transformations
   - Generic types for API responses

5. **Modern React Patterns**
   - Component composition
   - Props and state management
   - Client-side navigation with Next.js Link

## Deployment

**Vercel (Recommended - Zero Configuration)**

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

No environment variables needed!

## Future Enhancements

Potential features to add for learning:
- [ ] Reading history tracking (LocalStorage)
- [ ] Dark mode theme toggle
- [ ] Advanced search filters
- [ ] Reading progress tracking per chapter
- [ ] Export/import favorites feature
