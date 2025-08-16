# Heights Auto Clinic Website

## Overview

This is a modern web application for Heights Auto Clinic, an automotive repair business in Dearborn Heights, Michigan. The project is a full-stack React application built with TypeScript, featuring a professional landing page with interactive 3D elements, service information, business details, and contact forms. The application uses a modern tech stack with React, Express, and PostgreSQL, designed to showcase the auto clinic's services and provide an engaging user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern React features
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom automotive-themed color schemes and animations
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Animations**: Framer Motion for smooth animations and interactive 3D effects
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript for the REST API
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured but using Neon serverless)
- **Session Management**: Express sessions with PostgreSQL session store
- **Development**: Hot module replacement and development middleware integration

### Project Structure
- **Monorepo Layout**: Client, server, and shared code in separate directories
- **Client**: React application with component-based architecture
- **Server**: Express API server with modular route handling
- **Shared**: Common schema definitions and types shared between client and server

### Data Storage
- **Primary Database**: PostgreSQL with Drizzle ORM migrations
- **Development Storage**: In-memory storage implementation for development
- **Session Store**: PostgreSQL-backed session storage for user sessions
- **Schema Management**: Drizzle migrations with schema validation using Zod

### UI/UX Design Patterns
- **Component Library**: Comprehensive shadcn/ui components for consistent design
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: ARIA labels and semantic HTML throughout components
- **Interactive Elements**: 3D car model with click interactions and hover effects
- **Smooth Animations**: Page transitions and element animations using Framer Motion

### Development Architecture
- **Type Safety**: Full TypeScript coverage across client, server, and shared code
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)
- **Development Tools**: ESBuild for server bundling, Vite for client development
- **Error Handling**: Runtime error overlay for development debugging

## External Dependencies

### Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod validation
- **Database**: Neon serverless PostgreSQL, Drizzle ORM, connect-pg-simple for sessions
- **Server**: Express.js with middleware for JSON parsing, URL encoding, and static serving
- **UI Framework**: Radix UI primitives, Tailwind CSS, class-variance-authority for variants

### Animations and Interactions
- **Framer Motion**: For complex animations, 3D transforms, and interactive elements
- **Embla Carousel**: For carousel/slider components
- **TanStack React Query**: For data fetching, caching, and synchronization

### Development Tools
- **Build Tools**: Vite with React plugin, ESBuild for server compilation
- **Fonts**: Google Fonts (Inter, Outfit) with Font Awesome icons
- **Utilities**: Date-fns for date handling, clsx and tailwind-merge for className management
- **Routing**: Wouter for lightweight SPA routing

### Styling and Design
- **CSS Framework**: Tailwind CSS with custom automotive color palette
- **Icons**: Font Awesome for comprehensive icon library
- **Custom Fonts**: Inter for body text, Outfit for display text
- **Component Styling**: CVA (Class Variance Authority) for component variants

### Data Validation
- **Schema Validation**: Zod for runtime type checking and validation
- **Form Handling**: React Hook Form with Hookform/resolvers for form validation
- **Database Schema**: Drizzle-Zod integration for database schema validation