import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { InstagramLogo, Phone, ShieldCheck, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC, NAV_LINKS, assetUrl, pushEvent } from "../data/site";
import { lockScroll } from "../lib/motion";
import { InstagramLink, PhoneLink, Roll, WhatsAppLink } from "./cta";
import { Logo } from "./brand";
import { CONTAINER } from "./ui";

/* useLayoutEffect só no navegador (o HTML é pré-renderizado no build). */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ───────────── Faixa de serviço e cabeçalho (azul-marinho: o logo é feito para fundo escuro) ───────────── */

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // Menu do celular: a cortina desce do cabeçalho e os links sobem um a um. Fechar toca ao contrário.
  useIsoLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const ctx = gsap.context(() => {
      gsap.set(menu, { autoAlpha: 0 });
      tl.current = gsap
        .timeline({ paused: true })
        .set(menu, { autoAlpha: 1 })
        .fromTo(menu, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.inOut" })
        .fromTo(menu.querySelectorAll("[data-menu-item]"), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: "power3.out" }, 0.3);
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;
    header.dataset.menu = open ? "open" : "closed";
    if (open) {
      header.dataset.hidden = "false";
      menu.style.top = `${header.getBoundingClientRect().bottom}px`;
      tl.current?.timeScale(1).play();
    } else {
      tl.current?.timeScale(1.6).reverse();
    }
    menu.toggleAttribute("inert", !open);
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div data-progress aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-300" />

      <div className="on-dark hidden border-b border-white/10 bg-navy-800 text-[0.84rem] text-white md:block">
        <div className={`${CONTAINER} flex min-h-[40px] items-center justify-between gap-6`}>
          <span className="inline-flex items-center gap-2 text-white/85">
            <ShieldCheck weight="fill" className="h-4 w-4 text-gold-300" />
            Agente autorizada há {CLINIC.yearsInMarket} anos. Presencial em Nova Iguaçu (RJ) e on-line
          </span>
          <div className="flex items-center gap-7">
            {CLINIC.instagramHandle && (
              <InstagramLink location="faixa_topo" className="inline-flex items-center gap-2 hover:underline hover:underline-offset-4">
                <InstagramLogo weight="fill" className="h-4 w-4 text-gold-300" />@{CLINIC.instagramHandle}
              </InstagramLink>
            )}
            <WhatsAppLink location="faixa_topo" className="nums inline-flex items-center gap-2 font-medium hover:underline hover:underline-offset-4">
              <WhatsappLogo weight="fill" className="h-4 w-4 text-gold-300" />
              {CLINIC.phoneDisplay}
            </WhatsAppLink>
          </div>
        </div>
      </div>

      <header ref={headerRef} data-header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-navy-700 text-white">
        <nav className={`${CONTAINER} flex h-[72px] items-center justify-between gap-4`} aria-label="Principal">
          <a href="#topo" className="flex min-h-[44px] shrink-0 items-center" aria-label={`${CLINIC.fullName}: início`} onClick={() => setOpen(false)}>
            <Logo eager className="h-[52px] w-auto" />
          </a>

          <ul className="hidden items-center xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link relative flex h-11 items-center whitespace-nowrap px-3 text-[0.9rem] text-white/80 transition-colors duration-300 hover:text-white">
                  {l.label}
                  <span aria-hidden className="u" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <PhoneLink
              location="nav"
              aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
              className="grid h-11 w-11 place-items-center rounded-[6px] border border-white/25 text-white md:hidden"
            >
              <Phone weight="fill" className="h-[18px] w-[18px]" />
            </PhoneLink>
            <WhatsAppLink location="nav" className="btn hidden !min-h-[2.75rem] bg-gold-400 !text-[0.92rem] text-navy-700 hover:bg-gold-300 md:inline-flex">
              <WhatsappLogo weight="fill" className="h-[18px] w-[18px]" />
              <Roll>Falar com a Sabrina</Roll>
            </WhatsAppLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-[6px] border border-white/25 text-white xl:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              <span aria-hidden className="relative block h-3.5 w-5">
                <span className={`absolute left-0 top-0 h-[2px] w-5 rounded bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[6px] h-[2px] w-5 rounded bg-current transition-[opacity,transform] duration-300 ${open ? "scale-x-0 opacity-0" : ""}`} />
                <span className={`absolute left-0 top-[12px] h-[2px] w-5 rounded bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>

        <div ref={menuRef} id="menu-mobile" className="sb-night invisible fixed inset-x-0 bottom-0 top-[72px] flex flex-col overflow-y-auto xl:hidden" data-lenis-prevent>
          <ul className={`${CONTAINER} w-full`}>
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="overflow-hidden border-b border-white/10">
                <a href={l.href} data-menu-item onClick={() => setOpen(false)} className="flex min-h-[60px] items-center text-[1.2rem] font-medium text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div data-menu-item className={`${CONTAINER} mt-auto grid w-full gap-3 pb-8 pt-8`}>
            <p className="text-[0.95rem] text-navy-100">Certificado digital e‑CPF e e‑CNPJ. Presencial em Nova Iguaçu (RJ) e on-line.</p>
            <WhatsAppLink location="menu_mobile" onClick={() => setOpen(false)} className="btn bg-gold-400 text-navy-700">
              <WhatsappLogo weight="fill" className="h-5 w-5" /> Falar no WhatsApp
            </WhatsAppLink>
            <PhoneLink location="menu_mobile" onClick={() => setOpen(false)} className="btn nums border border-white/40 text-white">
              <Phone weight="fill" className="h-[18px] w-[18px]" /> Ligar {CLINIC.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
      </header>
    </>
  );
}

/* ───────────── Contato sempre à mão no celular: WhatsApp e ligar ───────────── */

export function MobileBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`wa-bar fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-rule bg-white px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 transition-[transform,bottom] duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <WhatsAppLink location="barra_mobile" tabIndex={visible ? 0 : -1} className="btn min-w-0 flex-1 bg-navy-500 text-white">
        <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" /> Falar no WhatsApp
      </WhatsAppLink>
      <PhoneLink location="barra_mobile" tabIndex={visible ? 0 : -1} aria-label={`Ligar para ${CLINIC.phoneDisplay}`} className="btn shrink-0 border border-navy-500/40 text-navy-500">
        <Phone weight="fill" className="h-[18px] w-[18px]" /> Ligar
      </PhoneLink>
    </div>
  );
}

/* ───────────── Cookies (LGPD) com Consent Mode v2: barra compacta, sem cobrir o conteúdo ───────────── */

const CONSENT_KEY = "sbcompany-consent";

function applyConsent(granted: boolean) {
  const v = granted ? "granted" : "denied";
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v, personalization_storage: v });
  pushEvent("consent_update", { consent_state: v });
}

