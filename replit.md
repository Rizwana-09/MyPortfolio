# Portfolio Website - Mohammad Rizwana

## Overview

This is a modern, responsive portfolio website for Mohammad Rizwana, a Full Stack Java Developer. The application is built as a single-page application (SPA) using React.js for the frontend with a Node.js/Express backend. The site showcases Mohammad's skills, projects, experience, and provides a contact form for potential employers or clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Animations**: Framer Motion for smooth animations and transitions
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API**: RESTful API structure with `/api` prefix
- **Storage**: In-memory storage with interface for future database integration
- **Session Management**: Prepared for PostgreSQL session storage via connect-pg-simple

### Design System
- **Component Library**: shadcn/ui with "new-york" style variant
- **Theme**: Neutral color palette with CSS custom properties
- **Typography**: Inter font family
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## Key Components

### Frontend Components
1. **Navigation**: Fixed navigation bar with smooth scrolling to sections
2. **Hero Section**: Landing area with introduction and call-to-action buttons
3. **About Section**: Personal bio with skills overview and resume download
4. **Skills Section**: Animated progress bars showing technical proficiencies
5. **Projects Section**: Showcase of featured projects with technology tags
6. **Experience Section**: Timeline-based display of internships and work history
7. **Education Section**: Academic background and qualifications
8. **Contact Section**: Contact form with email integration capability
9. **Footer**: Social links and contact information

### Backend Structure
- **Routes**: Modular route registration system in `server/routes.ts`
- **Storage Interface**: Abstracted storage layer with CRUD operations
- **Error Handling**: Centralized error handling middleware
- **Logging**: Request/response logging for API endpoints

### Shared Schema
- **Database Schema**: Drizzle ORM with PostgreSQL dialect
- **User Model**: Basic user structure with username/password fields
- **Validation**: Zod schemas for type-safe data validation

## Data Flow

1. **Static Content**: Portfolio data stored in `client/src/data/portfolio.ts`
2. **Form Submission**: Contact form captures user input and simulates email sending
3. **Navigation**: Smooth scrolling navigation with active section highlighting
4. **Animations**: Intersection Observer API triggers animations on scroll
5. **Responsive Behavior**: Mobile-friendly navigation with collapsible menu

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Database connection for PostgreSQL
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **wouter**: Lightweight React router

### UI Dependencies
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styling
- **lucide-react**: Icon library

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production
- **vite**: Frontend build tool and dev server

## Deployment Strategy

### Development
- **Dev Server**: Vite development server with HMR
- **Backend**: tsx for TypeScript execution
- **Database**: Drizzle migrations with `db:push` command

### Production Build
1. **Frontend**: Vite builds optimized static assets to `dist/public`
2. **Backend**: esbuild bundles server code to `dist/index.js`
3. **Assets**: Static files served from build directory
4. **Environment**: NODE_ENV=production for optimized behavior

### Database Setup
- **PostgreSQL**: Configured for Neon Database or compatible PostgreSQL service
- **Migrations**: Drizzle migrations stored in `./migrations` directory
- **Schema**: Shared schema definition in `shared/schema.ts`

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `NODE_ENV`: Environment mode (development/production)
- Email service configuration (for contact form functionality)

The application follows a clean separation of concerns with the client, server, and shared code properly organized. The architecture supports easy scaling and maintenance while providing a smooth user experience across all devices.