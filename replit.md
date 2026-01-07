# FormSearchr

## Overview

FormSearchr is a legal document search and discovery platform. Users can browse, search, and filter legal forms by category, state, and keywords. The application provides a clean, professional interface for finding and viewing legal document templates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Typography**: Plus Jakarta Sans (display) and Inter (body) fonts

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for validation
- **Development**: Vite dev server with HMR for frontend, tsx for backend hot reloading

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` contains the forms table definition
- **Migrations**: Managed via drizzle-kit with migrations output to `./migrations`

### Project Structure
- `/client` - React frontend application
- `/server` - Express backend with API routes and database access
- `/shared` - Shared types, schemas, and route definitions used by both client and server
- `/script` - Build scripts for production bundling

### Key Design Patterns
- **Shared Schema**: Database schema and Zod validation schemas are shared between frontend and backend via the `@shared` path alias
- **Type-Safe API**: Route definitions include method, path, input schemas, and response schemas
- **Custom Hooks**: Form data fetching abstracted into `use-forms.ts` hook
- **Component Composition**: UI built from reusable shadcn/ui components

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Uses `pg` driver with connection pooling

### UI Framework Dependencies
- Radix UI primitives for accessible component foundations
- Embla Carousel for carousel functionality
- cmdk for command palette functionality
- Vaul for drawer components
- react-day-picker for calendar/date picking

### Build & Development
- Vite with React plugin for frontend bundling
- esbuild for production server bundling
- Replit-specific plugins for development (error overlay, cartographer, dev banner)