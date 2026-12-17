// Calculs purs de la page « Une gamme, c'est une formule ».
// Tout est en tempérament égal : un demi-ton multiplie la fréquence par 2^(1/12).

export const NOTES = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si']

export type CleGamme = 'maj' | 'min' | 'dor' | 'pen'

export const GAMMES: Record<CleGamme, { nom: string; demiTons: number[] }> = {
  maj: { nom: 'Majeure', demiTons: [0, 2, 4, 5, 7, 9, 11] },
  min: { nom: 'Mineure naturelle', demiTons: [0, 2, 3, 5, 7, 8, 10] },
  dor: { nom: 'Dorien', demiTons: [0, 2, 3, 5, 7, 9, 10] },
  pen: { nom: 'Pentatonique majeure', demiTons: [0, 2, 4, 7, 9] },
}

export const DEGRES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
export const PAS: Record<number, string> = { 1: '½ ton', 2: '1 ton', 3: '1 ton ½' }

// Bornes du clavier (axe logarithmique) et du glisser, en Hz
export const BAS = 190
export const HAUT = 1260
export const GLISSER_MIN = 200
export const GLISSER_MAX = 560
export const DO_REPERE = 60 // Do4, numéro MIDI

export type Etat = { gamme: CleGamme; midi: number; diapason: number }

export const fr = (n: number, d = 2) =>
  n.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })

// Diapason affiché sans décimale s'il est entier, au dixième sinon
export const frDiapason = (d: number) => fr(d, d % 1 ? 1 : 0)

// Fréquence d'une touche du piano standard (La = 440 Hz)
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

export const nomNote = (midi: number) => NOTES[((midi % 12) + 12) % 12]

export const multiplicateur = (demiTons: number) => 2 ** (demiTons / 12)

export const frequenceDepart = (e: Etat) => e.diapason * 2 ** ((e.midi - 69) / 12)

// Demi-tons de la gamme, octave comprise
export const demiTonsAvecOctave = (g: CleGamme) => [...GAMMES[g].demiTons, 12]

export const frequences = (g: CleGamme, depart: number) =>
  demiTonsAvecOctave(g).map((s) => depart * multiplicateur(s))

export const centsDiapason = (diapason: number) => 1200 * Math.log2(diapason / 440)

// Glisser sur le clavier : une fréquence devient une note et un diapason.
// Note = touche la plus proche à La 440 ; diapason aimanté à 440 sous 8 cents.
export function noteEtDiapason(f: number): { midi: number; diapason: number } {
  const borne = Math.min(GLISSER_MAX, Math.max(GLISSER_MIN, f))
  const midi = Math.round(69 + 12 * Math.log2(borne / 440))
  let diapason = (440 * borne) / hz(midi)
  if (Math.abs(centsDiapason(diapason)) < 8) diapason = 440
  return { midi, diapason: Math.round(diapason * 10) / 10 }
}
