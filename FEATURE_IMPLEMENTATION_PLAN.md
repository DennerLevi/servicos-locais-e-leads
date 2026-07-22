# Plano de implementação — Template de Serviços Locais e Leads

## Controle do documento

- Complexidade: intermediária.
- Estado geral: implementação concluída; todas as 7 etapas executadas.
- Data da pesquisa e das decisões: 21/07/2026.
- Pasta de destino: C:\Users\denne\Downloads\Sites\02-servicos-locais-leads.
- Primeiro tópico executável: ETAPA-001.
- Natureza do produto: template standalone e clonável para negócios locais, sem assinatura e sem painel central.

## Resumo

Este plano define um site mobile-first para empresas que vendem serviços em uma região: climatização, manutenção, limpeza, construção, instalações, estética, bem-estar e outros negócios com contato rápido, orçamento ou agendamento.

A demonstração poderá usar a empresa conceitual e explicitamente fictícia “ClimaCerto Serviços”. A direção visual será clara, próxima e confiável, com verde-petróleo, amarelo solar e fundo quente, fotografia licenciada, cartões objetivos e CTAs de telefone e WhatsApp priorizados no celular.

O template usará Astro e TypeScript, Tailwind CSS e React apenas em ilhas realmente interativas. O resultado será estático, portátil e sem banco. Dados locais, marca, serviços, áreas atendidas, horários, contatos, SEO e integrações ficarão centralizados para que uma cópia possa virar outro negócio sem editar dezenas de componentes.

## Evidências e motivação

Uma amostra exploratória de 12 anúncios públicos recentes de Workana e 99Freelas, consultada em 21/07/2026, apresentou responsividade em 12/12, objetivo explícito de conversão em 8/12, SEO em 7/12, performance em 7/12, WhatsApp em 7/12 e formulário em 5/12. A amostra é direcional, não aleatória, e tem maior peso de 99Freelas.

Referências especialmente relacionadas a serviços locais:

