export function Card({
  title,
  subtitle,
  badge,
  footer,
  children,
  className = '',
}) {
  return (
    <article
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors duration-200 ${className}`}
    >
      <div className="p-6">
        {(badge || title || subtitle) && (
          <header className="mb-4">
            {badge && (
              <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 mb-2 capitalize">
                {badge}
              </span>
            )}
            {title && (
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
                {subtitle}
              </p>
            )}
          </header>
        )}

        <div className="text-sm text-slate-600 dark:text-slate-300">{children}</div>
      </div>

      {footer && (
        <footer className="px-6 py-4 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 rounded-b-2xl">
          {footer}
        </footer>
      )}
    </article>
  );
}
