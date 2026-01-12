type BridgeEventType = 'HANDSHAKE' | 'AUTH_TOKEN' | 'NAVIGATION' | 'RESIZE'

interface BridgeEventPayload {
    HANDSHAKE: { version: string }
    AUTH_TOKEN: { token: string }
    NAVIGATION: { path: string }
    RESIZE: { width: number; height: number }
}

type EventCallback<T extends BridgeEventType> = (payload: BridgeEventPayload[T]) => void

export class Bridge {
    private static instance: Bridge
    private listeners: Map<BridgeEventType, Set<EventCallback<any>>> = new Map()
    private parentOrigin = '*' // In production, this should be restrictive
    private authToken: string | null = null

    private constructor() {
        if (typeof window !== 'undefined') {
            window.addEventListener('message', this.handleMessage.bind(this))
        }
    }

    public static getInstance(): Bridge {
        if (!Bridge.instance) {
            Bridge.instance = new Bridge()
        }
        return Bridge.instance
    }

    public handshake(): Promise<string> {
        return new Promise((resolve) => {
            // If we already have a token, return it immediately
            if (this.authToken) {
                resolve(this.authToken)
                return
            }

            // Listen for the AUTH_TOKEN event specifically for the handshake
            const authListener = (payload: BridgeEventPayload['AUTH_TOKEN']) => {
                this.authToken = payload.token
                this.off('AUTH_TOKEN', authListener)
                resolve(payload.token)
            }

            this.on('AUTH_TOKEN', authListener)

            // Send the handshake request
            this.emit('HANDSHAKE', { version: '1.0.0' })
        })
    }

    public on<T extends BridgeEventType>(type: T, callback: EventCallback<T>): void {
        if (!this.listeners.has(type)) {
            this.listeners.set(type, new Set())
        }
        this.listeners.get(type)?.add(callback)
    }

    public off<T extends BridgeEventType>(type: T, callback: EventCallback<T>): void {
        this.listeners.get(type)?.delete(callback)
    }

    public emit<T extends BridgeEventType>(type: T, payload: BridgeEventPayload[T]): void {
        if (typeof window !== 'undefined' && window.parent) {
            window.parent.postMessage({ type, payload }, this.parentOrigin)
        }
    }

    public getAuthToken(): string | null {
        return this.authToken
    }

    private handleMessage(event: MessageEvent): void {
        // In production, validate event.origin here

        // biome-ignore lint/suspicious/noExplicitAny: Payload structure varies by type
        const { type, payload } = event.data as { type: BridgeEventType; payload: any }

        if (this.listeners.has(type)) {
            this.listeners.get(type)?.forEach((callback) => callback(payload))
        }
    }
}

export const bridge = Bridge.getInstance()
