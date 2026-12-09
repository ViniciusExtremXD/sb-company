import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { setLenis } from "./scroll";

gsap.registerPlugin(ScrollTrigger, SplitText);

/*
 * Movimento do site inteiro, num lugar só. A marcação declara o que se move com atributos:
 *
 *   data-hero="title|item|cell"   sequência de entrada do topo (ao carregar)
 *   data-reveal="lines"           título que entra linha a linha, por baixo de uma máscara
 *   data-reveal                   bloco que sobe e aparece
 *   data-stagger                  os filhos diretos entram em cascata
 *   data-draw="" | "top" | "strong"  fio que se desenha da esquerda para a direita (ver styles.css)
 *   data-portrait*                a credencial do topo (moldura, Sabrina, arco dourado, assinatura)
 *   data-rise                     cartão que sobe e assenta em perspectiva
 *   data-bars / data-bar          barras de validade A1/A3 que crescem
 *   data-validity                 cartão cuja validade acaba conforme a rolagem (Renovação)
 *   data-cert                     cartão que inclina com o cursor (só mouse)
 *   data-scan                     foto revelada por uma varredura de luz
 *   data-parallax="4"             foto desliza dentro da moldura (em % da altura)
 *   data-expand                   bloco escuro que abre até as bordas da tela
 *   data-steps / data-step / data-fill   linha do tempo de "Como funciona"
 *   data-magnetic                 botão que acompanha o cursor (só mouse)
 *   data-footer-inner             rodapé que sobe por trás do conteúdo
 *
 * Os estados iniciais (escondido, fio recolhido, foto fechada) ficam no CSS, sob html.motion. A classe é
 * posta por um script no <head> (index.html) e sai sozinha em 4 s se este módulo não rodar: sem
 * JavaScript, ou com erro, o site aparece inteiro e parado. Este arquivo é carregado à parte (import()
 * no App), depois da primeira tela; o topo entra em CSS e não depende dele.
 */

const HEADER_OFFSET = -72;
const EASE_LINE = "power4.out";
let lenis: Lenis | null = null;

export function motionOn(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("motion");
}

