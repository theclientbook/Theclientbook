# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### The Client Book (`artifacts/the-client-book`)
- **Type**: react-vite frontend-only website (no backend needed)
- **Preview path**: `/`
- **Purpose**: Marketing website for The Client Book — a CRM app for skin specialists
- **Pages**: Home (`/`), Pricing (`/pricing`), About (`/about`), FAQ (`/faq`)
- **Brand colors**: #F7F6F4 (cream), #C2A3A3 (dusty rose), #4A4A4A (charcoal)
- **Fonts**: Inter (logo/brand), Montserrat (body)
- **Key features**: iPhone mockup, features grid, pricing toggle, accordion FAQ, framer-motion animations
- **Contacts**: Instagram @theclientbookapp, email hello@theclientbookapp.com

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
