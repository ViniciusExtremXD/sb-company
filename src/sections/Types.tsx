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
          <ValidityChart />

          {/* Celular: abas */}
          <div className="mt-6 md:hidden">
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
          <table data-reveal className="mt-6 hidden w-full border-collapse overflow-hidden rounded-[8px] bg-white text-left md:table">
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

/*
 * Validade em escala: a barra do A1 vai até 12 meses e a do A3 até 24. As barras crescem quando
 * chegam à tela (data-bars, em src/lib/motion.ts). É o único gráfico do site: mostra o dado, não enfeita.
 */
function ValidityChart() {
  const rows = [
    { name: "A1", value: "1 ano", detail: "arquivo no computador", width: "50%", bar: "bg-navy-500 text-white", inside: false },
    { name: "A3", value: "2 anos", detail: "token ou cartão", width: "100%", bar: "bg-gold-400 text-navy-700", inside: true },
  ];
  return (
    <figure data-bars className="rounded-[8px] bg-white p-5 sm:p-7">
      <figcaption className="text-[0.92rem] text-ink-muted">Validade de cada tipo</figcaption>
      <div className="mt-5 grid grid-cols-[2.6rem_1fr] items-center gap-x-4 gap-y-3 sm:grid-cols-[3.2rem_1fr]">
        {rows.map((r) => (
          <div key={r.name} className="contents">
            <span className="font-label text-[1.7rem] font-semibold leading-none text-navy-500 sm:text-[2rem]">{r.name}</span>
            <div className="relative h-11 sm:h-12">
              <div
                data-bar
                style={{ width: r.width }}
                className={`absolute inset-y-0 left-0 flex origin-left items-center gap-2 overflow-hidden whitespace-nowrap rounded-[6px] px-3.5 ${r.bar}`}
              >
                <span data-bar-label className="nums font-label text-[1.1rem] font-semibold">{r.value}</span>
                {r.inside && <span data-bar-label className="text-[0.88rem] opacity-80 sm:text-[0.92rem]">{r.detail}</span>}
              </div>
              {!r.inside && (
                <span data-bar-label className="absolute inset-y-0 flex items-center pl-3 text-[0.88rem] leading-tight text-ink-muted sm:text-[0.92rem]" style={{ left: r.width }}>
                  {r.detail}
                </span>
              )}
            </div>
          </div>
        ))}
        <span />
        <div className="nums relative flex justify-between border-t border-rule pt-2 text-[0.8rem] text-ink-muted">
          <span>0</span>
          <span className="absolute left-1/2 -translate-x-1/2">12 meses</span>
          <span>24 meses</span>
        </div>
      </div>
    </figure>
  );
}
