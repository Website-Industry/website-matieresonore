'use client'

import { DO_REPERE, fr, hz } from './calculs'
import { useLargeur } from './useLargeur'

// Schémas fixes de « Pourquoi ¹²√2 » : l'octave, les douze pas, les deux escaliers.

const DO4 = hz(DO_REPERE)
const carte = 'rounded-[20px] border p-[18px]'
const styleCarte = { background: 'var(--bg-card)', borderColor: 'var(--line)' }
const titres = { fontFamily: 'var(--font-titres)' }

function Octave() {
  const [ref, W] = useLargeur<HTMLDivElement>(300)
  const H = 96
  const a = 50
  const b = W - 50
  const y = 66
  return (
    <div ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="my-1 mb-2 block w-full" aria-hidden="true">
        <path d={`M${a} ${y}Q${W / 2} ${y - 70} ${b} ${y}`} fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" />
        <text x={W / 2} y={y - 38} textAnchor="middle" style={titres} fontWeight="800" fontSize="20" fill="var(--accent-blue)">
          ×2
        </text>
        {([[a, 'Do4', DO4], [b, 'Do5', DO4 * 2]] as const).map(([x, n, f]) => (
          <g key={n}>
            <circle cx={x} cy={y} r="9" fill="var(--accent-blue)" />
            <text x={x} y={y + 26} textAnchor="middle" fontSize="12" fill="var(--text-primary)">
              <tspan fontWeight="700">{n}</tspan> {fr(f, 1)} Hz
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function DouzePas() {
  const [ref, W] = useLargeur<HTMLDivElement>(300)
  const H = 96
  const a = 16
  const b = W - 16
  const y = 62
  const X = (i: number) => a + ((b - a) * i) / 12
  const etiquette = { textAnchor: 'middle' as const, fontSize: 11, fontWeight: 700, fill: 'var(--accent-purple)' }
  return (
    <div ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="my-1 mb-2 block w-full" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M${X(i)} ${y}Q${(X(i) + X(i + 1)) / 2} ${y - 22} ${X(i + 1)} ${y}`}
            fill="none"
            stroke="var(--accent-purple)"
            strokeWidth="2"
          />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <circle key={i} cx={X(i)} cy={y} r={i % 12 ? 3.5 : 7} fill="var(--accent-purple)" />
        ))}
        <text x={(X(0) + X(1)) / 2} y={y - 18} {...etiquette}>×r</text>
        <text x={(X(11) + X(12)) / 2} y={y - 18} {...etiquette}>×r</text>
        <text x={X(0)} y={y + 26} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">1</text>
        <text x={X(12)} y={y + 26} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">2</text>
        <text x={W / 2} y={y + 26} textAnchor="middle" fontSize="12" fill="var(--text-muted)">12 fois le même pas</text>
      </svg>
    </div>
  )
}

function Escalier({
  valeurs,
  couleur,
  enHz,
  basLib,
  hautLib,
  label,
}: {
  valeurs: number[]
  couleur: string
  enHz: boolean
  basLib: string
  hautLib: string
  label: string
}) {
  const [ref, W] = useLargeur<HTMLDivElement>(320)
  const H = 210
  const l = 76
  const r = 10
  const t = 14
  const bt = 30
  const bas = valeurs[0]
  const haut = valeurs[12]
  const x = (i: number) => l + ((W - l - r) * i) / 12
  const y = (v: number) => H - bt - ((H - bt - t) * (v - bas)) / (haut - bas)
  let d = `M${x(0)} ${y(valeurs[0])}`
  for (let i = 0; i < 12; i++) d += `H${x(i + 1)}V${y(valeurs[i + 1])}`
  const unite = enHz ? ' Hz' : ' cents'
  const ecart = (i: number) => `+${fr(valeurs[i + 1] - valeurs[i], enHz ? 1 : 0)}${unite}`
  const lib = (i: number, fin: boolean) => (
    <text
      x={x(i + 1) + (fin ? -8 : 8)}
      y={(y(valeurs[i]) + y(valeurs[i + 1])) / 2 + 4}
      textAnchor={fin ? 'end' : 'start'}
      fontSize="11.5"
      fontWeight="700"
      fill={couleur}
    >
      {ecart(i)}
    </text>
  )
  return (
    <div ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block w-full" role="img" aria-label={label}>
        <line x1={l} x2={l} y1={t} y2={H - bt} stroke="var(--line)" strokeWidth="1.5" />
        <line x1={l} x2={W - r} y1={H - bt} y2={H - bt} stroke="var(--line)" strokeWidth="1.5" />
        <text x={l - 6} y={y(bas) + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">{basLib}</text>
        <text x={l - 6} y={y(haut) + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">{hautLib}</text>
        <text x={x(0)} y={H - 10} fontSize="11" fill="var(--text-muted)">Do4</text>
        <text x={x(12)} y={H - 10} textAnchor="end" fontSize="11" fill="var(--text-muted)">Do5</text>
        <path d={d} fill="none" stroke={couleur} strokeWidth="1.5" opacity=".45" />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1={x(i + 1)}
            x2={x(i + 1)}
            y1={y(valeurs[i])}
            y2={y(valeurs[i + 1])}
            stroke={couleur}
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
        {lib(0, false)}
        {lib(11, true)}
      </svg>
    </div>
  )
}

const EN_HZ = Array.from({ length: 13 }, (_, i) => DO4 * 2 ** (i / 12))
const EN_CENTS = Array.from({ length: 13 }, (_, i) => i * 100)

export function PourquoiRacine() {
  return (
    <>
      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
        <div id="octave" data-vignette className={carte} style={styleCarte}>
          <span className="mb-1.5 inline-block text-[19px] font-extrabold" style={{ ...titres, color: 'var(--accent-blue)' }}>
            L&apos;octave
          </span>
          <Octave />
          <p className="text-[15px]" style={{ color: 'var(--text-muted)' }}>
            Monter d&apos;une octave, c&apos;est multiplier la fréquence par 2.
          </p>
        </div>
        <div id="douze-pas-egaux" data-vignette className={carte} style={styleCarte}>
          <span className="mb-1.5 inline-block text-[19px] font-extrabold" style={{ ...titres, color: 'var(--accent-purple)' }}>
            Douze pas égaux
          </span>
          <DouzePas />
          <p className="text-[15px]" style={{ color: 'var(--text-muted)' }}>
            Le piano coupe l&apos;octave en 12 pas. Chaque pas multiplie par le même nombre r.
          </p>
        </div>
        <div className={carte} style={styleCarte}>
          <span className="mb-1.5 inline-block text-[19px] font-extrabold" style={{ ...titres, color: 'var(--accent-labo-ink)' }}>
            Le nombre
          </span>
          <div className="my-1 mb-2 flex h-24 flex-col justify-center text-[22px] leading-snug" style={titres}>
            <span>r × r × … × r = 2</span>
            <span>
              r<sup>12</sup> = 2
            </span>
            <b className="text-[26px]" style={{ color: 'var(--accent-labo-ink)' }}>
              r = ¹²√2 ≈ 1,0595
            </b>
          </div>
          <p className="text-[15px]" style={{ color: 'var(--text-muted)' }}>
            Douze multiplications par r doivent donner 2.
          </p>
        </div>
      </div>

      <h3 className="mb-3.5 mt-12 text-[22px] font-bold" style={titres}>
        Deux façons de voir les mêmes marches
      </h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
        <figure id="en-hertz" data-vignette className="rounded-[20px] border p-4" style={styleCarte}>
          <figcaption className="mb-1.5 text-[15px]">
            <b style={{ color: 'var(--accent-purple)' }}>En hertz</b> : chaque marche est plus haute que la précédente
          </figcaption>
          <Escalier
            valeurs={EN_HZ}
            couleur="var(--accent-purple)"
            enHz
            basLib={`${fr(EN_HZ[0], 1)} Hz`}
            hautLib={`${fr(EN_HZ[12], 1)} Hz`}
            label="Les 12 demi-tons en hertz, de plus en plus grands"
          />
        </figure>
        <figure id="pour-l-oreille" data-vignette className="rounded-[20px] border p-4" style={styleCarte}>
          <figcaption className="mb-1.5 text-[15px]">
            <b style={{ color: 'var(--accent-blue)' }}>Pour l&apos;oreille</b> : les 12 marches sont égales
          </figcaption>
          <Escalier
            valeurs={EN_CENTS}
            couleur="var(--accent-blue)"
            enHz={false}
            basLib="0 cent"
            hautLib="1 200 cents"
            label="Les 12 demi-tons en cents, tous égaux"
          />
        </figure>
      </div>
    </>
  )
}
