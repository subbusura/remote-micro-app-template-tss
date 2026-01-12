
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { useState, useEffect } from 'react'
import { bridge } from '@repo/bridge'
import appCss from '../styles.css?url'

import { NotFound } from '@/components/NotFound'
import { ErrorComponent } from '@/components/ErrorComponent'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Remote Micro App',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
})

function BridgeProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Determine if we are running in an iframe
    const isIframe = window.parent !== window

    if (!isIframe) {
      // Standalone dev mode - simulate ready or allow bypass
      console.warn('Running in standalone mode. Bridge handshake skipped.')
      setReady(true)
      return
    }

    bridge
      .handshake()
      .then(() => {
        setReady(true)
      })
      .catch((err) => {
        console.error('Bridge Handshake Failed', err)
        setError('Connection to host failed')
      })
  }, [])

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-red-50 text-red-600">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Error</h1>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-4 w-4 rounded-full bg-blue-500 mb-2"></div>
          <p className="text-slate-400 text-sm">Connecting to host...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <BridgeProvider>
          <Outlet />
        </BridgeProvider>
        <TanStackRouterDevtoolsPanel />
        <Scripts />
      </body>
    </html>
  )
}
