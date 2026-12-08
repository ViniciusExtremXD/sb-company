import { CLINIC, assetUrl } from "../data/site";

/*
 * Logo da SB Company, recortado do emblema enviado pela cliente (fundo removido). Feito para fundo escuro:
 * as letras cromadas somem em fundo claro, por isso o cabeçalho e o rodapé são azul-marinho.
 */
export function Logo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={assetUrl("logo-sb-480.webp")}
      srcSet={`${assetUrl("logo-sb-480.webp")} 492w, ${assetUrl("logo-sb.webp")} 984w`}
      sizes="160px"
      alt={CLINIC.fullName}
      width={984}
      height={572}
      decoding="async"
      loading={eager ? "eager" : undefined}
      draggable={false}
      className={className}
    />
  );
}
