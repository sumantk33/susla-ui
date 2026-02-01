# Susla UI

A monorepo containing shared UI components and applications built with React, TypeScript, and Tailwind CSS. This repo contains the codebase for Susla's all webapps.

## Requirements

- Node.js >= 22.12.0
- pnpm >= 10.0.0

## Getting Started

Install dependencies:

```bash
pnpm install
```

## Available Scripts

### Development

- `pnpm dev` - Start all packages in development mode
- `pnpm dev:ui` - Start the UI package in watch mode
- `pnpm dev:school` - Start the school app only
- `pnpm dev:super-admin` - Start the super-admin app only

### Build

- `pnpm build` - Build all packages
- `pnpm build:ui` - Build the UI package only
- `pnpm build:school` - Build UI package and school app
- `pnpm build:super-admin` - Build UI package and super-admin app

### Other

- `pnpm lint` - Lint all packages
- `pnpm type-check` - Type check all packages

## Project Structure

```
susla-ui/
├── apps/
│   ├── school/          # School application (React + Vite)
│   └── super-admin/     # Super Admin application (React + Vite)
└── packages/
    └── ui/              # Shared UI component library
```

## Packages

### `@core/ui`

A shared React component library with reusable UI components, layouts, and utilities. Exported as a library that can be consumed by apps in the monorepo.

**Core UI Components:**
- Form Components: Button, Input, Textarea, Select, Checkbox, Switch, Field, Label, Form (with React Hook Form integration)
- Layout Components: Card, Separator, Sheet, Dialog, Alert Dialog, Popover, Tabs, Collapsible
- Navigation: Sidebar, Breadcrumb, Navigation Menu, Link Button
- Data Display: Table, Data Table (with TanStack Table), Avatar, Avatar Group, Badge, Typography, Empty State, Skeleton, Spinner
- Calendar & Date: Calendar, Date Picker, Date Time Picker, Day Picker
- Advanced Components: Command (Command Palette), Dropdown Menu, Tooltip, Scroll Area, Responsive Modal
- Calendar System: Full-featured calendar component with month, week, day, year, and agenda views, drag-and-drop support, event management
- Events Calendar: Single-day and week calendar views
- Animation: Dot Pattern, Render Canvas
- Error Components: Error Boundary, Not Found, Error Display
- Login Components: Login Layout with Floating Paths
- Loader Components: Loading states and skeletons

**Layouts:**
- BaseLayout - Main application layout with sidebar and navigation
- LoginLayout - Authentication page layout

**HOCs (Higher-Order Components):**
- SuspenseWrap - Wraps components with React Suspense
- ErrorBoundary - Catches and handles React errors
- withAuth - Authentication wrapper for protected routes

**Hooks:**
- useForm - Form management hook
- useBreadcrumbs - Breadcrumb navigation hook
- usePaginationParams - Pagination state management
- useAPI - API request hook
- useAPIContext - API context hook
- useMobile - Responsive breakpoint detection

**Context Providers:**
- APIContext - Global API configuration and state
- BreadcrumbContext - Breadcrumb navigation state

**Utilities:**
- `cn` - Class name utility (clsx + tailwind-merge)
- Cookie Utils - Cookie management helpers
- Date Utils - Date formatting and manipulation
- Zod Utils - Schema validation utilities
- Lodash Utils - Lodash helper functions
- Cache Utils - Caching utilities

**Constants:**
- Pagination constants

### `school`

A React application built with Vite that consumes the `@core/ui` package for its UI components. Features admin, teacher, and student modules with dashboard functionality.

### `super-admin`

A React application built with Vite that consumes the `@core/ui` package for its UI components. Provides super admin functionality and management features.
