# Guia de Customização

Este guia descreve como adaptar o template para um novo negócio local.

## 1. Configuração central

Edite `src/config/site.ts`:

### Mode

```ts
mode: 'production', // ou 'demo' para desenvolvimento
```

### Marca

```ts
brand: {
  name: 'Nome da Sua Empresa',
  legalName: 'Razão Social Ltda.',
  description: 'Descrição curta para SEO e meta tags.',
  tagline: 'Slogan da empresa.',
  favicon: '/favicon.svg',
}
```

### NAP (Nome, Endereço, Telefone)

```ts
nap: {
  phone: '5511999999999',      // apenas números
  phoneFormatted: '(11) 99999-9999',
  whatsapp: '5511999999999',   // apenas números
  whatsappMessage: 'Olá! Gostaria de solicitar um orçamento.',
  email: 'contato@empresa.com',
  address: {
    street: 'Rua Exemplo, 123',
    neighborhood: 'Bairro',
    city: 'Cidade',
    state: 'SP',
    zip: '01001-000',
    // Opcional:
    coordinates: { lat: -23.55052, lng: -46.63331 },
    mapUrl: 'https://maps.app.goo.gl/...',
  },
}
```

> Se o negócio não tem endereço público, remova o objeto `address`.

### Serviços

Cada serviço tem:

```ts
{
  slug: 'nome-do-servico',       // usado na URL
  title: 'Nome do Serviço',
  summary: 'Resumo curto (cards)',
  description: 'Descrição completa (página do serviço)',
  icon: 'snowflake',             // snowflake | tool | sparkles
  benefits: ['Benefício 1', 'Benefício 2'],
  process: [
    { step: '1. Etapa', description: 'Descrição da etapa' },
  ],
  cta: 'Texto do CTA',
}
```

### Horários

```ts
hours: [
  { days: 'Segunda a Sexta', open: '08:00', close: '18:00' },
  { days: 'Sábado', open: '08:00', close: '13:00' },
  { days: 'Domingo', open: '', close: '', isClosed: true },
],
```

### Áreas atendidas

```ts
areas: [
  { region: 'Cidade — Região', description: 'Bairros atendidos.' },
],
```

### FAQ

```ts
faq: [
  { question: 'Pergunta?', answer: 'Resposta.' },
],
```

### Integrações

```ts
integrations: {
  formEndpoint: 'https://seu-endpoint.com/api/lead', // ou undefined
  scheduleUrl: 'https://calendly.com/seu-link',       // ou vazio
  analytics: {
    cloudflare: 'SEU_TOKEN',  // Cloudflare Web Analytics
    // ga4: 'G-XXXXXXXXXX',
    // gtm: 'GTM-XXXXXXX',
    // pixel: '1234567890',
  },
}
```

## 2. Checklist antes de production

- [ ] `mode` está como `'production'`
- [ ] Nome, telefone, e-mail e endereço são reais
- [ ] Serviços descritos são realmente oferecidos
- [ ] FAQ contém perguntas e respostas verdadeiras
- [ ] Áreas atendidas correspondem à operação real
- [ ] Endpoint de formulário é válido e tem antispam
- [ ] Link de agenda (se houver) é funcional
- [ ] Mapa aponta para local real
- [ ] Imagens são próprias ou licenciadas
- [ ] Política de privacidade foi revisada juridicamente
- [ ] SEO: URL canônica, description, Open Graph
- [ ] Analytics configurado com consentimento adequado
- [ ] `noindex` foi removido (não está mais em demo)
- [ ] Domínio e certificado SSL configurados

## 3. Nichos permitidos

O template pode ser adaptado para:

- ✅ Climatização e refrigeração
- ✅ Manutenção predial e residencial
- ✅ Limpeza profissional
- ✅ Construção e reformas
- ✅ Instalações elétricas e hidráulicas
- ✅ Estética e bem-estar (com revisão de alegações)
- ✅ Serviços automotivos
- ✅ Pet care e serviços veterinários
- ⚠️ Saúde: requer revisão de conselho profissional
- ⚠️ Advocacia: requer revisão de OAB e código de ética

## 4. Preservando a configuração

```bash
# Crie uma cópia do template para cada cliente
cp -r climacerto-template novo-cliente
cd novo-cliente
# Edite apenas src/config/site.ts e os assets
npm install
npm run build
```