'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// Exemples de code Strudel jouables : code colorisé, lien qui ouvre
// l'exemple dans Strudel, bouton de copie avec un toast.

/* ── Lien Strudel ──────────────────────────────────────────── */

// Strudel lit le code encodé en base64 dans le hash de l'URL.
function code2hash(code: string): string {
  const bytes = new TextEncoder().encode(code)
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return encodeURIComponent(btoa(bin))
}

export const lienStrudel = (code: string) => 'https://strudel.cc/#' + code2hash(code)

/* ── Coloration ────────────────────────────────────────────── */

// Chaînes, commentaires, nombres et appels de fonction, ligne par ligne.
// Les couleurs viennent des classes .tk-* de globals.css.
const motif = /("[^"]*"|'[^']*')|(\/\/.*$)|(\b\d*\.?\d+\b)|(\.?[a-zA-Z_]\w*)(?=\()/g

function colorerLigne(ligne: string, cle: number): ReactNode {
  const morceaux: ReactNode[] = []
  let dernier = 0
  let m: RegExpExecArray | null
  motif.lastIndex = 0
  while ((m = motif.exec(ligne))) {
    if (m.index > dernier) morceaux.push(ligne.slice(dernier, m.index))
    const classe = m[1] ? 'tk-str' : m[2] ? 'tk-com' : m[3] ? 'tk-num' : 'tk-fn'
    morceaux.push(
      <span key={m.index} className={classe}>
        {m[0]}
      </span>,
    )
    dernier = motif.lastIndex
  }
  if (dernier < ligne.length) morceaux.push(ligne.slice(dernier))
  return <span key={cle}>{morceaux}</span>
}

function colorer(code: string): ReactNode[] {
  return code.split('\n').flatMap((ligne, i) => (i === 0 ? [colorerLigne(ligne, i)] : ['\n', colorerLigne(ligne, i)]))
}

/* ── Boutons ───────────────────────────────────────────────── */

const bouton =
  'inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-opacity duration-200 hover:opacity-80'

function BoutonCopier({ code }: { code: string }) {
  const [copie, setCopie] = useState(false)
  const minuteur = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(minuteur.current), [])

  async function copier() {
    await navigator.clipboard.writeText(code)
    setCopie(true)
    clearTimeout(minuteur.current)
    minuteur.current = setTimeout(() => setCopie(false), 1400)
  }

  return (
    <>
      <button
        type="button"
        onClick={copier}
        className={`${bouton} border border-[var(--line)] bg-[var(--bg-card)] text-[var(--text-primary)]`}
      >
        Copier le code
      </button>
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--bg-dark)] px-5 py-2 text-sm font-medium text-[var(--code-texte)] shadow-lg transition-opacity duration-200 ${copie ? 'opacity-100' : 'opacity-0'}`}
      >
        {copie ? 'Code copié' : ''}
      </div>
    </>
  )
}

/* ── Blocs ─────────────────────────────────────────────────── */

function Code({ code, vignette }: { code: string; vignette?: string }) {
  return (
    <pre id={vignette} data-vignette={vignette && ''} className="code-strudel">
      <code>{colorer(code)}</code>
    </pre>
  )
}

// Bloc de code seul, copiable, sans lien vers Strudel (préambule par exemple)
export function BlocCode({ code, vignette }: { code: string; vignette?: string }) {
  return (
    <div className="my-6">
      <Code code={code} vignette={vignette} />
      <div className="flex flex-wrap gap-3">
        <BoutonCopier code={code} />
      </div>
    </div>
  )
}

// Exemple jouable : le lien ouvre le préambule suivi de l'exemple,
// le bloc n'affiche et ne copie que l'exemple.
export function ExempleStrudel({
  numero,
  titre,
  description,
  code,
  preambule,
}: {
  numero: number
  titre: string
  description: ReactNode
  code: string
  preambule: string
}) {
  return (
    <div className="my-6 rounded-[14px] bg-[var(--bg-card)] p-5 shadow-sm md:p-6">
      <div className="flex items-baseline gap-3">
        <span
          className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-1 text-sm font-bold text-[var(--text-primary)]"
          style={{ backgroundColor: 'var(--accent-blog)' }}
        >
          {String(numero).padStart(2, '0')}
        </span>
        <span className="text-lg font-bold leading-snug text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-titres)' }}>
          {titre}
        </span>
      </div>
      <p className="!mb-0 mt-2 text-[0.98rem] leading-relaxed">{description}</p>
      <Code code={code} />
      <div className="flex flex-wrap gap-3">
        <a
          href={lienStrudel(preambule + '\n\n' + code)}
          target="_blank"
          rel="noopener"
          className={`${bouton} !text-[var(--text-primary)] !no-underline`}
          style={{ backgroundColor: 'var(--accent-blog)' }}
        >
          ▶ Ouvrir dans Strudel
        </a>
        <BoutonCopier code={code} />
      </div>
    </div>
  )
}
