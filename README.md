# Remote Micro App Platform Template

A production-ready template for building secure, authenticated micro-frontends using [TanStack Start](https://tanstack.com/start), [Tailwind CSS v4](https://tailwindcss.com/), and [React 19](https://react.dev/).

> **Features**:
> - 🔐 **Bridge Architecture**: Secure `postMessage` communication with a parent host (`@repo/bridge`).
> - 📱 **Mobile First**: Optimized for responsive, vertical-scroll priority (critical for iframe contexts).
> - 🪵 **Universal Logging**: Pino-based logger that works in Browser (console JSON) and Server (pretty terminals).
> - 🧱 **Full Stack**: SSR and API routes via TanStack Start.
> - 🎨 **Styling**: Tailwind CSS v4 with Biome linting.

## Getting Started

1.  **Use this template**:
    Click the "Use this template" button on GitHub or clone the repository.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run development server**:
    ```bash
    npm run dev
    ```
    Starts the app on `http://localhost:3000`.

## Architecture

-   **`packages/bridge`**: The communication layer. Publish this or import it in your parent app to ensure type-safe messages.
-   **`src/lib/logger.ts`**: Use this for all logging. It redacts sensitive data automatically.
-   **`src/routes/api`**: Server-side API routes (Health check, Webhooks).
-   **`src/styles.css`**: Enforces strict `overflow-x: hidden` for mobile stability.

## Guidelines

See [GUIDELINES.md](./GUIDELINES.md) for detailed rules on:
-   Mobile Design (44px touch targets).
-   Authentication Context.
-   Coding Standards.

## Deployment

Build for production:

```bash
npm run build
```

Then preview:

```bash
npm run start
```
