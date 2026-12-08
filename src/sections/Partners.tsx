import { PARTNER_WA_MESSAGE } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

const FLOW = [
  { title: "Você indica", text: "Passe para a Sabrina o cliente que precisa emitir ou renovar o certificado." },
  { title: "A Sabrina atende", text: "Ela orienta, emite e acompanha a renovação do seu cliente." },
  { title: "Você recebe a comissão", text: "A indicação atendida gera comissão para você. As condições são combinadas direto com a Sabrina." },
];

/*
 * Parceria com contadores (áudio do Gabriel, 08/12): o contador indica os clientes e recebe comissão.
 * É uma sequência de verdade, então os passos são numerados.
 */
export function Partners() {
  return (
    <section id="parceiros" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={CONTAINER}>
        <div data-reveal className="rounded-[16px] border border-rule bg-paper p-6 sm:p-10 lg:p-14">
          <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-12">
            <div className="lg:col-span-5">
              <h2 data-reveal="lines" className="h2 text-balance text-navy-500">
                É contador? Seja parceiro da SB Company
              </h2>
              <p data-reveal className="mt-5 max-w-[28rem] text-pretty text-ink-muted">
                Seus clientes precisam de certificado digital para emitir nota, entregar declarações e acessar os sistemas do governo. Indique a Sabrina e receba comissão pelas indicações atendidas.
              </p>
              <div data-reveal className="mt-8">
                <PrimaryCta location="parceiros" message={PARTNER_WA_MESSAGE}>
                  Quero ser parceiro
                </PrimaryCta>
              </div>
            </div>
            <ol data-stagger data-draw="strong" className="lg:col-span-7">
              {FLOW.map((f, i) => (
                <li key={f.title} data-draw="" className="grid grid-cols-[3rem_1fr] gap-x-4 py-6">
                  <span className="nums font-label text-[2rem] font-semibold leading-none text-gold-700">{i + 1}</span>
                  <div>
                    <h3 className="text-[1.1rem] font-medium text-navy-500">{f.title}</h3>
                    <p className="mt-1 text-[0.98rem] text-ink-muted">{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
