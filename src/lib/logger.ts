import pino from 'pino'

const isDev = process.env.NODE_ENV === 'development'
const isServer = typeof window === 'undefined'

export const logger = pino({
    level: isDev ? 'debug' : 'info',
    formatters: {
        level: (label) => ({ level: label.toUpperCase() }),
    },
    browser: {
        asObject: true,
    },
    transport: (isServer && isDev)
        ? {
            target: 'pino-pretty',
            options: {
                colorize: true,
                ignore: 'pid,hostname',
                translateTime: 'SYS:standard',
            },
        }
        : undefined,
    redact: {
        paths: ['headers.authorization', '*.password', '*.token'],
        censor: '***REDACTED***',
    },
})
