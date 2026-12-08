import { STEPS, nbh, noBreakPhone } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * Como funciona: é uma sequência de verdade, por isso a linha do tempo numerada. Cada número acende quando
 * o passo chega ao meio da tela, e a linha até o próximo se preenche com a rolagem.
 */
export function Steps() {
  return (
    <section id="como-funciona" className="border-y border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Como funciona">
          <p>Do primeiro contato à renovação, você fala direto com a Sabrina.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3 lg:flex-col lg:items-start">
            <PrimaryCta location="como_funciona">Falar no WhatsApp</PrimaryCta>
            <PhoneCta location="como_funciona" />
          </div>
        </SectionHead>

        <ol data-steps className="lg:col-span-8">
          {STEPS.map((s, i) => (
            <li key={s.title} data-step className="step relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-12 last:pb-0 sm:gap-x-7">
              {i < STEPS.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-[1.25rem] top-10 w-px -translate-x-1/2 bg-rule">
                  <span data-fill className="block h-full w-full origin-top bg-navy-500" />
                </span>
              )}
              <span aria-hidden className="step-num nums relative z-[1] grid h-10 w-10 place-items-center rounded-full border border-navy-500/30 bg-paper text-[1rem] font-medium text-navy-500">
                {i + 1}
              </span>
              <div data-reveal className="pt-1.5">
                <h3 className="h3 text-navy-500">{s.title}</h3>
                <p className="mt-1.5 max-w-[36rem] text-pretty text-[0.98rem] text-ink-muted">{nbh(noBreakPhone(s.text))}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
