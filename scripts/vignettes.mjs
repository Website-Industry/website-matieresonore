// Vignettes du mur de l'accueil : photographie les schémas et les instruments
// de chaque page du registre, puis écrit public/vignettes/ et lib/vignettes.json.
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
// Au-delà, les blocs d'une même page se ressemblent trop
const MAX_CODE = 2
const MAX_TABLEAUX = 1

const registre = await readFile('lib/registre.ts', 'utf8')
const pages = [...registre.matchAll(/slug: '([^']+)',\s+type: \['(blog|labo)'/g)].map((m) => ({ slug: m[1], type: m[2] }))
if (pages.length === 0) throw new Error('Aucune page trouvée dans lib/registre.ts')

// Dans la page : repère les blocs visuels les plus hauts dans l'arbre et les numérote
function reperer({ maxCode, maxTableaux }) {
  const fond = getComputedStyle(document.body).backgroundColor
  const trouves = []
  const compte = { code: 0, tableau: 0 }

  const visuel = (e) =>
    e.matches('svg, pre, table') || e.querySelector('svg, canvas, input, table') || e.querySelectorAll('button').length > 1

  const encadre = (e, r) => {
    const couleur = getComputedStyle(e).backgroundColor
    if (e.matches('pre, table, details, section[class*="rounded"]')) return true
    if (e.tagName.toLowerCase() === 'svg') return r.width > 200 && r.height > 60
    return couleur !== 'rgba(0, 0, 0, 0)' && couleur !== fond && r.width > 250 && r.height > 60
  }

  const parcourir = (parent) => {
    for (const e of parent.children) {
      const r = e.getBoundingClientRect()
      if (!encadre(e, r) || !(visuel(e) || e.querySelector('button'))) {
        parcourir(e)
        continue
      }
      const code = e.matches('pre')
      const tableau = !code && (e.matches('table') || (e.querySelector('table') && !e.querySelector('svg, input')))
      if (code && ++compte.code > maxCode) continue
      if (tableau && ++compte.tableau > maxTableaux) continue
      e.setAttribute('data-vignette', String(trouves.length))
      const lignes = (e.innerText ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
      trouves.push({ jouable: Boolean(e.querySelector('input, button')), legende: code || tableau ? '' : (lignes[0] ?? '') })
    }
  }
  parcourir(document.querySelector('main'))
  return trouves
}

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

  let blocs = await onglet.evaluate(reperer, { maxCode: MAX_CODE, maxTableaux: MAX_TABLEAUX })
  // Une longue liste repliable se répète : sa première section suffit
  if (blocs.length > 11) blocs = blocs.slice(0, 1)

  for (const [i, bloc] of blocs.entries()) {
    const png = await onglet.locator(`[data-vignette="${i}"]`).screenshot()
    const nom = `${slug}-${i + 1}.webp`
    const { width, height } = await sharp(png).webp({ quality: 82 }).toFile(`${DOSSIER}/${nom}`)
    vignettes.push({ slug, fichier: nom, largeur: width, hauteur: height, ...bloc })
  }
  console.log(`${slug} : ${blocs.length}`)
}
await navigateur.close()
await writeFile('lib/vignettes.json', JSON.stringify(vignettes, null, 2) + '\n')
console.log(`${vignettes.length} vignettes`)
