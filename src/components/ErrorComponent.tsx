import { Link, useRouter } from '@tanstack/react-router'

export function ErrorComponent({ error }: { error: Error }) {
    const router = useRouter()


    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
            <div className="text-center max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-red-100">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h2>
                <p className="text-sm text-slate-500 mb-6 break-words">
                    {error.message || 'An unexpected error occurred.'}
                </p>
                <div className="flex space-x-4 justify-center">
                    <button
                        onClick={() => {
                            router.invalidate()
                        }}
                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors cursor-pointer"
                    >
                        Try Again
                    </button>
                    <Link
                        to="/"
                        className="px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    )
}
