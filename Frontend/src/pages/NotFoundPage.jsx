/**
 * 404 Not Found Page — Redesigned for Desi Zaika
 */

import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center py-20 px-4 sm:px-6 bg-[#fdfbf7]">
      <div className="bg-white p-10 sm:p-14 rounded-3xl border border-stone-200 shadow-warm text-center max-w-lg w-full">
        <span className="text-6xl block mb-4">🍲</span>
        <h1 className="text-5xl font-black text-slate-900 font-serif tracking-tight mb-2">404</h1>
        <h2 className="text-xl font-extrabold text-slate-800 mb-2">Page Not Found</h2>
        <p className="text-xs text-slate-500 mb-8 leading-relaxed">
          The dish or page you are looking for might have been moved or is currently unavailable.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold transition shadow-xs"
          >
            Return to Home
          </Link>
          <Link
            to="/menu"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold transition shadow-xs"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
