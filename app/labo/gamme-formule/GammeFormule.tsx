'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import * as audio from './audio'
import {
  BAS,
  DEGRES,
  DO_REPERE,
  GAMMES,
  HAUT,
  NOTES,
  PAS,
  centsDiapason,
  demiTonsAvecOctave,
  fr,
  frDiapason,
  frequenceDepart,
  frequences,
  hz,
  multiplicateur,
  nomNote,
  noteEtDiapason,
  type CleGamme,
  type Etat,
} from './calculs'
import { useLargeur } from './useLargeur'

// Tons de la bande sombre (voir « Sections sombres » dans identite-visuelle.md)
const CLAIR = '#e8eaf0'
const CLAIR_2 = '#b0b4c0'
const BLEU_LUM = '#33b5e0'
const VIOLET_LUM = '#a77bff'
const TOUCHE_NOIRE = '#33415a'
const FANTOME = '#4a5670'
const CONTOUR = '#3a4660'

const DIAPASONS = [415, 432, 440, 466]
const BLANCHES = [0, 2, 4, 5, 7, 9, 11]
const NOIRES: [number, number][] = [[1, 1], [3, 2], [6, 4], [8, 5], [10, 6]] // [note, position]

const titreH2 = 'text-3xl font-extrabold leading-tight tracking-tight md:text-4xl'
const chapo = 'mt-3 max-w-[60ch] text-[1.0625rem] leading-relaxed'

/* ---------- Arcs d'un gabarit ---------- */

function Arcs({
  x,
  y,
  s,
  couleur,
  etiquettes,
  epaisseur,
}: {
  x: (v: number) => number
  y: number
  s: number[]
  couleur: string
  etiquettes: boolean
  epaisseur: number
}) {
  return (
    <>
      {s.slice(0, -1).map((v, i) => {
        const a = x(v)
        const b = x(s[i + 1])
        const pas = Math.round(s[i + 1] - v)
        const h = [0, 18, 30, 40][pas]
        return (
          <g key={i}>
            <path
              d={`M${a} ${y}Q${(a + b) / 2} ${y - h * 1.6} ${b} ${y}`}
              fill="none"
              stroke={couleur}
              strokeWidth={epaisseur}
            />
            {etiquettes && (
              <text x={(a + b) / 2} y={y - h - 6} fontSize="11.5" textAnchor="middle" fill="var(--text-muted)">
                {PAS[pas]}
              </text>
            )}
          </g>
        )
      })}
    </>
  )
}

/* ---------- La formule : le gabarit seul ---------- */

