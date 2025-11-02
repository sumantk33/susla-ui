# Susla UI

A monorepo containing shared UI components and applications built with React, TypeScript, and Tailwind CSS. This repo contains the codebase for Susla's all webapps.

## Requirements

- Node.js >= 24.0.0
- pnpm >= 10.0.0

## Getting Started

Install dependencies:

```bash
pnpm install
```

## Available Scripts

### Development

- `pnpm dev` - Start all packages in development mode
- `pnpm dev:school` - Start the school app only
- `pnpm dev:ui` - Start the UI package in watch mode

### Build

- `pnpm build` - Build all packages
- `pnpm build:school` - Build UI package and school app

### Other

- `pnpm lint` - Lint all packages
- `pnpm type-check` - Type check all packages

## Project Structure

```
susla-ui/
├── apps/
│   └── school/          # School application (React + Vite)
└── packages/
    └── ui/              # Shared UI component library
```

## Packages

### `@core/ui`

A shared React component library with reusable UI components, layouts, and utilities. Exported as a library that can be consumed by apps in the monorepo.

**Components include:**

- Core Components (Button, Card, Input, Field, Label, Separator stc.)
- Layouts (BaseLayout)
- HOCs (SuspenseWrap)
- Utilities (cn)

### `school`

A React application built with Vite that consumes the `@core/ui` package for its UI components.
