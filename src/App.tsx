import { useEffect } from "react";
import { pushEvent } from "./data/site";
import { CookieNotice, Header, MobileBar } from "./components/chrome";
import { Hero } from "./sections/Hero";
import { Certificates } from "./sections/Certificates";
import { Types } from "./sections/Types";
import { Checklist } from "./sections/Checklist";
import { Prices } from "./sections/Prices";
import { Uses } from "./sections/Uses";
import { Videos } from "./sections/Videos";
import { Partners } from "./sections/Partners";
import { Renewal } from "./sections/Renewal";
import { About } from "./sections/About";
import { Steps } from "./sections/Steps";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  // Movimento (GSAP, Lenis) num arquivo à parte: não disputa banda nem CPU com a primeira tela no celular.
  useEffect(() => {
    let alive = true;
    let dispose: (() => void) | undefined;
    import("./lib/motion").then(({ initMotion }) => {
      if (alive) dispose = initMotion();
    });
    return () => {
      alive = false;
      dispose?.();
    };
  }, []);

  useEffect(() => {
    // Quais partes da página o visitante chega a ver (uma vez por seção).
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!entry.isIntersecting || seen.has(id)) continue;
          seen.add(id);
          pushEvent("section_view", { section_id: id });
        }
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll("main section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a href="#certificados" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90] focus:rounded-[6px] focus:bg-navy-500 focus:px-5 focus:py-3 focus:text-white">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Certificates />
        <Uses />
        <Types />
        <Prices />
        <Checklist />
        <Renewal />
        <About />
        <Videos />
        <Partners />
        <Steps />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <CookieNotice />
    </>
  );
}
