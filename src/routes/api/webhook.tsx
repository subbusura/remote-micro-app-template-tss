import { createFileRoute } from '@tanstack/react-router'
import { logger } from '@/lib/logger'

export const Route = createFileRoute('/api/webhook')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const payload = await request.json()
          logger.info({ payload }, 'Webhook received')
          return Response.json({ received: true })
        } catch (error) {
          logger.error({ err: error }, 'Webhook Error')
          return Response.json({ error: 'Invalid Payload' }, { status: 400 })
        }
      },
    },
  },
})