export function scrollToHash(hash: string) {
  const target = hash === "#topo" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.3, force: true });
  } else {
    const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
  // Leva o foco junto (teclado e leitor de tela continuam de onde a pessoa pulou).
  if (target !== 0) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

function bindAnchorLinks() {
  const onClick = (event: MouseEvent) => {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = anchor?.getAttribute("href");
    if (!anchor || !hash || hash === "#") return;
    event.preventDefault();
    scrollToHash(hash);
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}

/* Espera as fontes antes de quebrar títulos em linhas (no máximo 1,2 s). */
function fontsReady(): Promise<void> {
  const ready = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
  return Promise.race([ready, new Promise<void>((r) => setTimeout(r, 1200))]);
}

/*
 * Quebra o título nas linhas em que ele está agora e põe cada linha numa máscara. Depois da animação,
 * `revert()` devolve o texto original: o título volta a quebrar sozinho se a tela mudar de largura.
 */
function splitLines(el: HTMLElement) {
  const split = SplitText.create(el, { type: "lines", linesClass: "split-line" });
  split.lines.forEach((line) => {
    const mask = document.createElement("span");
    mask.className = "line-mask";
    line.parentNode?.insertBefore(mask, line);
    mask.appendChild(line);
  });
  return split;
}

function revealLines(el: HTMLElement, delay = 0) {
  const split = splitLines(el);
  gsap.set(el, { autoAlpha: 1 });
  return gsap.from(split.lines, {
    yPercent: 112,
    duration: 1.1,
    delay,
    stagger: 0.09,
    ease: EASE_LINE,
    onComplete: () => split.revert(),
  });
}

/* Varredura: a foto abre de cima para baixo atrás de uma faixa de luz, e assenta do zoom. */
function scan(wrap: HTMLElement) {
  const img = wrap.querySelector<HTMLElement>("img");
  const line = document.createElement("div");
  line.className = "scan-line";
  line.setAttribute("aria-hidden", "true");
  wrap.appendChild(line);
  const base = img?.hasAttribute("data-parallax") || img?.closest("[data-hscroll-track]") ? 1.12 : 1;
  const tl = gsap.timeline();
  tl.fromTo(wrap, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "power2.inOut" }, 0)
    .fromTo(line, { top: "0%" }, { top: "100%", duration: 1.35, ease: "power2.inOut" }, 0)
    .to(line, { autoAlpha: 0, duration: 0.35 }, 1.1)
    .call(() => line.remove());
  if (img) tl.fromTo(img, { scale: base + 0.16 }, { scale: base, duration: 1.9, ease: "power3.out" }, 0);
  return tl;
}

/*
 * A abertura do topo é CSS (styles.css, "Abertura do topo"): começa no primeiro quadro, sem esperar este
 * arquivo. Aqui fica só o parallax da Sabrina na rolagem, em `transform` (o CSS usa `translate`/`scale`).
 */
function hero() {
  const root = document.getElementById("topo");
  const person = root?.querySelector<HTMLElement>("[data-portrait-person]");
  if (!root || !person) return;
  gsap.to(person, { yPercent: -5, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
}

/*
 * Disparo único quando o elemento entra na tela, no ponto `startPct` da altura da janela (o mesmo que
 * `start: "top N%", once: true` do ScrollTrigger). IntersectionObserver não força layout: criar ~60
 * ScrollTriggers de uma vez custava ~300 ms de CPU num celular médio (Lighthouse/PageSpeed, TBT).
 * Elemento que já passou (página aberta no meio, link de âncora) dispara na hora.
 */
const observers = new Map<number, { io: IntersectionObserver; pending: WeakMap<Element, Array<() => void>> }>();
let motionCtx: gsap.Context | null = null;

function onEnter(el: Element, startPct: number, cb: () => void) {
  // O rodapé sobe por trás do conteúdo (parallax) dentro de um overflow-hidden: os primeiros itens passam de
  // "recortado" para "acima da tela" sem nunca ficar visíveis para o IntersectionObserver. Ali, ScrollTrigger
  // (posição de rolagem, ignora o recorte); são só três elementos.
  if (el.closest("[data-footer-inner]")) {
    ScrollTrigger.create({ trigger: el, start: `top ${startPct}%`, once: true, onEnter: () => (motionCtx ? motionCtx.add(cb) : cb()) });
    return;
  }
  // Perto do fim da página o topo do elemento pode nunca chegar à linha de disparo (a rolagem acaba antes):
  // esses disparam assim que aparecem na tela. Só leituras de layout aqui, sem escrita no meio: custa um cálculo.
  const vh = window.innerHeight;
  const maxScroll = document.documentElement.scrollHeight - vh;
  const topAtEnd = el.getBoundingClientRect().top + window.scrollY - maxScroll;
  if (topAtEnd > (vh * startPct) / 100 - 8) startPct = 100;
  let group = observers.get(startPct);
  if (!group) {
    const pending = new WeakMap<Element, Array<() => void>>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue; // ainda abaixo do ponto
          io.unobserve(entry.target);
          const runs = pending.get(entry.target) ?? [];
          pending.delete(entry.target);
          for (const run of runs) {
            if (motionCtx) motionCtx.add(run);
            else run();
          }
        }
      },
      { rootMargin: `0px 0px -${100 - startPct}% 0px` },
    );
    group = { io, pending };
    observers.set(startPct, group);
  }
  const list = group.pending.get(el);
  if (list) list.push(cb);
  else group.pending.set(el, [cb]);
  group.io.observe(el);
}

function disconnectObservers() {
  observers.forEach(({ io }) => io.disconnect());
  observers.clear();
}

