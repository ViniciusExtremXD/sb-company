import { CLINIC, assetUrl } from "../data/site";

/*
 * Logo da SB Company, recortado do emblema enviado pela cliente (fundo removido). Feito para fundo escuro:
 * as letras cromadas somem em fundo claro, por isso o cabeçalho e o rodapé são azul-marinho.
 */
/* `sizes`: largura exibida. No cabeçalho são ~90 px (52 px de altura): o celular baixa a versão de 320 px (~20 kB). */
export function Logo({ className, eager = false, sizes = "92px" }: { className?: string; eager?: boolean; sizes?: string }) {
  return (
    <img
      src={assetUrl("logo-sb-320.webp")}
      srcSet={`${assetUrl("logo-sb-320.webp")} 320w, ${assetUrl("logo-sb-480.webp")} 492w, ${assetUrl("logo-sb.webp")} 984w`}
      sizes={sizes}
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
