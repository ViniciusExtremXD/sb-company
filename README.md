# SB Company Certificado Digital

Site institucional de página única: e-CPF e e-CNPJ, A1 e A3, orientação, renovação e suporte.
Responsável: Sabrina Bastos.

- Repositório oficial: https://github.com/sbldigital2017-coder/sb-company (conta da SB Company; ViniciusExtremXD é colaborador)
- Site: https://sbldigital2017-coder.github.io/sb-company/ até o domínio sbcompanycert.com.br entrar no ar
- Prévia antiga (conta do Vinícius): https://viniciusextremxd.github.io/sb-company/

## Stack

Vite 5, React 18, TypeScript, Tailwind 3, GSAP (ScrollTrigger, SplitText), Lenis, Phosphor.
O HTML é pré-renderizado no build (`src/entry-server.tsx` + `scripts/prerender.mjs`), com JSON-LD
(`ProfessionalService`, `FAQPage`, `WebSite`).

```bash
npm install
npm run dev          # http://localhost:5183
npm run build        # dist/ com HTML pré-renderizado
npm run deploy:cliente  # publica no GitHub Pages da conta da SB Company (base /sb-company/)
npm run deploy:dominio  # publica para sbcompanycert.com.br (base /, arquivo CNAME); usar depois do DNS
npm run deploy:gh       # prévia na conta do Vinícius
```

## Onde fica cada coisa

| O quê | Arquivo |
| --- | --- |
| Textos, contato, perguntas, tabela A1/A3 | `src/data/site.ts` |
| Seções | `src/sections/*.tsx` (ordem em `src/App.tsx`) |
| Cabeçalho, menu, barra do celular, cookies | `src/components/chrome.tsx` |
| Movimento | `src/lib/motion.ts` (atributos `data-*` descritos no topo) |
| Cores | `tailwind.config.js` (azul-marinho, azul elétrico e dourado do logo) |

O conteúdo vem das artes do Instagram e dos áudios enviados no grupo "SB Company - SITE" (07 e 08/12/2026).
O logo (`public/logo-sb*.webp`) foi recortado do emblema enviado; ele só funciona em fundo escuro,
por isso cabeçalho e rodapé são azul-marinho.

A foto do topo (`public/images/sabrina-recorte-700.webp`) é a Sabrina recortada da foto real do estúdio
(enviada no grupo em 08/12; fundo removido com rembg/u2net_human_seg e franja roxa limpa). A assinatura
dourada (`assinatura-sabrina.webp`) foi extraída da arte de apresentação. Com fotos em alta, refazer o recorte.

Vídeos: `public/videos/corte-*.mp4` (cortes do podcast, recomprimidos em H.264 CRF 27, ~2,5 MB cada) e
capas `corte-*.webp`. Só carregam quando a pessoa toca no vídeo (evento `video_play`). O terceiro corte
enviado era o mesmo arquivo do segundo.

Preços: tabela do PDF "Proposta_SB_Company_Tabela_de_Precos" em `PRICES` (`src/data/site.ts`).

## Pendente com a cliente

- Confirmar o e-CPF A3 com token (R$ 400): a diferença para o sem mídia é R$ 250, contra R$ 100 no e-CNPJ.
- Instagram da empresa: se criarem um perfil novo, trocar só `CLINIC.instagramHandle` (todos os botões leem dali).
- Fotos originais em alta da Sabrina.
- Domínio `sbcompanycert.com.br` (aguardando aprovação no Registro.br) e conta do GitHub da empresa.

## Go-live

Domínio `sbcompanycert.com.br` (Registro.br, titular Sabrina): a edição de DNS só libera depois do pagamento.
Com o pagamento confirmado, no painel do Registro.br, em DNS > Editar zona:

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | sbldigital2017-coder.github.io |

Feito em 08/12/2026: `npm run deploy:dominio`, HTTPS forçado, `www` redireciona para o domínio. O build do domínio sai
com `index, follow`, `robots.txt` liberado e `sitemap.xml`; as prévias no github.io saem com `noindex`.

1. `.env`: `VITE_SITE_URL=https://sbcompanycert.com.br/`.
2. `index.html`: trocar `noindex` por `index, follow, max-image-preview:large`.
3. `public/robots.txt`: liberar (`Allow: /`) e apontar o sitemap.
4. `public/404.html`: os links usam `/sb-company/`; no domínio próprio, trocar para `/`.
5. Medição: GTM `GTM-NNJKHD5S` (conta 6436254306), GA4 `G-NZK31WLKBB` (propriedade 568328427),
   Google Ads 666-876-6384. Eventos no dataLayer: `lead_click` em todo clique de contato; `generate_lead`
   (conversão) só em WhatsApp e telefone; `section_view` por seção; `video_play`. Consent Mode v2 já configurado.
   Consentimento: concedido por padrão (opt-out em "Recusar"), sem `wait_for_update`. O GTM carrega na hora em visita
   de anúncio (gclid/gbraid/wbraid/utm_medium pago) e no primeiro toque, tecla ou roda do mouse; sem isso, depois do `load` (PageSpeed).
   O clique de contato também força o carregamento (`window.__sbLoadGtm`). Teste sem sujar os dados: no DevTools
   (Network > Request blocking) bloquear TODO domínio do Google menos googletagmanager.com: `*google.com/*`,
   `*google.com.br/*`, `*googleadservices.com*`, `*google-analytics.com*`, `*analytics.google.com*`, `*doubleclick.net*`.
   Bloquear só googleadservices e google-analytics não basta: o gtag reenvia por www.google.com/g/collect (GA4) e
   www.google.com/measurement/conversion (Ads). Em 17/12/2026 ~22h entraram ~30 visitas de teste no GA4 por isso.
