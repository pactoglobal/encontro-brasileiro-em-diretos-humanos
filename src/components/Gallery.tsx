import { LATEST_EDITION, type GalleryImage } from "../data/editions";
import { DIALOGUES_GALLERY, HAS_GALLERY } from "../data/gallery";
import { SectionHeader } from "./ui/SectionHeader";
import { NoBreakHyphens } from "./ui/NoBreakHyphens";

function PhotoGrid({ images }: { images: GalleryImage[] }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      {images.map((image, i) => (
        <li key={`${image.src}-${i}`} className={i === 0 ? "col-span-2 row-span-2" : ""}>
          <figure className="relative h-full rounded-2xl overflow-hidden group">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                i === 0 ? "aspect-square md:aspect-auto" : "aspect-[4/3]"
              }`}
            />
            <figcaption className="absolute inset-x-0 bottom-0 px-3 py-2 text-[11px] font-bold text-white bg-gradient-to-t from-black/75 to-transparent">
              <NoBreakHyphens text={image.alt} />
              {image.credit && <span className="block font-normal text-white/80">Foto: {image.credit}</span>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/**
 * Galeria: fotos do Encontro (atrás de config null — oculta até a comunicação
 * enviar) e, separadamente e rotuladas, as fotos dos Diálogos.
 */
export function Gallery() {
  const editionGallery = LATEST_EDITION.gallery;
  if (!HAS_GALLERY) return null;

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="relative bg-[#FAF9F6] border-t border-[#D8D4C7]/60 py-20 lg:py-24">
      <div className="dhe-container flex flex-col gap-14">
        <SectionHeader
          id="galeria-title"
          label="Galeria"
          title="Registros da jornada"
          description="Imagens identificadas por etapa: cada foto mostra exatamente o momento indicado na legenda."
        />

        {editionGallery && editionGallery.length > 0 && (
          <div>
            <h3 className="text-2xl font-display font-black mb-5">
              {LATEST_EDITION.name} · {LATEST_EDITION.date}
            </h3>
            <PhotoGrid images={editionGallery} />
          </div>
        )}

        {DIALOGUES_GALLERY.length > 0 && (
          <div>
            <h3 className="text-2xl font-display font-black mb-2">Diálogos Regionais e Nacional</h3>
            <p className="text-sm text-dhe-text-muted mb-5 max-w-2xl">
              Etapas preparatórias que antecederam o Encontro, nas cinco regiões do país e na síntese nacional.
            </p>
            <PhotoGrid images={DIALOGUES_GALLERY} />
          </div>
        )}
      </div>
    </section>
  );
}
