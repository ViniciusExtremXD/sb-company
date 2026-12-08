import React from "react";
import { photo, type Photo } from "../data/site";

/*
 * Foto: moldura de cantos discretos, sem sombra. Por padrão entra com a varredura (data-scan);
 * `parallax` faz a foto deslizar dentro da moldura durante a rolagem (ver src/lib/motion.ts).
 */
export function Picture({
  name,
  alt,
  sizes,
  className,
  position,
  eager = false,
  scan = true,
  scanDelay,
  parallax,
}: {
  name: Photo;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  eager?: boolean;
  scan?: boolean | "load";
  scanDelay?: number;
  parallax?: number;
}) {
  const p = photo(name);
  return (
    <div
      data-scan={scan === "load" ? "load" : scan ? "" : undefined}
      data-scan-delay={scanDelay}
      className={`relative overflow-hidden rounded-[4px] bg-paper-200 ${className ?? ""}`}
    >
      <img
        src={p.src}
        srcSet={p.srcSet}
        sizes={sizes}
        width={p.width}
        height={p.height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchpriority: "high" } : {})}
        data-parallax={parallax}
        style={position ? { objectPosition: position } : undefined}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

/*
 * Cabeçalho de seção: título à esquerda (entra linha a linha) e, quando existe, um texto curto embaixo.
 * A mesma régua (4 colunas de título, 8 de conteúdo) organiza o site inteiro.
 */
export function SectionHead({ title, children, tone = "light" }: { title: string; children?: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-24">
        <h2 data-reveal="lines" className={`h2 text-balance ${tone === "dark" ? "text-white" : "text-navy-500"}`}>
          {title}
        </h2>
        {children && (
          <div data-reveal className={`mt-4 max-w-[26rem] text-pretty ${tone === "dark" ? "text-navy-100" : "text-ink-muted"}`}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export const CONTAINER = "mx-auto max-w-page px-5 sm:px-8";
export const SECTION_GRID = `${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:gap-x-12`;