/* Os estados iniciais (escondido, fio recolhido) já vêm do CSS sob html.motion; aqui só se anima na entrada. */
function reveals() {
  const outsideHero = (el: Element) => !el.closest("#topo");

  // Títulos linha a linha: quebra só na hora de entrar, com a largura do momento.
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').filter(outsideHero).forEach((el) => {
    onEnter(el, 88, () => revealLines(el));
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="lines"]):not([data-reveal="chars"])').filter(outsideHero).forEach((el) => {
    onEnter(el, 90, () => {
      gsap.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1.05, ease: "power3.out", delay: Number(el.dataset.delay || 0) });
    });
  });

  // Número gigante: caractere a caractere, por baixo de uma máscara.
  gsap.utils.toArray<HTMLElement>('[data-reveal="chars"]').forEach((el) => {
    onEnter(el, 92, () => {
      const split = SplitText.create(el, { type: "chars" });
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(split.chars, { yPercent: 115, duration: 1, stagger: 0.035, ease: EASE_LINE, onComplete: () => split.revert() });
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-stagger]").filter(outsideHero).forEach((el) => {
    onEnter(el, 86, () => {
      const children = Array.from(el.children) as HTMLElement[];
      const lines = children.filter((c) => c.hasAttribute("data-draw"));
      const tl = gsap.timeline();
      tl.fromTo(children, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0);
      if (lines.length) tl.fromTo(lines, { "--draw": 0 }, { "--draw": 1, duration: 1.1, ease: "power3.inOut", stagger: 0.07 }, 0);
    });
  });

  // Fios soltos (fora de uma cascata).
  gsap.utils
    .toArray<HTMLElement>("[data-draw]")
    .filter((el) => outsideHero(el) && !el.parentElement?.hasAttribute("data-stagger"))
    .forEach((el) => {
      onEnter(el, 92, () => {
        gsap.fromTo(el, { "--draw": 0 }, { "--draw": 1, duration: 1.3, ease: "power3.inOut" });
      });
    });

  gsap.utils.toArray<HTMLElement>('[data-scan]:not([data-scan="load"])').forEach((wrap) => {
    onEnter(wrap, 86, () => {
      scan(wrap).delay(Number(wrap.dataset.scanDelay || 0));
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
    const amount = Number(img.dataset.parallax) || 4;
    if (!img.closest("[data-scan]")) gsap.set(img, { scale: 1.1 });
    gsap.fromTo(
      img,
      { yPercent: -amount },
      { yPercent: amount, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

function sections() {
  // A sala escura: o bloco azul abre até as bordas da tela conforme chega.
  gsap.utils.toArray<HTMLElement>("[data-expand]").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 3% 0% 3% round 16px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 18%", scrub: true } },
    );
  });

  // Como agendar: cada passo acende ao passar do meio da tela, e a linha até o próximo se preenche.
  gsap.utils.toArray<HTMLElement>("[data-step]").forEach((li) => {
    ScrollTrigger.create({
      trigger: li,
      start: "top 62%",
      onEnter: () => li.classList.add("is-active"),
      onLeaveBack: () => li.classList.remove("is-active"),
    });
    const fill = li.querySelector("[data-fill]");
    if (fill) gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: li, start: "top 62%", end: "bottom 62%", scrub: 0.4 } });
  });

  // Rodapé: o conteúdo sobe por trás da última seção.
  const footer = document.querySelector<HTMLElement>("[data-footer-inner]");
  if (footer) {
    gsap.fromTo(footer, { yPercent: -22 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: footer.parentElement, start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  // Barra de progresso de leitura.
  const bar = document.querySelector("[data-progress]");
  if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // Menu: o link da seção em que a pessoa está fica marcado.
  const links = gsap.utils.toArray<HTMLAnchorElement>("header .nav-link");
  const setActive = (id: string | null) => links.forEach((a) => (a.dataset.active = String(a.getAttribute("href") === `#${id}`)));
  links.forEach((a) => {
    const id = a.getAttribute("href")?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: "top 45%",
      end: "bottom 45%",
      onToggle: (self) => {
        if (self.isActive) setActive(id!);
        else if (a.dataset.active === "true") setActive(null);
      },
    });
  });
}

/* Cartões que sobem e assentam em perspectiva (os certificados). */
function rises() {
  gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 90, rotateX: 28, transformPerspective: 900, transformOrigin: "50% 100%" },
      {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        duration: 1.4,
        ease: "power4.out",
        delay: Number(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });
}

/* A1 ou A3: as barras de validade crescem da esquerda, uma depois da outra; os textos entram em seguida. */
function bars() {
  gsap.utils.toArray<HTMLElement>("[data-bars]").forEach((chart) => {
    const rows = chart.querySelectorAll("[data-bar]");
    const labels = chart.querySelectorAll("[data-bar-label]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: chart, start: "top 82%", once: true } });
    tl.fromTo(chart, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0)
      .fromTo(rows, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power4.inOut", stagger: 0.22 }, 0.2)
      .fromTo(labels, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: "power2.out", stagger: 0.1 }, 0.95);
  });
}

/*
 * Renovação: conforme a rolagem, a validade do cartão acaba. 12 meses → menos de 30 dias → vencido.
 * O estado (data-state) troca as cores pelo CSS; o texto troca só quando muda.
 */
function validity() {
  gsap.utils.toArray<HTMLElement>("[data-validity]").forEach((card) => {
    const bar = card.querySelector<HTMLElement>("[data-validity-bar]");
    const status = card.querySelector<HTMLElement>("[data-validity-status]");
    if (!bar || !status) return;
    gsap.fromTo(card, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } });
    let last = "";
    const render = (p: number) => {
      const left = 12 * (1 - p);
      let state = "ok";
      let text: string;
      if (left > 1) text = `Válido: faltam ${Math.ceil(left)} meses`;
      else if (left > 0.04) {
        state = "warn";
        text = "Atenção: vence em menos de 30 dias";
      } else {
        state = "expired";
        text = "Vencido: sem assinatura e sem acesso aos sistemas";
      }
      gsap.set(bar, { scaleX: Math.max(0, 1 - p) });
      if (text !== last) {
        last = text;
        card.dataset.state = state;
        status.textContent = text;
      }
    };
    render(0);
    ScrollTrigger.create({ trigger: card, start: "top 70%", end: "bottom 15%", scrub: 0.5, onUpdate: (self) => render(self.progress) });
  });
}

