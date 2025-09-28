# Manga Reader Deployment Guide

## Overview
This is a Next.js 15 manga reader application that fetches data from the MangaDx API.

## Deployment Instructions

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager

### Local Deployment

1. **Extract the files:**
   ```bash
   unzip manga_reader_deploy.zip
   cd manga_reader
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the production server:**
   ```bash
   npm start
   ```
   
   The application will be available at `http://localhost:3000`

### Platform Deployments

#### Vercel (Recommended)
1. Upload the source files (src/, public/, package.json, next.config.ts) to Vercel
2. Vercel will automatically detect it as a Next.js project
3. Deploy with default settings

#### Netlify
1. Upload the source files to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`

#### Docker (Optional)
Create a Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Features
- ✅ Browse popular manga
- ✅ Search manga by title
- ✅ View manga details and chapters
- ✅ Read manga chapters with full-screen reader
- ✅ Favorites system (localStorage)
- ✅ Responsive design
- ✅ Chapter navigation and keyboard controls

## API Dependencies
- Uses MangaDx API (https://api.mangadx.org)
- No API keys required
- All CORS issues handled via Next.js API routes

## Tech Stack
- Next.js 15 with App Router
- TypeScript
- Tailwind CSS
- React 19

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Troubleshooting
- If images don't load, check that the Next.js image domains are configured in next.config.ts
- For build issues, ensure Node.js version is 18+
- API issues are usually temporary MangaDx server problems

## Build Info
- Built with: Next.js 15.5.4 (Turbopack)
- Build date: September 28, 2025
- Production optimized build included