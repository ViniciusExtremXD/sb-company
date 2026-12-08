import { Check } from "@phosphor-icons/react";
import { CLINIC } from "../data/site";
import { InstagramLink, PhoneCta, PrimaryCta, WhatsAppLink } from "../components/cta";
import { CONTAINER, Picture } from "../components/ui";

const FACTS = ["Agente autorizada", `${CLINIC.yearsInMarket} anos no mercado`, "Presencial e on-line"];

/*
 * Topo no azul-marinho da marca. Entrada (src/lib/motion.ts, hero()): o título sobe linha a linha,
 * a foto da Sabrina abre com a faixa dourada, depois texto, botões e a ficha, em cascata.
 * Título e frase de apoio vêm das artes ("Sua identidade digital com segurança, agilidade e confiabilidade").
 */
export function Hero() {
  return (
    <section id="topo" className="on-dark sb-night text-white">
      <div className={`${CONTAINER} grid gap-y-10 pb-12 pt-10 sm:pt-14 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:pb-20 lg:pt-14`}>
        <div className="lg:col-span-7">
          <h1 data-hero="title" className="h1 text-balance text-white">
            Certificado digital e‑CPF e e‑CNPJ, com quem entende do assunto
          </h1>
          <p data-hero="item" className="mt-6 max-w-[34rem] text-pretty text-[1.08rem] text-navy-100 lg:mt-8 lg:text-[1.18rem]">
            Sua identidade digital com segurança, agilidade e confiabilidade. Emissão rápida, atendimento personalizado, suporte completo e orientação na renovação.
          </p>
          <div data-hero="item" className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryCta location="hero" tone="gold">
              Falar com a Sabrina
            </PrimaryCta>
            <PhoneCta location="hero" tone="white" />
          </div>
          <ul data-hero="item" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-white/90">
            {FACTS.map((f) => (
              <li key={f} className="inline-flex items-center gap-2">
                <Check weight="bold" className="h-4 w-4 text-gold-300" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-5">
          <Picture
            name="sabrina-retrato"
            eager
            scan="load"
            parallax={4}
            sizes="(min-width: 1024px) 440px, 92vw"
            alt="Sabrina Bastos, responsável pela SB Company Certificado Digital"
            position="45% 20%"
            className="mx-auto aspect-[4/3] w-full max-w-[460px] !bg-navy-600 sm:aspect-[4/5] lg:max-w-none"
          />
          <figcaption data-hero="item" className="mx-auto mt-3 flex max-w-[460px] items-baseline justify-between gap-4 text-[0.9rem] lg:max-w-none">
            <span className="font-medium text-white">Sabrina Bastos</span>
            <span className="text-navy-200">Responsável pela SB Company</span>
          </figcaption>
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
        <div data-hero="cell" className={`${cell} border-t-0`}>
          <dt className="label text-ink-muted">Certificados</dt>
          <dd>
            <span className={value}>e-CPF e e-CNPJ, A1 e A3</span>
            <a href="#a1-ou-a3" className={sub}>
              Qual é o melhor para você
            </a>
          </dd>
        </div>
        <div data-hero="cell" className={cell}>
          <dt className="label text-ink-muted">Atendimento</dt>
          <dd>
            <span className={value}>Presencial e on-line</span>
            <span className="mt-1 block text-[0.88rem] text-ink-muted">Direto com a Sabrina</span>
          </dd>
        </div>
        <div data-hero="cell" className={`${cell} !col-span-1`}>
          <dt className="label text-ink-muted">WhatsApp</dt>
          <dd>
            <WhatsAppLink location="faixa_info" className={`${value} nums -my-2.5 py-2.5 hover:underline hover:underline-offset-4`}>
              {CLINIC.phoneDisplay}
            </WhatsAppLink>
            <span className="mt-1 block text-[0.88rem] text-ink-muted">Também atende ligação</span>
          </dd>
        </div>
        <div data-hero="cell" className={`${cell} !col-span-1`}>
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
