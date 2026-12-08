/*
 * Conteúdo do site. Fonte: material do grupo "SB Company - SITE" (WhatsApp, 07 e 08/12/2026):
 * as artes do Instagram da SB Company (textos sobre e-CPF, e-CNPJ, A1 e A3, validade, orientação,
 * os 3 pontos antes de contratar e o erro na nota eletrônica) e os áudios do Gabriel e da Sabrina.
 * O que ainda falta confirmar está no README ("Pendente com a cliente").
 */

import { originTag } from "../lib/attribution";

/* Mantém o nome CLINIC porque os componentes de contato (cta.tsx, chrome.tsx) leem daqui. */
export const CLINIC = {
  name: "SB Company",
  fullName: "SB Company Certificado Digital",
  owner: "Sabrina Bastos",
  /* WhatsApp das artes ("Fale comigo no WhatsApp"); o mesmo número para ligação. */
  phoneDisplay: "(21) 96408-7799",
  phoneTel: "tel:+5521964087799",
  whatsappNumber: "5521964087799",
  /* Vazio = não aparece. A confirmar com a cliente qual e-mail divulgar. */
  email: "",
  instagramHandle: "sabrinabastos.sbcompany",
  /* "Agente autorizada, 15 anos no mercado" (arte "Comprou o certificado errado?"). */
  yearsInMarket: 15,
  /* Cidade e endereço do atendimento presencial: a confirmar. Vazio = o site fala só em "presencial e on-line". */
  city: "",
  mapsUrl: "",
};

/* Em texto corrido, o telefone não quebra no meio. O JSON-LD usa o texto original. */
const PHONE_NOWRAP = "(21) 96408⁠-⁠7799";
export function noBreakPhone(text: string): string {
  return text.split(CLINIC.phoneDisplay).join(PHONE_NOWRAP);
}

