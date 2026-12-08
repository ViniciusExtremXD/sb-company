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
    <section id="a1-ou-a3" className="border-t border-rule bg-white py-16 sm:py-20 lg:py-28">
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
          <table data-reveal className="mt-6 hidden w-full border-collapse overflow-hidden rounded-[8px] bg-white text-left shadow-[inset_0_0_0_1px_#D6DCE8] md:table">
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
 * Validade em escala de 0 a 36 meses: A1 (12), A3 (24) e A3 de 3 anos (36), este tracejado porque está
 * suspenso (áudio da Sabrina, 08/12: migração da cadeia v5 para v12). As barras crescem ao chegar à tela
 * (data-bars, em src/lib/motion.ts). É o único gráfico do site: mostra o dado, não enfeita.
 */
function ValidityChart() {
  const rows = [
    { name: "A1", value: "1 ano", detail: "Arquivo no computador", width: "33.333%", bar: "bg-navy-500 text-white", suspended: false },
    { name: "A3", value: "2 anos", detail: "Token ou cartão", width: "66.666%", bar: "bg-gold-400 text-navy-700", suspended: false },
    { name: "A3", value: "3 anos", detail: "Token ou cartão. Suspenso por enquanto (migração da cadeia v5 para v12)", width: "100%", bar: "border border-dashed border-gold-500 bg-gold-200/40 text-gold-700", suspended: true },
  ];
  return (
    <figure data-bars className="rounded-[8px] border border-rule bg-white p-5 sm:p-7">
      <figcaption className="text-[0.92rem] text-ink-muted">Validade de cada tipo</figcaption>
      <div className="mt-5 grid grid-cols-[2.6rem_1fr] gap-x-4 gap-y-4 sm:grid-cols-[3.2rem_1fr]">
        {rows.map((r) => (
          <div key={r.value} className="contents">
            <span className={`pt-1.5 font-label text-[1.7rem] font-semibold leading-none sm:pt-2 sm:text-[2rem] ${r.suspended ? "text-navy-300" : "text-navy-500"}`}>{r.name}</span>
            <div>
              <div className="relative h-10 sm:h-11">
                <div
                  data-bar
                  style={{ width: r.width }}
                  className={`absolute inset-y-0 left-0 flex origin-left items-center gap-2 overflow-hidden whitespace-nowrap rounded-[6px] px-3.5 ${r.bar}`}
                >
                  <span data-bar-label className="nums font-label text-[1.1rem] font-semibold">{r.value}</span>
                  {r.suspended && (
                    <span data-bar-label className="rounded-[4px] bg-white/80 px-1.5 py-0.5 text-[0.78rem] font-medium">
                      suspenso
                    </span>
                  )}
                </div>
              </div>
              <p data-bar-label className="mt-1.5 text-[0.86rem] leading-snug text-ink-muted">
                {r.detail}
              </p>
            </div>
          </div>
        ))}
        <span />
        <div className="nums relative mt-1 flex justify-between border-t border-rule pt-2 text-[0.8rem] text-ink-muted">
          <span>0</span>
          <span className="absolute left-1/3 -translate-x-1/2">12</span>
          <span className="absolute left-2/3 -translate-x-1/2">24</span>
          <span>36 meses</span>
        </div>
      </div>
    </figure>
  );
}
