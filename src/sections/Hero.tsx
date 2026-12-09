import type { CSSProperties } from "react";
import { CLINIC, assetUrl } from "../data/site";
import { InstagramLink, PhoneCta, PrimaryCta, WhatsAppLink } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Topo no azul-marinho da marca. À direita, a "credencial" da Sabrina: ela recortada do fundo da arte
 * (sem os circuitos), sobre o azul do logo, com o arco dourado atrás e a assinatura dela embaixo,
 * como nas artes do Instagram. A cabeça passa da moldura de propósito (profundidade).
 *
 * Entrada (src/lib/motion.ts, hero()): título linha a linha; a moldura abre de baixo para cima,
 * a Sabrina sobe, o arco se desenha e a assinatura é "escrita" da esquerda para a direita.
 */
export function Hero() {
  return (
    <section id="topo" className="on-dark sb-night overflow-hidden text-white">
      <div className={`${CONTAINER} grid gap-y-14 pb-14 pt-10 sm:pt-14 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:pb-20 lg:pt-16`}>
        <div className="lg:col-span-7">
          <h1 data-hero="title" className="h1 text-balance text-white lg:max-w-[15ch]">
            Certificado digital e{"‑"}CPF e e{"‑"}CNPJ, sem erro na escolha
          </h1>
          <p data-hero="item" style={{ "--hero-delay": 0.2 } as CSSProperties} className="mt-6 max-w-[33rem] text-pretty text-[1.08rem] leading-relaxed text-navy-100 lg:mt-8 lg:text-[1.16rem]">
            Você fala direto com a Sabrina: ela confere o que o seu sistema exige, indica o certificado certo, faz a emissão e orienta a renovação. Agente autorizada há {CLINIC.yearsInMarket} anos, com atendimento presencial em Nova Iguaçu (RJ) e on-line.
          </p>
          <div data-hero="item" style={{ "--hero-delay": 0.3 } as CSSProperties} className="mt-9 flex flex-wrap items-center gap-3">
            <PrimaryCta location="hero" tone="gold">
              Falar com a Sabrina
            </PrimaryCta>
            <PhoneCta location="hero" tone="white" />
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div data-portrait className="portrait relative mx-auto aspect-[4/5] w-full max-w-[420px] lg:max-w-[460px]">
            <div data-portrait-bg aria-hidden className="portrait-bg absolute inset-0" />
            <svg data-portrait-arc aria-hidden viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="arc-gold" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stopColor="#C99A3C" stopOpacity="0" />
                  <stop offset="0.25" stopColor="#C99A3C" />
                  <stop offset="0.6" stopColor="#F7E3AE" />
                  <stop offset="1" stopColor="#E2B65A" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <path d="M-6 300 C 40 120, 250 40, 404 132" pathLength={1} stroke="url(#arc-gold)" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M-6 340 C 60 170, 260 92, 404 178" pathLength={1} stroke="url(#arc-gold)" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
            </svg>
            <div className="portrait-clip absolute inset-0">
              <img
                data-portrait-person
                src={assetUrl("images/sabrina-recorte-700.webp")}
                width={700}
                height={903}
                alt="Sabrina Bastos, responsável pela SB Company Certificado Digital"
                loading="eager"
                decoding="async"
                {...{ fetchpriority: "high" }}
                className="portrait-person absolute bottom-0 left-[-4%] w-[108%] max-w-none"
              />
            </div>
            <div className="absolute inset-x-[7%] bottom-[5%]">
              <img
                data-portrait-sign
                src={assetUrl("images/assinatura-sabrina.webp")}
                width={915}
                height={232}
                alt=""
                aria-hidden
                decoding="async"
                className="w-[78%]"
              />
              <figcaption data-hero="item" style={{ "--hero-delay": 1.1 } as CSSProperties} className="mt-1 text-[0.86rem] text-navy-100">
                Responsável pela SB Company
              </figcaption>
            </div>
          </div>
        </figure>
      </div>

      <InfoBand />
    </section>
  );
}

/* A ficha de baixo: o que a pessoa precisa saber antes de qualquer texto. */
function InfoBand() {
  const cell = "col-span-2 border-t border-rule py-5 lg:col-span-1 lg:border-l lg:border-t-0 lg:px-7 lg:py-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0";
  const value = "mt-1.5 block text-[1.02rem] font-medium leading-snug text-navy-500";
  const sub = "-mb-2.5 mt-[-0.375rem] inline-block py-2.5 text-[0.88rem] text-ink-muted underline decoration-navy-500/30 underline-offset-4 transition-colors hover:text-navy-500 hover:decoration-navy-500";
  return (
    <div className="border-b border-rule bg-paper text-ink">
      <dl className={`${CONTAINER} grid grid-cols-2 gap-x-6 lg:grid-cols-[1.15fr_1fr_1fr_1.15fr] lg:gap-x-0`}>
        <div data-hero="cell" style={{ "--hero-delay": 0.45 } as CSSProperties} className={`${cell} border-t-0`}>
          <dt className="label text-ink-muted">Certificados</dt>
          <dd>
            <span className={value}>e‑CPF a partir de R$&nbsp;130</span>
            <a href="#precos" className={sub}>
              Ver tabela de preços
            </a>
          </dd>
        </div>
        <div data-hero="cell" style={{ "--hero-delay": 0.53 } as CSSProperties} className={cell}>
          <dt className="label text-ink-muted">Atendimento</dt>
          <dd>
            <span className={value}>Nova Iguaçu (RJ) e on-line</span>
            <a href="#contato" className={sub}>
              Endereço e mapa
            </a>
          </dd>
        </div>
        <div data-hero="cell" style={{ "--hero-delay": 0.61 } as CSSProperties} className={`${cell} !col-span-1`}>
          <dt className="label text-ink-muted">WhatsApp</dt>
          <dd>
            <WhatsAppLink location="faixa_info" className={`${value} nums -my-2.5 py-2.5 hover:underline hover:underline-offset-4`}>
              {CLINIC.phoneDisplay}
            </WhatsAppLink>
            <span className="mt-1 block text-[0.88rem] text-ink-muted">Também atende ligação</span>
          </dd>
        </div>
        <div data-hero="cell" style={{ "--hero-delay": 0.69 } as CSSProperties} className={`${cell} !col-span-1`}>
          <dt className="label text-ink-muted">Instagram</dt>
          <dd>
            <InstagramLink location="faixa_info" className={`${value} -my-2.5 break-all py-2.5 hover:underline hover:underline-offset-4`}>
              @{CLINIC.instagramHandle}
            </InstagramLink>
            <span className="mt-1 block text-[0.88rem] text-ink-muted">Dicas e novidades</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
