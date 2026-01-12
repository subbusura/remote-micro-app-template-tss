import { bridge } from '@repo/bridge'

interface RequestOptions extends RequestInit {
    params?: Record<string, string>
}

// Simple wrapper around fetch to inject auth token
export const apiClient = async <T>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
    const token = bridge.getAuthToken()

    const headers = new Headers(options.headers)
    headers.set('Content-Type', 'application/json')

    if (token) {
        headers.set('Authorization', `Bearer ${token}`)
    }

    const url = new URL(endpoint, window.location.origin) // Assuming relative API paths or full URLs
    if (options.params) {
        Object.entries(options.params).forEach(([key, value]) => {
            url.searchParams.append(key, value)
        })
    }

    const response = await fetch(url.toString(), {
        ...options,
        headers,
    })

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    // Handle 204 No Content
    if (response.status === 204) {
        // biome-ignore lint/suspicious/noExplicitAny: 204 means no content, so casting is safe/necessary
        return null as any
    }

    return response.json()
}
