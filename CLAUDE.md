# Project context: Marcut beauty website + paid courses

## Rules for Claude
- The owner (chiri) makes every code change. Do NOT create branches, PRs, or commit/push anything.
  Explain and guide step by step; edit files only when explicitly asked.
- Code and UI copy are in Romanian; talk to the owner in English, simply.

## Current state of the code
- Next.js 16, React 19, Tailwind 4, TypeScript. Static marketing site, on Vercel (Hobby, not allowed for commercial use).
- Pages: home sections (Hero, Despre, Servicii, Cursuri, Recenzii), app/servicii/*, app/despre-mine,
  app/cursuri/plasma-pen (description only + WhatsApp link).
- Uses @vercel/analytics (to remove). No database, no login, no payments yet.
- Repo: github.com/chiriach/websitebeauty

## Goal
Add a paid courses platform: accounts, paid courses, video lessons. The site will be SOLD to a buyer,
so it must run on any server via Docker, with no Vercel-specific features.

## Agreed stack / services
- Domain: owner already has it.
- Hosting: ROMARG VPS-1 (~€10/mo, 2 vCPU, 4 GB RAM, Brașov, root access). Ubuntu 24.04.
  Managed with Coolify (free dashboard: GitHub deploys, SSL, Postgres, backups). Not bought yet.
- Database: PostgreSQL on the same VPS (Docker container), daily backups to external S3 storage.
- ORM: Prisma.
- Auth: Auth.js (email + password, hashed with argon2/bcrypt).
- Video: Bunny Stream. Token authentication: token = SHA256_HEX(tokenKey + videoId + expires),
  expires = unix seconds; embed https://player.mediadelivery.net/embed/{libraryId}/{videoId}?token=..&expires=..
  Generate tokens server-side only, only for enrolled users.
- Payments: Netopia (server-side signed request + IPN callback; enrollment created only after payment confirmed).
  Start in Netopia sandbox. Keys in env vars (buyer uses their own merchant account).
- Email: Brevo or Resend. Optional invoices: SmartBill.

## Current step: local database with Docker (before buying server)
1. Install Docker Desktop.
2. docker-compose.yml in repo root:
   services: db: image postgres:17, env POSTGRES_USER=marcut POSTGRES_PASSWORD=change_me POSTGRES_DB=marcut,
   ports 5432:5432, volume pgdata:/var/lib/postgresql/data
3. docker compose up -d
4. .env: DATABASE_URL="postgresql://marcut:change_me@localhost:5432/marcut" (.env in .gitignore)
5. npm i -D prisma; npm i @prisma/client; npx prisma init
6. Schema models: User (id, email unique, password, name, role default "student", createdAt),
   Course (id, slug unique, title, description, price Int in bani, published), 
   Lesson (id, courseId, title, position, bunnyVideoId),
   Enrollment (userId, courseId, createdAt, @@id([userId, courseId])). Later: Order (status pending/paid/failed, netopia ref).
7. npx prisma migrate dev --name init
8. npx prisma studio to view/add data.

## Next steps after that
Connect Next.js pages to the DB (courses list /cursuri, course pages), Auth.js login/register,
Bunny signed playback, Netopia checkout, Dockerfile (output: 'standalone'), deploy to VPS via Coolify, move domain off Vercel.