/* Cartões dos certificados: inclinam de leve na direção do cursor. Só com mouse. */
function certCards(mm: gsap.MatchMedia) {
  mm.add("(hover: hover) and (pointer: fine)", () => {
    const off: (() => void)[] = [];
    gsap.utils.toArray<HTMLElement>("[data-cert]").forEach((card) => {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
      };
      const leave = () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      off.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });
    return () => off.forEach((f) => f());
  });
}

/* Botões que acompanham o cursor de leve. Só com mouse (no toque não faz sentido). */
function magnetic() {
  const mm = gsap.matchMedia();
  mm.add("(hover: hover) and (pointer: fine)", () => {
    const off: (() => void)[] = [];
    gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.22);
        y((e.clientY - (r.top + r.height / 2)) * 0.32);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      off.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
    return () => off.forEach((f) => f());
  });
  return mm;
}

/* Cabeçalho: some ao descer, volta ao subir; ganha sombra fora do topo. */
function headerOnScroll(scroll: number, direction: number) {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  header.dataset.scrolled = String(scroll > 48);
  if (header.dataset.menu === "open") return;
  if (direction === 1 && scroll > 520) header.dataset.hidden = "true";
  else if (direction === -1 || scroll <= 520) header.dataset.hidden = "false";
}

export function initMotion(): () => void {
  const unbindAnchors = bindAnchorLinks();
  if (!motionOn()) return unbindAnchors;
  (window as unknown as { __sbMotion?: boolean }).__sbMotion = true;

  ScrollTrigger.config({ ignoreMobileResize: true });
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
  setLenis(lenis);
  if (document.documentElement.style.overflow === "hidden") lenis.stop();
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis.on("scroll", (l: Lenis) => {
    ScrollTrigger.update();
    headerOnScroll(l.scroll, l.direction);
  });

  const ctx = gsap.context(() => {});
  motionCtx = ctx;
  const mm = magnetic();
  let alive = true;
  fontsReady().then(() => {
    if (!alive) return;
    ctx.add(() => {
      hero();
      certCards(mm);
      rises();
      bars();
      validity();
      reveals();
      sections();
    });
    ScrollTrigger.refresh();
  });

  // A página muda de altura (resposta das dúvidas, mapa, fotos): recalcula os pontos de disparo.
  let timer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  });
  ro.observe(document.body);

  return () => {
    alive = false;
    disconnectObservers();
    motionCtx = null;
    ro.disconnect();
    window.clearTimeout(timer);
    mm.revert();
    ctx.revert();
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
    setLenis(null);
    unbindAnchors();
  };
}
