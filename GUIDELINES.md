# Project Guidelines & Context

## Project Overview
**Remote Micro App Platform**: A strictly typed, secure, and responsive micro-frontend application designed to run within an iframe of a parent host.

## Technology Stack
- **Framework**: TanStack Start (React 19, SSR/Client Hybrid)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript (Strict)
- **Communication**: Custom `Bridge` package (`@repo/bridge`) for `postMessage` security.
- **Logging**: Universal Pino Logger (`src/lib/logger.ts`)

## Design Guidelines

### Mobile Support (Critical)
1.  **Responsive Layouts**: UI must adjust automatically to smaller screens. Prioritize vertical stacking (flex-col) on mobile.
2.  **Vertical Scroll Priority**: 
    -   **Avoid horizontal scrolling** elements if possible.
    -   Global styles enforce `overflow-x: hidden` and `touch-action: manipulation`.
3.  **Touch Targets**: 
    -   Interactive elements (buttons, inputs) must be at least **44px** high.
    -   Use `min-h-[44px]` utility.

## Architecture

### Server Routes
- Found in `src/routes/api/*.tsx`.
- Must use `createFileRoute` with `server` property.
- Responses should be strictly JSON via `Response.json()`.

### Middleware
- **Logger**: Uses `src/middleware/logger.ts` to intercept and log requests.
- **Client**: `src/lib/api/client.ts` automatically injects Auth tokens from the Bridge.
