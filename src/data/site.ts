/*
 * Conteúdo do site. Fonte: material do grupo "SB Company - SITE" (WhatsApp, 07 e 08/12/2026):
 * as artes do Instagram da SB Company (textos sobre e-CPF, e-CNPJ, A1 e A3, validade, orientação,
 * os 3 pontos antes de contratar e o erro na nota eletrônica) e os áudios do Gabriel e da Sabrina.
 * 08/12, 11:51–12:01: foto no estúdio, cortes do podcast, endereço, e-mail, tabela de preços (PDF)
 * e a parceria com contadores (áudio do Gabriel).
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
  email: "sbldigital2017@gmail.com",
  instagramHandle: "sabrinabastos.sbcompany",
  /* "Agente autorizada, 15 anos no mercado" (arte "Comprou o certificado errado?"). */
  yearsInMarket: 15,
  /*
   * Só cidade e estado. O endereço completo saiu do site a pedido da Sabrina (áudios de 23/12/2026, no grupo):
   * é residencial. Não publicar rua, número, bairro nem CEP. No presencial, ela vai até o cliente,
   * com valor sob consulta por causa do deslocamento.
   */
  city: "Nova Iguaçu",
  state: "RJ",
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
  "sabrina-podcast": { widths: [720], ratio: 1.25 },
  "caneca-sb": { widths: [800], ratio: 0.75 },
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
export const PARTNER_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company. Sou contador(a) e quero ser parceiro(a).";
export const PRICE_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e quero emitir um certificado da tabela de preços.";
export const SUPPORT_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e preciso de suporte com meu certificado digital.";
export const VISIT_WA_MESSAGE = "Olá, Sabrina! Vim pelo site da SB Company e quero saber o valor do atendimento presencial. Meu bairro e cidade: ";

