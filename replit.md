# YZ Automation

## Overview

YZ Automation is a digital agency web application that showcases AI automation services, web development, and SaaS promotional video production. The platform includes a public-facing marketing site with service pages and portfolio, plus an admin dashboard for managing leads and viewing call transcripts from AI voice agents.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom theme variables for dark mode
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Typography**: Space Grotesk (headings) + Inter (body text)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful JSON API under `/api/*` prefix
- **Build Tool**: esbuild for server bundling, Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Tables**: 
  - `users` - Authentication (UUID primary key)
  - `leads` - Lead capture with status tracking
  - `transcripts` - AI call transcripts with sentiment analysis
- **Migrations**: Drizzle Kit with push-based schema sync (`npm run db:push`)

### API Structure
- `GET /api/leads` - Fetch all leads
- `POST /api/leads` - Create new lead
- `GET /api/transcripts` - Fetch call transcripts
- `GET /api/retell/calls` - Proxy endpoint for Retell AI integration (stubbed)

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn/ui in ui/)
    pages/        # Route pages (Home, Services, Portfolio, Admin)
    hooks/        # Custom React hooks
    lib/          # Utilities (queryClient, utils)
server/           # Express backend
  index.ts        # Entry point
  routes.ts       # API route definitions
  storage.ts      # Database access layer
  db.ts           # Drizzle client setup
shared/           # Shared code between client/server
  schema.ts       # Drizzle schema + Zod validators
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries with automatic schema inference

### Third-Party Services
- **Retell AI**: Voice AI platform for automated phone calls (requires `RETELL_API_KEY`)
- **Resend**: Email delivery service for lead notifications

### Key NPM Packages
- **@tanstack/react-query**: Async state management
- **drizzle-orm** + **drizzle-zod**: Database ORM with Zod schema generation
- **framer-motion**: Animation library
- **recharts**: Charting library for admin dashboard
- **wouter**: Minimal React router
- **zod**: Runtime type validation