import aloe from '../../assets/sahne/aloe.webp';
import petek from '../../assets/sahne/petek.webp';
import nane from '../../assets/sahne/nane.webp';
import nane2 from '../../assets/sahne/nane-2.webp';
import limon from '../../assets/sahne/limon.webp';
import portakal from '../../assets/sahne/portakal.webp';
import damla from '../../assets/sahne/damla.webp';
import damla2 from '../../assets/sahne/damla-2.webp';
import damla3 from '../../assets/sahne/damla-3.webp';

// Ingredient name (data/site.ts) -> scene images. An ingredient without a picture falls back to a drop.
const gorseller: Record<string, ImageMetadata[]> = {
  Propolis: [petek],
  'Aloe vera': [aloe],
  Mentol: [nane, nane2],
  'Limon yağı': [limon],
  'Portakal yağı': [portakal],
};

export const damlalar = [damla, damla2, damla3];

// One image per ingredient card (a drop when the ingredient has no picture of its own).
export function kartGorseli(ad: string, index: number): { image: ImageMetadata; damla: boolean } {
  const image = gorseller[ad]?.[0];
  return image ? { image, damla: false } : { image: damlalar[index % damlalar.length], damla: true };
}

// Floating pieces of the stage: only this product's ingredients, then drops as decoration (9 slots).
export function ucusanlar(icerik: { ad: string }[], adet = 9): ImageMetadata[] {
  const parcalar = icerik.flatMap((item) => gorseller[item.ad] ?? []);
  return [...parcalar, ...damlalar].slice(0, adet);
}
