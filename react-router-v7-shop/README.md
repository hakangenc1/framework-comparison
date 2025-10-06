# React Router v7 Shop

A benchmark e-commerce application built with React Router v7 to compare performance with Remix.

## Features

- **Server-Side Rendering (SSR)** - All pages rendered on the server for fast initial load
- **Deferred Data Loading** - Reviews stream in after initial page render using `defer()` and `<Await>`
- **Link Prefetching** - Hover/focus prefetching with `prefetch="intent"` for instant navigation
- **Performance Metrics** - Real-time tracking of hydration and navigation timing
- **Shopping Cart** - LocalStorage-based cart with add/remove functionality
- **Streaming UI** - Suspense boundaries with skeleton loading states

## Routes

- `/` - Product listing page
- `/product/:id` - Product details with streaming reviews
- `/cart` - Shopping cart

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
\`\`\`

## Backend API

This app requires the backend API running on `http://localhost:3001`. Start it from the `backend` folder:

\`\`\`bash
cd ../backend
npm install
npm start
\`\`\`

## Performance Comparison

This app is designed to be compared with the Remix version (`remix-shop`) to evaluate:
- Hydration time
- Navigation speed
- Time to Interactive (TTI)
- Streaming performance
- Bundle size

Check the performance metrics panel at the bottom of the page for real-time measurements.
