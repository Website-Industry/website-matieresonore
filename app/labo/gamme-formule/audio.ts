// Son de la page « Une gamme, c'est une formule », en Web Audio.
// Le contexte audio n'est créé qu'au premier clic, comme l'exigent les navigateurs.

let contexte: AudioContext | null = null
let sortie: GainNode | null = null

// Renvoie l'instant de départ d'un son, juste après maintenant
export function demarrer(): number {
  if (!contexte) {
    contexte = new AudioContext()
    sortie = contexte.createGain()
    sortie.gain.value = 0.55
    sortie.connect(contexte.destination)
  }
  if (contexte.state === 'suspended') contexte.resume()
  return contexte.currentTime + 0.05
}

export const maintenant = () => contexte?.currentTime ?? 0

// Une note : dent de scie et triangle filtrés, enveloppe courte
export function note(f: number, t: number, duree: number, volume = 0.16) {
  if (!contexte || !sortie) return
  const scie = contexte.createOscillator()
  const triangle = contexte.createOscillator()
  const dosage = contexte.createGain()
  const filtre = contexte.createBiquadFilter()
  const enveloppe = contexte.createGain()
  scie.type = 'sawtooth'
  triangle.type = 'triangle'
  scie.frequency.value = triangle.frequency.value = f
  dosage.gain.value = 0.45
  filtre.type = 'lowpass'
  filtre.frequency.value = Math.min(f * 5, 5000)
  scie.connect(dosage)
  dosage.connect(filtre)
  triangle.connect(filtre)
  filtre.connect(enveloppe)
  enveloppe.connect(sortie)
  enveloppe.gain.setValueAtTime(0, t)
  enveloppe.gain.linearRampToValueAtTime(volume, t + 0.02)
  enveloppe.gain.setTargetAtTime(volume * 0.65, t + 0.05, 0.25)
  enveloppe.gain.setTargetAtTime(0, t + duree, 0.09)
  for (const o of [scie, triangle]) {
    o.start(t)
    o.stop(t + duree + 0.7)
  }
}

export const DUREE_DEGRE = 0.42 // s, par note de la gamme montante

// Gamme montante, avec bourdon à l'octave inférieure si demandé.
// Renvoie la durée totale.
export function gamme(fs: number[], t: number, bourdon: boolean) {
  if (bourdon) note(fs[0] / 2, t, fs.length * DUREE_DEGRE, 0.09)
  fs.forEach((f, i) => note(f, t + i * DUREE_DEGRE, DUREE_DEGRE * 0.9))
  return fs.length * DUREE_DEGRE
}

// Accord sur les degrés I, III, V
export function accord(fs: number[], t: number, bourdon: boolean) {
  const duree = 2.4
  if (bourdon) note(fs[0] / 2, t, duree, 0.09)
  for (const i of [0, 2, 4]) note(fs[i], t, duree, 0.12)
  return duree
}
