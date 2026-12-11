import { Play } from "lucide-react";
import type { Edition } from "../data/editions";

/**
 * Vídeo memória da edição. Sem ID cadastrado, o espaço fica reservado com um
 * cartão "em produção" — nunca um vídeo inventado. Basta preencher
 * `memoryVideo` em data/editions.ts para o player aparecer.
 */
export function MemoryVideo({ video, ordinal }: { video: Edition["memoryVideo"]; ordinal: string }) {
  return (
    <figure className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
      <div className="relative aspect-video bg-black">
        {video ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center bg-gradient-to-br from-[#0C2540] via-[#071828] to-[#401817]">
            <span className="w-16 h-16 rounded-full border border-white/30 bg-white/10 flex items-center justify-center">
              <Play className="w-6 h-6 text-white" aria-hidden="true" />
            </span>
            <p className="font-display font-black text-white text-xl sm:text-2xl">Vídeo memória em produção</p>
            <p className="text-sm text-white/75 max-w-md">Os melhores momentos do {ordinal} serão publicados aqui.</p>
          </div>
        )}
      </div>
      <figcaption className="px-5 py-3 text-xs font-bold text-white/80 bg-white/[0.04]">
        {video ? video.title : `Vídeo memória · ${ordinal}`}
      </figcaption>
    </figure>
  );
}
