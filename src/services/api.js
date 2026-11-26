const BASE_URL = 'https://dummyjson.com';

/**
 * Busca produtos com suporte opcional a termo de pesquisa e filtro de categoria.
 */
export async function buscarProdutos({ busca = '', categoria = 'todas', limite = 12 } = {}) {
  const termoLimpo = busca.trim();
  let endpoint = `${BASE_URL}/products?limit=${limite}`;

  if (termoLimpo) {
    endpoint = `${BASE_URL}/products/search?q=${encodeURIComponent(termoLimpo)}&limit=${limite}`;
  } else if (categoria && categoria !== 'todas') {
    endpoint = `${BASE_URL}/products/category/${encodeURIComponent(categoria)}?limit=${limite}`;
  }

  const resposta = await fetch(endpoint);

  if (!resposta.ok) {
    throw new Error(`Falha ao carregar produtos (HTTP ${resposta.status}).`);
  }

  const dados = await resposta.json();
  return dados.products || [];
}

/**
 * Lista as categorias disponíveis na API pública.
 */
export async function buscarCategorias() {
  const resposta = await fetch(`${BASE_URL}/products/category-list`);

  if (!resposta.ok) {
    throw new Error(`Falha ao carregar categorias (HTTP ${resposta.status}).`);
  }

  const lista = await resposta.json();
  return Array.isArray(lista) ? lista.slice(0, 8) : [];
}

/**
 * Busca os detalhes completos de um produto específico pelo ID.
 */
export async function buscarProdutoPorId(id) {
  const resposta = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`);

  if (resposta.status === 404) {
    return null;
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao carregar detalhes do produto (HTTP ${resposta.status}).`);
  }

  return resposta.json();
}
