# Day — Portfolio / Resume (Next.js 14 + TS)

Professional, international, dark-first, responsive portfolio website for **Dechdecho Suamkumpung (Day)**.

## Tech
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn-style UI (imported from `@/components/ui/*`)
- framer-motion for subtle animations
- @react-three/fiber + drei for 3D hero (auto-fallback to gradient)

## Quick Start
```bash
pnpm i   # or npm install / yarn
pnpm dev # or npm run dev
```
Then open http://localhost:3000

> All contents and copyright belong solely to **Dechdecho Suamkumpung**.


## Database Setup
- Copy `.env.example` to `.env` (or set `DATABASE_URL`)\n- Run `npx prisma migrate dev --name init` to create SQLite schema\n- The app seeds sample projects automatically on first `/api/projects` call.\n- (Optional) Set SMTP_* envs to enable email notifications for quotes.


### If migration fails on Windows
Try:
```
npx prisma db push
```
Then restart dev server.


### DB Fallback Mode
If Prisma/SQLite is not available, `/api/projects` will serve a read-only fallback dataset so the Works page remains usable. Reviews POST will return 503 in that case.


### Prisma on Windows (SQLite)
If you saw `Json type not supported` or `@prisma/client did not initialize`:
```
# Clean stale generated client
npx rimraf node_modules/.prisma

# Re-generate with new schema
npx prisma generate

# Create tables
npx prisma migrate dev --name init
# or (fallback)
npx prisma db push
```
Then restart dev server and open /works.


### Windows quick fix (MODULE_NOT_FOUND .prisma/client/default)
If you see `Cannot find module '.prisma/client/default'`:
```
# PowerShell commands
Remove-Item -Recurse -Force node_modules/.prisma -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm install
npx prisma generate
npx prisma migrate dev --name init   # or: npx prisma db push
npm run dev
```
Also ensure `@prisma/client` and `prisma` versions match in package.json.


### Quote API fallback
If Prisma is not available, `/api/quote` will persist requests into `.data/quotes.json` (local dev) and still return 200 with `{ storage: "file" }`.


## Fastwork-like Quotation Flow
- Create quote from /works form → redirects to `/quote/:id?t=<token>`
- In the quote room:
  - Chat (client/day), attach files
  - Price breakdown (Day updates via POST /api/quote/:id/price)
  - Status updates (ACCEPTED/REJECTED etc.)
- Storage:
  - DB if Prisma is ready
  - File fallback: `.data/quotes.json`, `.data/quote_messages.json`, uploads under `.data/uploads`
