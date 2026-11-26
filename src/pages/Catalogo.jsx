import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Loader2,
  AlertTriangle,
  SearchX,
  RotateCcw,
  Heart,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import { buscarProdutos, buscarCategorias } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('todas');
  const [termoInput, setTermoInput] = useState('');
  const [termoBusca, setTermoBusca] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    buscarCategorias()
      .then(setCategorias)
      .catch(() => {
        setCategorias([]);
      });
  }, []);

  const carregarProdutos = useCallback(async () => {
    setLoading(true);
    setErro(null);

    try {
      const lista = await buscarProdutos({
        busca: termoBusca,
        categoria: categoriaAtiva,
        limite: 12,
      });
      setProdutos(lista);
    } catch (err) {
      setErro(err.message || 'Erro ao carregar o catálogo.');
    } finally {
      setLoading(false);
    }
  }, [termoBusca, categoriaAtiva]);

  useEffect(() => {
    carregarProdutos();
  }, [carregarProdutos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCategoriaAtiva('todas');
    setTermoBusca(termoInput);
  };

  const handleSelecionarCategoria = (cat) => {
    setTermoInput('');
    setTermoBusca('');
    setCategoriaAtiva(cat);
  };

  const handleLimparFiltros = () => {
    setTermoInput('');
    setTermoBusca('');
    setCategoriaAtiva('todas');
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho e Filtros */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Catálogo de Produtos
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Pesquise por palavra-chave, filtre por categoria ou acesse os detalhes completos de cada item.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={termoInput}
                onChange={(e) => setTermoInput(e.target.value)}
                placeholder="Buscar produto (ex: phone, laptop)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 text-sm outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950 transition"
              />
            </div>

            <Button type="submit" variant="primary">
              Buscar
            </Button>

            {(termoBusca || categoriaAtiva !== 'todas') && (
              <Button type="button" variant="outline" onClick={handleLimparFiltros} title="Limpar filtros">
                <RotateCcw className="w-4 h-4" />
              </Button>
            )}
          </form>
        </div>

        {/* Filtro rápido por categorias */}
        {categorias.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleSelecionarCategoria('todas')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition ${
                categoriaAtiva === 'todas' && !termoBusca
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              Todas
            </button>
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelecionarCategoria(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize shrink-0 transition ${
                  categoriaAtiva === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat.replace('-', ' ')}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Estado de Loading */}
      {loading && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-14 flex flex-col items-center justify-center text-center space-y-3">
          <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Carregando produtos da API...
          </p>
        </div>
      )}

      {/* Estado de Erro */}
      {erro && !loading && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-red-200 dark:border-red-900/60 p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Erro ao buscar produtos
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{erro}</p>
          </div>
          <Button variant="primary" onClick={carregarProdutos}>
            Tentar Novamente
          </Button>
        </div>
      )}

      {/* Estado Vazio / Não Encontrado */}
      {!loading && !erro && produtos.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-amber-200 dark:border-amber-900/50 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
            <SearchX className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Nenhum produto encontrado
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Não encontramos resultados para &quot;{termoBusca}&quot;. Tente outro termo ou limpe os filtros.
            </p>
          </div>
          <Button variant="primary" onClick={handleLimparFiltros}>
            <RotateCcw className="w-4 h-4" />
            Limpar Busca
          </Button>
        </div>
      )}

      {/* Grid de Produtos */}
      {!loading && !erro && produtos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtos.map((produto) => {
            const favoritado = isFavorite(produto.id);

            return (
              <Card
                key={produto.id}
                badge={produto.category}
                title={produto.title}
                subtitle={`US$ ${produto.price.toFixed(2)}`}
                footer={
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(produto)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                        favoritado
                          ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/70 dark:border-rose-800 dark:text-rose-400'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                      aria-label={favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                    >
                      <Heart className={`w-3.5 h-3.5 ${favoritado ? 'fill-current' : ''}`} />
                      {favoritado ? 'Salvo' : 'Favoritar'}
                    </button>

                    <Link to={`/produto/${produto.id}`}>
                      <Button variant="primary" size="sm">
                        Detalhes
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                }
              >
                <div className="space-y-3">
                  <Link
                    to={`/produto/${produto.id}`}
                    className="block h-44 rounded-xl bg-slate-100 dark:bg-slate-800 p-4 flex items-center justify-center overflow-hidden group"
                  >
                    <img
                      src={produto.thumbnail}
                      alt={produto.title}
                      className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </Link>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {produto.rating}
                    </span>
                    <span>Estoque: {produto.stock} un.</span>
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {produto.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
