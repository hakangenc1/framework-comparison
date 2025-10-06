# Astro Shop

E-commerce demo using Astro with SSR and client-side hydration for reviews.

## Features

- **SSR Product Grid** - All products rendered server-side
- **Hybrid Reviews** - Product details SSR, reviews hydrate client-side after initial render
- **Link Prefetching** - Enabled via Astro's built-in prefetch
- **Performance Metrics** - Hydration timing displayed in footer

## Setup

1. Start the backend server (from `/backend`):
   \`\`\`bash
   cd backend
   npm install
   npm start
   \`\`\`

2. Start Astro dev server:
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

3. Open http://localhost:4321

## Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Architecture

- **SSR Mode** - Server-side rendering enabled via `output: 'server'`
- **Islands Architecture** - Reviews widget hydrates client-side
- **Minimal JavaScript** - Only interactive components ship JS
- **Native Prefetch** - Astro automatically prefetches links

## Performance Instrumentation

- Metrics logged to console with `[v0]` prefix
- Footer displays hydration time
- Uses `performance.mark()` and `performance.measure()` APIs
