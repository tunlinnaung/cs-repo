# Overview

This is a comprehensive insurance management system for Daiichi Life Myanmar, now transformed into a **React Native mobile application** with a **.NET Core 8.0 backend API** and **MSSQL database**. The application provides policyholders with a complete digital platform to manage their insurance policies, make payments, file claims, access documents, and engage with various membership benefits.

**Transformation Status** (October 16, 2025):
- ✅ **Original**: Next.js 15 web application
- ✅ **Transformed to**: React Native mobile app + .NET Core API + MSSQL database
- ✅ **Architecture**: Clean architecture with domain/data/presentation separation
- ✅ **Backend**: Repository pattern with Entity Framework Core
- ✅ **Database**: MSSQL with proper foreign key relationships and referential integrity
- ✅ **API Contract**: camelCase JSON serialization matching TypeScript interfaces

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Mobile Application (React Native)

**Framework**: React Native with TypeScript
- **Architecture Pattern**: Clean Architecture (Domain, Data, Presentation layers)
- **Navigation**: React Navigation v6 with stack and bottom tab navigators
- **State Management**: React hooks (useState, useEffect) and Context API
- **API Communication**: Axios-based API client with base URL configuration
- **Type Safety**: Full TypeScript implementation with domain entities

**Clean Architecture Layers**:
1. **Domain Layer** (`/mobile/src/domain`):
   - Entity definitions (User, Policy, Claim, Payment)
   - Business rules and validation logic
   - No dependencies on external frameworks

2. **Data Layer** (`/mobile/src/data`):
   - API client implementation
   - Repository pattern for data access
   - Network requests and response mapping

3. **Presentation Layer** (`/mobile/src/presentation`):
   - UI screens and components
   - User interaction handling
   - View models and presentation logic

**Key Screens**:
- Dashboard: Policy overview and quick actions
- Policies: Policy management and details
- Payments: Payment history with Myanmar mobile payment integration
- Claims: Claim submission and tracking
- Profile: User account management

## Backend API (.NET Core 8.0)

**Framework**: ASP.NET Core Web API
- **Architecture Pattern**: Repository Pattern with clean separation of concerns
- **Database Access**: Entity Framework Core with MSSQL
- **API Design**: RESTful endpoints with standard HTTP methods
- **Serialization**: camelCase JSON (matches React Native TypeScript interfaces)
- **CORS**: Configured for cross-origin requests from mobile app

**Core Components**:
1. **Models** (`/backend/DaiichiLifeAPI/Models`):
   - User, Policy, Claim, Payment, ClaimType entities
   - Data annotations for validation
   - Navigation properties for relationships

2. **Repository Pattern** (`/backend/DaiichiLifeAPI/Repositories`):
   - Generic `IRepository<T>` interface
   - CRUD operations abstraction
   - Async/await for all database operations

3. **Controllers** (`/backend/DaiichiLifeAPI/Controllers`):
   - UsersController, PoliciesController, ClaimsController, PaymentsController
   - RESTful endpoints with proper HTTP verbs
   - Error handling and status codes

4. **Data Context** (`/backend/DaiichiLifeAPI/Data`):
   - ApplicationDbContext with DbSet<T> for all entities
   - Fluent API configuration for relationships
   - Seed data for ClaimTypes reference table

## Database (MSSQL)

**Database**: DaiichiLifeDB
- **Schema Design**: Normalized tables with proper foreign key relationships
- **Referential Integrity**: FK constraints between Claims↔Policies, Claims↔ClaimTypes, Payments↔Policies
- **Indexing**: Unique constraints on PolicyNumber, ClaimNumber; indexes on foreign keys and status fields
- **Data Types**: UNIQUEIDENTIFIER for IDs, DECIMAL(18,2) for monetary values, DATETIME2 for timestamps

**Tables**:
- **Users**: User account information
- **Policies**: Insurance policy details
- **ClaimTypes**: Reference data for claim categories (Medical, Accident, Life, Disability, Critical Illness)
- **Claims**: Claim submissions with ClaimTypeId foreign key
- **Payments**: Payment transactions and history

**Scripts** (`/database-scripts`):
- `01-CreateDatabase.sql`: Database and table creation with constraints
- `02-SeedClaimTypes.sql`: Reference data for claim types
- `03-SeedSampleData.sql`: Sample user, policies, claims, and payments for testing

## API Contract & JSON Serialization

**Critical Configuration**: .NET API configured for camelCase JSON serialization to match React Native TypeScript interfaces

**Example Responses**:
```json
// Policy
{
  "id": "guid",
  "policyNumber": "POL-2025-001",
  "type": "Life Insurance",
  "coverage": 500000000,
  "premium": 150000,
  "status": "Active"
}

// Claim with ClaimType
{
  "id": "guid",
  "claimNumber": "CLM-2025-001",
  "claimTypeId": 1,
  "claimType": {
    "id": 1,
    "name": "Medical",
    "description": "Medical expenses claim"
  },
  "amount": 5000000,
  "status": "Approved"
}
```

---

## Legacy Next.js Architecture (Reference)

**Framework**: Next.js 15 with App Router (React Server Components)
- **Rationale**: Leverages the latest Next.js features for optimal performance, built-in server components for reduced client-side JavaScript, and improved SEO capabilities
- **Rendering Strategy**: Hybrid approach using both server and client components, with "use client" directive for interactive features
- **Routing**: File-based routing with the app directory structure

**UI Component Library**: Radix UI with shadcn/ui (New York style variant)
- **Rationale**: Provides accessible, unstyled primitives that can be customized to match Daiichi Life branding while maintaining WCAG compliance
- **Alternatives Considered**: Material-UI, Ant Design (rejected due to less customization flexibility)
- **Pros**: Full control over styling, excellent accessibility, tree-shakeable
- **Cons**: Requires more initial setup compared to fully-featured UI libraries