/* "e-CPF" e "e-CNPJ" nunca quebram no hífen (no celular ficava "e-" numa linha e "CPF" na outra). */
export function nbh(text: string): string {
  return text.replace(/\be-(CPF|CNPJ)/g, "e\u2011$1");
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : `${base}/`}${path.replace(/^\//, "")}`;
}

/* ───────────────────────── Fotos (recortadas das artes enviadas pela cliente) ───────────────────────── */

const PHOTOS = {
  "sabrina-retrato": { widths: [500], ratio: 1.25 },
  "sabrina-atendimento": { widths: [560], ratio: 1.25 },
} as const;

export type Photo = keyof typeof PHOTOS;

export function photo(name: Photo) {
  const { widths, ratio } = PHOTOS[name];
  const base = widths[widths.length - 1];
  return {
    src: assetUrl(`images/${name}-${base}.webp`),
    srcSet: widths.map((w) => `${assetUrl(`images/${name}-${w}.webp`)} ${w}w`).join(", "),
    width: base,
    height: Math.round(base * ratio),
  };
}

/* ───────────────────────── WhatsApp ───────────────────────── */

export const DEFAULT_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e quero emitir meu certificado digital.";
export const QUESTION_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e tenho uma dúvida sobre certificado digital.";
export const RENEW_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e quero renovar meu certificado digital.";
export const SUPPORT_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e preciso de suporte com meu certificado digital.";

export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(withOrigin(message))}`;
}

/* Leva a origem do anúncio (utm_source / utm_campaign ou gclid) para a conversa. */
function withOrigin(message: string): string {
  const tag = originTag();
  return tag ? `${message}\n\n${tag}` : message;
}

/* ───────────────────────── Medição (ver README, "Medição") ───────────────────────── */

export type LeadChannel = "whatsapp" | "phone" | "maps" | "email" | "instagram";

export function pushEvent(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

const lastLead: Partial<Record<LeadChannel, number>> = {};

function newLeadId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Clique em WhatsApp, telefone, Instagram ou e-mail: `lead_click` sempre; `generate_lead` (a conversão)
 * só no WhatsApp e no telefone. `lead_id` único por clique; toque duplo em menos de 2 s conta uma vez.
 */
export function trackLead(channel: LeadChannel, location: string) {
  const now = Date.now();
  if (now - (lastLead[channel] ?? 0) < 2000) return;
  lastLead[channel] = now;
  const lead_id = newLeadId();
  pushEvent("lead_click", { lead_channel: channel, lead_location: location, lead_id });
  if (channel === "whatsapp" || channel === "phone") pushEvent("generate_lead", { method: channel, link_location: location, lead_id });
}

/* ───────────────────────── Navegação ───────────────────────── */

export const NAV_LINKS = [
  { href: "#certificados", label: "Certificados" },
  { href: "#a1-ou-a3", label: "A1 ou A3" },
  { href: "#antes-de-contratar", label: "Antes de contratar" },
  { href: "#renovacao", label: "Renovação" },
  { href: "#sabrina", label: "Quem atende" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

/* ───────────────────────── Certificados (artes "O que é o e-CPF?" e "O que é o e-CNPJ?") ───────────────────────── */

export const CERTIFICATES = [
  {
    id: "e-cpf",
    name: "e-CPF",
    who: "Pessoa física",
    lead: "A identidade digital da pessoa física",
    text: "O e-CPF permite que você acesse serviços e sistemas que exigem a identificação digital do titular, de acordo com os requisitos de cada serviço.",
    uses: ["Assinar documentos digitais", "Acessar serviços do governo", "Entregar declarações", "Entre outras operações que aceitam e-CPF"],
  },
  {
    id: "e-cnpj",
    name: "e-CNPJ",
    who: "Pessoa jurídica",
    lead: "A identidade digital da empresa",
    text: "O e-CNPJ representa a empresa no ambiente digital e permite realizar operações em nome da pessoa jurídica, de acordo com os requisitos do sistema ou serviço.",
    uses: ["Assinar documentos da empresa", "Acessar sistemas governamentais", "Realizar operações financeiras", "Entre outras operações em nome da pessoa jurídica"],
  },
];

/* ───────────────────────── A1 ou A3 (arte "Qual é o melhor para você?") ───────────────────────── */

export const TYPES = {
  rows: ["Onde fica", "Validade", "Destaque", "Ideal para"],
  a1: {
    name: "A1",
    tag: "1 ano, em arquivo",
    cells: ["No seu computador, em um arquivo seguro", "1 ano", "Emissão rápida e prática", "Quem precisa de mobilidade e praticidade no dia a dia"],
  },
  a3: {
    name: "A3",
    tag: "2 anos, em mídia",
    cells: ["Em uma mídia: token ou cartão", "2 anos", "Mais segurança para as suas operações", "Empresas e profissionais que precisam de mais estabilidade e controle"],
  },
  note: "A instalação não muda; o que muda é apenas a forma de aquisição. Os dois servem para pessoas físicas e jurídicas.",
  threeYears: "E o certificado de 3 anos? Não está mais disponível. A mudança vem da migração da cadeia v5 para a v12, conforme as novas normas da ICP-Brasil.",
};

/* ───────────────────────── Antes de contratar (artes "Comprou o certificado errado?" e "O erro que você deve evitar") ───────────────────────── */

export const CHECKLIST = [
  { title: "Você precisa de e-CPF ou e-CNPJ?", text: "O e-CPF é da pessoa física; o e-CNPJ, da empresa." },
  { title: "Qual tipo de certificado atende ao seu uso?", text: "A1, em arquivo, ou A3, em token ou cartão." },
  { title: "Seu sistema ou serviço exige algum requisito específico?", text: "Cada sistema tem as suas regras. Vale conferir antes de emitir." },
];

export const MISTAKES = [
  "Comprar o tipo de certificado que não atende à sua necessidade",
  "Não verificar se é e-CPF ou e-CNPJ para o serviço que você vai acessar",
  "Ignorar os requisitos do sistema ou da plataforma que será utilizada",
  "Contratar sem orientação e perder tempo (e dinheiro) depois",
];

/* ───────────────────────── Validade (arte "Mantenha seu Certificado Digital em dia!") ───────────────────────── */

export const VALID_BENEFITS = [
  { title: "Assina documentos", text: "com validade jurídica" },
  { title: "Acessa sistemas do governo", text: "Receita, e-Social, entre outros" },
  { title: "Ganha agilidade", text: "e segurança nas suas operações" },
  { title: "Mantém a regularidade", text: "da sua empresa e evita imprevistos" },
];

/* ───────────────────────── Orientação (arte "Onde entra a orientação?") ───────────────────────── */

export const SERVICE = [
  { title: "Orientação na escolha", text: "Ajuda para escolher o certificado ideal para o seu caso." },
  { title: "Atendimento personalizado", text: "Você fala direto com a Sabrina, do começo ao fim." },
  { title: "Presencial e on-line", text: "Atendimento do jeito que for melhor para você." },
  { title: "Suporte completo", text: "Emissão, renovação e ajuda quando o certificado der problema." },
];

/* ───────────────────────── Como funciona ───────────────────────── */

export const STEPS = [
  { title: "Fale com a Sabrina", text: `Chame no WhatsApp ${CLINIC.phoneDisplay} e conte para que você precisa do certificado.` },
  { title: "Escolha certa", text: "Ela confere com você se é e-CPF ou e-CNPJ, A1 ou A3, e o que o seu sistema exige." },
  { title: "Emissão", text: "A emissão é feita com segurança, no atendimento presencial ou on-line." },
  { title: "Suporte e renovação", text: "Depois da emissão, você continua com suporte e recebe orientação para renovar antes de vencer." },
];

/* ───────────────────────── Dúvidas ───────────────────────── */

export const FAQ = [
  { q: "Qual a diferença entre e-CPF e e-CNPJ?", a: "O e-CPF é a identidade digital da pessoa física. O e-CNPJ é a identidade digital da empresa e permite fazer operações em nome da pessoa jurídica." },
  { q: "Qual a diferença entre o certificado A1 e o A3?", a: "O A1 fica em um arquivo seguro no seu computador e vale por 1 ano. O A3 fica em uma mídia, token ou cartão, e vale por 2 anos. Os dois servem para pessoas físicas e jurídicas." },
  { q: "Ainda existe certificado de 3 anos?", a: "Não. O certificado de 3 anos não está mais disponível, por causa da migração da cadeia v5 para a v12, conforme as novas normas da ICP-Brasil." },
  { q: "Para que serve o certificado digital?", a: "Para assinar documentos com validade jurídica, acessar sistemas do governo, como Receita e e-Social, entregar declarações e fazer outras operações que exigem identificação digital." },
  { q: "O atendimento é presencial ou on-line?", a: `Os dois. Fale com a Sabrina no WhatsApp ${CLINIC.phoneDisplay} e combine a forma que for melhor para você.` },
  { q: "Meu certificado deu erro no sistema de nota eletrônica. E agora?", a: "Nem sempre o problema é o certificado. Chame no WhatsApp que a Sabrina ajuda a descobrir a causa e resolver." },
  { q: "Quando devo renovar?", a: "Antes do vencimento. Renovar com antecedência evita bloqueios, multas e interrupções no seu negócio." },
];
