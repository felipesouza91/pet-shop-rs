# Pet Shop

A Next.js application for managing pet shop appointment schedules (clients, pets, phones, descriptions, and time slots).

## Features

- Home page (`src/app/page.tsx`) lists appointments for the selected date, grouped by period:
  - Morning (09:00–12:00), Afternoon (13:00–18:00), Night (19:00–21:00).
- Date navigation via the date picker (`src/components/DatePicker.tsx`); the selected date is passed through the `?date=yyyy-MM-dd` query parameter.
- Create, update, and delete appointments using server actions (`src/app/actions.ts`) and the form/dialog components (`src/components/AppointmentForm.tsx`, `src/components/AppointmentCard.tsx`).
- Validation with Zod (via react-hook-form and zodResolver):
  - `tutorName` and `petName` must have at least 3 characters; `description` must have at least 3 characters; `phone` must contain 11 digits.
  - The date and time cannot be in the past.
  - Appointments are only allowed between 09:00–12:00, 13:00–18:00, and 19:00–21:00.
  - Two appointments cannot occupy the same datetime.
- Times are stored in UTC and interpreted in the `America/Sao_Paulo` timezone (via `date-fns-tz`).
- Data is persisted in PostgreSQL with Prisma: model `Appointment` (`tutorName`, `petName`, `phone`, `description`, `scheduleAt`).

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19 and TypeScript
- [Prisma 7](https://www.prisma.io) with PostgreSQL, using the `PrismaPg` driver adapter
- Tailwind CSS v4 with shadcn-style UI components (Base UI primitives, class-variance-authority, tailwind-merge)
- react-hook-form, Zod, react-imask (phone mask), date-fns, date-fns-tz, react-day-picker
- sonner (toasts) and lucide-react (icons)

## Prerequisites

- Node.js with npm
- PostgreSQL 17, or Docker to run the provided compose file

## Installation

```bash
npm install
cp .env.exemple .env
# set DATABASE_URL in .env, for example with the docker-compose credentials:
# DATABASE_URL="postgresql://docker:docker@localhost:5432/petshop"
docker compose up -d
npm run build
```

`npm run build` runs `prisma generate`, applies pending migrations with `prisma migrate deploy`, and builds the Next.js app. To start the dev server:

```bash
npm run dev
```

Then open <http://localhost:3000>.

## Configuration

- `DATABASE_URL` environment variable (used by Prisma and the PrismaPg adapter). The template is in `.env.exemple`.
- Docker Compose (`docker-compose.yaml`) provides PostgreSQL 17 on `localhost:5432` with user `docker`, password `docker`, database `petshop`.

Available scripts:

| Command                      | Description                                              |
| ---------------------------- | -------------------------------------------------------- |
| `npm run dev`                | Start the Next.js dev server                             |
| `npm run build`              | Generate the Prisma client, deploy migrations, and build |
| `npm run start`              | Start the production server                              |
| `npm run lint`               | Run ESLint                                               |
| `npm run format`             | Format files with Prettier                               |
| `npm run validate:typecheck` | Type-check with `tsc --noEmit`                           |

Pre-commit runs Prettier on staged files and type-checks staged TypeScript files; pre-push runs the type-check.

## Project Structure

```
├── docker-compose.yaml
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── public/
└── src/
    ├── app/            # Next.js App Router entry (layout, page, server actions)
    ├── components/     # Feature components (Header, Logo, DatePicker, forms, cards) and ui/
    ├── lib/            # Prisma client setup and utilities
    ├── styles/         # Global styles
    ├── types/          # Shared TypeScript types
    └── utils/          # date/period helpers and mock data
```