**Styling Solution**: Tailwind CSS v4 with CSS Variables
- **Rationale**: Utility-first approach enables rapid development while maintaining design consistency through CSS custom properties for theming
- **Theme System**: OKLCH color space for perceptually uniform colors with light/dark mode support
- **Custom Patterns**: Wave patterns and gradients for brand-specific visual elements

**State Management**: 
- React Context API for global state (language preferences)
- URL-based state management via Next.js routing and search params
- Local component state with useState/useReducer hooks
- **Rationale**: Lightweight approach suitable for this application's complexity level; avoids overhead of Redux/Zustand

**Internationalization (i18n)**:
- Custom Context-based solution (`LanguageProvider`) for English/Myanmar language switching
- **Rationale**: Lightweight implementation for two languages; more complex solutions like next-intl would be overkill
- Translations stored in context with `useLanguage` hook for consumption

## Component Architecture

**Component Organization**:
- `/components`: Shared components (bottom navigation, headers, cards)
- `/components/ui`: Base UI primitives from shadcn/ui
- `/app`: Page-level components following Next.js App Router conventions

**Key Design Patterns**:
- Compound components for complex UI elements (e.g., Cards with Header/Content/Footer)
- Render props and slot patterns for flexible composition
- Server Components by default, Client Components only when interactivity is required

**Modal System**:
- Custom modal implementations for payments, notifications, live chat, and document access
- **Rationale**: More control over UX flow than generic dialog components
- Portal-based rendering for proper z-index stacking

## Navigation Architecture

**Bottom Navigation**: Primary navigation pattern optimized for mobile
- **Rationale**: Thumb-friendly navigation for mobile-first users
- Active state indicators with visual feedback
- Sticky positioning for constant accessibility

**Hamburger Menu**: Secondary navigation for settings and account management
- Slide-in animation from right
- Backdrop overlay for focus management

## Page Structure

**Core Pages**:
- **Dashboard** (`/`): Overview of policies, quick actions, recent activity
- **Policies** (`/policies`): Policy management and details
- **Payments** (`/payments`): Payment history and methods with Myanmar mobile payment integration
- **Documents** (`/documents`): Document access and download (with email verification modal)
- **Profile** (`/profile`): User settings and account management
- **Claims** (`/claims`): Claim submission and tracking
- **Support** (`/support`): Customer support options including live chat
- **Rewards** (`/rewards`): Loyalty program and redemption
- **Membership** (`/membership`): Member benefits and QR code access
- **Products** (`/products`): Insurance product catalog
- **Calculator** (`/calculator`): Premium calculation tool

## External Dependencies

**Analytics & Monitoring**:
- **Vercel Analytics**: User behavior tracking and performance monitoring
- **Integration**: Embedded via `@vercel/analytics/next` package
- **Rationale**: Seamless integration with Vercel hosting platform

**Typography**:
- **Geist Sans & Geist Mono**: Modern font family from Vercel
- **Rationale**: Optimized for digital interfaces with excellent multilingual support

**Icons**:
- **Lucide React**: Comprehensive icon library
- **Rationale**: Lightweight, tree-shakeable, consistent design system

**Payment Integration**:
- Myanmar mobile payment providers: KBZ Pay, AYA Pay, Wave Pay, CB Pay, OK Dollar, MPitesan
- **Implementation**: Custom modal with QR code generation flow
- **Rationale**: Localized payment methods essential for Myanmar market
- **Future Enhancement**: May require actual payment gateway API integration

**Form Validation**:
- React Hook Form with Zod resolvers (via `@hookform/resolvers`)
- **Rationale**: Type-safe form validation with minimal re-renders

**Date Handling**:
- date-fns library
- **Rationale**: Lightweight alternative to moment.js with tree-shaking support

**Carousel/Slider**:
- Embla Carousel React
- **Rationale**: Performant, framework-agnostic carousel with React wrapper

**Animation**:
- TW Animate CSS (Tailwind-based animations)
- **Rationale**: Utility-first animations that integrate seamlessly with Tailwind

## Design System

**Color Palette**: 
- Primary: Daiichi Life Blue (OKLCH-based)
- Accent: Sakura Pink for highlights and CTAs
- Semantic colors for success, warning, error states
- Full light/dark mode support

**Spacing & Layout**:
- Mobile-first responsive design (max-width: 28rem for content)
- Consistent spacing using Tailwind's spacing scale
- Wave pattern backgrounds for brand identity

**Accessibility Considerations**:
- ARIA labels and roles throughout
- Keyboard navigation support
- Focus visible states
- Color contrast compliance (WCAG AA)

## Build & Development

**Build Tools**:
- Next.js built-in bundling (Turbopack/Webpack)
- TypeScript for type safety
- ESLint for code quality
- Package Manager: pnpm

**Development Server**:
- Port 5000 bound to 0.0.0.0 for Replit network access
- Hot module replacement enabled
- Experimental `allowedDevOrigins: ['*.replit.dev']` configured for Replit proxy compatibility

**Replit Configuration** (October 16, 2025):
- Workflow: `pnpm run dev` on port 5000
- Deployment: Autoscale configuration with build and start commands
- Scripts updated for Replit environment:
  - dev: `next dev -p 5000 -H 0.0.0.0`
  - start: `next start -p 5000 -H 0.0.0.0`

**Future Database Integration**:
- Currently static data; architecture supports future Drizzle ORM integration
- Component structure designed for easy data fetching migration