function Gabarit({ gamme }: { gamme: CleGamme }) {
  const [ref, W] = useLargeur<HTMLDivElement>(600)
  const H = 190
  const p = 22
  const y = 120
  const s = demiTonsAvecOctave(gamme)
  const x = (c: number) => p + ((W - 2 * p) * c) / 12
  // Sur écran étroit, les multiplicateurs passent en quinconce pour ne pas se chevaucher
  const etroit = W < 560
  return (
    <div ref={ref} id="gabarit" data-vignette className="mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block w-full" role="img" aria-label="Le motif d'écarts de la gamme">
        <line x1={p} x2={W - p} y1={y} y2={y} stroke="var(--line)" strokeWidth="2" />
        <Arcs x={x} y={y} s={s} couleur="var(--accent-blue)" etiquettes epaisseur={2.5} />
        {s.map((v, i) => {
          const X = x(v)
          const extremite = i === 0 || i === s.length - 1
          return (
            <g key={i}>
              <circle cx={X} cy={y} r="13" fill={extremite ? 'var(--accent-purple)' : 'var(--accent-blue)'} />
              <text x={X} y={y + 4.5} fontSize="12" fontWeight="700" textAnchor="middle" fill="#fff">
                {DEGRES[i]}
              </text>
              <text x={X} y={y + (etroit && i % 2 ? 50 : 34)} fontSize="11.5" fontWeight="700" textAnchor="middle" fill="var(--text-primary)">
                ×{fr(multiplicateur(v), 3)}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ---------- Pose-la n'importe où : le clavier façon piano roll ---------- */

function PianoRoll({
  etat,
  allumes,
  onGlisser,
  onRelacher,
}: {
  etat: Etat
  allumes: Set<number>
  onGlisser: (f: number) => void
  onRelacher: () => void
}) {
  const [ref, W] = useLargeur<HTMLDivElement>(600)
  const svgRef = useRef<SVGSVGElement>(null)
  const glisse = useRef(false)
  const H = 230
  const p = 6
  const k0 = 150
  const k1 = 222
  const x = (f: number) => p + ((W - 2 * p) * Math.log(f / BAS)) / Math.log(HAUT / BAS)

  const depuisX = (clientX: number) => {
    const r = svgRef.current!.getBoundingClientRect()
    const t = Math.min(1, Math.max(0, (clientX - r.left - p) / (r.width - 2 * p)))
    return BAS * (HAUT / BAS) ** t
  }

  const touches = []
  for (let m = Math.ceil(69 + 12 * Math.log2(BAS / 440)); hz(m) <= HAUT; m++) {
    const a = x(hz(m) * 2 ** (-1 / 24))
    const b = x(hz(m) * 2 ** (1 / 24))
    const noire = nomNote(m).includes('♯')
    touches.push(
      <g key={m}>
        <rect
          x={a + 0.5}
          y={k0}
          width={Math.max(0, b - a - 1)}
          height={noire ? (k1 - k0) * 0.62 : k1 - k0}
          fill={noire ? TOUCHE_NOIRE : CLAIR}
          rx="2"
        />
        {m % 12 === 0 && (
          <text x={(a + b) / 2} y={k1 - 6} fontSize="10" textAnchor="middle" fill="var(--bg-dark)" fontWeight="700">
            Do{m / 12 - 1}
          </text>
        )}
      </g>,
    )
  }

  const rangee = (fs: number[], y: number, fantome: boolean) => {
    const s = fs.map((f) => Math.log2(f / fs[0]) * 12)
    const X = (v: number) => x(fs[0] * 2 ** (v / 12))
    return (
      <g>
        <Arcs x={X} y={y} s={s} couleur={fantome ? FANTOME : BLEU_LUM} etiquettes={false} epaisseur={fantome ? 1.5 : 2.5} />
        {fs.map((f, i) => {
          const extremite = i === 0 || i === fs.length - 1
          const allume = !fantome && allumes.has(i)
          return (
            <g key={i}>
              {!fantome && (
                <line
                  x1={x(f)}
                  x2={x(f)}
                  y1={y + 9}
                  y2={k0}
                  stroke={extremite ? VIOLET_LUM : BLEU_LUM}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={x(f)}
                cy={y}
                r={fantome ? 5 : 9}
                fill={fantome ? FANTOME : extremite ? 'var(--accent-purple)' : BLEU_LUM}
                style={allume ? { filter: `drop-shadow(0 0 7px ${BLEU_LUM})` } : undefined}
              />
              {!fantome && (
                <text x={x(f)} y={y + 4} fontSize="9.5" fontWeight="700" textAnchor="middle" fill="var(--bg-dark)" pointerEvents="none">
                  {DEGRES[i]}
                </text>
              )}
            </g>
          )
        })}
      </g>
    )
  }

  const appuyer = (e: PointerEvent<SVGSVGElement>) => {
    glisse.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    onGlisser(depuisX(e.clientX))
  }
  const bouger = (e: PointerEvent<SVGSVGElement>) => {
    if (glisse.current) onGlisser(depuisX(e.clientX))
  }
  const relacher = () => {
    if (!glisse.current) return
    glisse.current = false
    onRelacher()
  }

  return (
    <div ref={ref} className="mt-6">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        className="block w-full cursor-ew-resize select-none"
        style={{ touchAction: 'none' }}
        role="img"
        aria-label="Le gabarit de la gamme posé sur un clavier"
        onPointerDown={appuyer}
        onPointerMove={bouger}
        onPointerUp={relacher}
        onPointerCancel={relacher}
      >
        {touches}
        <text x={p} y="20" fontSize="11" fill="#7c8aa3">
          Repère : Do à 440
        </text>
        {rangee(frequences(etat.gamme, hz(DO_REPERE)), 42, true)}
        {rangee(frequences(etat.gamme, frequenceDepart(etat)), 118, false)}
      </svg>
    </div>
  )
}

/* ---------- Mini-clavier d'une octave : la note de départ ---------- */

function MiniClavier({ midi, onChoisir }: { midi: number; onChoisir: (n: number) => void }) {
  const active = ((midi % 12) + 12) % 12
  return (
    <div className="relative flex h-24 gap-[3px]">
      {BLANCHES.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={n === active}
          onClick={() => onChoisir(n)}
          className="flex flex-1 cursor-pointer items-end justify-center rounded-b-lg pb-1.5 text-xs font-bold"
          style={n === active ? { background: 'var(--accent-purple)', color: '#fff' } : { background: CLAIR, color: 'var(--bg-dark)' }}
        >
          {NOTES[n]}
        </button>
      ))}
      {NOIRES.map(([n, pos]) => (
        <button
          key={n}
          type="button"
          aria-pressed={n === active}
          aria-label={NOTES[n]}
          onClick={() => onChoisir(n)}
          className="absolute top-0 z-10 h-14 w-[10%] cursor-pointer rounded-b-md"
          style={{
            left: `calc(${(pos / 7) * 100}% - 5%)`,
            background: n === active ? 'var(--accent-purple)' : TOUCHE_NOIRE,
          }}
        />
      ))}
    </div>
  )
}

/* ---------- Le composant : état partagé, formule, instrument, tableau ---------- */

export function GammeFormule() {
  const [etat, setEtat] = useState<Etat>({ gamme: 'maj', midi: 60, diapason: 440 })
  const [bourdon, setBourdon] = useState(false)
  const [allumes, setAllumes] = useState<Set<number>>(new Set())
  const etatRef = useRef(etat)
  etatRef.current = etat
  const minuteurs = useRef<ReturnType<typeof setTimeout>[]>([])
  const monte = useRef(false)

  useEffect(() => {
    monte.current = true
    const liste = minuteurs.current
    return () => liste.forEach(clearTimeout)
  }, [])

  const depart = frequenceDepart(etat)
  const fs = frequences(etat.gamme, depart)
  const repere = frequences(etat.gamme, hz(DO_REPERE))
  const ecart = centsDiapason(etat.diapason)
  const nomGamme = GAMMES[etat.gamme].nom

  // Met en lumière le degré i sur le clavier, dans ms millisecondes
  const allumer = (i: number, ms: number, duree: number) => {
    minuteurs.current.push(
      setTimeout(() => {
        setAllumes((a) => new Set(a).add(i))
        minuteurs.current.push(
          setTimeout(
            () =>
              setAllumes((a) => {
                const b = new Set(a)
                b.delete(i)
                return b
              }),
            duree,
          ),
        )
      }, ms),
    )
  }

  const jouerGamme = (e: Etat, t: number, lumiere: boolean) => {
    const f = frequences(e.gamme, frequenceDepart(e))
    const d = audio.gamme(f, t, bourdon)
    if (lumiere) {
      const delai = (t - audio.maintenant()) * 1000
      f.forEach((_, i) => allumer(i, delai + i * audio.DUREE_DEGRE * 1000, audio.DUREE_DEGRE * 900))
    }
    return d
  }

  const ecouter = () => jouerGamme(etat, audio.demarrer(), true)

  const jouerAccord = () => {
    const d = audio.accord(fs, audio.demarrer(), bourdon)
    for (const i of [0, 2, 4]) allumer(i, 0, d * 1000)
  }

  const comparer = () => {
    const t = audio.demarrer()
    const d = jouerGamme({ ...etat, midi: DO_REPERE, diapason: 440 }, t, false)
    jouerGamme(etat, t + d + 0.5, true)
  }

  const auHasard = () => {
    const e: Etat = {
      ...etat,
      midi: 60 + Math.floor(Math.random() * 12),
      diapason: 400 + Math.floor(Math.random() * 81),
    }
    setEtat(e)
    jouerGamme(e, audio.demarrer(), true)
  }

  const choisirNote = (n: number) => {
    const e = { ...etat, midi: 60 + n }
    setEtat(e)
    audio.note(frequenceDepart(e), audio.demarrer(), 0.6)
  }

  const glisser = (f: number) => setEtat((e) => ({ ...e, ...noteEtDiapason(f) }))
  const relacher = () => audio.note(frequenceDepart(etatRef.current), audio.demarrer(), 0.6)

  const boutonSec =
    'min-h-12 cursor-pointer rounded-full border-[1.5px] bg-transparent px-[18px] py-2.5 font-medium transition-opacity hover:opacity-80'

  return (
    <>
      <style>{`
        @keyframes gf-eclat { from { background: var(--accent-purple); color: #fff } }
        .gf-eclat { animation: gf-eclat .6s }
        @media (prefers-reduced-motion: reduce) { .gf-eclat { animation: none } }
      `}</style>

      {/* La formule */}
      <section className="mt-16 md:mt-20">
        <h2 className={titreH2} style={{ fontFamily: 'var(--font-titres)' }}>
          La formule
        </h2>
        <p className={chapo} style={{ color: 'var(--text-muted)' }}>
          Chaque gamme est une suite d&apos;écarts. Les arcs montrent la taille de chaque pas ; sous chaque note, le nombre par lequel on multiplie la fréquence de départ.
        </p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choix de la gamme">
          {(Object.keys(GAMMES) as CleGamme[]).map((g) => {
            const actif = g === etat.gamme
            return (
              <button
                key={g}
                type="button"
                aria-pressed={actif}
                onClick={() => setEtat((e) => ({ ...e, gamme: g }))}
                className="min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 py-2 font-medium transition-colors"
                style={
                  actif
                    ? { borderColor: 'var(--accent-blue)', background: 'var(--accent-blue)', color: '#fff' }
                    : { borderColor: 'var(--line)', background: 'var(--bg-card)', color: 'var(--text-primary)' }
                }
              >
                {GAMMES[g].nom}
              </button>
            )
          })}
        </div>
        <Gabarit gamme={etat.gamme} />
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Ce gabarit ne contient aucune fréquence. Il attend une note de départ.
        </p>
      </section>

      {/* Pose-la n'importe où : bande sombre pleine largeur */}
      <section
        id="pose-la-n-importe-ou"
        data-vignette
        className="my-16 ml-[calc(50%-50vw)] w-screen px-6 py-16 md:my-20 md:py-20"
        style={{ background: 'var(--bg-dark)', color: CLAIR }}
      >
        <div className="mx-auto max-w-4xl">
          <h2 className={titreH2} style={{ fontFamily: 'var(--font-titres)', color: '#fff' }}>
            Pose-la n&apos;importe où
          </h2>
          <p className={chapo} style={{ color: CLAIR_2 }}>
            Fais glisser le gabarit sur le clavier, ou choisis une note et un diapason. Le clavier, c&apos;est le piano standard (La = 440 Hz) : un simple repère.
          </p>

          <div className="mt-6 grid items-end gap-6 md:grid-cols-[1.1fr_1fr]">
            <div aria-live="polite">
              <div className="text-[2.5rem] font-extrabold leading-none text-white md:text-6xl" style={{ fontFamily: 'var(--font-titres)' }}>
                {nomNote(etat.midi)}
                <small className="ms-2 text-[0.45em] font-bold" style={{ color: VIOLET_LUM }}>
                  {nomGamme.toLowerCase()}
                </small>
              </div>
              <p className="mt-2 text-[15px]" style={{ color: CLAIR_2 }}>
                Départ : {fr(depart)} Hz, avec un La à {frDiapason(etat.diapason)} Hz
              </p>
              <p className="mt-2.5 min-h-[1.6em] text-[15px]" style={{ color: 'var(--accent-labo)' }}>
                {Math.abs(ecart) < 1
                  ? 'Pile sur les touches du piano.'
                  : `Toutes les notes sont décalées de ${ecart > 0 ? '+' : ''}${fr(ecart, 0)} cents par rapport au piano. La gamme sonne pareil.`}
              </p>
            </div>
            <div>
              <span className="mb-2 block text-[13px] font-bold" style={{ color: CLAIR_2 }}>
                Note de départ
              </span>
              <MiniClavier midi={etat.midi} onChoisir={choisirNote} />
            </div>
          </div>

          <PianoRoll etat={etat} allumes={allumes} onGlisser={glisser} onRelacher={relacher} />

          <div className="mt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="gf-diapason" className="text-[13px] font-bold" style={{ color: CLAIR_2 }}>
                Diapason : le La vaut
              </label>
              <b className="text-[26px] text-white" style={{ fontFamily: 'var(--font-titres)' }}>
                {frDiapason(etat.diapason)} Hz
              </b>
              <span className="flex gap-1.5">
                {DIAPASONS.map((d) => {
                  const actif = d === etat.diapason
                  return (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={actif}
                      onClick={() => setEtat((e) => ({ ...e, diapason: d }))}
                      className="min-h-11 min-w-11 cursor-pointer rounded-full border-[1.5px] bg-transparent px-2.5 text-[13px]"
                      style={{ borderColor: actif ? VIOLET_LUM : CONTOUR, color: actif ? VIOLET_LUM : CLAIR }}
                    >
                      {d}
                    </button>
                  )
                })}
              </span>
            </div>
            <input
              id="gf-diapason"
              type="range"
              min={380}
              max={500}
              step={1}
              value={Math.round(etat.diapason)}
              onChange={(e) => setEtat((s) => ({ ...s, diapason: +e.target.value }))}
              className="h-11 w-full"
              style={{ accentColor: VIOLET_LUM }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={ecouter}
              className="min-h-[52px] cursor-pointer rounded-full px-[22px] py-3 text-[17px] font-bold transition-opacity hover:opacity-90"
              style={{ background: BLEU_LUM, color: 'var(--bg-dark)' }}
            >
              ▶ Écouter la gamme
            </button>
            <button type="button" onClick={jouerAccord} className={boutonSec} style={{ borderColor: CONTOUR, color: CLAIR }}>
              Accord
            </button>
            <button type="button" onClick={comparer} className={boutonSec} style={{ borderColor: CONTOUR, color: CLAIR }}>
              Comparer avec Do à 440
            </button>
            <button type="button" onClick={auHasard} className={boutonSec} style={{ borderColor: CONTOUR, color: CLAIR }}>
              Au hasard
            </button>
            <label className="flex min-h-12 cursor-pointer items-center gap-2 text-sm" style={{ color: CLAIR_2 }}>
              <input
                type="checkbox"
                checked={bourdon}
                onChange={(e) => setBourdon(e.target.checked)}
                className="h-5 w-5"
                style={{ accentColor: VIOLET_LUM }}
              />
              Bourdon
            </label>
          </div>
        </div>
      </section>

      {/* Ce qui bouge, ce qui reste */}
      <section>
        <h2 className={titreH2} style={{ fontFamily: 'var(--font-titres)' }}>
          Ce qui bouge, ce qui reste
        </h2>
        <p className={chapo} style={{ color: 'var(--text-muted)' }}>
          La même formule, appliquée à deux notes de départ. Bouge le diapason ou la note plus haut : seule la colonne violette change.
        </p>
        <div className="mt-6 max-w-[720px] rounded-[20px] border px-4 py-5" style={{ background: 'var(--bg-card)', borderColor: 'var(--line)' }}>
          <div className="mb-3 grid grid-cols-[2.4em_minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-2 text-center text-[13px] font-bold leading-tight">
            <span />
            <span>
              Repère
              <small className="block text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                Do, La 440, en Hz
              </small>
            </span>
            <span style={{ color: 'var(--accent-blue)' }}>
              Formule
              <small className="block text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                ne change jamais
              </small>
            </span>
            <span style={{ color: 'var(--accent-purple)' }}>
              Ta gamme
              <small className="block text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                {nomNote(etat.midi)}, La {frDiapason(etat.diapason)}
              </small>
            </span>
          </div>
          {demiTonsAvecOctave(etat.gamme).map((v, i) => (
            <div key={i} className="my-1.5 grid grid-cols-[2.4em_minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-2">
              <span className="font-extrabold" style={{ fontFamily: 'var(--font-titres)', color: 'var(--text-muted)' }}>
                {DEGRES[i]}
              </span>
              <span
                className="rounded-[10px] px-1 py-2 text-center text-sm tabular-nums"
                style={{ background: 'color-mix(in srgb, var(--text-muted) 12%, transparent)', color: 'var(--text-muted)' }}
              >
                {fr(repere[i], 1)}
              </span>
              <span className="relative text-center">
                <span
                  className="absolute inset-x-0 top-1/2 border-t-2 border-dashed"
                  style={{ borderColor: 'color-mix(in srgb, var(--accent-blue) 45%, transparent)' }}
                />
                <b className="relative inline-block rounded-full px-2.5 py-1 text-[13px] tabular-nums text-white" style={{ background: 'var(--accent-blue)' }}>
                  ×{fr(multiplicateur(v), 3)}
                </b>
              </span>
              <span
                key={`${i}-${fs[i].toFixed(2)}`}
                className={`rounded-[10px] px-1 py-2 text-center text-sm font-bold tabular-nums ${monte.current ? 'gf-eclat' : ''}`}
                style={{ background: 'color-mix(in srgb, var(--accent-purple) 15%, transparent)' }}
              >
                {fr(fs[i], 1)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
