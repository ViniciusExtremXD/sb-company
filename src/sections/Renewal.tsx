import { RENEW_WA_MESSAGE, VALID_BENEFITS } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Renovação (arte "Mantenha seu Certificado Digital em dia!"). O bloco escuro abre até as bordas da tela
 * (data-expand) e, enquanto a pessoa rola, o cartão mostra a validade acabando: a barra esvazia e o
 * status passa de "válido" para "vence em menos de 30 dias" e "vencido" (data-validity, em motion.ts).
 * Sem JavaScript, o cartão fica parado em "válido".
 */
export function Renewal() {
  return (
    <section id="renovacao" data-expand className="on-dark sb-night py-16 text-white sm:py-20 lg:py-28">
      <div className={`${CONTAINER} grid gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-12`}>
        <div className="lg:col-span-5">
          <h2 data-reveal="lines" className="h2 text-balance text-white">
            Mantenha seu certificado digital em dia
          </h2>
          <p data-reveal className="mt-5 max-w-[28rem] text-pretty text-navy-100">
            Vencido, o certificado não assina documentos nem entra nos sistemas que exigem identificação digital. Quem é cliente da SB Company recebe um aviso da Sabrina cerca de um mês antes do vencimento.
          </p>
          <div data-reveal className="mt-8">
            <PrimaryCta location="renovacao" tone="gold" message={RENEW_WA_MESSAGE}>
              Renovar meu certificado
            </PrimaryCta>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div data-validity data-state="ok" className="validity-card" role="img" aria-label="Ilustração: a validade de um certificado digital acabando com o tempo">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.86rem] text-navy-200">Certificado digital</p>
                <p className="mt-0.5 font-label text-[1.5rem] font-semibold leading-tight">e{"‑"}CNPJ A1</p>
              </div>
              <span className="cert-chip !relative !left-auto !top-auto !w-12 shrink-0" aria-hidden />
            </div>
            <p className="mt-10 text-[0.86rem] text-navy-200">Validade</p>
            <p data-validity-status className="validity-status mt-1 min-h-[2.6em] text-[clamp(1.35rem,3vw,1.9rem)] font-medium leading-tight">
              Válido: faltam 12 meses
            </p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10">
              <div data-validity-bar className="validity-bar h-full origin-left rounded-full" />
            </div>
            <div className="mt-2.5 flex justify-between text-[0.8rem] text-navy-200">
              <span>Emissão</span>
              <span>Vencimento</span>
            </div>
          </div>

          <p data-reveal className="mt-10 text-[1rem] font-medium text-gold-300">
            Com o certificado válido, você:
          </p>
          <ul data-stagger data-draw className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
            {VALID_BENEFITS.map((b) => (
              <li key={b.title} data-draw="top" className="py-4">
                <p className="text-[1.04rem] font-medium leading-snug text-white">{b.title}</p>
                <p className="mt-0.5 text-[0.94rem] text-navy-200">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
