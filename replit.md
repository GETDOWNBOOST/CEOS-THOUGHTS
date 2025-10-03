# Overview

Down is an AI-powered real estate platform focused on BC (Vancouver, Burnaby, Surrey, Coquitlam areas) that provides homebuyers with intelligent property search, instant home valuations, mortgage pre-qualification, and down payment assistance up to $25,000. The platform features a Tinder-style swipe interface for property browsing, Fire Sale pricing with market value discounts, connects users with professional salaried agents, and offers comprehensive mortgage tools and affordability calculators. Built as a full-stack TypeScript application with a React frontend and Express backend.

## Recent Changes (October 2025)
- **Ultra-Modern UI**: Implemented Zown-inspired color scheme with blue accent (hsl(222, 47%, 51%)) and modern gradients
- **Fire Sale Pricing**: Properties display market value (strikethrough) with 15-20% discount highlighting
- **Home Page Transformation**: Added real media logos (Bloomberg, NYT, CP24, Global News, Yahoo Finance), video interview section with CEO Joshua Daniel, rewards graph showing agent compensation structure, success stories with check images from BC homebuyers, and comprehensive FAQ accordion
- **New Pages**: 
  - Mortgage Rates (/mortgage-rates) - Current BC mortgage rates with fixed and variable options
  - How It Works (/how-it-works) - 5-step buyer journey and Down vs Traditional comparison
  - Down Payment Boost (/down-payment-boost) - Detailed program explanation with benefit breakdown
  - Affordability Map (/affordability-map) - BC regional affordability comparison with 9 regions
- **Swipe Interface Enhancements**:
  - Image carousel with Embla Carousel React for multi-image property browsing
  - "It's a Match!" Tinder-style dialog popup when users like properties
  - Liked homes sidebar showing count badge and property thumbnails with navigation
  - Comprehensive data-testid attributes across all interactive and informational elements
- **Footer Enhancement**: Fixed nested anchor tag warnings and updated all links to new pages
- **Geographic Focus**: All 22 properties migrated from Ontario to BC cities

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with **React 18** using **Vite** as the build tool and development server. The UI leverages **shadcn/ui** components with **Radix UI** primitives for accessibility and **Tailwind CSS** for styling. State management is handled through **TanStack Query (React Query)** for server state and standard React hooks for local state.

Key frontend decisions:
- **Wouter** for lightweight client-side routing instead of React Router
- **shadcn/ui** component system for consistent, accessible UI components
- **TanStack Query** for efficient server state management with caching and background updates
- **TypeScript** for type safety across the entire frontend codebase

## Backend Architecture
The server uses **Express.js** with TypeScript, structured around a RESTful API design. The application uses **Drizzle ORM** for database operations with PostgreSQL as the primary database. The backend implements an in-memory storage interface that can be easily swapped for database implementations.

Key backend decisions:
- **Express.js** for HTTP server and API routing
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- Repository pattern through the `IStorage` interface for data access abstraction
- **Zod** schemas for request validation and type generation

## Database Design
The schema includes core entities for a real estate platform:
- **Users** - User authentication and profile information
- **Properties** - Property listings with location, pricing, features, marketValue (for Fire Sale discounts), and gallery (array for image carousels)
- **Agents** - Real estate agent profiles with regions and experience (Joshua Daniel as CEO & REALTOR featured)
- **Property Views** - User interaction tracking for AI recommendations
- **Prequalifications** - Mortgage pre-qualification applications
- **Home Valuations** - Property valuation requests and results
- **Tour Requests** - Property showing coordination

## Development Environment
The application is configured for **Replit** deployment with hot module replacement in development. The build process uses **ESBuild** for server bundling and **Vite** for client bundling, optimized for production deployment.

# External Dependencies

## Database
- **Neon Database** (@neondatabase/serverless) - Serverless PostgreSQL database
- **Drizzle ORM** - Type-safe database toolkit and query builder
- **connect-pg-simple** - PostgreSQL session store for Express sessions

## UI Framework
- **React 18** - Frontend framework with modern hooks and concurrent features
- **shadcn/ui** - Component library built on Radix UI primitives
- **Radix UI** - Comprehensive set of accessible UI components
- **Tailwind CSS** - Utility-first CSS framework for styling

## State Management & Data Fetching
- **TanStack Query** - Server state management with caching and synchronization
- **React Hook Form** - Form state management and validation
- **Zod** - Schema validation and type inference

## Development Tools
- **Vite** - Frontend build tool and development server
- **TypeScript** - Static type checking
- **ESBuild** - Fast JavaScript bundler for server code
- **PostCSS** - CSS processing with Tailwind CSS

## Utility Libraries
- **date-fns** - Date manipulation and formatting
- **class-variance-authority** - Utility for managing component variants
- **clsx** - Conditional className utility
- **wouter** - Lightweight client-side router
- **embla-carousel-react** - Image carousel for property galleries

## Replit Integration
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Development tooling integration