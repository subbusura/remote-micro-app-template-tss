import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { bridge } from '@repo/bridge'
import { logger } from '@/lib/logger'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [count, setCount] = useState(0)

  const sendPing = () => {
    logger.info({ type: 'click', action: 'ping' }, 'Sending ping to parent')
    bridge.emit('HANDSHAKE', { version: '1.0.1-ping' }) // Simplified example
    console.log('Ping sent to parent')
  }

  return (
    <div className="p-8 font-sans bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-2xl mx-auto space-y-6 md:space-y-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Remote Micro App
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            This is a secure, authenticated micro-frontend running inside an iframe.
            It communicates with the parent host via a strictly typed bridge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Interactive State</h2>
            <p className="text-slate-500 mb-4">Local component state management example.</p>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                className="w-full md:w-auto min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-5 rounded-lg transition-colors duration-200 shadow-sm shadow-blue-200 active:scale-95 cursor-pointer touch-manipulation flex items-center justify-center"
                onClick={() => setCount((c) => c + 1)}
                aria-label="Increment count"
              >
                Count: {count}
              </button>
            </div>
          </div>

          <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Bridge Communication</h2>
            <p className="text-slate-500 mb-4">Send events securely to the parent app.</p>
            <button
              type="button"
              className="w-full min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-5 rounded-lg transition-colors duration-200 shadow-sm active:scale-95 cursor-pointer touch-manipulation flex items-center justify-center"
              onClick={sendPing}
            >
              Send Ping to Parent
            </button>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400 gap-4 md:gap-0">
            <span>v1.0.0</span>
            <span className="font-mono bg-slate-100 px-2 py-1 rounded">Secure Context: Active</span>
          </div>
        </div>
      </div>
    </div>
  )
}
