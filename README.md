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

## 🚀 Como Rodar Localmente

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/SEU-USUARIO/techstore-explorer.git
   cd techstore-explorer
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Valide o lint e gere o build de produção:**
   ```bash
   npm run lint
   npm run build
   ```

---

## 🤔 Reflexão (Para Pensar)

### 1. Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor?

Ter um projeto publicado online e bem documentado transforma afirmações teóricas do currículo em **evidência prática e verificável** de competência técnica. Quando um projeto está acessível por um link de deploy funcional:

- **Validação imediata de entrega ponta a ponta:** Demonstra que o desenvolvedor não apenas escreve componentes isolados, mas sabe estruturar uma aplicação completa, integrar APIs reais, tratar erros, cuidar da responsividade e concluir o ciclo até a publicação em produção.
- **Redução de atrito na avaliação:** Avaliadores, clientes e líderes técnicos conseguem testar a experiência real do usuário em segundos no computador ou celular, sem precisar configurar ambiente local ou instalar dependências.
- **Maturidade de engenharia:** A presença de configuração de rotas SPA (*fallback*), build limpo sem erros de lint e organização clara de pastas evidencia atenção aos detalhes que fazem diferença em ambientes profissionais.

### 2. Por que o README é a primeira coisa que um recrutador lê?

Em processos seletivos e revisões técnicas, recrutadores e tech leads analisam dezenas de repositórios em pouco tempo. O `README.md` funciona como a **vitrine executiva do projeto**:

- **Contexto rápido sem abrir dezenas de arquivos:** Em poucos segundos, o leitor entende qual problema a aplicação resolve, quais tecnologias foram escolhidas e onde acessar o deploy online.
- **Comunicação técnica:** Saber documentar arquitetura, decisões e instruções de uso mostra clareza de raciocínio e habilidade de colaboração em equipe — qualidades tão valorizadas quanto o código em si.
- **Impacto visual:** Prints de tela (Desktop e Mobile) e uma estrutura organizada despertam interesse imediato e convidam o avaliador a explorar o código-fonte com uma percepção positiva desde o primeiro segundo.
