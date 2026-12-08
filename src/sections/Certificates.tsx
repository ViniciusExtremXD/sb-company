import { Check } from "@phosphor-icons/react";
import { CERTIFICATES, nbh } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * e-CPF e e-CNPJ: o cartão é o elemento de assinatura do site (o mesmo das artes do Instagram).
 * Cada certificado tem o cartão à esquerda e o texto, com "pode ser utilizado para", ao lado.
 */
export function Certificates() {
  return (
    <section id="certificados" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Qual certificado você precisa?">
          <p>O certificado digital é a sua identidade no ambiente digital. Para a pessoa física é o e‑CPF; para a empresa, o e‑CNPJ.</p>
        </SectionHead>

        <div className="grid gap-14 lg:col-span-8 lg:gap-20">
          {CERTIFICATES.map((c) => (
            <article key={c.id} id={c.id} className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-10">
              <div data-reveal>
                <CertCard name={c.name} who={c.who} />
              </div>
              <div>
                <h3 data-reveal className="h3 text-navy-500">
                  {c.lead}
                </h3>
                <p data-reveal className="mt-3 text-pretty text-ink-muted">
                  {nbh(c.text)}
                </p>
                <p data-reveal className="mt-6 text-[0.95rem] font-medium text-navy-500">
                  Pode ser utilizado para:
                </p>
                <ul data-stagger className="mt-2 grid gap-1.5">
                  {c.uses.map((u) => (
                    <li key={u} className="flex items-start gap-2.5 text-[0.98rem]">
                      <Check weight="bold" className="mt-[0.3rem] h-4 w-4 shrink-0 text-gold-700" />
                      {nbh(u)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <div data-reveal>
            <PrimaryCta location="certificados">Quero o meu certificado</PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}

/* O cartão: chip dourado, nome do certificado em destaque e o brilho atravessando (CSS .cert-card). */
export function CertCard({ name, who }: { name: string; who: string }) {
  return (
    <div data-cert className="cert-card mx-auto w-full max-w-[380px]" role="img" aria-label={`Ilustração do certificado digital ${name}`}>
      <span className="absolute left-[8%] top-[11%] text-[0.78rem] font-medium tracking-[0.02em] text-white/75">Certificado digital</span>
      <span className="absolute right-[8%] top-[10%] h-6 w-6 rounded-full border border-gold-300/70 bg-[radial-gradient(circle_at_35%_35%,#F7E3AE,#C99A3C)]" aria-hidden />
      <span className="cert-chip" aria-hidden />
      <span className="absolute bottom-[12%] left-[8%] font-label text-[clamp(1.9rem,6vw,2.6rem)] font-semibold leading-none tracking-[-0.01em]">{name}</span>
      <span className="absolute bottom-[13%] right-[8%] text-[0.8rem] text-electric-300">{who}</span>
    </div>
  );
}
