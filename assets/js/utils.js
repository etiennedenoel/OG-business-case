export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
export const desktop = window.matchMedia('(min-width: 961px)')
// téléphone à l'horizontale : trop bas pour épingler le hero
export const shortScreen = window.matchMedia('(max-height: 519px)')

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// où on en est dans une section épinglée, de 0 à 1
export function progressIn(section) {
  const total = section.offsetHeight - window.innerHeight
  if (total <= 0) return 0
  return clamp(-section.getBoundingClientRect().top / total, 0, 1)
}
