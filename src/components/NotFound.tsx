import { Link } from '@tanstack/react-router'

export function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <div className="text-center max-w-md w-full">
                <h1 className="text-9xl font-black text-slate-200">404</h1>
                <h2 className="text-2xl font-bold text-slate-900 mt-4">Page Not Found</h2>
                <p className="text-slate-600 mt-2 mb-8">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                    Go back home
                </Link>
            </div>
        </div>
    )
}
