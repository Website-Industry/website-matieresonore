import Link from 'next/link'
import { metadataPour } from '@/lib/registre'
import { GammeFormule } from './GammeFormule'
import { PourquoiRacine } from './PourquoiRacine'

export const metadata = metadataPour('gamme-formule')

const titres = { fontFamily: 'var(--font-titres)' }
const titreH2 = 'text-3xl font-extrabold leading-tight tracking-tight md:text-4xl'
const chapo = 'mt-3 max-w-[60ch] text-[1.0625rem] leading-relaxed'

export default function GammeFormulePage() {
  return (
    <main className="overflow-x-clip px-6 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/labo"
          className="mb-10 inline-flex items-center gap-1 text-sm transition-opacity duration-200 hover:opacity-70"
          style={{ color: 'var(--accent-labo-ink)', fontFamily: 'var(--font-texte)' }}
        >
          ← Labo
        </Link>

        <div className="prose-article">
          <h1
            className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl"
            style={titres}
          >
            Une gamme, c&apos;est une formule
          </h1>
          <div
            className="mb-6 mt-4 h-1 w-10 rounded"
            style={{ backgroundColor: 'var(--accent-labo)' }}
          />

          <p>Pas une liste de notes : un motif d&apos;écarts. Pose-le où tu veux, il sonnera toujours pareil.</p>
        </div>

        <GammeFormule />

        <section className="mt-16 md:mt-20">
          <h2 className={titreH2} style={titres}>
            Pourquoi ¹²√2
          </h2>
          <p className={chapo} style={{ color: 'var(--text-muted)' }}>
            D&apos;où vient ce 1,0595 qui revient partout dans la formule ? Trois étapes.
          </p>
          <PourquoiRacine />
          <p className="mt-5 max-w-[66ch] text-[1.0625rem] leading-relaxed">
            L&apos;oreille n&apos;entend pas des différences mais des rapports. C&apos;est pour ça que le motif marche à n&apos;importe quelle hauteur : à 250 Hz comme à 440, une marche reste une marche.
          </p>
        </section>

        <section className="mt-16 md:mt-20">
          <h2 className={titreH2} style={titres}>
            À retenir
          </h2>
          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5">
            <div className="rounded-2xl border p-[18px]" style={{ background: 'var(--bg-card)', borderColor: 'var(--line)' }}>
              <b className="mb-1 block text-xl" style={{ ...titres, color: 'var(--accent-blue)' }}>Le motif</b>
              donne le caractère : majeur, mineur, dorien…
            </div>
            <div className="rounded-2xl border p-[18px]" style={{ background: 'var(--bg-card)', borderColor: 'var(--line)' }}>
              <b className="mb-1 block text-xl" style={{ ...titres, color: 'var(--accent-purple)' }}>La note de départ</b>
              donne seulement la hauteur.
            </div>
            <div className="rounded-2xl border p-[18px]" style={{ background: 'var(--bg-card)', borderColor: 'var(--line)' }}>
              <b className="mb-1 block text-xl" style={{ ...titres, color: 'var(--accent-labo-ink)' }}>Le diapason</b>
              est une convention : 440 aujourd&apos;hui, 415 ou 466 ailleurs et autrefois.
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
