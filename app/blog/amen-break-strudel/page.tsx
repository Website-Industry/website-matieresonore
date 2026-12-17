import Link from 'next/link'
import type { ReactNode } from 'react'
import { metadataPour } from '@/lib/registre'
import { BlocCode, ExempleStrudel } from '@/components/article/ExempleStrudel'
import { fonctions, parties, preambule } from './exemples'

export const metadata = metadataPour('amen-break-strudel')

// Transforme `x` en code en ligne. La première occurrence d'une fonction
// Strudel dans une partie renvoie vers sa documentation.
function enLigne(texte: string, dejaLiees: Set<string>): ReactNode[] {
  return texte.split(/`([^`]+)`/).map((morceau, i) => {
    if (i % 2 === 0) return morceau
    const nom = morceau.match(/^[a-zA-Z]\w*/)?.[0]
    if (nom && fonctions[nom] && !dejaLiees.has(nom)) {
      dejaLiees.add(nom)
      return (
        <a key={i} href={fonctions[nom]} target="_blank" rel="noopener">
          <code>{morceau}</code>
        </a>
      )
    }
    return <code key={i}>{morceau}</code>
  })
}

// Vidéo YouTube intégrée (sans cookies tant qu'on ne lance pas la lecture)
function VideoYouTube({ src, titre, legende }: { src: string; titre: string; legende: string }) {
  return (
    <figure className="my-8">
      <div className="relative aspect-video overflow-hidden rounded-[14px] bg-[var(--bg-dark)] shadow-sm">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={src}
          title={titre}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <figcaption className="mt-2 text-sm text-[var(--text-muted)]">{legende}</figcaption>
    </figure>
  )
}

function Partie({ numero, partie }: { numero: number; partie: (typeof parties)[number] }) {
  const dejaLiees = new Set<string>()
  return (
    <section>
      <h2>
        {numero}. {partie.titre}
      </h2>
      <p>{enLigne(partie.intro, dejaLiees)}</p>
      {partie.exemples.map((e) => (
        <ExempleStrudel
          key={e.numero}
          numero={e.numero}
          titre={e.titre}
          description={enLigne(e.description, dejaLiees)}
          code={e.code}
          preambule={preambule}
        />
      ))}
    </section>
  )
}

export default function AmenBreakStrudelPage() {
  return (
    <main className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-1 text-sm transition-opacity duration-200 hover:opacity-70"
          style={{ color: 'var(--accent-blog-ink)', fontFamily: 'var(--font-dm-sans)' }}
        >
          ← Blog
        </Link>

        <article className="prose-article">
          <h1
            className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            L&apos;Amen break : six secondes de batterie pour apprendre Strudel
          </h1>
          <div className="mb-6 mt-4 h-1 w-10 rounded" style={{ backgroundColor: 'var(--accent-blog)' }} />

          <h2>Six secondes qui ont changé la musique</h2>
          <p>
            En 1969, The Winstons sortent un 45 tours, « Color Him Father ». Sur la face B se trouve un instrumental, « Amen, Brother ». Au milieu du morceau, tout s&apos;arrête sauf la batterie : Gregory Coleman joue seul pendant quatre mesures, environ six secondes. À l&apos;époque, personne n&apos;y fait attention.
          </p>
          <VideoYouTube
            src="https://www.youtube-nocookie.com/embed/GxZuq57_bYM?start=86"
            titre="The Winstons, « Amen, Brother » (1969)"
            legende="The Winstons, « Amen, Brother » (1969). La vidéo démarre au break, à 1:26."
          />
          <p>
            Vingt ans plus tard, les producteurs hip-hop trouvent ces quatre mesures sur des compilations de breaks. Au début des années 90, la scène britannique s&apos;en empare : elle les accélère, les découpe, les pitche et les retourne. La jungle et la drum&apos;n&apos;bass sont en grande partie nées de ce geste. Aujourd&apos;hui, l&apos;Amen break passe pour le sample le plus utilisé de l&apos;histoire. Coleman, lui, n&apos;a jamais touché de droits dessus.
          </p>
          <VideoYouTube
            src="https://www.youtube-nocookie.com/embed/46gspanRNAQ?playlist=TMZi25Pq3T8,7VfWmeBo0vs,jyJU2136ym4"
            titre="Quatre morceaux qui samplent l'Amen break"
            legende="Quatre usages parmi des milliers, du hip-hop au rock en passant par la jungle : Mantronix, « King of the Beats » (1988), N.W.A, « Straight Outta Compton » (1988), Shy FX & UK Apachi, « Original Nuttah » (1994), et Oasis, « D'You Know What I Mean? » (1997)."
          />
          <p>
            Tout ce que ces producteurs faisaient avec des samplers, on peut le faire en quelques lignes de code. Cet article reprend la page bonus de mon{' '}
            <a href="https://live-coding-strudel.vercel.app/" target="_blank" rel="noopener">
              atelier d&apos;initiation à Strudel
            </a>{' '}
            (Loop Sessions Worldwide, 28 novembre 2026, Bibliothèque d&apos;Étude et du Patrimoine de Toulouse). Le principe : un seul sample, 36 exemples, et une nouvelle famille de techniques à chaque étape. Pas besoin de savoir coder : chaque exemple s&apos;ouvre dans Strudel en un clic. Tu écoutes, tu changes un chiffre, tu réécoutes.
          </p>

          <h2>Quelques repères avant de jouer</h2>
          <p>
            Strudel compte le temps en cycles. Tous les exemples commencent par deux lignes : la première charge les samples, la seconde fixe le tempo.
          </p>
          <BlocCode code={preambule} />
          <p>
            Pas besoin de les recopier : elles sont ajoutées automatiquement quand tu ouvres un exemple. Ensuite, trois repères suffisent :
          </p>
          <ul>
            <li>le break fait 4 mesures, étalées sur 8 cycles (donc une mesure dure deux cycles) ;</li>
            <li>on le découpe souvent en 32 tranches, soit 4 par cycle (une tranche correspond à une croche) ;</li>
            <li>la tranche 0 est un coup de grosse caisse (le kick) et la tranche 2 un coup de caisse claire.</li>
          </ul>
          <p>Avec ces trois chiffres en tête, tu peux lire tous les exemples qui suivent.</p>

          {parties.map((partie, i) => (
            <Partie key={partie.titre} numero={i + 1} partie={partie} />
          ))}

          <h2>Pour aller plus loin</h2>
          <p>
            Tu as fait le tour de ce qu&apos;on peut tirer d&apos;un seul sample. La page de l&apos;atelier rassemble les 36 exemples, avec la description de chaque fonction :{' '}
            <a href="https://live-coding-strudel.vercel.app/amen.html" target="_blank" rel="noopener">
              live-coding-strudel.vercel.app/amen.html
            </a>
            . Pour apprendre Strudel pas à pas, le tutoriel officiel est très bien fait :{' '}
            <a href="https://strudel.cc/workshop/getting-started/" target="_blank" rel="noopener">
              strudel.cc/workshop/getting-started/
            </a>
            . Et surtout : ouvre un exemple, casse-le, écoute ce qui se passe. C&apos;est exactement comme ça qu&apos;est née la jungle.
          </p>
        </article>
      </div>
    </main>
  )
}
