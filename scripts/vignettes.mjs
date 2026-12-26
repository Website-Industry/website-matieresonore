// Vignettes du mur de l'accueil : photographie, dans chaque page du registre,
// les éléments qui portent `data-vignette` et un `id`, puis écrit public/vignettes/ et lib/vignettes.json.
//
// À relancer après l'ajout ou la modification d'une page (voir AGENTS.md) :
//   npm run build && npm run start
//   npm install --no-save playwright && npx playwright install chromium
//   npm run vignettes
//
// Playwright n'est pas dans les dépendances : il ne sert qu'ici.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import sharp from 'sharp'

const SITE = process.env.SITE ?? 'http://localhost:3000'
const DOSSIER = 'public/vignettes'

const registre = await readFile('lib/registre.ts', 'utf8')
const pages = [...registre.matchAll(/slug: '([^']+)',\s+type: \['(blog|labo)'/g)].map((m) => ({ slug: m[1], type: m[2] }))
if (pages.length === 0) throw new Error('Aucune page trouvée dans lib/registre.ts')

// Dans la page : les éléments à photographier
function reperer() {
  return [...document.querySelectorAll('main [data-vignette]')].map((e) => ({
    id: e.id,
    jouable: Boolean(e.querySelector('input, button')),
    legende: e.matches('pre') || e.querySelector('table') ? '' : ((e.innerText ?? '').split('\n').map((l) => l.trim()).find(Boolean) ?? ''),
  }))
}

// Le site doit répondre avant d'effacer quoi que ce soit
if (!(await fetch(SITE).catch(() => null))?.ok) throw new Error(`Site injoignable : ${SITE}`)

await rm(DOSSIER, { recursive: true, force: true })
await mkdir(DOSSIER, { recursive: true })

const navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined })
const onglet = await navigateur.newPage({
  viewport: { width: 430, height: 900 },
  deviceScaleFactor: 1.6,
  reducedMotion: 'reduce',
})

const vignettes = []
for (const { slug, type } of pages) {
  const reponse = await onglet.goto(`${SITE}/${type}/${slug}`, { waitUntil: 'domcontentloaded' })
  if (!reponse?.ok()) throw new Error(`${slug} : réponse ${reponse?.status()}`)
  await onglet.addStyleTag({ content: 'body > header { position: static !important }' })
  await onglet.evaluate(() => document.fonts.ready)
  await onglet.waitForTimeout(700)

  const blocs = await onglet.evaluate(reperer)
  const ids = blocs.map((b) => b.id)
  if (ids.includes('') || new Set(ids).size < ids.length) throw new Error(`${slug} : chaque data-vignette doit avoir un id unique`)

  for (const bloc of blocs) {
    const png = await onglet.locator(`[id="${bloc.id}"]`).screenshot()
    const nom = `${slug}-${bloc.id}.webp`
    const { width, height } = await sharp(png).webp({ quality: 82 }).toFile(`${DOSSIER}/${nom}`)
    vignettes.push({ slug, fichier: nom, largeur: width, hauteur: height, ...bloc })
  }
  console.log(`${slug} : ${blocs.length}`)
}
await navigateur.close()
await writeFile('lib/vignettes.json', JSON.stringify(vignettes, null, 2) + '\n')
console.log(`${vignettes.length} vignettes`)
