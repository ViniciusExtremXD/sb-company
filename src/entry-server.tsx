import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { CLINIC, FAQ, PRICES, VIDEOS } from "./data/site";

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
    areaServed: [{ "@type": "City", name: "Nova Iguaçu" }, { "@type": "Country", name: "Brasil" }],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.state,
      postalCode: CLINIC.address.cep,
      addressCountry: "BR",
    },
    hasMap: CLINIC.mapsUrl,
    priceRange: "R$ 130 a R$ 490",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Certificados digitais",
      itemListElement: PRICES.flatMap((g) =>
        g.items.map((it) => ({
          "@type": "Offer",
          price: it.price.toFixed(2),
          priceCurrency: "BRL",
          itemOffered: { "@type": "Service", name: `Certificado digital ${it.name}`, description: it.note ? `${it.detail}. ${it.note}` : it.detail },
        })),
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

  const videos = VIDEOS.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.text,
    thumbnailUrl: `${SITE}videos/${v.id}.webp`,
    contentUrl: `${SITE}videos/${v.id}.mp4`,
    uploadDate: "2026-12-08",
    duration: `PT${v.seconds}S`,
    inLanguage: "pt-BR",
  }));

  return [business, faq, website, ...videos];
}
