import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { CERTIFICATES, CLINIC, FAQ } from "./data/site";

/* Só no build: scripts/prerender.mjs injeta este HTML e o JSON-LD em dist/index.html. */

export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

const SITE = import.meta.env.VITE_SITE_URL || "/";

export function structuredData() {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}#empresa`,
    name: CLINIC.fullName,
    alternateName: CLINIC.name,
    description:
      "Agente autorizada de certificação digital há 15 anos. Emissão de certificado digital e-CPF e e-CNPJ, A1 e A3, com orientação na escolha, suporte e renovação. Atendimento presencial e on-line.",
    url: SITE,
    image: `${SITE}og-image.jpg`,
    logo: `${SITE}logo-sb.webp`,
    telephone: "+55-21-96408-7799",
    ...(CLINIC.email ? { email: CLINIC.email } : {}),
    founder: { "@type": "Person", name: CLINIC.owner },
    areaServed: { "@type": "Country", name: "Brasil" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Certificados digitais",
      itemListElement: CERTIFICATES.flatMap((c) =>
        ["A1", "A3"].map((t) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `Certificado digital ${c.name} ${t}` } })),
      ),
    },
    contactPoint: [{ "@type": "ContactPoint", telephone: "+55-21-96408-7799", contactType: "customer service", availableLanguage: "Portuguese" }],
    sameAs: [`https://www.instagram.com/${CLINIC.instagramHandle}/`],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: CLINIC.fullName, url: SITE, inLanguage: "pt-BR", publisher: { "@id": `${SITE}#empresa` } };

  return [business, faq, website];
}
