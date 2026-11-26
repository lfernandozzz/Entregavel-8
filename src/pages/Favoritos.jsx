import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Favoritos() {
  const { favorites, toggleFavorite, clearFavorites } = useFavorites();

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Heart className="w-6 h-6 text-rose-500 fill-current" />
            Meus Favoritos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Seus itens salvos ficam armazenados localmente no navegador via Context API + localStorage.
          </p>
        </div>

        {favorites.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearFavorites}>
            <Trash2 className="w-4 h-4 text-rose-500" />
            Limpar Lista
          </Button>
        )}
      </section>

      {/* Lista Vazia */}
      {favorites.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 p-14 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Sua lista de favoritos está vazia
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Explore o catálogo e clique em &quot;Favoritar&quot; nos produtos que desejar acompanhar.
            </p>
          </div>
          <Link to="/catalogo" className="inline-block">
            <Button variant="primary">
              <ShoppingBag className="w-4 h-4" />
              Ir para o Catálogo
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item) => (
            <Card
              key={item.id}
              badge={item.category}
              title={item.title}
              subtitle={`US$ ${item.price.toFixed(2)}`}
              footer={
                <div className="flex items-center justify-between gap-2">
                  <Button variant="ghost" size="sm" onClick={() => toggleFavorite(item)}>
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                    Remover
                  </Button>

                  <Link to={`/produto/${item.id}`}>
                    <Button variant="primary" size="sm">
                      Ver Produto
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              }
            >
              <div className="space-y-3">
                <div className="h-40 rounded-xl bg-slate-100 dark:bg-slate-800 p-3 flex items-center justify-center">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