export function CookieNotice() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen: string | null = null;
    try {
      seen = localStorage.getItem(CONSENT_KEY);
    } catch {
      seen = null;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener("sb:cookies", reopen);
    return () => window.removeEventListener("sb:cookies", reopen);
  }, []);

  // No celular, a barra de contato sobe enquanto o aviso estiver aberto (ver styles.css, .wa-bar).
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      delete root.dataset.cookie;
      return;
    }
    root.dataset.cookie = "open";
    const update = () => root.style.setProperty("--cookie-h", `${ref.current?.offsetHeight ?? 0}px`);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open]);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {
      /* modo privado: só fecha */
    }
    applyConsent(granted);
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div ref={ref} role="region" aria-label="Aviso de cookies" className="slide-up fixed inset-x-0 bottom-0 z-[45] border-t border-rule bg-white shadow-[0_-10px_30px_-18px_rgba(23,33,97,0.35)]">
      <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 text-[0.88rem]`}>
        <p className="min-w-0 flex-1 leading-snug text-ink-muted">
          Este site só usa cookies de medição com a sua permissão.{" "}
          <a href={assetUrl("politica-de-privacidade.html")} className="font-medium text-navy-500 underline underline-offset-4">
            Política de privacidade
          </a>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose(false)} className="btn !min-h-[2.75rem] border border-navy-500/40 !text-[0.9rem] text-navy-500 hover:bg-navy-50">
            Recusar
          </button>
          <button type="button" onClick={() => choose(true)} className="btn !min-h-[2.75rem] bg-navy-500 !text-[0.9rem] text-white hover:bg-navy-700">
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
