import { Link } from 'react-router-dom';
import { ArrowRight, Search, Heart, Smartphone, Sparkles } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useFavorites } from '../hooks/useFavorites';

export function Home() {
  const { favoritesCount } = useFavorites();

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm transition-colors">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Projeto Final • Aplicação SPA Completa
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-3xl leading-tight">
          Explore produtos, compare detalhes e salve seus{' '}
          <span className="text-indigo-600 dark:text-indigo-400">favoritos</span> em tempo real.
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Aplicação web responsiva construída com React, Tailwind CSS, React Router e Context API,
          consumindo dados reais de uma API REST pública com navegação instantânea.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/catalogo">
            <Button variant="primary" size="lg">
              Explorar Catálogo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <Link to="/favoritos">
            <Button variant="outline" size="lg">
              <Heart className="w-4 h-4 text-rose-500" />
              Meus Favoritos ({favoritesCount})
            </Button>
          </Link>
        </div>
      </section>

      {/* Destaques da Aplicação */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          badge="Busca & Filtros"
          title="Catálogo Dinâmico"
          footer={
            <Link to="/catalogo" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Acessar catálogo completo &rarr;
            </Link>
          }
        >
          <div className="flex items-start gap-3">
            <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <p>
              Pesquise por nome ou filtre por categoria diretamente na API pública com feedback de carregamento e tratamento de erros.
            </p>
          </div>
        </Card>

        <Card
          badge="Persistência Local"
          title="Lista de Favoritos"
          footer={
            <Link to="/favoritos" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Ver itens salvos ({favoritesCount}) &rarr;
            </Link>
          }
        >
          <div className="flex items-start gap-3">
            <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <p>
              Salve seus produtos preferidos usando Context API com sincronização automática no{' '}
              <strong>localStorage</strong> do navegador.
            </p>
          </div>
        </Card>

        <Card
          badge="Mobile-First"
          title="Design Responsivo & Dark Mode"
          footer={
            <Link to="/produto/1" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Testar rota dinâmica (/produto/1) &rarr;
            </Link>
          }
        >
          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p>
              Interface adaptável para celular, tablet e desktop com alternância instantânea entre tema claro e escuro.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
