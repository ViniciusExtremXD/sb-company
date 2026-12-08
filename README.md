# SB Company Certificado Digital

Site institucional de página única: e-CPF e e-CNPJ, A1 e A3, orientação, renovação e suporte.
Responsável: Sabrina Bastos. Prévia: https://viniciusextremxd.github.io/sb-company/

## Stack

Vite 5, React 18, TypeScript, Tailwind 3, GSAP (ScrollTrigger, SplitText), Lenis, Phosphor.
O HTML é pré-renderizado no build (`src/entry-server.tsx` + `scripts/prerender.mjs`), com JSON-LD
(`ProfessionalService`, `FAQPage`, `WebSite`).

```bash
npm install
npm run dev          # http://localhost:5183
npm run build        # dist/ com HTML pré-renderizado
npm run deploy:gh    # build com base /sb-company/ e publica no branch gh-pages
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

1. `.env`: `VITE_SITE_URL=https://sbcompanycert.com.br/`.
2. `index.html`: trocar `noindex` por `index, follow, max-image-preview:large`.
3. `public/robots.txt`: liberar (`Allow: /`) e apontar o sitemap.
4. `public/404.html`: os links usam `/sb-company/`; no domínio próprio, trocar para `/`.
5. Medição: criar o contêiner do GTM e preencher `VITE_GTM_ID`. Eventos: `lead_click` em todo clique de contato;
   `generate_lead` (conversão) só em WhatsApp e telefone; `section_view` por seção. Consent Mode v2 já configurado.
