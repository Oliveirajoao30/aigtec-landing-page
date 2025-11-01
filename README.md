<div align="center">
  <img src="src/assets/logo_AIGTEC.png" alt="AIGTEC Logo" width="200"/>

  # AIGTEC - Consultoria Estratégica em IA

  Automação inteligente com IA, criada sob medida para os desafios da sua operação.

  [Website](https://aigtec.com.br) · [Instagram](https://instagram.com/aigtec) · [Contato](mailto:contatoaigtec@gmail.com)
</div>

---

## 📖 Sobre o Projeto

Landing page corporativa da AIGTEC - empresa de consultoria estratégica especializada em implementação de soluções de Inteligência Artificial End-to-End personalizadas para empresas B2B.

### ✨ Funcionalidades

- 🎨 Design moderno e responsivo
- 📱 Mobile-first approach
- 🚀 Performance otimizada (lazy loading de imagens)
- 📬 Formulário de contato integrado (Formspree)
- 🔒 Headers de segurança HTTP implementados
- ♿ Acessibilidade considerada
- 🎯 SEO otimizado

## 🛠️ Tecnologias

Este projeto foi construído com:

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Routing:** [React Router](https://reactrouter.com/)
- **State Management:** [TanStack Query](https://tanstack.com/query)
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Como Rodar Localmente

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd aigtec-future-now
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra o navegador em `http://localhost:8080`

## 📜 Scripts Disponíveis

```bash
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Build para produção
npm run build:dev    # Build em modo desenvolvimento
npm run preview      # Preview do build de produção
npm run lint         # Executa linter (ESLint)
```

## 📁 Estrutura do Projeto

```
src/
├── assets/              # Imagens e recursos estáticos
├── components/          # Componentes React
│   ├── ui/             # Componentes shadcn/ui
│   ├── SolutionsCarousel.tsx
│   ├── MethodologyTimeline.tsx
│   └── Vision360Diagram.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utilitários
├── pages/              # Páginas/Rotas
│   ├── Index.tsx      # Landing page principal
│   └── NotFound.tsx   # Página 404
└── main.tsx           # Entry point

public/
├── .htaccess          # Configurações Apache/LiteSpeed
├── robots.txt         # SEO - instruções para crawlers
├── favicon.ico        # Favicon
└── og-image.png       # Open Graph image para redes sociais
```

## 🌐 Deploy

O site está hospedado na **Hostinger** com as seguintes configurações:

- ✅ HTTPS ativo (SSL)
- ✅ Headers de segurança HTTP
- ✅ Compressão GZIP
- ✅ Cache otimizado

### Como fazer deploy:

1. Build do projeto:
```bash
npm run build
```

2. Upload da pasta `dist/` para o servidor via FTP ou File Manager

3. Certifique-se de que o arquivo `.htaccess` está na raiz

## 🔒 Segurança

Este projeto implementa as seguintes medidas de segurança:

- ✅ X-Frame-Options (proteção contra clickjacking)
- ✅ X-Content-Type-Options (prevenção de MIME sniffing)
- ✅ Referrer-Policy (privacidade)
- ✅ Permissions-Policy (bloqueio de APIs sensíveis)
- ✅ Content-Security-Policy (proteção XSS)
- ✅ Strict-Transport-Security (HSTS - força HTTPS)

## 📞 Contato

**AIGTEC - Consultoria Estratégica em IA**

- 📧 Email: contatoaigtec@gmail.com
- 📱 Telefone: (21) 96549-6962
- 📷 Instagram: [@aigtec](https://instagram.com/aigtec)
- 🌐 Website: [aigtec.com.br](https://aigtec.com.br)

## 📄 Licença

© 2025 AIGTEC. Todos os direitos reservados.

---

<div align="center">
  Desenvolvido com ❤️ pela equipe AIGTEC
</div>
