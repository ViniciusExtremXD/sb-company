import { useState } from "react";
import { FAQ, QUESTION_WA_MESSAGE, nbh, noBreakPhone } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

export function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="duvidas" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Dúvidas frequentes">
          <p>Não encontrou a sua dúvida? Mande uma mensagem que a Sabrina responde.</p>
          <div className="mt-7">
            <PrimaryCta location="duvidas" message={QUESTION_WA_MESSAGE}>
              Tirar uma dúvida
            </PrimaryCta>
          </div>
        </SectionHead>

        <ul data-draw="strong" data-stagger className="lg:col-span-8">
          {FAQ.map((f, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.q} data-draw="">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={on}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-5 py-4 text-left text-[1.06rem] font-medium leading-snug text-navy-500 transition-colors duration-300 hover:text-navy-400"
                  >
                    {nbh(f.q)}
                    <span aria-hidden className="pm" />
                  </button>
                </h3>
                <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="collapse-row" data-open={on} aria-hidden={!on}>
                  <div>
                    <p className="max-w-[40rem] pb-6 text-pretty text-[0.98rem] text-ink-muted">{nbh(noBreakPhone(f.a))}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
