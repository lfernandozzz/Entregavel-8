import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Loader2,
  AlertTriangle,
  SearchX,
  Heart,
  Star,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { buscarProdutoPorId } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { Button } from '../components/Button';

export function ProdutoDetalhes() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    let ativo = true;

    async function carregarDetalhes() {
      setLoading(true);
      setErro(null);

      try {
        const dados = await buscarProdutoPorId(id);
        if (ativo) {
          setProduto(dados);
        }
      } catch (err) {
        if (ativo) {
          setErro(err.message || 'Falha ao carregar detalhes do produto.');
        }
      } finally {
        if (ativo) {
          setLoading(false);
        }
      }
    }

    carregarDetalhes();

    return () => {
      ativo = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-16 flex flex-col items-center justify-center text-center space-y-3">
        <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Carregando detalhes do produto #{id}...
        </p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-red-200 dark:border-red-900/60 p-10 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-red-600 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Erro na requisição</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{erro}</p>
        <Link to="/catalogo" className="inline-block">
          <Button variant="primary">Voltar ao Catálogo</Button>
        </Link>
      </div>
    );
  }

  if (!produto) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-amber-200 dark:border-amber-900/60 p-10 text-center space-y-4">
        <SearchX className="w-10 h-10 text-amber-600 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Produto #{id} não encontrado
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          O item solicitado não existe na base de dados da API.
        </p>
        <Link to="/catalogo" className="inline-block">
          <Button variant="primary">Explorar Catálogo</Button>
        </Link>
      </div>
    );
  }

  const favoritado = isFavorite(produto.id);
  const imagemPrincipal = produto.images?.[0] || produto.thumbnail;

  return (
    <div className="space-y-6">
      <div>
        <Link to="/catalogo">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Catálogo
          </Button>
        </Link>
      </div>

      <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Imagem */}
          <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-800/70 p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
            <img
              src={imagemPrincipal}
              alt={produto.title}
              className="max-h-80 object-contain drop-shadow"
            />
          </div>

          {/* Informações */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold capitalize bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {produto.category}
                </span>
                {produto.brand && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Marca: {produto.brand}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {produto.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  US$ {produto.price.toFixed(2)}
                </span>

                {produto.discountPercentage > 0 && (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    -{produto.discountPercentage}% OFF
                  </span>
                )}

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 dark:text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  {produto.rating} / 5
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {produto.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center gap-2.5">
                  <PackageCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    Disponibilidade: <strong>{produto.stock} unidades em estoque</strong>
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{produto.warrantyInformation || 'Garantia padrão de fábrica'}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <Button
                variant={favoritado ? 'danger' : 'primary'}
                size="lg"
                onClick={() => toggleFavorite(produto)}
              >
                <Heart className={`w-4 h-4 ${favoritado ? 'fill-current' : ''}`} />
                {favoritado ? 'Remover dos Favoritos' : 'Salvar nos Favoritos'}
              </Button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
