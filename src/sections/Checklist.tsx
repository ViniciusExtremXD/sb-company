import { X } from "@phosphor-icons/react";
import { CHECKLIST, MISTAKES, nbh } from "../data/site";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * Antes de contratar: os 3 pontos das artes ("Comprou o certificado errado?") são uma sequência de
 * verificação, por isso numerados. Os erros comuns ficam ao lado, em lista simples.
 */
export function Checklist() {
  return (
    <section id="antes-de-contratar" className="border-t border-rule bg-white py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Antes de contratar, confira 3 pontos">
          <p>Comprar o certificado errado é mais comum do que parece. Por isso a orientação faz toda a diferença.</p>
        </SectionHead>

        <div className="grid gap-12 lg:col-span-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-14">
          <ol data-stagger data-draw="strong">
            {CHECKLIST.map((c, i) => (
              <li key={c.title} data-draw="" className="grid grid-cols-[3.2rem_1fr] gap-x-4 py-6">
                <span className="nums font-label text-[2.2rem] font-semibold leading-none text-gold-500">{i + 1}</span>
                <div>
                  <h3 className="text-[1.12rem] font-medium leading-snug text-navy-500">{nbh(c.title)}</h3>
                  <p className="mt-1.5 text-[0.98rem] text-ink-muted">{nbh(c.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className="rounded-[8px] bg-paper p-6 sm:p-8">
            <h3 className="text-[1.08rem] font-medium text-navy-500">O erro que você deve evitar</h3>
            <ul className="mt-4 grid gap-3">
              {MISTAKES.map((m) => (
                <li key={m} className="flex items-start gap-3 text-[0.96rem]">
                  <X weight="bold" className="mt-[0.28rem] h-4 w-4 shrink-0 text-red-500" />
                  {nbh(m)}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-rule pt-5 text-[0.96rem] font-medium text-navy-500">Com orientação certa, você evita prejuízo e ganha tempo.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
