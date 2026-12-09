import { CLINIC, NAV_LINKS, assetUrl } from "../data/site";
import { EmailLink, InstagramLink, MapsLink, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";
import { Logo } from "../components/brand";
import { CONTAINER } from "../components/ui";

/* Rodapé no azul mais fundo da marca. Fechamento: o WhatsApp em tamanho de cartaz. */
export function Footer() {
  const item = "inline-flex min-h-[40px] items-center text-white/90 hover:text-white hover:underline hover:underline-offset-4";
  return (
    <footer className="on-dark sb-night overflow-hidden pb-28 pt-16 text-[0.95rem] text-white sm:pt-24 md:pb-10">
      <div data-footer-inner className={CONTAINER}>
        <div className="border-b border-white/15 pb-12 sm:pb-16">
          <p data-reveal className="text-[1.05rem] text-navy-100 lg:text-[1.2rem]">
            Precisa de certificado digital? Chame a Sabrina no WhatsApp:
          </p>
          <WhatsAppLink
            location="rodape_destaque"
            aria-label={`Falar no WhatsApp ${CLINIC.phoneDisplay}`}
            className="giant-phone nums relative mt-1 inline-block whitespace-nowrap py-1.5 text-[clamp(2rem,6.4vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.04em] text-white"
          >
            <span data-reveal="chars" className="block overflow-hidden pb-[0.08em]">
              {CLINIC.phoneDisplay}
            </span>
            <span aria-hidden className="u text-gold-300" />
          </WhatsAppLink>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PrimaryCta location="rodape_destaque" tone="gold">
              Falar no WhatsApp
            </PrimaryCta>
            {CLINIC.instagramHandle && (
              <InstagramLink location="rodape_destaque" className="inline-flex min-h-[44px] items-center gap-2 text-white/90 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white">
                @{CLINIC.instagramHandle}
              </InstagramLink>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo sizes="180px" className="h-auto w-[180px]" />
            <p className="mt-6 max-w-[24rem] text-navy-100">
              Certificado digital e‑CPF e e‑CNPJ, A1 e A3, com orientação na escolha, emissão, suporte e renovação. Atendimento presencial em Nova Iguaçu (RJ) e on-line.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Rodapé">
            <p className="label text-gold-300">Neste site</p>
            <ul className="mt-2 grid">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={item}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-gold-300">Contato</p>
            <ul className="nums mt-2 grid">
              <li>
                <WhatsAppLink location="rodape" className={item}>
                  WhatsApp {CLINIC.phoneDisplay}
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink location="rodape" className={item}>
                  Telefone {CLINIC.phoneDisplay}
                </PhoneLink>
              </li>
              {CLINIC.email && (
                <li>
                  <EmailLink location="rodape" className={`${item} break-all`}>
                    {CLINIC.email}
                  </EmailLink>
                </li>
              )}
              {CLINIC.instagramHandle && (
                <li>
                  <InstagramLink location="rodape" className={item}>
                    Instagram @{CLINIC.instagramHandle}
                  </InstagramLink>
                </li>
              )}
              <li>
                <MapsLink location="rodape" className={`${item} leading-snug`}>
                  {CLINIC.address.street}, {CLINIC.address.district}, {CLINIC.address.city} ({CLINIC.address.state})
                </MapsLink>
              </li>
              <li className="py-2 leading-relaxed text-navy-200">
                Responsável: {CLINIC.owner}
                <br />
                Há {CLINIC.yearsInMarket} anos no mercado de certificado digital e vendas. A primeira na Baixada Fluminense!
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-2 border-t border-white/15 pt-6 text-[0.84rem] leading-relaxed text-navy-100">
          <p className="flex flex-wrap items-center gap-x-6">
            <span>
              © {new Date().getFullYear()} {CLINIC.fullName}
            </span>
            <a href={assetUrl("politica-de-privacidade.html")} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Política de privacidade
            </a>
            <button type="button" onClick={() => window.dispatchEvent(new Event("sb:cookies"))} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Preferências de cookies
            </button>
            <a href="#topo" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Voltar ao topo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
