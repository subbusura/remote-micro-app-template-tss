import { loggingMiddleware } from '@/middleware/logger'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/health')({
  server: {
    middleware: [loggingMiddleware],
    handlers: {
      GET: async () => {
        return Response.json({ status: 'ok', timestamp: new Date() })
      },
    },
  },
})
