import { CLINIC, MISSION, SERVICE, SUPPORT_WA_MESSAGE, VALUES, VISION } from "../data/site";
import { PrimaryCta, TextLink } from "../components/cta";
import { CONTAINER, Picture } from "../components/ui";

/*
 * Quem atende: a Sabrina e o que a orientação inclui (arte "Onde entra a orientação?").
 * Fecha com o caso de suporte do erro na nota eletrônica (arte "Seu certificado deu erro?")
 * e, em largura total, missão, visão e valores da empresa.
 */
export function About() {
  return (
    <section id="sabrina" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={`${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:items-start lg:gap-x-12`}>
        <figure className="lg:col-span-5">
          <Picture
            name="sabrina-podcast"
            parallax={5}
            sizes="(min-width: 1024px) 460px, 92vw"
            alt="Sabrina Bastos sorrindo, ao microfone, durante a gravação de um podcast"
            position="45% 30%"
            className="aspect-[4/5] w-full max-w-[480px]"
          />
          <figcaption className="mt-3 text-[0.9rem] text-ink-muted">Sabrina em gravação de podcast sobre certificado digital.</figcaption>
        </figure>

        <div className="lg:col-span-7 lg:pt-4">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500">
            {CLINIC.yearsInMarket} anos ajudando a escolher o certificado certo
          </h2>
          <p data-reveal className="mt-5 max-w-[38rem] text-pretty text-ink-muted">
            A SB Company é agente autorizada de certificação digital há {CLINIC.yearsInMarket} anos. A {CLINIC.owner} atende pessoalmente: entende para qual finalidade você precisa do certificado e indica o tipo certo para a sua necessidade. Depois da emissão, você conta com suporte para qualquer dúvida ou dificuldade.
          </p>

          <ul data-stagger data-draw className="mt-10 grid sm:grid-cols-2 sm:gap-x-10">
            {SERVICE.map((s) => (
              <li key={s.title} data-draw="top" className="py-5">
                <h3 className="text-[1.08rem] font-medium text-navy-500">{s.title}</h3>
                <p className="mt-1 text-[0.96rem] text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10 rounded-[8px] border border-rule p-6 sm:p-7">
            <h3 className="text-[1.08rem] font-medium text-navy-500">Seu certificado deu erro no sistema de nota eletrônica?</h3>
            <p className="mt-2 max-w-[36rem] text-pretty text-[0.96rem] text-ink-muted">
              Nem sempre o problema é o certificado. Pode ser configuração do sistema, do navegador ou do próprio certificado. A Sabrina ajuda a descobrir a causa e resolver.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryCta location="suporte_nota" message={SUPPORT_WA_MESSAGE}>
                Pedir suporte
              </PrimaryCta>
              <TextLink href="#duvidas">Ver as dúvidas frequentes</TextLink>
            </div>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} mt-14 lg:mt-20`}>
        <div data-stagger data-draw className="grid lg:grid-cols-12 lg:gap-x-12">
          <div data-draw="top" className="py-6 lg:col-span-4">
            <h3 className="text-[1.08rem] font-medium text-navy-500">Missão</h3>
            <p className="mt-2 max-w-[34rem] text-pretty text-[0.96rem] text-ink-muted">{MISSION}</p>
          </div>
          <div data-draw="top" className="py-6 lg:col-span-4">
            <h3 className="text-[1.08rem] font-medium text-navy-500">Visão</h3>
            <p className="mt-2 max-w-[34rem] text-pretty text-[0.96rem] text-ink-muted">{VISION}</p>
          </div>
          <div data-draw="top" className="py-6 lg:col-span-4">
            <h3 className="text-[1.08rem] font-medium text-navy-500">Valores</h3>
            <ul className="mt-2 grid gap-y-1.5 text-[0.96rem] text-ink-muted sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
              {VALUES.map((v) => (
                <li key={v} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-gold-500" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
