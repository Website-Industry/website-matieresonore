'use client'

import { useEffect, useRef, useState } from 'react'

// Largeur courante d'un élément, suivie avec ResizeObserver,
// pour redessiner un SVG à la largeur de son conteneur.
export function useLargeur<T extends Element>(defaut: number) {
  const ref = useRef<T>(null)
  const [largeur, setLargeur] = useState(defaut)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entree]) => {
      const w = Math.round(entree.contentRect.width)
      if (w > 0) setLargeur(w)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, largeur] as const
}
