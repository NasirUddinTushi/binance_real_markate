# Stock Trading Terminal

## Overview

A professional stock trading terminal web application built with React, Express, and TypeScript. The application provides real-time stock market data visualization, interactive charting capabilities, and a watchlist management system. Inspired by TradingView's interface, it prioritizes data density, real-time updates, and rapid user interaction for financial market analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Single-page application (SPA) with client-side routing via Wouter
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**UI Component System**
- shadcn/ui component library with Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system following the "New York" style variant
- Dark/light theme support with CSS variables for dynamic theming
- Typography: Inter for UI text, JetBrains Mono for numeric/financial data displays

**State Management**
- TanStack Query (React Query) for server state management and API caching
- Local component state with React hooks for UI interactions
- Query invalidation strategy with configurable refetch intervals (15s for quotes, 60s for charts)

**Layout Structure**
- Dashboard-style layout with fixed top navigation bar
- Left tool sidebar (12px width) for chart annotation tools
- Right collapsible panel (80px width) for watchlist and news feed with tab switching
- Bottom price panel for OHLC data display
- Main chart area with flexible sizing

**Chart Visualization**
- Custom-built candlestick, line, and area chart renderers using SVG
- Real-time price updates with color-coded change indicators
- Multiple timeframe support (1m, 5m, 15m, 1h, 4h, 1d, 1w, 1M)
- Range selection (1D, 5D, 1M, 3M, 6M, 1Y, 5Y, All)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type-safe API development
- ESM module system throughout the application
- Custom middleware for request logging with response time tracking
- Raw body buffering for webhook integrations

**API Design**
- RESTful endpoints organized by resource type
- Quote endpoint: `/api/quote/:symbol` - real-time price data
- Candles endpoint: `/api/candles/:symbol` - historical OHLC data with timeframe/range parameters
- Search endpoint: `/api/search` - symbol lookup with query string
- JSON response format for all endpoints with consistent error handling

**Service Layer**
- FinnhubService class encapsulating all third-party API interactions
- Resolution mapping from user-friendly timeframes to API-specific formats
- Time range calculation utilities for period-based queries
- Graceful error handling with fallback responses

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production bundling with ESM output
- Hot reload via Vite middleware integration
- Custom error overlay plugin for runtime error display

### Data Storage

**Current Implementation**
- In-memory storage using Map-based MemStorage class
- User model with id, username, and password fields
- UUID generation for entity IDs using crypto.randomUUID()
- Interface-based storage abstraction (IStorage) for future database migration

**Database Preparation**
- Drizzle ORM configured for PostgreSQL migrations
- Schema defined with pgTable for users table
- Neon Database serverless driver (@neondatabase/serverless) ready for integration
- Migration directory structure (`./migrations`) with schema in `./shared/schema.ts`
- Zod integration via drizzle-zod for runtime schema validation

**Data Models**
- User: Authentication entity with unique username constraint
- StockQuote: Real-time market data with OHLC, volume, and change metrics
- CandleData: Historical price bars with timestamp
- NewsItem: Market news with headline, source, and optional URL

### External Dependencies

**Market Data Provider**
- Finnhub API for stock market data retrieval
- API key authentication via environment variable (FINNHUB_API_KEY)
- Endpoints used:
  - Quote endpoint for real-time prices
  - Candles endpoint for historical data
  - Symbol search for ticker lookup
  - Company profile for stock metadata
- Rate limiting considerations with request caching via React Query
- Free tier limitations: US stocks supported, forex/crypto may require paid tier

**UI Component Libraries**
- Radix UI primitives (@radix-ui/*) for 25+ accessible component foundations
- cmdk for command palette/search functionality
- embla-carousel-react for carousel interactions
- lucide-react for consistent icon system
- date-fns for date manipulation and formatting
- class-variance-authority for variant-based component styling
- tailwind-merge with clsx for className management

**Development & Build**
- Vite plugins:
  - @vitejs/plugin-react for Fast Refresh
  - @replit/vite-plugin-runtime-error-modal for error overlay
  - @replit/vite-plugin-cartographer (dev only)
  - @replit/vite-plugin-dev-banner (dev only)
- PostCSS with Tailwind CSS and Autoprefixer
- TypeScript with strict mode enabled
- Source map generation via @jridgewell/trace-mapping

**Fonts**
- Google Fonts CDN for Inter (weights: 300-700)
- Google Fonts CDN for JetBrains Mono (weights: 400-700)
- Preconnect hints for performance optimization

**Production Considerations**
- Express static file serving for built assets
- Vite preview mode for production testing
- Environment-based configuration (NODE_ENV)
- Session management ready via connect-pg-simple (not currently implemented)