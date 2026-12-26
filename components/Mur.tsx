'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Tuile } from '@/lib/mur'

// Le mur de l'accueil : tous les schémas, instruments et titres du site en mosaïque.
// Chaque tuile ouvre sa page.

const FILTRES = [
  { cle: 'tout', libelle: 'Tout', garde: () => true },
  { cle: 'jouer', libelle: 'À jouer', garde: (t: Tuile) => t.jouable },
  { cle: 'voir', libelle: 'À voir', garde: (t: Tuile) => Boolean(t.image) && !t.jouable },
] as const

// Sans zoom choisi, trois murs sont rendus et le CSS montre celui qui convient à l'écran :
// la mise en page est juste dès le premier affichage, sans attendre le JavaScript.
// Les images des murs cachés ne sont pas téléchargées (chargement différé).
const PAR_ECRAN = [
  { colonnes: 3, classe: 'min-[640px]:hidden' },
  { colonnes: 4, classe: 'hidden min-[640px]:block min-[1100px]:hidden' },
  { colonnes: 6, classe: 'hidden min-[1100px]:block' },
]
const PALIERS = [1, 2, 3, 4, 6, 8]

const colonnesParDefaut = () => (window.innerWidth < 640 ? 3 : window.innerWidth < 1100 ? 4 : 6)
const colonnesMax = () => (window.innerWidth < 640 ? 4 : 8)

// Hauteur approximative d'une tuile, en largeurs de colonne
const hauteurDe = (t: Tuile) => (t.image ? t.image.hauteur / t.image.largeur : 0.6) + 0.05

// Chaque tuile va dans la colonne la plus courte
function repartir(tuiles: Tuile[], nombre: number) {
  const colonnes = Array.from({ length: nombre }, () => ({ hauteur: 0, tuiles: [] as Tuile[] }))
  for (const t of tuiles) {
    const c = colonnes.reduce((min, x) => (x.hauteur < min.hauteur ? x : min))
    c.tuiles.push(t)
    c.hauteur += hauteurDe(t)
  }
  return colonnes.map((c) => c.tuiles)
}

const base =
  'relative block overflow-hidden rounded-xl transition duration-200 focus-visible:z-[1] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none'
const survol =
  '[@media(hover:hover)]:hover:z-[1] [@media(hover:hover)]:hover:scale-[1.03] [@media(hover:hover)]:hover:shadow-xl'

function CarteTuile({ tuile }: { tuile: Tuile }) {
  const fond = tuile.type === 'blog' ? 'var(--accent-blog)' : 'var(--accent-labo)'

  if (!tuile.image) {
    return (
      <Link href={tuile.chemin} className={`tuile ${base} ${survol} @container px-[9%] py-[14%]`} style={{ backgroundColor: fond }}>
        <span className="block break-words text-[clamp(0.8rem,12.5cqi,2.1rem)] font-extrabold leading-[1.08] tracking-tight text-[var(--text-primary)]">
          {tuile.titre}
        </span>
      </Link>
    )
  }

  return (
    <Link href={tuile.chemin} className={`tuile group ${base} ${survol} bg-[var(--bg-card)] shadow-sm`}>
      <Image
        src={tuile.image.src}
        width={tuile.image.largeur}
        height={tuile.image.hauteur}
        alt={tuile.image.legende}
        unoptimized
        className="block h-auto w-full"
      />
      {/* Le titre de la page, au survol et au clavier ; toujours lu par les lecteurs d'écran */}
      <span
        className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-[clamp(0.85rem,1.4vw,1.25rem)] font-extrabold leading-tight text-[var(--text-primary)] opacity-0 transition duration-200 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
        style={{ backgroundColor: fond }}
      >
        {tuile.titre}
      </span>
    </Link>
  )
}

function Colonnes({ tuiles, nombre }: { tuiles: Tuile[]; nombre: number }) {
  return (
    <div
      className="mur grid items-start gap-1.5 px-1.5 min-[640px]:gap-3 min-[640px]:px-3"
      style={{ gridTemplateColumns: `repeat(${nombre}, minmax(0, 1fr))` }}
    >
      {repartir(tuiles, nombre).map((colonne, i) => (
        <div key={i} className={`flex flex-col gap-1.5 min-[640px]:gap-3 ${i % 2 ? 'pt-8 min-[640px]:pt-10' : ''}`}>
          {colonne.map((t) => (
            <CarteTuile key={t.cle} tuile={t} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function Mur({ tuiles }: { tuiles: Tuile[] }) {
  const [filtre, setFiltre] = useState<(typeof FILTRES)[number]['cle']>('tout')
  const [zoom, setZoom] = useState<number | null>(null)
  const visibles = tuiles.filter(FILTRES.find((f) => f.cle === filtre)!.garde)

  const eloigner = () => {
    const n = zoom ?? colonnesParDefaut()
    setZoom(Math.min(PALIERS.find((p) => p > n) ?? n, colonnesMax()))
  }
  const rapprocher = () => {
    const n = zoom ?? colonnesParDefaut()
    setZoom(PALIERS.findLast((p) => p < n) ?? n)
  }

  const boutonZoom =
    'h-11 w-11 cursor-pointer rounded-full bg-[var(--bg-card)] text-xl leading-none shadow-sm transition-opacity hover:opacity-70'

  return (
    <section aria-label="Tout le site en un coup d'œil">
      <div className="mb-3 flex items-center justify-between gap-2 px-3 min-[640px]:px-6">
        <div className="flex gap-1" role="group" aria-label="Afficher">
          {FILTRES.map((f) => (
            <button
              key={f.cle}
              type="button"
              aria-pressed={f.cle === filtre}
              onClick={() => setFiltre(f.cle)}
              className={`min-h-11 cursor-pointer whitespace-nowrap rounded-full px-4 font-medium transition-colors ${f.cle === filtre ? 'bg-[var(--bg-dark)] text-white' : 'hover:bg-[var(--bg-card)]'}`}
            >
              {f.libelle}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Zoom">
          <button type="button" aria-label="Voir de plus loin" onClick={eloigner} className={boutonZoom}>−</button>
          <button type="button" aria-label="Voir de plus près" onClick={rapprocher} className={boutonZoom}>+</button>
        </div>
      </div>

      {zoom === null ? (
        PAR_ECRAN.map((e) => (
          <div key={e.colonnes} className={e.classe}>
            <Colonnes tuiles={visibles} nombre={e.colonnes} />
          </div>
        ))
      ) : (
        <Colonnes tuiles={visibles} nombre={zoom} />
      )}
    </section>
  )
}
