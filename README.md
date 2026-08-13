# Nostra Fashion Store (Next.js 16 Upgrade)

This project is an upgraded version of your original NOSTRA-E-COMMERCE frontend.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- PostgreSQL
- Prisma ORM
- Zustand
- Vercel ready

## Setup

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Open http://localhost:3000

## Next Steps

- Connect Prisma API routes
- Add authentication with NextAuth
- Add admin dashboard CRUD
- Add image upload
- Deploy to Vercel