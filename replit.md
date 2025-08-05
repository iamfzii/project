# replit.md

## Overview

This is a full-stack web application built with React (client-side) and Express.js (server-side), designed for an SEO consulting business called "Strategic Architect of Modern Search". The application showcases a professional SEO consultant's services, methodology, and expertise in AI-powered search optimization including Google AI Overviews, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).

The project demonstrates a modern web architecture with TypeScript, React routing, responsive design using Tailwind CSS, and a comprehensive SEO-focused content structure. The application appears to be transitioning between different routing systems (Wouter and potentially Next.js based on some file patterns).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in strict mode - Client-Side Rendered (CSR)
- **Routing**: Wouter for client-side routing (migrated from React Router)
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Component Structure**: Modular component architecture with separate pages, components, and UI elements
- **Build Tool**: Vite for development and production builds with hot module replacement
- **Performance**: Optimized with CSS animations, font loading strategies, and responsive design patterns
- **SEO**: Comprehensive meta tags, Open Graph, Twitter Cards, JSON-LD structured data, robots.txt

### Backend Architecture
- **Framework**: Express.js with TypeScript for RESTful API development
- **Server Structure**: Modular route registration system with centralized error handling
- **Development Setup**: Hot reload capability with tsx for TypeScript execution
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage) for development
- **API Design**: RESTful endpoints with /api prefix and comprehensive request/response logging

### Database Architecture
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Management**: Type-safe schema definitions with Zod validation
- **Database Provider**: Configured for Neon Database (serverless PostgreSQL)
- **Migration Strategy**: Drizzle Kit for schema migrations and database synchronization
- **Data Modeling**: User entity with username/password authentication structure

### Development Environment
- **Configuration**: Environment-specific settings with development/production modes
- **Type Safety**: Comprehensive TypeScript configuration with strict mode enabled
- **Path Aliases**: Configured import aliases for clean code organization (@/, @shared/, etc.)
- **Code Quality**: ESM modules throughout the application stack

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM for frontend rendering
- **Server Framework**: Express.js for backend API server
- **Database**: Neon Database (serverless PostgreSQL) with Drizzle ORM
- **Build Tools**: Vite for frontend bundling, esbuild for backend compilation

### UI and Styling Libraries
- **Design System**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Animations**: Custom CSS animations with Tailwind utilities

### Development and Tooling
- **TypeScript**: Full-stack type safety with strict configuration
- **Session Management**: connect-pg-simple for PostgreSQL-based sessions
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Hookform Resolvers for validation
- **Date Utilities**: date-fns for date manipulation and formatting

### SEO and Performance
- **Meta Management**: Next.js-style metadata handling for SEO optimization
- **Schema Markup**: Structured data implementation for search engines
- **Performance**: Core Web Vitals optimization and responsive design
- **Analytics**: Prepared for Google Analytics and search console integration

### Replit-Specific Integrations
- **Development Banner**: Replit development environment indicator
- **Error Handling**: Replit runtime error modal for debugging
- **Cartographer**: Replit's development tooling integration