- [Landing page para empresa de limpeza residencial](https://www.99freelas.com.br/project/criacao-de-landing-page-para-empresa-de-limpeza-residencial-florida-eua-760940)
- [Site de clínica com agendamento e confirmações](https://www.99freelas.com.br/project/site-para-clinica-com-agendamento-online-e-confirmacoes-automaticas-674725)
- [Projeto com três sites responsivos para saúde e serviços](https://www.99freelas.com.br/project/criacao-de-3-sites-responsivos-734020)
- [Site institucional de home care com foco em geração de leads](https://www.99freelas.com.br/project/desenvolvedor-wordpress-com-foco-em-geracao-de-leads-site-institucional-ndash-740020)
- [Site institucional simples para presença, serviços, contato e WhatsApp](https://www.99freelas.com.br/project/criacao-de-site-institucional-simples-apenas-presenca-online-748872?fs=t)

Inferência de produto: serviços locais precisam de uma jornada diferente do institucional B2B. Telefone, WhatsApp, área atendida, horário, confiança e redução de objeções têm prioridade maior que blog extenso ou narrativa corporativa.

## Contexto e fluxo atual

Fatos verificados:

- A pasta C:\Users\denne\Downloads\Sites estava vazia no início do planejamento.
- Não existe código, marca, conteúdo, domínio, conta de hospedagem ou integração.
- Não foram fornecidos endereço, telefone, avaliações, imagens, agenda, endpoint ou credenciais de um negócio real.
- A base poderá atender setores regulados, mas obrigações específicas de saúde, advocacia, estética ou outro conselho não foram definidas e não pertencem ao núcleo genérico.

### FLUXO ATUAL

~~~text
Não existe site.
Não existe processo de orçamento ou agendamento.
Não existe configuração para dados locais, SEO ou publicação.
~~~

## Comportamento esperado

### Jornada pública

~~~text
Visitante chega pelo celular ou busca local
  -> entende serviço e região atendida
  -> confere processo, diferenciais e informações reais de confiança
  -> escolhe serviço
  -> liga, abre WhatsApp, agenda externamente ou preenche orçamento
  -> recebe confirmação e expectativa clara de retorno
~~~

### Jornada de clonagem

~~~text
Desenvolvedor copia o template
  -> define nicho, marca e área atendida
  -> substitui serviços, fotos e informações de confiança
  -> configura telefone, WhatsApp, agenda e formulário
  -> valida modo production e conteúdo jurídico
  -> gera o site estático
  -> obtém aprovação humana e publica na conta adequada
~~~

## Escopo

### Incluído no produto-base

- Home orientada a conversão local.
- Página Empresa.
- Listagem de Serviços e páginas estáticas por serviço.
- Página Áreas atendidas, sem geração de conteúdo duplicado por cidade.
- Página FAQ.
- Página Contato ou Orçamento.
- Política de Privacidade substituível.
- Horário de atendimento, telefone, e-mail e WhatsApp configuráveis.
- Endereço e mapa opcionais para negócios com localização pública.
- CTA móvel persistente que não obstrua conteúdo.
- Adaptador para formulário e adaptador de link de agendamento externo.
- Depoimentos ou avaliações somente quando reais; exemplos do demo claramente marcados.
- SEO local e LocalBusiness somente em production com dados verdadeiros.
- Analytics e eventos opcionais, desligados por padrão.
- Guia de adaptação por nicho, entrega e publicação.

### Fora do escopo do produto-base

- Sistema próprio de agenda, confirmação automática, prontuário, pagamentos ou checkout.
- Integração direta com Google Business Profile.
- CRM, automação de WhatsApp ou disparos.
- Painel administrativo, login, banco ou CMS obrigatório.
- Chatbot, cálculo complexo de orçamento ou roteirização.
- Gestão de múltiplas filiais.
- Criação de avaliações, depoimentos, selos ou registros profissionais fictícios.
- Produção da política jurídica final ou validação de conselho profissional.
- Compra de domínio e publicação sem confirmação humana.

Agendamento, CRM, múltiplas unidades, CMS e automações poderão ser módulos vendidos em planos próprios quando houver demanda real.

## Requisitos e regras de negócio

### Requisitos funcionais

- RF-01: mostrar serviço principal, região e CTA no primeiro bloco, sem depender de rolagem longa.
- RF-02: permitir configurar marca, NAP — nome, endereço e telefone —, horários, regiões e canais em uma fonte única.
- RF-03: funcionar com endereço público, atendimento em domicílio ou modelo híbrido.
- RF-04: gerar listagem e páginas estáticas para os serviços configurados.
- RF-05: oferecer telefone e WhatsApp como links funcionais e acessíveis.
- RF-06: permitir agendamento por link externo, desativado quando não configurado.
- RF-07: encaminhar orçamento por endpoint configurável, com estados completos.
- RF-08: preservar UTMs permitidas no encaminhamento do lead quando houver campanha.
- RF-09: carregar mapa somente quando configurado e sem bloquear o conteúdo principal.
- RF-10: emitir LocalBusiness somente com dados verdadeiros no modo production.
- RF-11: no modo demo, mostrar aviso de empresa fictícia, aplicar noindex e não coletar dados pessoais.
- RF-12: impedir que conteúdo demonstrativo seja publicado em production sem revisão explícita.

### Requisitos não funcionais

- RNF-01: usar Astro, TypeScript e Tailwind CSS; React somente para ilhas com estado realmente necessário.
- RNF-02: gerar dist estático, sem depender de SSR ou funções proprietárias do host.
- RNF-03: buscar WCAG 2.2 AA, reflow em 320 px, foco visível, teclado completo e movimento reduzido.
- RNF-04: buscar Core Web Vitals “bons” no percentil 75 em produção: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- RNF-05: não carregar mapa, analytics, pixel, vídeo ou agenda de terceiros antes de necessidade e configuração.
- RNF-06: otimizar imagens no build, definir dimensões e evitar layout shift.
- RNF-07: não expor segredo ou credencial no bundle.
- RNF-08: não gerar dezenas de páginas quase idênticas por bairro ou cidade para manipular busca.
- RNF-09: manter instalação, lint, type-check e build reproduzíveis e documentados.
- RNF-10: não tratar validação no navegador como segurança do endpoint.

### Regras white-label

- Cada cliente receberá uma cópia standalone, sem dependência de serviço central do fornecedor.
- Site, tema, conteúdo e integrações devem ser substituíveis sem alterar os componentes estruturais.
- Os três templates poderão seguir contratos semelhantes, mas não dependerão de um pacote privado remoto.
- Informações e assets exclusivos de um cliente não retornarão à base genérica.
- A base não será vendida como exclusiva, salvo contrato e preço específicos.
- Recomendação não jurídica: o contrato deve separar base preexistente, customizações específicas, conteúdo do cliente e licença da instância entregue.

## Arquitetura relacionada

### Decisão principal

Usar Astro como gerador estático, TypeScript para contratos, Tailwind e CSS variables para o tema, e React Islands somente se um componente interativo exigir.

Motivos:

- O tráfego local costuma chegar em dispositivos móveis e precisa de HTML rápido.
- Páginas de serviço e metadata precisam existir antes de JavaScript.
- Imagens podem ser transformadas e dimensionadas durante o build.
- O resultado dist é portátil entre Vercel Pro, Cloudflare Pages, Netlify e outros hosts estáticos.
- Um site local simples não justifica manter servidor ou banco.

### Alternativas consideradas

| Alternativa | Quando faria sentido | Decisão para a base |
|---|---|---|
| React SPA com Vite | Aplicação autenticada e pouco dependente de SEO | Não usar como padrão para descoberta local |
| Next.js estático | Cliente exigir ecossistema React integral | Alternativa válida, mas mais restritiva no modo export |
| WordPress ou page builder | Cliente editar páginas visualmente toda semana | Oferta separada; não impor custo e manutenção ao template base |
| Agenda própria | Fluxo complexo e integrações específicas | Não construir sem contrato próprio; usar link externo no núcleo |

### Estrutura proposta

~~~text
src/
  pages/                   páginas, rotas de serviço, 404, sitemap e robots
  layouts/                 documento, metadata e shell
  components/              UI, seções, navegação, CTAs e formulários
  config/site.ts           marca, NAP, horários, áreas, canais e módulos
  content/                 serviços, FAQ, equipe e depoimentos permitidos
  content.config.ts        schemas das coleções
  lib/                     SEO local, schema, UTM, formulário e URLs
  styles/theme.css         tokens white-label
public/                    assets estáticos e arquivos sociais
docs/
  CUSTOMIZATION.md
  DEPLOYMENT.md
README.md
~~~

Os caminhos são propostos por este plano para um projeto novo.

## Contratos, conteúdo e integrações

### Configuração local

siteConfig deverá reunir:

- mode: demo ou production;
- marca, descrição, logo, favicon, paleta e tipografia;
- nome comercial e dados legais opcionais;
- telefone, WhatsApp, e-mail e mensagem padrão;
- endereço público opcional, coordenadas opcionais e URL de mapa;
- horários e exceções exibíveis;
- áreas atendidas e indicação de atendimento no local ou em domicílio;
- serviços, CTA principal e navegação;
- URL canônica, metadata e imagens sociais;
- endpoint de formulário e link de agendamento opcionais;
- IDs opcionais de analytics e pixels;
- conteúdo jurídico e data de atualização.

O build em production deverá falhar com mensagem clara se ainda houver domínio de exemplo, telefone inválido, marca fictícia, formulário demo ou campos obrigatórios ausentes.

### Serviços e áreas atendidas

- Cada serviço terá slug, título, resumo, descrição, benefícios permitidos, processo, perguntas e CTA.
- Áreas atendidas serão apresentadas em uma página útil, sem clonar texto para cada local.
- Rotas individuais por local só poderão existir quando houver conteúdo e operação realmente distintos.
- Preços serão exibidos somente quando reais, atualizáveis e autorizados.

### Confiança e prova social

- O demo poderá mostrar layouts de depoimento e galeria, mas deverá identificá-los como conteúdo ilustrativo.
- production aceitará apenas avaliações, fotos, registros, certificados e números comprovados.
- Para setores regulados, registro profissional, avisos e alegações passarão por revisão específica.
- Dados estruturados não incluirão aggregateRating inventado.

### Formulário e agendamento

Campos mínimos propostos para orçamento:

- nome;
- telefone ou e-mail;
- serviço de interesse;
- região ou CEP aproximado quando necessário;
- preferência de contato;
- mensagem opcional;
- UTMs permitidas;
- reconhecimento do aviso de privacidade;
- honeypot.

Regras:

- O modo demo não envia nem armazena dados e deixa isso visível.
- O endpoint de production valida no servidor, aplica antispam e pertence ao cliente.
- Um link externo de agenda deverá abrir com descrição acessível e sem fingir integração nativa.
- O mapa será lazy-loaded e opcional; um link de endereço continuará disponível sem JavaScript.

### SEO local

- title e description próprios por página.
- canonical, sitemap, robots, Open Graph e página 404.
- LocalBusiness ou subtipo adequado apenas em production e somente com dados reais.
- serviceArea, address e openingHours somente quando correspondem à operação.
- Organization e Service quando aplicáveis.
- Consistência do NAP entre o site e os canais reais será item de checklist, sem automatizar Google Business Profile.

### Analytics e eventos

Eventos propostos:

- click_whatsapp;
- click_phone;
- click_schedule;
- view_service;
- start_quote;
- submit_quote;
- open_map.

Cloudflare Web Analytics poderá ser o padrão opcional de baixo atrito. GA4, GTM e Meta Pixel serão módulos opcionais e sujeitos à estratégia de consentimento e privacidade.

## Design e experiência

- Direção: útil, humana e confiável; menos editorial que o template B2B.
- Paleta demo: verde-petróleo, amarelo solar, creme e grafite.
- Componentes: cartões de serviço, passos, galeria, FAQ, bloco de horário, área atendida, CTA e formulário.
- Mobile: telefone e WhatsApp priorizados; CTA fixo não pode encobrir campos, rodapé ou aviso de cookies.
- Fotografia: equipe, atendimento e região, com licença registrada e sem representar operação fictícia como real.
- Movimento: feedback e transições curtas; sem carrossel automático, parallax ou animação que retarde o contato.
- Linguagem: concreta, local e respeitosa, sem urgência falsa nem alegação não comprovada.

## Tópicos e dependências

Estados permitidos:

- [ ] Planejada
- [>] Liberada
- [~] Em desenvolvimento
- [?] Aguardando validação
- [x] Concluída
- [!] Bloqueada
- [-] Cancelada

### ETAPA-001 — Fundação e configuração comercial local

Estado: [x] Concluída

Objetivo:

- Criar o projeto Astro estático e centralizar o contrato de marca, NAP, serviços, horários, regiões e canais.

Situação atual:

- A pasta contém somente este documento; não existe aplicação ou convenção técnica anterior.

Situação esperada:

- Existe uma aplicação instalável que gera dist e renderiza uma página mínima a partir de siteConfig.

Áreas envolvidas:

- package.json, astro.config.mjs, tsconfig.json, src/pages, src/layouts, src/config/site.ts, src/content, public e README.md.

Comportamentos e critérios de aceite:

- Versões de Node e dependências são estáveis, fixadas e documentadas.
- Instalação limpa, lint, type-check e build terminam sem erro.
- O build gera dist.
- Nome, telefone, WhatsApp, e-mail, endereço opcional, horários e áreas vêm de siteConfig.
- O template funciona tanto sem endereço físico quanto com uma localização pública.
- mode aceita demo e production; demo aplica noindex e não habilita coleta.
- Não há SSR, segredo no navegador ou dependência de runtime da Vercel.

Dependências:

- Nenhuma.

Restrições:

- Hidratar somente componentes que precisem de estado real.

Fora do escopo:

- Páginas finais, formulário real, mapa, agenda, analytics e deploy.

Validação mínima:

- Executar instalação limpa, lint, type-check e build; abrir dist e verificar variações com e sem endereço.

### ETAPA-002 — Sistema visual e navegação mobile-first

Estado: [x] Concluída

Objetivo:

- Implementar design tokens, shell responsivo e canais de contato prioritários.

Situação atual:

- Após a ETAPA-001 haverá somente a fundação e uma página mínima.

Situação esperada:

- O site possui visual consistente, menu acessível e CTAs úteis em celular e desktop.

Áreas envolvidas:

- src/styles/theme.css, src/layouts, src/components/ui, src/components/layout e src/components/contact.

Comportamentos e critérios de aceite:

- Paleta, tipografia, espaços, raios, sombras e movimento vêm de tokens.
- Cabeçalho, menu mobile, rodapé, skip link e foco visível funcionam.
- Telefone e WhatsApp têm nomes acessíveis e áreas de toque adequadas.
- CTA móvel persistente não cobre conteúdo em 320, 360 e 390 px.
- Layout permanece íntegro em 320, 768, 1024 e 1440 px.
- prefers-reduced-motion remove movimento não essencial.

Dependências:

- ETAPA-001.

Restrições:

- Não usar carrossel automático nem imagem pesada como requisito para entender a oferta.

Fora do escopo:

- Conteúdo completo, formulário, mapa e analytics.

Validação mínima:

- Percorrer menu e CTAs por teclado e inspecionar visualmente as larguras de referência.

### ETAPA-003 — Serviços, confiança e área de atendimento

Estado: [x] Concluída

Objetivo:

- Construir Home, Empresa, Serviços, Áreas atendidas e FAQ com conteúdo modular.

Situação atual:

- Existe shell visual, mas a jornada comercial ainda não está implementada.

Situação esperada:

- O visitante entende o que é atendido, onde, como funciona e por que entrar em contato.

Áreas envolvidas:

- src/pages, src/content/services, src/content/faq, src/components/sections e utilitários de rotas.

Comportamentos e critérios de aceite:

- Home possui hero, serviços, processo, diferenciais permitidos, prova sinalizada, FAQ e CTA.
- Cada serviço gera uma rota estática com problema, solução, processo e CTA.
- A página de áreas explica cobertura sem conteúdo duplicado por local.
- Empresa apresenta história e equipe sem credenciais inventadas.
- FAQ aceita zero ou vários itens e mantém semântica acessível.
- Adicionar um serviço exige alterar conteúdo, não copiar página.
- O demo sinaliza conteúdo fictício.

Dependências:

- ETAPA-002.

Restrições:

- Não criar doorway pages por cidade, avaliações falsas ou claims de saúde não aprovados.

Fora do escopo:

- Formulário, agendamento e integração de mapa.

Validação mínima:

- Navegar por todas as rotas, testar zero e vários serviços, headings, links e conteúdo demonstrativo.

### ETAPA-004 — Captação e encaminhamento de leads

Estado: [x] Concluída

Objetivo:

- Integrar formulário, telefone, WhatsApp, mapa e agendamento externo de forma configurável.

Situação atual:

- Os CTAs existem, mas o fluxo completo de contato ainda não foi validado.

Situação esperada:

- O visitante consegue escolher um canal, informar seu interesse e entender o resultado da ação.

Áreas envolvidas:

- src/components/forms, src/components/contact, src/lib/forms, src/lib/utm, src/config/site.ts e página Contato.

Comportamentos e critérios de aceite:

- Links tel, mailto e WhatsApp usam dados configurados e codificação correta.
- Formulário possui labels e estados inicial, inválido, enviando, sucesso, erro e indisponível.
- UTMs permitidas seguem com o lead sem capturar parâmetros arbitrários.
- Demo não envia ou persiste PII e informa que o formulário está desativado.
- Endpoint de production é substituível e não expõe segredo.
- Honeypot e proteção antispam do provedor estão previstos.
- Mapa é opcional, lazy-loaded e acompanhado de link simples.
- Agenda externa só aparece quando URL válida estiver configurada.

Dependências:

- ETAPA-003.

Restrições:

- Cada cliente deverá possuir conta, chave e destino de lead próprios.

Fora do escopo:

- CRM, automação, confirmação por WhatsApp, agenda ou backend próprios.

Validação mínima:

- Exercitar todos os estados, links, UTMs, variações com mapa e agenda desligados, e confirmar ausência de PII no demo.

### ETAPA-005 — SEO local e medição

Estado: [x] Concluída

Objetivo:

- Estruturar descoberta local, compartilhamento e eventos de conversão sem criar dados falsos.

Situação atual:

- A jornada funciona, mas metadata, schema e medição ainda não estão completos.

Situação esperada:

- production apresenta sinais locais verdadeiros e demo permanece fora do índice como entidade fictícia.

Áreas envolvidas:

- layouts, utilitários de SEO, sitemap, robots, JSON-LD, configuração de analytics e documentação de eventos.

Comportamentos e critérios de aceite:

- Cada rota tem title, description, canonical e Open Graph coerentes.
- sitemap e robots refletem o modo do site.
- demo emite noindex e não gera LocalBusiness.
- production exige domínio e dados reais antes de emitir LocalBusiness.
- NAP é consistente em todas as páginas.
- Não existe aggregateRating, review, prêmio ou registro fictício.
- Eventos possuem nomes e payloads documentados.
- Analytics e pixels ficam desligados sem configuração.

Dependências:

- ETAPA-003 e ETAPA-004.

Restrições:

- SEO técnico não inclui criação ou gestão de Google Business Profile.

Fora do escopo:

- Campanha contínua, anúncios, gestão de reviews e promessa de ranking.

Validação mínima:

- Validar metadata, canonical, sitemap, robots e JSON-LD nos dois modos; inspecionar eventos sem enviá-los a conta real.

### ETAPA-006 — Qualidade, privacidade e desempenho

Estado: [x] Concluída

Objetivo:

- Validar acessibilidade, assets, privacidade e orçamento técnico em toda a jornada.

Situação atual:

- Funcionalidades e SEO existem, mas falta a verificação transversal.

Situação esperada:

- O site está tecnicamente pronto para revisão final e não introduz coleta ou conteúdo enganoso inadvertido.

Áreas envolvidas:

- Todas as páginas, componentes interativos, imagens, fontes, scripts de terceiros e documentos legais demonstrativos.

Comportamentos e critérios de aceite:

- Não há erro crítico conhecido em auditoria automatizada, complementada por teclado, foco, reflow e estrutura.
- Imagens possuem licença registrada, dimensões, alt adequado e variantes otimizadas.
- Scripts de mapa, agenda e analytics são opcionais e têm impacto medido.
- Metas de LCP, INP e CLS estão documentadas; medições de laboratório não mostram regressão evidente.
- A política é marcada como modelo e contém os canais realmente configurados.
- production não contém empresa, review, foto, preço ou registro fictício.
- Dependências não apresentam vulnerabilidade crítica conhecida sem tratamento documentado.

Dependências:

- ETAPA-004 e ETAPA-005.

Restrições:

- Auditoria técnica não substitui revisão jurídica ou regulatória.

Fora do escopo:

- Certificação formal WCAG, pentest e consultoria de conselho profissional.

Validação mínima:

- Build de produção, teclado, reflow em 320 px, auditoria automatizada, inspeção de rede e revisão do checklist de conteúdo real.

### ETAPA-007 — Clonagem por nicho, entrega e publicação

Estado: [x] Concluída

Objetivo:

- Documentar como transformar a base em outra empresa e preparar publicação reversível com confirmação humana.

Situação atual:

- O template está pronto, mas não há procedimento formal de nova instância e handoff.

Situação esperada:

- Outro desenvolvedor adapta o site para um nicho permitido, valida production e entrega uma cópia independente.

Áreas envolvidas:

- README.md, docs/CUSTOMIZATION.md, docs/DEPLOYMENT.md, inventário de assets, exemplo de ambiente e configuração do host.

Comportamentos e critérios de aceite:

- Guia cobre marca, NAP, serviços, regiões, fotos, prova, formulário, agenda, mapa, SEO e analytics.
- Checklist remove dados fictícios, noindex, endpoint demo, canonical antigo e IDs de outra instância antes de production.
- Presets documentais mostram adaptação para manutenção, limpeza e serviço profissional sem duplicar código.
- Hospedagem, conta, domínio, custos, limites e rollback são explicados.
- Dependências e assets possuem inventário de licenças.
- Publicação exige aprovação humana do conteúdo, destino dos leads, domínio, política e plataforma.

Dependências:

- ETAPA-006.

Restrições:

- Este tópico não autoriza deploy, domínio, commit, push ou criação de conta em nome do cliente.

Fora do escopo:

- Contratação, pagamento, operação recorrente, campanhas e suporte continuado.

Validação mínima:

- Fazer clonagem em pasta temporária, simular um segundo nicho, gerar dist e revisar o checklist; pedir autorização antes de publicar externamente.

## Riscos, restrições e decisões

| Item | Tratamento |
|---|---|
| Vercel gratuito | Hobby é pessoal e não comercial segundo os termos atuais; não usar para demo que vende serviços nem para cliente. |
| Hospedagem gratuita | Netlify Free declara permitir projeto comercial, com créditos; Cloudflare Pages Free é tecnicamente generoso, mas conta, termos e ausência de SLA devem ser aceitos. Revalidar tudo no deploy. |
| Conta do cliente | Não criar ou revender conta em nome de terceiro; preferir conta do cliente com acesso concedido ou programa de agência aplicável. |
| Empresa fictícia indexada | mode demo aplica aviso, noindex, formulário inativo e ausência de LocalBusiness. |
| Duplicação local | Proibido gerar páginas quase idênticas por cidade; conteúdo local precisa ser útil e verdadeiro. |
| Dados pessoais | Demo não coleta. Production usa endpoint do cliente, minimização, antispam e política revisada. |
| Setores regulados | Alegações, registro e avisos exigem revisão específica antes da publicação. |
| Avaliações e fotos | Somente material comprovado e licenciado; layout ilustrativo deve ser marcado. |
| Agenda própria | Aumentaria dados, segurança e suporte; usar integração externa até existir caso real. |
| Propriedade intelectual | A reutilização da base deve ser preservada no contrato, com revisão jurídica. |

Decisões necessárias somente antes de production:

- nicho e exigências regulatórias;
- nome, NAP, horário, áreas e domínio;
- serviços e prova social reais;
- destino do formulário e provedor antispam;
- mapa e plataforma de agenda;
- analytics e pixels;
- host, conta responsável e orçamento;
- política revisada e autorização de deploy.

Não há tópico bloqueado neste momento.

## Fontes técnicas oficiais

- [Astro — arquitetura orientada a conteúdo](https://docs.astro.build/en/concepts/why-astro/)
- [Astro — integração React](https://docs.astro.build/en/guides/integrations-guide/react/)
- [Astro — imagens otimizadas](https://docs.astro.build/en/guides/images/)
- [Google — fundamentos de SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google — dados estruturados LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google — uso correto de noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=pt-br)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Vercel — termos do Hobby](https://vercel.com/legal/terms)
- [Vercel — definição de uso comercial](https://vercel.com/docs/limits/fair-use-guidelines)
- [Cloudflare Pages — limites](https://developers.cloudflare.com/pages/platform/limits/)
- [Netlify — permissão de projetos comerciais no Free](https://www.netlify.com/blog/introducing-netlify-free-plan/)

## Handoff

O agente de implementação deverá executar um tópico por vez e atualizar somente o estado e as evidências daquele tópico. O ponto inicial seguro é ETAPA-001 — Fundação e configuração comercial local.

Este documento não autoriza publicação e nenhum código foi implementado durante sua criação.
