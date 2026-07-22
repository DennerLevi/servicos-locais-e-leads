# Guia de Deploy

Este guia cobre a publicação do template estático em plataformas populares.

## Pré-requisitos

- Build gerado: `npm run build` → `dist/`
- Domínio próprio configurado
- Conta na plataforma de hospedagem

## Cloudflare Pages

### Via Dashboard

1. Faça login em [Cloudflare Pages](https://pages.cloudflare.com)
2. Clique em **Create a project** → **Direct Upload**
3. Faça upload da pasta `dist/`
4. Configure o domínio personalizado em **Custom domains**
5. (Opcional) Configure Web Analytics

### Via Wrangler CLI

```bash
npm install -g wrangler
wrangler pages deploy dist/ --project-name=meu-servico-local
wrangler pages domain add meu-servico-local meudominio.com.br
```

## Netlify

### Via Dashboard

1. Faça login em [Netlify](https://app.netlify.com)
2. Arraste a pasta `dist/` para a área de upload
3. Configure o domínio em **Domain settings**
4. (Opcional) Configure formulários Netlify no endpoint

### Via Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## Vercel

### Via Dashboard

1. Instale a [Vercel CLI](https://vercel.com/docs/cli) ou use o dashboard
2. Conecte o repositório ou faça upload manual
3. Framework: **Other**
4. Build command: `npm run build`
5. Output directory: `dist`

### Via CLI

```bash
npm install -g vercel
vercel --prod
```

## GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

## Checklist de publicação

- [ ] Build de produção executado sem erros
- [ ] Modo definido como `production` em `site.ts`
- [ ] Domínio canônico atualizado em `site.ts`
- [ ] NAP, serviços e conteúdo são reais
- [ ] Formulário aponta para endpoint válido
- [ ] Política de privacidade revisada
- [ ] Analytics configurado apenas com consentimento
- [ ] SSL ativo e redirecionamento HTTP → HTTPS
- [ ] robots.txt e sitemap.xml acessíveis
- [ ] Lighthouse / PageSpeed Insights revisado
- [ ] Teste de navegação completo (desktop e mobile)
- [ ] Backup do template antes de alterações

## Rollback

Mantenha versões anteriores do build:

```bash
# Salve o build atual
cp -r dist dist-v1.0.0

# Se precisar reverter
rm -rf dist
cp -r dist-v1.0.0 dist
# Faça upload novamente
```

## Limites das plataformas gratuitas

| Plataforma | Limite mensal | Observações |
|---|---|---|
| Cloudflare Pages | 500 builds, 1 GB | Ideal para sites estáticos |
| Netlify Free | 100 GB largura, 300 min build | Permite projetos comerciais |
| Vercel Hobby | 100 GB largura | **Uso pessoal** — verificar termos comerciais |
| GitHub Pages | 1 GB, 100 GB/h mês | Público por padrão |