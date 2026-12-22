// Les images des pages des chroniques, fabriquées par scripts/apercus.js
import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../chroniques/*/*.jpg', { eager: true });

export function imagesDe(fichier: string): ImageMetadata[] {
  const pages = Object.keys(images)
    .filter((chemin) => chemin.includes(`/chroniques/${fichier}/`))
    .sort()
    .map((chemin) => images[chemin].default);
  if (!pages.length) throw new Error(`Aucune image pour ${fichier} : lancer scripts/apercus.js`);
  return pages;
}
