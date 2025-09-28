# Manga Reader Next.js Application

A modern manga reader application built with Next.js, TypeScript, and Tailwind CSS. This application provides a seamless manga reading experience with search functionality, responsive design, and server-side rendering for optimal performance.

## Features

- 🔍 **Search Functionality** - Search for manga titles with real-time results
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices  
- ⚡ **Server-Side Rendering** - Fast loading and SEO optimization with Next.js
- 🎨 **Modern UI** - Clean and intuitive interface built with Tailwind CSS
- 🔒 **Type Safety** - Full TypeScript support for better developer experience
- 🌐 **API Integration** - Seamless manga data integration with MangaDx API
- ⭐ **Favorites System** - Save and organize your favorite manga (coming soon)

## Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **API**: Next.js API Routes with MangaDx integration
- **Linting**: ESLint with Next.js configuration

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   └── manga/         # Manga-related API endpoints
│   ├── manga/             # Manga detail pages
│   ├── favorites/         # User favorites page
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Homepage
├── components/            # Reusable React components
│   ├── MangaCard.tsx      # Manga display card
│   └── SearchBar.tsx      # Search input component
└── lib/                   # Utility functions and types
    ├── types.ts           # TypeScript type definitions
    ├── manga-api.ts       # API client functions
    └── mangadx-types.ts   # MangaDx API type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd manga_reader
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production  
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint code linting

## API Routes

The application includes the following API endpoints:

- `GET /api/manga/search?q={query}` - Search for manga by title
- `GET /api/manga/popular` - Get popular manga titles
- `GET /api/manga/{id}` - Get specific manga details (coming soon)
- `GET /api/manga/{id}/chapters` - Get manga chapters (coming soon)

## Key Features Implementation

### Search Functionality
- Real-time search with debouncing
- Results displayed in responsive grid layout
- Search state management with loading indicators

### Responsive Design  
- Mobile-first approach with Tailwind CSS
- Adaptive grid layouts for different screen sizes
- Touch-friendly interface elements

### Performance Optimization
- Next.js App Router for optimal performance
- Server-side rendering for better SEO
- Image optimization with Next.js Image component
- Turbopack for faster development builds

## Development Guidelines

- Follow TypeScript best practices for type safety
- Implement proper error handling for API calls  
- Use Tailwind CSS for consistent styling
- Follow Next.js best practices for SSR and SSG
- Implement proper SEO optimization

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms

The application can be deployed to any platform that supports Node.js:

```bash
npm run build
npm run start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with proper TypeScript types
4. Test your changes thoroughly  
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Roadmap

- [ ] User authentication system
- [ ] Favorites and reading history  
- [ ] Manga reading interface with page viewer
- [ ] Offline reading capabilities
- [ ] User preferences and themes
- [ ] Advanced search filters
- [ ] Social features and recommendations
