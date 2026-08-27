# What-To-Eat (MVP)

This is a mobile-first Next.js + Prisma + PostgreSQL MVP for "What should I eat today?" — a personalized Top-3 recommendation app (cook or order).

Quick start (local, recommended)
1. Ensure Docker is installed and running.
2. In this project folder run:
   docker-compose up -d
   This starts a Postgres DB on localhost:5432 (user: postgres / pass: postgres).

3. Copy env example:
   cp .env.example .env
   Edit .env as needed.

4. Install dependencies:
   npm install

5. Generate Prisma client & migrate:
   npx prisma generate
   npx prisma migrate dev --name init

6. Seed sample data:
   npm run seed

7. Run dev server:
   npm run dev
   Open http://localhost:3000

Project structure (key files)
- pages/            -> Next.js pages (home & API routes)
- components/       -> UI components
- lib/              -> DB (Prisma) and recommendation engine
- prisma/           -> Prisma schema & seed
- docker-compose.yml -> Postgres service
- README.md

Recommendation engine
- Implemented in lib/recommendation.js
- For cook: queries Dish table
- For order: queries MenuItem + Restaurant
- Scoring respects category, budget, people, dietary restrictions, time, ratings, popularity.
- Returns Top 3 as JSON.

Extending data
- Use Prisma client or the admin endpoints (not included in MVP) to add dishes, restaurants, menu items.
- The Prisma schema is designed to be extensible (add cuisines, tags, provider integrations).

Production notes
- Use environment secrets for JWT_SECRET and database URL.
- Integrate real restaurant providers and map services for production-grade ordering & distance/time.
- Add rate limiting, robust auth (NextAuth/Providers), and admin UI.

License: MIT
