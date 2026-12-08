import { useState } from "react";
import { TYPES } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * A1 ou A3: tabela de comparação no desktop; no celular, duas abas (uma coluna por vez, sem rolar de lado).
 */
export function Types() {
  const [tab, setTab] = useState<"a1" | "a3">("a1");
  const cols = [TYPES.a1, TYPES.a3];
  return (
    <section id="a1-ou-a3" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="A1 ou A3: qual é o melhor para você?">
          <p>{TYPES.note}</p>
        </SectionHead>

        <div className="lg:col-span-8">
          {/* Celular: abas */}
          <div className="md:hidden">
            <div role="tablist" aria-label="Tipo de certificado" className="grid grid-cols-2 rounded-[8px] border border-rule bg-white p-1">
              {(["a1", "a3"] as const).map((k) => (
                <button
                  key={k}
                  role="tab"
                  type="button"
                  id={`tab-${k}`}
                  aria-selected={tab === k}
                  aria-controls={`panel-${k}`}
                  onClick={() => setTab(k)}
                  className={`min-h-[48px] rounded-[6px] font-label text-[1.15rem] font-semibold transition-colors duration-300 ${tab === k ? "bg-navy-500 text-white" : "text-navy-500"}`}
                >
                  {TYPES[k].name}
                </button>
              ))}
            </div>
            {(["a1", "a3"] as const).map((k) => (
              <dl key={k} role="tabpanel" id={`panel-${k}`} aria-labelledby={`tab-${k}`} hidden={tab !== k} className="mt-4 rounded-[8px] border border-rule bg-white px-5">
                {TYPES.rows.map((r, i) => (
                  <div key={r} className="border-b border-rule py-4 last:border-b-0">
                    <dt className="text-[0.88rem] text-ink-muted">{r}</dt>
                    <dd className="mt-1 text-[1.02rem] font-medium text-navy-500">{TYPES[k].cells[i]}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>

          {/* Desktop: tabela */}
          <table data-reveal className="hidden w-full border-collapse overflow-hidden rounded-[8px] bg-white text-left md:table">
            <caption className="sr-only">Comparação entre os certificados A1 e A3</caption>
            <thead>
              <tr className="border-b border-rule">
                <th scope="col" className="w-[24%] px-6 py-5" />
                {cols.map((c) => (
                  <th key={c.name} scope="col" className="px-6 py-5 align-bottom">
                    <span className="block font-label text-[2.4rem] font-semibold leading-none text-navy-500">{c.name}</span>
                    <span className="mt-2 block text-[0.92rem] font-normal text-ink-muted">{c.tag}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TYPES.rows.map((r, i) => (
                <tr key={r} className="border-b border-rule transition-colors duration-300 last:border-b-0 hover:bg-navy-50/60">
                  <th scope="row" className="px-6 py-5 align-top text-[0.92rem] font-normal text-ink-muted">
                    {r}
                  </th>
                  {cols.map((c) => (
                    <td key={c.name} className="px-6 py-5 align-top text-[1.02rem] font-medium text-navy-500">
                      {c.cells[i]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p data-reveal className="mt-8 max-w-[44rem] border-l-2 border-gold-500 pl-5 text-pretty text-[0.98rem] text-ink">
            {TYPES.threeYears}
          </p>
          <div data-reveal className="mt-8">
            <PrimaryCta location="a1_ou_a3" message="Olá, Sabrina! Vim pelo site da SB Company e quero ajuda para escolher entre o A1 e o A3.">
              Me ajude a escolher
            </PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}
