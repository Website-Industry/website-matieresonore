import { Mur } from '@/components/Mur'
import { OndeConcentrique } from '@/components/OndeConcentrique'
import { listerTuiles } from '@/lib/mur'

export default function Home() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 pb-7 pt-9 min-[760px]:pb-10 min-[760px]:pt-14">
        <div className="pointer-events-none absolute right-[-250px] top-1/2 -translate-y-1/2">
          <OndeConcentrique />
        </div>
        <div className="relative">
          <h1
            className="max-w-[14ch] text-[length:min(10.4vw,3rem)] font-extrabold leading-tight tracking-tight text-[var(--text-primary)] [text-wrap:balance] md:text-7xl"
            style={{ fontFamily: 'var(--font-titres)' }}
          >
            Plongeons dans la musique.
          </h1>
          <p className="mt-3 text-lg text-[var(--text-muted)]">
            Ressentir ce qu&apos;on comprend. Comprendre ce qu&apos;on ressent.
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Un carnet d&apos;immersions sonores par Marc Charton
          </p>
        </div>
      </section>

      {/* ── Le mur ───────────────────────────────────────────── */}
      <div className="pb-16">
        <Mur tuiles={listerTuiles()} />
      </div>
    </main>
  )
}
