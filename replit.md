# Overview

This is a mobile-first insurance management application built with Next.js 15, designed for Daiichi Life Myanmar. The application provides policyholders with a comprehensive digital platform to manage their insurance policies, make payments, file claims, access documents, and engage with various membership benefits. The interface supports bilingual functionality (English and Myanmar) and features a modern, branded design system using Daiichi Life's blue color palette with sakura pink accents.

**Migration Status**: Successfully migrated from Vercel to Replit on October 16, 2025. The app is configured to run on Replit's environment with proper port bindings and cross-origin settings.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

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