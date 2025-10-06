# Remix Shop

E-commerce demo using Remix with deferred data loading and streaming.

## Features

- **SSR Product Grid** - All products rendered server-side
- **Deferred Reviews** - Product details render immediately, reviews stream in with `defer()` and `<Await>`
- **Link Prefetching** - Enabled via `prefetch="intent"` on links
- **Performance Metrics** - Hydration and navigation timing displayed in footer

## Setup

1. Start the backend server (from `/backend`):
   \`\`\`bash
   cd backend
   npm install
   npm start
   \`\`\`

2. Start Remix dev server:
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

3. Open http://localhost:5173

## Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Architecture

- **Remix Loaders** - Server-side data fetching with `loader()` functions
- **Deferred Data** - Uses `defer()` to stream reviews after initial page load
- **Suspense Boundaries** - `<Await>` component handles streaming data
- **Intent Prefetching** - Links prefetch on hover/focus

## Performance Instrumentation

- Footer displays hydration time and recent navigation timings
- Uses `performance.mark()` and `performance.measure()` APIs
