# Next.js Shop

E-commerce demo using Next.js App Router with Server Components and Suspense streaming.

## Features

- **SSR Product Grid** - All products rendered server-side
- **Streaming Reviews** - Product details render immediately, reviews stream in with Suspense
- **Link Prefetching** - Enabled via `<Link prefetch={true}>`
- **Performance Metrics** - Hydration and navigation timing displayed in footer

## Setup

1. Start the backend server (from `/backend`):
   \`\`\`bash
   cd backend
   npm install
   npm start
   \`\`\`

2. Start Next.js dev server:
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

3. Open http://localhost:3000

## Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Architecture

- **App Router** - Uses Next.js 15 App Router
- **Server Components** - Product grid and details are RSCs
- **Suspense Streaming** - Reviews component streams after initial page load
- **Client Components** - Cart management and metrics use client-side state

## Performance Instrumentation

- Footer displays hydration time and recent navigation timings
- Uses `performance.mark()` and `performance.measure()` APIs
