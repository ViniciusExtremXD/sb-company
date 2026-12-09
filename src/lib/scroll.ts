import type Lenis from "lenis";

/*
 * Ponte da rolagem suave. O movimento (motion.ts, com GSAP e Lenis) é carregado num arquivo à parte, depois
 * da primeira tela; o menu trava e destrava a rolagem por aqui, sem puxar esse arquivo para o carregamento
 * inicial. Enquanto o Lenis não existe, vale a rolagem nativa.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
