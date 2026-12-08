import { PRICES, PRICES_NOTE, PRICE_WA_MESSAGE, brl, nbh } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * Tabela de preços (PDF enviado pela Sabrina). Lista de cardápio, não "planos": nome e detalhe à
 * esquerda, valor alinhado à direita em algarismos tabulares. As linhas entram uma a uma (data-stagger).
 */
export function Prices() {
  return (
    <section id="precos" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Tabela de preços">
          <p>Os certificados mais procurados, com valor fechado. Na dúvida entre um e outro, a Sabrina confere com você antes de emitir.</p>
        </SectionHead>

        <div className="lg:col-span-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            {PRICES.map((g) => (
              <div key={g.group}>
                <h3 data-reveal className="text-[1.05rem] font-medium text-navy-500">
                  {g.group}
                </h3>
                <ul data-stagger data-draw="strong" className="mt-3">
                  {g.items.map((it) => (
                    <li key={`${it.name}-${it.detail}`} data-draw="" className="flex items-baseline justify-between gap-5 py-4">
                      <span className="min-w-0">
                        <span className="block font-label text-[1.25rem] font-semibold leading-tight text-navy-500">{nbh(it.name)}</span>
                        <span className="mt-0.5 block text-[0.9rem] text-ink-muted">{it.detail}</span>
                        {it.note && <span className="mt-1.5 inline-block rounded-[4px] bg-gold-200/60 px-1.5 py-0.5 text-[0.78rem] font-medium text-gold-700">{it.note}</span>}
                      </span>
                      <span className="nums shrink-0 font-label text-[1.6rem] font-semibold leading-none text-navy-500">{brl(it.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p data-reveal className="mt-8 max-w-[44rem] border-l-2 border-gold-500 pl-5 text-pretty text-[0.98rem] text-ink">
            {PRICES_NOTE}
          </p>
          <div data-reveal className="mt-8">
            <PrimaryCta location="precos" message={PRICE_WA_MESSAGE}>
              Emitir meu certificado
            </PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}
