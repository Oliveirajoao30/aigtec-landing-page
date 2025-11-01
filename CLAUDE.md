# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vite-based React TypeScript application using shadcn/ui components and Tailwind CSS. This is the corporate landing page for AIGTEC, featuring services, methodology, and contact sections.

## Development Commands

### Start Development Server
```bash
npm run dev
```
Runs on `http://[::]:8080` (port 8080, IPv6 enabled)

### Build for Production
```bash
npm run build
```

### Build for Development Mode
```bash
npm run build:dev
```

### Lint Code
```bash
npm run lint
```

### Preview Production Build
```bash
npm run preview
```

## Architecture

### Application Structure
- **Entry Point**: `src/main.tsx` renders the root `App` component
- **Routing**: Single-page application with React Router
  - Main route: `/` → `Index.tsx`
  - Catch-all: `*` → `NotFound.tsx`
  - Routes are defined in `src/App.tsx`
- **State Management**: TanStack Query (React Query) for server state
- **UI Framework**: shadcn/ui with Radix UI primitives

### Directory Layout
```
src/
├── pages/           # Route components
│   ├── Index.tsx    # Main landing page
│   └── NotFound.tsx # 404 page
├── components/      # Reusable components
│   ├── ui/          # shadcn/ui components (accordion, button, card, etc.)
│   ├── MethodologyTimeline.tsx
│   ├── SolutionsCarousel.tsx
│   └── Vision360Diagram.tsx
├── hooks/           # Custom React hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/             # Utility functions
│   └── utils.ts     # cn() for class merging
└── assets/          # Static assets (images, etc.)
```

### Key Patterns

**Path Aliases** (configured in `vite.config.ts` and `components.json`):
- `@/` → `src/`
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`

**Styling**:
- Tailwind CSS with CSS variables for theming
- Custom theme defined in `tailwind.config.ts` with extended colors, animations, and shadows
- Dark mode support via class strategy
- Global styles in `src/index.css`
- Custom animations: fade-in, slide-up, scale-in, rotate

**Component Library**:
- shadcn/ui components in `src/components/ui/`
- Add new shadcn components via the components registry (configured in `components.json`)
- Toast notifications via Sonner and custom toast hook

**Landing Page Architecture** (`src/pages/Index.tsx`):
- Scroll-based animations using IntersectionObserver
- Smooth scrolling navigation
- Responsive mobile menu
- Form handling with client-side validation
- Main sections: Hero, Services, Methodology, About, Contact

### Adding New Routes

When adding routes, insert them in `src/App.tsx` BEFORE the catch-all `*` route:

```tsx
<Route path="/new-route" element={<NewPage />} />
{/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
<Route path="*" element={<NotFound />} />
```

### Vite Configuration

The dev server is configured for IPv6 support on port 8080.

### TypeScript Configuration

- `tsconfig.json` - Base configuration
- `tsconfig.app.json` - App-specific settings with Vite types
- `tsconfig.node.json` - Node/Vite config file settings
