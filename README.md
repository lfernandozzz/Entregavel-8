# 🛍️ TechStore Explorer

Aplicação web moderna e responsiva (**Single Page Application**) desenvolvida em **React**, **Tailwind CSS**, **React Router DOM** e **Context API**, integrada à API pública **DummyJSON** para consulta, filtragem, visualização detalhada e salvamento de produtos favoritos.

---

## 🌐 Links de Acesso (Deploy & Repositório)

- **Aplicação Online (Deploy):** [https://techstore-explorer.vercel.app](https://techstore-explorer.vercel.app) *(substitua pelo link gerado após publicar na Vercel ou Netlify)*
- **Repositório GitHub:** [https://github.com/SEU-USUARIO/techstore-explorer](https://github.com/SEU-USUARIO/techstore-explorer)

---

## 📸 Prints de Tela (Desktop & Mobile)

### Versão Desktop
![Preview Desktop](./docs/screenshot-desktop.png)

### Versão Mobile (Responsiva)
![Preview Mobile](./docs/screenshot-mobile.png)

---

## ✨ Funcionalidades Principais

- **Catálogo Dinâmico com API Pública:** Listagem de produtos reais com busca por palavra-chave e filtro rápido por categorias.
- **Página de Detalhes Dinâmica (`/produto/:id`):** Captura do parâmetro da URL via `useParams()` para exibir especificações completas, desconto, avaliação, estoque e garantia.
- **Lista de Favoritos Persistente (`/favoritos`):** Adição e remoção de produtos favoritos via `FavoritesContext` com salvamento automático no `localStorage` e contador em tempo real na barra de navegação.
- **Tema Claro e Escuro (`ThemeContext`):** Alternância global entre *Light Mode* e *Dark Mode* com persistência da preferência do usuário.
- **Resiliência de Interface:** Feedback visual claro para todos os estados assíncronos (**Loading**, **Error**, **404 / Não Encontrado** e **Success**).
- **SPA Fallback Configurado:** Inclui `vercel.json` e `public/_redirects` para garantir que recarregamentos ou links diretos em sub-rotas não gerem erro 404 em produção.

---

## 🛠️ Tecnologias Utilizadas

- **React 18** (Hooks: `useState`, `useEffect`, `useCallback`, `useContext`)
- **Vite** (Bundler e servidor de desenvolvimento ultrarrápido)
- **Tailwind CSS** (Estilização utilitária responsiva *mobile-first* e suporte a *dark mode*)
- **React Router DOM v6** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `useParams`)
- **Context API + LocalStorage** (Gerenciamento de estado global para Tema e Favoritos)
- **Lucide React** (Biblioteca de ícones)
- **ESLint** (Padronização e validação estática de código)

---

## 📁 Estrutura de Pastas

```text
├── docs/                  # Capturas de tela utilizadas na documentação
├── public/
│   └── _redirects         # Regra de SPA Fallback para deploy na Netlify
├── src/
│   ├── components/        # Componentes reutilizáveis (Button, Card, Header, Footer, Layout)
│   ├── contexts/          # Provedores globais (ThemeContext, FavoritesContext)
│   ├── hooks/             # Hooks customizados (useTheme, useFavorites)
│   ├── pages/             # Páginas roteadas (Home, Catalogo, ProdutoDetalhes, Favoritos)
│   ├── services/          # Camada de comunicação HTTP com a API (api.js)
│   ├── App.jsx            # Árvore de rotas e provedores globais
│   ├── index.css          # Configuração base do Tailwind CSS
│   └── main.jsx           # Ponto de entrada da aplicação
├── .eslintrc.cjs          # Regras de lint para validação antes do build
├── vercel.json            # Regra de rewrite SPA Fallback para deploy na Vercel
└── package.json           # Dependências e scripts (dev, build, lint, preview)
```

---


