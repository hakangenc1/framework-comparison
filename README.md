# Framework Comparison E-Commerce Shops

Four identical e-commerce demo applications built with Next.js, Remix, Astro, and Gatsby to compare SSR performance.

## Project Structure

\`\`\`
/backend          - Shared Express API server
/next-shop        - Next.js App Router implementation
/remix-shop       - Remix implementation
/astro-shop       - Astro implementation
/gatsby-shop      - Gatsby implementation
\`\`\`

## Quick Start

### 1. Start the Backend

\`\`\`bash
cd backend
npm install
npm start
\`\`\`

The API server runs on http://localhost:3001

### 2. Start Each Framework

**Next.js** (Port 3000):
\`\`\`bash
cd next-shop
npm install
npm run dev
\`\`\`

**Remix** (Port 5173):
\`\`\`bash
cd remix-shop
npm install
npm run dev
\`\`\`

**Astro** (Port 4321):
\`\`\`bash
cd astro-shop
npm install
npm run dev
\`\`\`

**Gatsby** (Port 8000):
\`\`\`bash
cd gatsby-shop
npm install
npm run dev
\`\`\`

## Features Comparison

| Feature | Next.js | Remix | Astro | Gatsby |
|---------|---------|-------|-------|--------|
| **SSR** | App Router RSC | Loaders | SSR Mode | getServerData |
| **Streaming** | Suspense | defer + Await | Client Hydration | Client Fetch |
| **Prefetch** | Link prefetch | Intent | Built-in | Automatic |
| **Metrics** | ✓ | ✓ | ✓ | ✓ |

## Performance Testing

Each app includes:
- Footer metrics panel showing hydration and navigation times
- Identical UI/UX for fair comparison

### What to Measure

1. **Initial Load** - Time to interactive on homepage
2. **Navigation** - Home → Product → Cart transitions
3. **Streaming** - Product details vs reviews load time
4. **Prefetch Impact** - Hover/click responsiveness

### Backend Configuration

Adjust API latency in `/backend`:

\`\`\`bash
LATENCY_MS=1000 VARIANCE_MS=500 npm start
\`\`\`

## Architecture Notes

### Next.js
- Uses Server Components for product grid
- Suspense boundaries stream reviews
- Link prefetching enabled explicitly

### Remix
- Loaders fetch data server-side
- `defer()` enables streaming reviews
- Intent-based prefetching on hover

### Astro
- SSR renders product shell
- Reviews hydrate client-side
- Minimal JavaScript shipped

### Gatsby
- SSR via `getServerData` (v5+)
- Reviews fetch after hydration
- Automatic link prefetching

## Production Builds

Each framework has build commands:

\`\`\`bash
npm run build
npm start
\`\`\`

Compare production performance for accurate benchmarks.

## Notes

- All apps use identical TailwindCSS styling
- Cart state persists in localStorage
- Backend simulates realistic API latency
