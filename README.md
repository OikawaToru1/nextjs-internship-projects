
# Full Stack Web Development with Next.js

It's a Full Stack Web Development with Next.js: Free Internship-Ready Course which I completed in SkyBase Innovations.


<!-- ## Screenshots

<img width="1676" height="884" alt="Screenshot 2026-12-20 at 1 16 45 PM" src="https://github.com/user-attachments/assets/7396ffa5-3b70-4f30-ab67-6c5f630f4bc2" /> -->


## Features
 
- **Authentication:** sign up and account management with Clerk
- **Trek bookings:** create, view and delete your own bookings
- **Guestbook:** post messages and view the ones you have posted
- **Products:** product list and detail pages using the [DummyJSON](https://dummyjson.com) API
- **Movies:** a movie list from the [OMDb API](https://www.omdbapi.com), with caching
 
## Tech stack
 
- Next.js 16 (App Router, Server Actions, Cache Components)
- React 19 and TypeScript
- Tailwind CSS 4 and shadcn/ui
- Prisma 7 with PostgreSQL on Neon
- Clerk for authentication
- Zod for validation

## Documentation

This is a refresher project so, all the required docs will be provided in the readme itself.
## Getting started
 
### Prerequisites
 
- Node.js 20.19+, 22.12+ or 24+
- A [Neon](https://neon.tech) PostgreSQL database
- A [Clerk](https://clerk.com) application
- An [OMDb API key](https://www.omdbapi.com/apikey.aspx)
 
### 1. Clone and install
 
```bash
git clone https://github.com/OikawaToru1/nextjs-internship-projects.git
cd nextjs-internship-projects
npm install
```
 
### 2. Set environment variables
 
```bash
cp .env.sample .env
```
 
Then fill in `.env`:
 
```env
DATABASE_URL="your_neon_connection_string"
CLERK_SECRET_KEY="your_clerk_secret_key"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
OMDB_API_KEY="your_omdb_api_key"
```
 
### 3. Set up the database
 
```bash
npx prisma migrate deploy
npx prisma generate
```
 
### 4. Run the app
 
```bash
npm run dev
```
 
Open [http://localhost:3000](http://localhost:3000). Visit the home page after signing up so your user record is created before you use Bookings or Guestbook.
 
## Scripts
 
| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Generates the Prisma client, applies migrations and builds the app |
| `npm start` | Runs the production build |
| `npm run lint` | Runs ESLint |
 
Note that `npm run build` applies migrations to whichever database `DATABASE_URL` points to.
 
## Project structure
 
```
app/          Pages and server actions
components/   Shared and UI components
lib/          Database client and helpers
prisma/       Schema and migrations
types/        TypeScript types
```
 
## Acknowledgements
 
- SkyBase Innovations
- [Skill361](https://skill361.com/)
 
