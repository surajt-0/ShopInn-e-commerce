import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center text-center px-4">
      <div>
        <div className="text-8xl font-extrabold text-slate-100 leading-none mb-2">404</div>
        <div className="text-5xl mb-6">😕</div>
        <h1 className="text-2xl font-extrabold text-ink mb-3">Page Not Found</h1>
        <p className="text-slate-400 text-sm mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/" className="btn-primary">Go Home</Link>
          <Link to="/products" className="btn-outline">Browse Products</Link>
        </div>
      </div>
    </div>
  );
}
