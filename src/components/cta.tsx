import React from "react";
import { ArrowRight, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC, buildWhatsAppUrl, trackLead } from "../data/site";

/*
 * Todo CTA de contato é um <a href> de verdade (wa.me, tel:, Google Maps, mailto:), para que gatilhos
 * de clique em link do GTM funcionem. Cada clique também vai ao dataLayer por trackLead(),
 * só com o canal e o lugar do site (nunca dado pessoal).
 */

type AnchorProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function WhatsAppLink({ message, location, children, onClick, ...rest }: AnchorProps & { location: string; message?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="whatsapp"
      data-lead-location={location}
      onClick={(e) => {
        // Recalcula na hora do clique para incluir a origem do anúncio (utm) que só existe no navegador.
        e.currentTarget.href = buildWhatsAppUrl(message);
        trackLead("whatsapp", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function PhoneLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={CLINIC.phoneTel}
      data-lead-channel="phone"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("phone", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function MapsLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={CLINIC.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="maps"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("maps", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function EmailLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={`mailto:${CLINIC.email}`}
      data-lead-channel="email"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("email", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function InstagramLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={`https://www.instagram.com/${CLINIC.instagramHandle}/`}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="instagram"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("instagram", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/* Texto do botão em dobro: no hover o primeiro sobe e a cópia entra por baixo (ver .roll em styles.css). */
export function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/* Botão principal: agendar pelo WhatsApp. Acompanha o cursor de leve (data-magnetic). */
export function PrimaryCta({
  message,
  location,
  children,
  tone = "navy",
  magnetic = true,
  className,
}: {
  location: string;
  message?: string;
  children: React.ReactNode;
  tone?: "navy" | "white" | "gold";
  magnetic?: boolean;
  className?: string;
}) {
  const colors = {
    navy: "bg-navy-500 text-white hover:bg-navy-700",
    white: "bg-white text-navy-600 hover:bg-navy-50",
    gold: "bg-gold-400 text-navy-700 hover:bg-gold-300",
  }[tone];
  return (
    <WhatsAppLink message={message} location={location} data-magnetic={magnetic ? "" : undefined} className={`btn ${colors} ${className ?? ""}`}>
      <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" />
      <Roll>{children}</Roll>
    </WhatsAppLink>
  );
}

/* Botão de ligação: contorno, com o número escrito (muita gente prefere ligar). */
export function PhoneCta({ location, tone = "navy", className }: { location: string; tone?: "navy" | "white"; className?: string }) {
  const colors = {
    navy: "border border-navy-500/40 text-navy-500 hover:border-navy-500 hover:bg-navy-50",
    white: "border border-white/50 text-white hover:border-white hover:bg-white/10",
  }[tone];
  return (
    <PhoneLink location={location} className={`btn nums ${colors} ${className ?? ""}`} aria-label={`Ligar para ${CLINIC.phoneDisplay}`}>
      <Phone weight="fill" className="h-[18px] w-[18px] shrink-0" />
      <Roll>{CLINIC.phoneDisplay}</Roll>
    </PhoneLink>
  );
}

/* Link de texto: sublinhado simples e seta que avança no hover. */
export function TextLink({ href, children, className, tone = "navy" }: { href: string; children: React.ReactNode; className?: string; tone?: "navy" | "white" }) {
  const color = { navy: "text-navy-500 decoration-navy-500/35 hover:decoration-navy-500", white: "text-white decoration-white/45 hover:decoration-white" }[tone];
  return (
    <a href={href} className={`text-link inline-flex min-h-[44px] items-center gap-1.5 text-[0.95rem] font-medium underline underline-offset-4 transition-colors ${color} ${className ?? ""}`}>
      {children}
      <ArrowRight weight="bold" className="h-3.5 w-3.5" />
    </a>
  );
}
