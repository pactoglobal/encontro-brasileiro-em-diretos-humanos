import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { LATEST_EDITION, type Edition, type GalleryImage } from "../data/editions";
import { DIALOGUES_GALLERY } from "../data/gallery";
import { Link } from "../router";
import { SectionHeader } from "./ui/SectionHeader";

function PhotoGrid({ images, preview = false, captions = false }: { images: GalleryImage[]; preview?: boolean; captions?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const selected = images[index];
  const step = (delta: number) => setIndex(i => (i + delta + images.length) % images.length);
  const control = "grid place-items-center min-h-11 min-w-11 rounded-full bg-white/10 hover:bg-white/25 focus-visible:outline-2";
  return (
    <>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {(preview ? images.slice(0, 4) : images).map((image, i) => (
          <li key={image.src} className={images.length === 7 && i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              aria-label={`Ampliar foto ${i + 1} de ${images.length}: ${image.alt}`}
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}
              className="group block relative rounded-2xl overflow-hidden w-full h-full bg-dhe-navy cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <img src={image.src} alt={image.alt} loading="lazy"
                className="w-full h-full aspect-[4/3] object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              {captions && <span className="absolute inset-x-0 bottom-0 text-left pl-3 pr-9 pb-3 pt-8 text-xs font-bold text-white bg-gradient-to-t from-black/90 to-transparent">{image.alt}</span>}
              <span className="absolute right-1 bottom-2 p-2 text-white rounded-full bg-black/60"><Expand size={16} aria-hidden="true" /></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="Fotos ampliadas" className="fixed m-auto rounded-2xl w-[94vw] max-w-5xl max-h-[94dvh] bg-[#071828] text-white backdrop:bg-black/85"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-sm tabular-nums" aria-live="polite">{index + 1} / {images.length}</span>
          <button type="button" className={control} aria-label="Fechar foto" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <img src={selected.src} alt={selected.alt} loading="lazy" className="w-full h-[min(60dvh,680px)] object-contain bg-black" />
        <div className="flex gap-3 items-center justify-between p-3">
          <button type="button" className={control} aria-label="Foto anterior" onClick={() => step(-1)}><ArrowLeft /></button>
          <p aria-live="polite" className="text-center text-sm">{selected.alt}{selected.credit && ` · Foto: ${selected.credit}`}</p>
          <button type="button" className={control} aria-label="Próxima foto" onClick={() => step(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </>
  );
}

export function Gallery({ edition }: { edition?: Edition }) {
  const current = edition ?? LATEST_EDITION;
  const photos = current.gallery;
  const dialogues = !edition && DIALOGUES_GALLERY.length > 0;
  if (!photos?.length && !dialogues) return null;
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="bg-[#FAF9F6] border-t border-[#D8D4C7]/60 py-20 lg:py-24">
      <div className="dhe-container flex flex-col gap-10">
        <SectionHeader id="galeria-title" label="Galeria" title={edition ? `A ${edition.ordinal} em fotos` : "Registros da jornada"} />
        {photos && photos.length > 0 && (
          <div>
            <h3 className="text-xl sm:text-2xl font-display font-black mb-5">{current.venue.name} · {current.date}</h3>
            <PhotoGrid key={current.slug} images={photos} preview={!edition} />
            {!edition && (
              <Link to={`${current.path}#galeria`} className="inline-flex items-center gap-2 mt-4 min-h-11 font-bold text-dhe-magenta-ink">
                Ver as {photos.length} fotos do Encontro <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
        {dialogues && (
          <div>
            <h3 className="text-2xl font-display font-black mb-2">Diálogos Regionais e Nacional</h3>
            <p className="text-sm text-dhe-text-muted mb-5 max-w-2xl">Etapas preparatórias nas cinco regiões do país e na síntese nacional.</p>
            <PhotoGrid images={DIALOGUES_GALLERY} captions />
          </div>
        )}
      </div>
    </section>
  );
}
