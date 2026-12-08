import { useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { QUESTION_WA_MESSAGE, USES, nbh, type Use } from "../data/site";
import { WhatsAppLink } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * Onde cada certificado é aceito: a tabela "Usos Gerais" da certificadora (PDF de 3 páginas enviado pela
 * Sabrina) em formato de consulta. Busca por nome do sistema ou órgão; a tabela rola dentro da moldura
 * para não ocupar a página inteira.
 */
export function Uses() {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const norm = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const term = norm(q.trim());
    return USES.map((g) => ({
      group: g.group,
      items: term ? g.items.filter((it) => norm(`${it.name} ${it.desc ?? ""} ${g.group}`).includes(term)) : g.items,
    })).filter((g) => g.items.length);
  }, [q]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="onde-usar" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Onde cada certificado é aceito">
          <p>Procure o sistema ou o órgão e veja se ele pede e{"‑"}CNPJ ou e{"‑"}CPF, e de qual tipo.</p>
          <p className="mt-3 text-[0.92rem]">Tabela de referência da certificadora. As exigências podem mudar; na dúvida, a Sabrina confere com você antes da emissão.</p>
        </SectionHead>

        <div data-reveal className="lg:col-span-8">
          <label className="relative block">
            <span className="sr-only">Buscar sistema ou órgão</span>
            <MagnifyingGlass weight="bold" aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex.: e-CAC, Imposto de Renda, SPED, DETRAN"
              className="h-14 w-full rounded-[8px] border border-rule bg-white pl-12 pr-4 text-[1rem] text-ink placeholder:text-ink-muted/70 focus:border-navy-500 focus:outline-none"
            />
          </label>
          <p className="mt-3 text-[0.88rem] text-ink-muted" aria-live="polite">
            {total} {total === 1 ? "sistema" : "sistemas"}
          </p>

          <div data-lenis-prevent className="mt-3 max-h-[560px] overflow-auto rounded-[8px] border border-rule bg-white">
            {total === 0 ? (
              <p className="px-5 py-8 text-[0.98rem] text-ink-muted">
                Nenhum sistema com esse nome na tabela.{" "}
                <WhatsAppLink location="onde_usar_vazio" message={QUESTION_WA_MESSAGE} className="font-medium text-navy-500 underline underline-offset-4">
                  Pergunte à Sabrina
                </WhatsAppLink>
                .
              </p>
            ) : (
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Sistemas e órgãos que exigem certificado digital, com o tipo aceito para empresa e para pessoa física</caption>
                <thead className="sticky top-0 z-[1] bg-white shadow-[0_1px_0_#D6DCE8]">
                  <tr className="text-[0.84rem] text-ink-muted">
                    <th scope="col" className="px-4 py-3 font-normal sm:px-5">Sistema</th>
                    <th scope="col" className="w-[26%] px-3 py-3 font-normal">Empresa (e{"‑"}CNPJ)</th>
                    <th scope="col" className="w-[26%] px-3 py-3 font-normal">Pessoa física (e{"‑"}CPF)</th>
                  </tr>
                </thead>
                {groups.map((g) => (
                  <tbody key={g.group}>
                    <tr>
                      <th colSpan={3} scope="colgroup" className="bg-paper px-4 py-2 text-[0.84rem] font-medium text-navy-500 sm:px-5">
                        {g.group}
                      </th>
                    </tr>
                    {g.items.map((it) => (
                      <Row key={`${g.group}-${it.name}`} {...it} />
                    ))}
                  </tbody>
                ))}
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ name, desc, cnpj, cpf, nfe }: Use) {
  return (
    <tr className="border-t border-rule align-top">
      <th scope="row" className="px-4 py-3 font-normal sm:px-5">
        <span className="block text-[0.98rem] font-medium leading-snug text-navy-500">{nbh(name)}</span>
        {desc && <span className="mt-0.5 block text-[0.84rem] leading-snug text-ink-muted">{nbh(desc)}</span>}
      </th>
      <td className="px-3 py-3">
        <Kinds value={cnpj} />
        {nfe && (
          <span className="mt-1.5 block text-[0.78rem] text-ink-muted">
            ou NF{"‑"}e <Kinds value={nfe} inline />
          </span>
        )}
      </td>
      <td className="px-3 py-3">
        <Kinds value={cpf} />
      </td>
    </tr>
  );
}

/* "A1 e A3" vira duas etiquetas; "A3" uma só; vazio é um traço (não aceita). */
function Kinds({ value, inline = false }: { value: Use["cnpj"]; inline?: boolean }) {
  if (!value) return <span className="text-ink-muted/60" aria-label="Não se aplica">—</span>;
  const kinds = value === "A3" ? ["A3"] : ["A1", "A3"];
  return (
    <span className={`${inline ? "inline-flex" : "flex"} flex-wrap gap-1`} aria-label={value === "A3" ? "Só A3" : "A1 ou A3"}>
      {kinds.map((k) => (
        <span
          key={k}
          className={`nums rounded-[4px] px-1.5 py-0.5 font-label text-[0.82rem] font-semibold leading-none ${k === "A1" ? "bg-navy-500 text-white" : "bg-gold-300 text-navy-700"}`}
        >
          {k}
        </span>
      ))}
    </span>
  );
}
