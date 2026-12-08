import { Check } from "@phosphor-icons/react";
import { CERTIFICATES, nbh } from "../data/site";
import { PrimaryCta, TextLink } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * e-CPF e e-CNPJ lado a lado: o cartão (o mesmo das artes do Instagram) sobe e assenta em perspectiva
 * (data-rise); embaixo, o texto e a lista "pode ser utilizado para", item a item.
 */
export function Certificates() {
  return (
    <section id="certificados" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={CONTAINER}>
        <div className="grid gap-y-5 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500 lg:col-span-6">
            Qual certificado você precisa?
          </h2>
          <p data-reveal className="max-w-[32rem] text-pretty text-ink-muted lg:col-span-5 lg:col-start-8">
            O certificado digital é a sua identidade no ambiente digital. Para a pessoa física, e{"‑"}CPF; para a empresa, e{"‑"}CNPJ. Os dois existem em A1 e A3.
          </p>
        </div>

        <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-10 lg:mt-16 lg:gap-16">
          {CERTIFICATES.map((c, i) => (
            <article key={c.id} id={c.id}>
              <div data-rise data-delay={i * 0.12}>
                <CertCard name={c.name} who={c.who} />
              </div>
              <h3 data-reveal className="h3 mt-9 text-navy-500">
                {c.lead}
              </h3>
              <p data-reveal className="mt-3 max-w-[30rem] text-pretty text-ink-muted">
                {nbh(c.text)}
              </p>
              <p data-reveal className="mt-6 text-[0.95rem] font-medium text-navy-500">
                Pode ser utilizado para:
              </p>
              <ul data-stagger data-draw className="mt-2">
                {c.uses.map((u) => (
                  <li key={u} data-draw="top" className="flex items-start gap-3 py-2.5 text-[0.98rem]">
                    <Check weight="bold" className="mt-[0.3rem] h-4 w-4 shrink-0 text-gold-700" />
                    {nbh(u)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
          <PrimaryCta location="certificados">Quero o meu certificado</PrimaryCta>
          <TextLink href="#onde-usar">Ver onde cada certificado é aceito</TextLink>
        </div>
      </div>
    </section>
  );
}

/* O cartão: chip dourado, nome do certificado em destaque e o brilho atravessando (CSS .cert-card). */
export function CertCard({ name, who }: { name: string; who: string }) {
  return (
    <div data-cert className="cert-card w-full max-w-[420px]" role="img" aria-label={`Ilustração do certificado digital ${name}`}>
      <span className="absolute left-[8%] top-[11%] text-[0.78rem] font-medium tracking-[0.02em] text-white/75">Certificado digital</span>
      <span className="absolute right-[8%] top-[10%] h-6 w-6 rounded-full border border-gold-300/70 bg-[radial-gradient(circle_at_35%_35%,#F7E3AE,#C99A3C)]" aria-hidden />
      <span className="cert-chip" aria-hidden />
      <span className="absolute bottom-[12%] left-[8%] font-label text-[clamp(1.9rem,5vw,2.6rem)] font-semibold leading-none tracking-[-0.01em]">{nbh(name)}</span>
      <span className="absolute bottom-[13%] right-[8%] text-[0.8rem] text-electric-300">{who}</span>
    </div>
  );
}
