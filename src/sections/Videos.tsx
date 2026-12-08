import { useState } from "react";
import { InstagramLogo, Play } from "@phosphor-icons/react";
import { CLINIC, VIDEOS, assetUrl, nbh, pushEvent } from "../data/site";
import { InstagramLink } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Cortes do podcast em que a Sabrina participou. O vídeo só carrega quando a pessoa toca (preload="none"
 * e capa em webp), para não pesar a página. No celular, os cortes ficam lado a lado numa faixa com rolagem.
 */
export function Videos() {
  return (
    <section id="videos" className="on-dark sb-night py-16 text-white sm:py-20 lg:py-28">
      <div className={`${CONTAINER} grid gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-12`}>
        <div className="lg:col-span-5">
          <h2 data-reveal="lines" className="h2 text-balance text-white">
            A Sabrina explica, em menos de um minuto
          </h2>
          <p data-reveal className="mt-5 max-w-[30rem] text-pretty text-navy-100">
            {nbh("Trechos do podcast em que ela fala de vencimento, segurança do certificado e de quem precisa de e-CPF.")}
          </p>
          {CLINIC.instagramHandle && (
            <div data-reveal className="mt-8">
              <InstagramLink location="videos" className="btn border border-white/35 text-white hover:border-white hover:bg-white/5">
                <InstagramLogo weight="fill" className="h-5 w-5" />
                Mais vídeos no Instagram
              </InstagramLink>
            </div>
          )}
        </div>

        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:max-w-[44rem] sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 lg:col-span-7 lg:max-w-none">
          {VIDEOS.map((v, i) => (
            <li key={v.id} data-rise data-delay={i * 0.12} className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <VideoCard {...v} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function VideoCard({ id, title, text, duration }: { id: string; title: string; text: string; duration: string; seconds: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[14px] bg-navy-800 shadow-[inset_0_0_0_1px_rgba(140,195,255,0.22)]">
        {playing ? (
          <video
            src={assetUrl(`videos/${id}.mp4`)}
            poster={assetUrl(`videos/${id}.webp`)}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              pushEvent("video_play", { video_id: id });
            }}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Assistir: ${title} (${duration})`}
          >
            <img src={assetUrl(`videos/${id}.webp`)} alt="" width={576} height={1024} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-800/85 via-transparent to-transparent" />
            <span aria-hidden className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold-400 text-navy-700 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
              <Play weight="fill" className="ml-0.5 h-6 w-6" />
            </span>
            <span className="nums absolute bottom-3 right-3 rounded-[4px] bg-navy-800/80 px-2 py-0.5 text-[0.8rem] text-white">{duration}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block text-[1.06rem] font-medium leading-snug text-white">{title}</span>
        <span className="mt-1 block text-[0.94rem] text-navy-200">{text}</span>
      </figcaption>
    </figure>
  );
}
