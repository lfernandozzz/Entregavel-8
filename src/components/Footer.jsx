import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <p>
          <strong>TechStore Explorer</strong> • Aplicação React + Tailwind CSS + React Router
        </p>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Início
          </Link>
          <Link to="/catalogo" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Catálogo
          </Link>
          <Link to="/favoritos" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Favoritos
          </Link>
        </div>
      </div>
    </footer>
  );
}
