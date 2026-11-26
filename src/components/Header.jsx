import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Layers, Home, ShoppingBag, Heart, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useFavorites } from '../hooks/useFavorites';
import { Button } from './Button';

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { favoritesCount } = useFavorites();

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Marca */}
        <Link
          to="/"
          onClick={() => setMenuAberto(false)}
          className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900 dark:text-white"
        >
          <span className="p-2 rounded-xl bg-indigo-600 text-white">
            <Layers className="w-5 h-5" />
          </span>
          <span>
            TechStore<span className="text-indigo-600 dark:text-indigo-400">Explorer</span>
          </span>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Navegação Principal">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-4 h-4" />
            Início
          </NavLink>

          <NavLink to="/catalogo" className={navLinkClass}>
            <ShoppingBag className="w-4 h-4" />
            Catálogo
          </NavLink>

          <NavLink to="/favoritos" className={navLinkClass}>
            <Heart className="w-4 h-4" />
            Favoritos
            {favoritesCount > 0 && (
              <span className="px-1.5 py-0.2 text-[11px] font-bold rounded-full bg-rose-500 text-white">
                {favoritesCount}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Ações: Tema + Menu Mobile */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Escuro</span>
              </>
            )}
          </Button>

          <button
            type="button"
            onClick={() => setMenuAberto((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Responsivo */}
      {menuAberto && (
        <nav
          className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-1.5 shadow-lg"
          aria-label="Navegação Mobile"
        >
          <NavLink to="/" end onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <span className="inline-flex items-center gap-2.5">
              <Home className="w-4 h-4" />
              Início
            </span>
          </NavLink>

          <NavLink to="/catalogo" onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <span className="inline-flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4" />
              Catálogo
            </span>
          </NavLink>

          <NavLink to="/favoritos" onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <span className="inline-flex items-center gap-2.5">
              <Heart className="w-4 h-4" />
              Favoritos
            </span>
            {favoritesCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-500 text-white">
                {favoritesCount}
              </span>
            )}
          </NavLink>
        </nav>
      )}
    </header>
  );
}
