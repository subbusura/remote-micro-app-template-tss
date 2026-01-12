import { createMiddleware } from '@tanstack/react-start'
import { logger } from '@/lib/logger'

// @ts-expect-error - context typing is strict
export const loggingMiddleware = createMiddleware().server(async ({ next, context }) => {
    const start = performance.now()
    const result = await next()
    const duration = performance.now() - start

    logger.info({
        type: 'request',
        duration: `${duration.toFixed(2)}ms`,
    }, 'Request processed')

    return result
})