export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(withOrigin(message))}`;
}

/* Leva a origem do anúncio (utm_source / utm_campaign ou gclid) para a conversa. */
function withOrigin(message: string): string {
  const tag = originTag();
  return tag ? `${message}\n\n${tag}` : message;
}

/* ───────────────────────── Medição (ver README, "Medição") ───────────────────────── */

export type LeadChannel = "whatsapp" | "phone" | "email" | "instagram";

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
  // Se o GTM ainda não chegou (clique logo ao abrir), começa a carregar agora: os eventos abaixo esperam na fila.
  (window as unknown as { __sbLoadGtm?: () => void }).__sbLoadGtm?.();
  const lead_id = newLeadId();
  pushEvent("lead_click", { lead_channel: channel, lead_location: location, lead_id });
  if (channel === "whatsapp" || channel === "phone") pushEvent("generate_lead", { method: channel, link_location: location, lead_id });
}

/* ───────────────────────── Navegação ───────────────────────── */

export const NAV_LINKS = [
  { href: "#certificados", label: "Certificados" },
  { href: "#a1-ou-a3", label: "A1 ou A3" },
  { href: "#precos", label: "Preços" },
  { href: "#renovacao", label: "Renovação" },
  { href: "#videos", label: "Vídeos" },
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
  threeYears: "E o A3 de 3 anos? A emissão está suspensa por enquanto, por causa da migração da cadeia v5 para a v12 da ICP-Brasil. O valor já está na tabela de preços; consulte a disponibilidade com a Sabrina.",
};

/* ───────────────────────── Preços (PDF "Proposta_SB_Company_Tabela_de_Precos_final", 08/12/2026, 13:04) ─────────────────────────
 * O A3 de 3 anos entrou na tabela final, mas a Sabrina disse (áudio de 12:38) que a emissão está suspensa
 * por causa da migração v5 → v12: por isso a etiqueta "consulte disponibilidade" (note).
 * e-CPF A1: R$ 165 desde 23/12/2026, a pedido da Sabrina no grupo (era R$ 130 no PDF).
 */

export type PriceItem = { name: string; detail: string; price: number; note?: string };

export const PRICES: { group: string; items: PriceItem[] }[] = [
  {
    group: "Pessoa física",
    items: [
      { name: "e-CPF A1", detail: "1 ano, em arquivo", price: 165 },
      { name: "e-CPF A3 sem mídia", detail: "Para quem já tem token ou cartão", price: 250 },
      { name: "e-CPF A3 com token", detail: "2 anos, token incluído", price: 340 },
      { name: "e-CPF A3 com token", detail: "3 anos, token incluído", price: 400, note: "Consulte disponibilidade" },
    ],
  },
  {
    group: "Pessoa jurídica",
    items: [
      { name: "e-CNPJ A1", detail: "1 ano, em arquivo", price: 190 },
      { name: "e-CNPJ A3 sem mídia", detail: "Para quem já tem token ou cartão", price: 380 },
      { name: "e-CNPJ A3 com token", detail: "2 anos, token incluído", price: 450 },
      { name: "e-CNPJ A3 com token", detail: "3 anos, token incluído", price: 490, note: "Consulte disponibilidade" },
    ],
  },
];

/* Áudio da Sabrina: os demais (e-CPF de médico, engenheiro e outros profissionais liberais) são sob consulta. */
export const PRICES_NOTE = "Demais certificados, como os de médicos, engenheiros e outros profissionais liberais: sob consulta.";

export function brl(value: number): string {
  return `R$\u00A0${value.toLocaleString("pt-BR")}`;
}

/* ───────────────────────── Vídeos (cortes do podcast enviados no grupo) ───────────────────────── */

export const VIDEOS = [
  {
    id: "corte-1",
    title: "Certificado vencido e nota para emitir hoje",
    text: "Por que a Sabrina avisa os clientes cerca de um mês antes do vencimento.",
    duration: "0:40",
    seconds: 40,
  },
  {
    id: "corte-2",
    title: "Por que o certificado é intransferível",
    text: "É a sua identidade digital: como um cartão de crédito com a senha. Não fica na mão de terceiros.",
    duration: "0:50",
    seconds: 50,
  },
  {
    id: "corte-3",
    title: "Pessoa física também precisa de certificado",
    text: nbh("O médico assina prontuário eletrônico e o advogado entra no processo: os dois usam o e-CPF."),
    duration: "0:44",
    seconds: 44,
  },
];

/* ───────────────────────── Onde usar (PDF "Usos Gerais", 3 páginas, enviado pela Sabrina em 08/12) ─────────────────────────
 * Por sistema: quais tipos aceita para empresa (e-CNPJ) e para pessoa física (e-CPF).
 * "A1 e A3" = os dois tipos; "A3" = só A3; null = não usa esse certificado. nfe: certificado NF-e.
 */
type Kind = "A1 e A3" | "A3" | null;
export type Use = { name: string; desc?: string; cnpj: Kind; cpf: Kind; nfe?: Kind };

const all = { cnpj: "A1 e A3", cpf: "A1 e A3" } as const;
const pj = { cnpj: "A1 e A3", cpf: null } as const;
const pf = { cnpj: null, cpf: "A1 e A3" } as const;

export const USES: { group: string; items: Use[] }[] = [
  {
    group: "Receita Federal",
    items: [
      { name: "e-CAC", desc: "Central de Serviços da Receita Federal", ...all },
      { name: "DIRPF", desc: "Imposto de Renda Pessoa Física", ...pf },
      { name: "DCTF", desc: "Débitos e Créditos Tributários Federais", ...all },
      { name: "PERDCOMP", desc: "Restituição, ressarcimento e compensação", ...all },
      { name: "DIRF", desc: "Imposto de Renda Retido na Fonte", ...pj },
      { name: "DIPJ", desc: "Informações Econômico-Fiscais da Pessoa Jurídica", ...all },
      { name: "DIMOB", desc: "Atividades imobiliárias", ...all },
      { name: "DIMOF", desc: "Movimentação financeira", ...all },
      { name: "DEREX", desc: "Recursos em moeda estrangeira de exportações", ...all },
      { name: "DACON", desc: "Apuração de contribuições sociais", ...all },
      { name: "DOI", desc: "Operações imobiliárias", cnpj: "A3", cpf: "A3" },
      { name: "DBF", desc: "Benefícios fiscais", ...pj },
      { name: "DCIDE", desc: "Dedução da CIDE", ...pj },
      { name: "DCP", desc: "Crédito presumido do IPI", ...pj },
      { name: "DCRED", desc: "Operações com cartão de crédito", ...pj },
      { name: "DIF", desc: "Declaração Especial de Informações Fiscais", ...pj },
      { name: "DIPI-TIP", desc: "Informações econômico-fiscais", ...pj },
      { name: "DNF", desc: "Demonstrativo de notas fiscais", ...pj },
      { name: "DPREV", desc: "Tributação de planos previdenciários", ...pj },
      { name: "DTTA", desc: "Transferência de titularidade de ações", ...pj },
    ],
  },
  {
    group: "SPED e escrituração",
    items: [
      { name: "SPED Fiscal", ...all },
      { name: "SPED Contábil", cnpj: null, cpf: "A3" },
      { name: "ECD", desc: "Escrituração Contábil Digital", cnpj: null, cpf: "A3" },
      { name: "EFD", desc: "Escrituração Fiscal Digital", ...all },
      { name: "EFD Contribuições", ...pj },
    ],
  },
  {
    group: "Notas fiscais",
    items: [{ name: "Emissão de notas fiscais", desc: "Também aceita o certificado NF-e", ...pj, nfe: "A1 e A3" }],
  },
  {
    group: "Justiça",
    items: [
      { name: "e-DOC", desc: "Sistema da Justiça do Trabalho", ...pf },
      { name: "e-PET", desc: "Petição eletrônica", ...pf },
      { name: "Justiça Federal", cnpj: null, cpf: "A3" },
    ],
  },
  {
    group: "Saúde",
    items: [
      { name: "DMED", desc: "Declaração de serviços médicos", ...pj },
      { name: "SISREL", desc: "Ressarcimento ao SUS", ...pf },
      { name: "TISS", desc: "Troca de informação em saúde", ...all },
    ],
  },
  {
    group: "Outros órgãos",
    items: [
      { name: "Caixa Econômica Federal", ...all },
      { name: "Ministério do Trabalho", ...all },
      { name: "Educação", ...all },
      { name: "Exército", ...all },
      { name: "Segurança privada", ...pj },
      { name: "Administração pública", ...pj },
      { name: "Zona Franca de Manaus", ...pj },
      { name: "DETRAN", cnpj: null, cpf: "A3" },
      { name: "Comércio exterior", cnpj: null, cpf: "A3" },
    ],
  },
];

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
  { title: "On-line ou presencial", text: "No presencial, a Sabrina vai até você, com valor sob consulta conforme o local." },
  { title: "Suporte completo", text: "Emissão, renovação e ajuda quando o certificado der problema." },
];

/* ───────────────────────── Missão, visão e valores (texto da Sabrina, 08/12/2026) ───────────────────────── */

export const MISSION =
  "Oferecer soluções em Certificação Digital com segurança, agilidade e excelência, simplificando processos e proporcionando confiança e praticidade para pessoas e empresas em sua jornada digital.";

export const VISION =
  "Ser referência em soluções de Certificação Digital, reconhecida pela confiança, qualidade no atendimento e compromisso com a transformação digital.";

export const VALUES = [
  "Ética e transparência",
  "Segurança e confiabilidade",
  "Compromisso com o cliente",
  "Excelência no atendimento",
  "Agilidade e inovação",
  "Responsabilidade profissional",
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
  { q: "Ainda existe certificado de 3 anos?", a: "Existe, mas a emissão do A3 de 3 anos (token ou cartão) está suspensa por enquanto, por causa da migração da cadeia v5 para a v12, conforme as novas normas da ICP-Brasil. O valor está na tabela de preços; consulte a disponibilidade com a Sabrina." },
  { q: "Quanto custa o certificado digital?", a: "e-CPF A1 por R$ 165 e e-CNPJ A1 por R$ 190. O A3 sem mídia sai por R$ 250 (e-CPF) e R$ 380 (e-CNPJ). Com token, o A3 de 2 anos custa R$ 340 (e-CPF) e R$ 450 (e-CNPJ); o de 3 anos, R$ 400 e R$ 490, conforme disponibilidade. Certificados de médicos, engenheiros e outros profissionais liberais são sob consulta." },
  { q: "Posso deixar meu certificado com outra pessoa?", a: "Não. O certificado é intransferível: é a sua identidade digital, como um cartão de crédito com a senha. Nas mãos de terceiros, pode trazer problemas para você e para a sua empresa." },
  { q: "Para que serve o certificado digital?", a: "Para assinar documentos com validade jurídica, acessar sistemas do governo, como Receita e e-Social, entregar declarações e fazer outras operações que exigem identificação digital." },
  { q: "O atendimento é presencial ou on-line?", a: `Os dois. Quando precisa ser presencial, a Sabrina vai até você. O valor é sob consulta, porque depende do local e do custo do deslocamento. Chame no WhatsApp ${CLINIC.phoneDisplay} e diga onde você está.` },
  { q: "Meu certificado deu erro no sistema de nota eletrônica. E agora?", a: "Nem sempre o problema é o certificado. Chame no WhatsApp que a Sabrina ajuda a descobrir a causa e resolver." },
  { q: "Quando devo renovar?", a: "Antes do vencimento. A Sabrina avisa os clientes cerca de um mês antes, e renovar com antecedência evita bloqueios, multas e interrupções no seu negócio." },
  { q: "Sou contador. Posso indicar meus clientes?", a: "Pode. A SB Company tem parceria com contadores: você indica os clientes para emitir ou renovar o certificado e recebe comissão. Chame a Sabrina no WhatsApp para combinar." },
];
