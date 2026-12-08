import { InstagramLogo, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC } from "../data/site";
import { InstagramLink, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/* Contato: os canais da Sabrina em linhas grandes, cada uma clicável inteira. */
export function Contact() {
  const row = "row-hover group flex min-h-[84px] items-center justify-between gap-5 border-b border-rule py-5";
  const label = "text-[0.9rem] text-ink-muted";
  const value = "nums mt-0.5 block text-[clamp(1.2rem,3.2vw,1.6rem)] font-medium leading-tight text-navy-500";
  const icon = "h-7 w-7 shrink-0 text-navy-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5";
  return (
    <section id="contato" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Fale com a SB Company">
          <p>Atendimento presencial e on-line. Chame no WhatsApp para combinar a emissão, a renovação ou tirar uma dúvida.</p>
          <div className="mt-7">
            <PrimaryCta location="contato">Falar no WhatsApp</PrimaryCta>
          </div>
        </SectionHead>

        <div data-stagger className="border-t border-rule lg:col-span-8">
          <WhatsAppLink location="contato_lista" className={row}>
            <span>
              <span className={label}>WhatsApp</span>
              <span className={value}>{CLINIC.phoneDisplay}</span>
            </span>
            <WhatsappLogo weight="fill" className={icon} />
          </WhatsAppLink>
          <PhoneLink location="contato_lista" className={row}>
            <span>
              <span className={label}>Telefone</span>
              <span className={value}>{CLINIC.phoneDisplay}</span>
            </span>
            <Phone weight="fill" className={icon} />
          </PhoneLink>
          <InstagramLink location="contato_lista" className={row}>
            <span className="min-w-0">
              <span className={label}>Instagram</span>
              <span className={`${value} break-all`}>@{CLINIC.instagramHandle}</span>
            </span>
            <InstagramLogo weight="fill" className={icon} />
          </InstagramLink>
          <div className="py-5 text-[0.96rem] text-ink-muted">
            Responsável: <span className="font-medium text-navy-500">{CLINIC.owner}</span>. Agente autorizada, {CLINIC.yearsInMarket} anos no mercado.
          </div>
        </div>
      </div>
    </section>
  );
}
