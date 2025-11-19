# Restaurant Website - Replit MD

## Overview

This is a bilingual (Arabic/English) restaurant ordering website with a menu display, shopping cart, and checkout system. The application features a modern, mobile-first design inspired by popular food delivery platforms like UberEats and DoorDash. It provides a visual-first experience with high-quality food photography and an effortless ordering flow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool. The application follows a component-based architecture with client-side routing handled by Wouter.

**UI Component System**: shadcn/ui with Radix UI primitives, providing a comprehensive set of accessible, customizable components. The design system uses Tailwind CSS with custom theming and supports both light and dark modes.

**State Management**: 
- React Query (@tanstack/react-query) for server state management and API data fetching
- Local state management using React hooks (useState, useEffect)
- LocalStorage for cart persistence across sessions

**Styling Approach**: Tailwind CSS with a custom configuration supporting:
- RTL (Right-to-Left) layout for Arabic language support
- Custom color system using HSL values with CSS variables
- Responsive design with mobile-first breakpoints
- Typography system using Plus Jakarta Sans and Cairo fonts

**Design Pattern**: The application follows a visual-first, category-based menu layout with:
- Hero section with appetizing imagery
- Sticky category navigation for easy browsing
- Grid-based menu item display
- Persistent cart system with quantity management

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript. The server uses ESM (ES Modules) format.

**API Design**: RESTful API with the following endpoints:
- GET `/api/menu` - Retrieve all menu items
- GET `/api/menu/:id` - Retrieve single menu item
- POST `/api/orders` - Create new order
- GET `/api/orders/:id` - Retrieve order details

**Data Storage Strategy**: In-memory storage implementation (MemStorage class) for development/demonstration purposes. The schema is defined using Drizzle ORM, preparing for future PostgreSQL integration.

**Validation**: Zod schemas for runtime validation of API requests and responses, with integration through drizzle-zod for type-safe database operations.

**Static Assets**: Express serves generated food images from the `attached_assets` directory.

**Development Setup**: Vite middleware integration for HMR (Hot Module Replacement) in development mode, with custom logging and error handling.

### Data Schema

**Menu Items Table**:
- Bilingual fields (English and Arabic) for name, description, and category
- Decimal pricing with precision
- Image URL storage
- UUID primary keys

**Orders Table**:
- Customer information (name, phone, delivery address)
- Serialized JSON array of order items
- Order status tracking (default: "pending")
- Total amount calculation
- Timestamp for order creation

**Type Safety**: Full TypeScript integration with Drizzle ORM schema inference, Zod validation schemas, and shared types between client and server.

### External Dependencies

**UI Framework & Components**:
- React 18+ with TypeScript
- Radix UI primitives (complete suite including Dialog, Popover, Select, Toast, etc.)
- shadcn/ui component library
- Lucide React for icons

**Styling**:
- Tailwind CSS with custom configuration
- class-variance-authority for component variant management
- PostCSS with Autoprefixer

**Data Fetching & Validation**:
- TanStack React Query for server state management
- Zod for schema validation
- React Hook Form with Zod resolver for form handling

**Database (Prepared)**:
- Drizzle ORM configured for PostgreSQL
- @neondatabase/serverless driver
- drizzle-kit for migrations

**Fonts**:
- Google Fonts: Plus Jakarta Sans (primary), Cairo (Arabic support)

**Development Tools**:
- Vite with React plugin
- Replit-specific plugins (runtime error modal, cartographer, dev banner)
- esbuild for server-side bundling

**Routing**:
- Wouter for lightweight client-side routing

**Session Management**:
- connect-pg-simple (configured but not actively used with current in-memory storage)

**Utilities**:
- date-fns for date formatting
- clsx and tailwind-merge for className management
- nanoid for unique ID generation