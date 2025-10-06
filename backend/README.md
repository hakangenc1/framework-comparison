# Shop Backend

Shared Express backend for all framework demos.

## Setup

\`\`\`bash
npm install
npm start
\`\`\`

Server runs on http://localhost:3001

## Environment Variables

- `LATENCY_MS` - Base latency for reviews endpoint (default: 750)
- `VARIANCE_MS` - Random variance in latency (default: 250)

## Endpoints

- `GET /api/products` - List all products
- `GET /api/products/:id` - Get single product
- `GET /api/reviews/:id` - Get reviews for product (with artificial delay)
