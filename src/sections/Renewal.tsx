import { CheckCircle } from "@phosphor-icons/react";
import { RENEW_WA_MESSAGE, VALID_BENEFITS } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Renovação (arte "Mantenha seu Certificado Digital em dia!"): o bloco escuro abre até as bordas
 * da tela conforme chega (data-expand). É o único bloco escuro no meio da página.
 */
export function Renewal() {
  return (
    <section id="renovacao" data-expand className="on-dark sb-night py-16 text-white sm:py-20 lg:py-28">
      <div className={`${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:gap-x-12`}>
        <div className="lg:col-span-5">
          <span data-reveal className="gold-rule" aria-hidden />
          <h2 data-reveal="lines" className="h2 mt-6 text-balance text-white">
            Mantenha seu certificado digital em dia
          </h2>
          <p data-reveal className="mt-5 max-w-[28rem] text-pretty text-navy-100">
            Com o certificado vencido, você não consegue assinar documentos nem acessar os sistemas que exigem identificação digital. Renove antes do vencimento e evite bloqueios, multas e interrupções no seu negócio.
          </p>
          <div data-reveal className="mt-8">
            <PrimaryCta location="renovacao" tone="gold" message={RENEW_WA_MESSAGE}>
              Renovar meu certificado
            </PrimaryCta>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p data-reveal className="text-[1.02rem] font-medium text-gold-300">
            Com o certificado válido, você:
          </p>
          <ul data-stagger className="mt-5 grid gap-px overflow-hidden rounded-[8px] bg-white/10 sm:grid-cols-2">
            {VALID_BENEFITS.map((b) => (
              <li key={b.title} className="bg-navy-700/80 p-6">
                <CheckCircle weight="fill" className="h-6 w-6 text-electric-400" />
                <p className="mt-4 text-[1.12rem] font-medium leading-snug text-white">{b.title}</p>
                <p className="mt-1 text-[0.96rem] text-navy-200">{b.text}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-6 text-[0.96rem] text-navy-100">
            Certificado em dia é sinônimo de segurança e tranquilidade.
          </p>
        </div>
      </div>
    </section>
  );
}
