import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-bold text-emerald-600">404</p>
      <h2 className="mt-4 text-2xl font-bold">Page not found</h2>
      <p className="muted mt-2">The page you are looking for does not exist.</p>

      <Link to="/" className="btn-primary mt-6">
        Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFound