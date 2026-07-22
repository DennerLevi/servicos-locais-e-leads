# 🏠 ClimaCerto Serviços — Template de Serviços Locais

> **Status:** Demonstração — Empresa fictícia  
> **Stack:** Astro + TypeScript + Tailwind CSS + React Islands  
> **Geração:** Estática (SSG) — portátil entre Vercel, Cloudflare Pages, Netlify

Template mobile-first para negócios locais que vendem serviços por região: climatização, manutenção, limpeza, construção, instalações, estética, bem-estar e outros.

## 🚀 Começando

### Pré-requisitos

- Node.js 20+
- npm 10+

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:4321`

### Build

```bash
npm run build
```

O resultado estático estará em `dist/`.

### Preview

```bash
npm run preview
```

## 🗂️ Estrutura

```
src/
  pages/          # Páginas e rotas
  layouts/        # Layout base com SEO e metadata
  components/     # UI, seções, navegação, CTAs e formulários
  config/site.ts  # Configuração central (marca, NAP, serviços, etc.)
  styles/         # Tema CSS e design tokens
  lib/            # Utilitários (schema, UTM, formatação)
public/           # Assets estáticos
docs/             # Guias de customização e deploy
```

## ⚙️ Configuração

Toda a configuração do site está centralizada em `src/config/site.ts`:

- `mode`: `'demo'` | `'production'`
- `brand`: nome, descrição, tagline, favicon
- `nap`: telefone, WhatsApp, e-mail, endereço
- `hours`: horários de atendimento
- `areas`: regiões atendidas
- `services`: lista de serviços com páginas estáticas
- `faq`: perguntas frequentes
- `cta`: botões principais
- `seo`: URL canônica, locale
- `integrations`: formulário, agenda, analytics
- `legal`: política de privacidade
- `navigation`: links do menu

## 📄 Páginas

| Rota | Descrição |
|---|---|
| `/` | Home com hero, serviços, processo, FAQ e CTA |
| `/servicos` | Listagem de serviços |
| `/servicos/[slug]` | Página de serviço individual |
| `/empresa` | Sobre a empresa |
| `/areas` | Áreas atendidas |
| `/faq` | Perguntas frequentes |
| `/contato` | Contato e formulário de orçamento |
| `/privacidade` | Política de privacidade |
| `/robots.txt` | Robots.txt |
| `/sitemap.xml` | Sitemap XML |

## 🎨 Design Tokens

- **Paleta:** Verde-petróleo (primary), Amarelo solar (accent), Creme (warm), Grafite (surface)
- **Tipografia:** Inter (sans-serif)
- **Componentes:** card, btn-primary, btn-accent, btn-outline, section-title

## 📱 Funcionalidades

- ✅ Mobile-first com CTA fixo no celular
- ✅ Menu responsivo acessível
- ✅ FAQ com accordion sem JavaScript pesado
- ✅ Formulário de orçamento com estados completos
- ✅ WhatsApp e telefone com links diretos
- ✅ Modo demo com noindex e aviso de empresa fictícia
- ✅ SEO: meta tags, Open Graph, sitemap, robots.txt
- ✅ Schema LocalBusiness (apenas em production)
- ✅ Acessibilidade: skip link, foco visível, prefers-reduced-motion
- ✅ Configuração centralizada em um único arquivo

## 📖 Próximos passos

Consulte os guias em `docs/`:
- [Guia de Customização](docs/CUSTOMIZATION.md)
- [Guia de Deploy](docs/DEPLOYMENT.md)

## 📝 Licença

Template base — licenciamento a definir por contrato com cada cliente.