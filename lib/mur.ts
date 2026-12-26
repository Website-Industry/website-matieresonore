import { registre, cheminDe, type EntreePage, type TypePage } from './registre'
import vignettes from './vignettes.json'

// Une tuile du mur de l'accueil : une vignette, ou le titre d'une page si `image` est absente.
export type Tuile = {
  cle: string
  chemin: string
  type: TypePage
  titre: string
  jouable: boolean
  image?: { src: string; largeur: number; hauteur: number; legende: string }
}

function tuilesDe(entree: EntreePage, rang: number): Tuile[] {
  const commun = { chemin: cheminDe(entree), type: entree.type[0], titre: entree.titre }
  const images: Tuile[] = vignettes
    .filter((v) => v.slug === entree.slug)
    // Les instruments d'abord : ce sont les tuiles les plus parlantes
    .sort((a, b) => Number(b.jouable) - Number(a.jouable))
    .map((v) => ({
      ...commun,
      cle: v.fichier,
      // Ouvre la page à l'endroit de l'élément
      chemin: `${commun.chemin}#${v.id}`,
      jouable: v.jouable,
      image: { src: `/vignettes/${v.fichier}`, largeur: v.largeur, hauteur: v.hauteur, legende: v.legende },
    }))
  // Le titre passe tantôt avant, tantôt après la première image, pour casser la régularité
  images.splice(Math.min(1 - (rang % 2), images.length), 0, { ...commun, cle: entree.slug, jouable: false })
  return images
}

// Répartit les tuiles de chaque page sur toute la hauteur du mur, les plus récentes d'abord.
// Le décalage (nombre d'or) évite que les pages s'alignent ; l'ordre est toujours le même.
export function listerTuiles(): Tuile[] {
  return [...registre]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .flatMap((entree, rang) => {
      const tuiles = tuilesDe(entree, rang)
      const decalage = (rang * 0.618) % 1
      return tuiles.map((tuile, i) => ({ tuile, place: (i + decalage) / tuiles.length }))
    })
    .sort((a, b) => a.place - b.place)
    .map(({ tuile }) => tuile)
}
