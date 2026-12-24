import { EnvelopeSimple, InstagramLogo, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC, VISIT_WA_MESSAGE, photo } from "../data/site";
import { EmailLink, InstagramLink, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/* Contato: os canais da SB Company em linhas grandes, cada uma clicável inteira. */
export function Contact() {
  const row = "row-hover group flex min-h-[84px] items-center justify-between gap-5 border-b border-rule py-5";
  const label = "text-[0.9rem] text-ink-muted";
  const value = "nums mt-0.5 block text-[clamp(1.15rem,3.2vw,1.55rem)] font-medium leading-tight text-navy-500";
  const icon = "h-7 w-7 shrink-0 text-navy-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5";
  return (
    <section id="contato" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Fale com a SB Company">
          <p>Atendimento on-line ou presencial. Quando precisa ser presencial, a Sabrina vai até você. Chame no WhatsApp para combinar a emissão, a renovação ou tirar uma dúvida.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <PrimaryCta location="contato">Falar no WhatsApp</PrimaryCta>
            {CLINIC.instagramHandle && (
              <InstagramLink location="contato_botao" className="btn border border-navy-500/35 text-navy-500 hover:border-navy-500">
                <InstagramLogo weight="fill" className="h-5 w-5" />
                Seguir no Instagram
              </InstagramLink>
            )}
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
          {CLINIC.email && (
            <EmailLink location="contato_lista" className={row}>
              <span className="min-w-0">
                <span className={label}>E-mail</span>
                <span className={`${value} break-all`}>{CLINIC.email}</span>
              </span>
              <EnvelopeSimple weight="fill" className={icon} />
            </EmailLink>
          )}
          <WhatsAppLink message={VISIT_WA_MESSAGE} location="contato_presencial" className={row}>
            <span className="min-w-0">
              <span className={label}>Atendimento presencial</span>
              <span className={value}>A Sabrina vai até você</span>
              <span className="mt-1 block text-pretty text-[0.95rem] text-ink-muted">
                Valor sob consulta, conforme o local e o deslocamento. <span className="text-navy-500 underline underline-offset-4">Consultar no WhatsApp</span>
              </span>
            </span>
            <MapPin weight="fill" className={icon} />
          </WhatsAppLink>
          <InstagramLink location="contato_lista" className={row}>
            <span className="min-w-0">
              <span className={label}>Instagram</span>
              <span className={`${value} break-all`}>@{CLINIC.instagramHandle}</span>
            </span>
            <InstagramLogo weight="fill" className={icon} />
          </InstagramLink>
          <figure className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-5 border-b border-rule py-6 sm:gap-8">
            <div className="overflow-hidden rounded-[10px] bg-navy-800">
              <img
                src={photo("caneca-sb").src}
                width={photo("caneca-sb").width}
                height={photo("caneca-sb").height}
                alt="Caneca preta com o logo dourado da SB Company"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <figcaption>
              <span className="block text-[1.12rem] font-medium leading-snug text-navy-500">Vai ser on-line?</span>
              <span className="mt-1 block text-pretty text-[0.96rem] text-ink-muted">Aproveite e tome o seu café enquanto a Sabrina cuida do seu certificado.</span>
            </figcaption>
          </figure>
          <div className="py-5 text-[0.96rem] text-ink-muted">
            Responsável: <span className="font-medium text-navy-500">{CLINIC.owner}</span>. Há {CLINIC.yearsInMarket} anos no mercado de certificado digital e vendas. A primeira na Baixada Fluminense!
          </div>
        </div>
      </div>
    </section>
  );
}
