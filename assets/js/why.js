import { progressIn } from './utils.js'

// six reasons : les atouts apparaissent un par un, la brosse change de teinte

const header = document.querySelector('.header')
const why = document.querySelector('.why')
const features = [...why.querySelectorAll('.feature')]
const brushes = [...why.querySelectorAll('.anatomy-brush img')]

export function setupWhy(moving) {
  why.classList.toggle('is-driven', moving)
}

export function updateWhy() {
  // header en version claire au-dessus du fond midnight
  const box = why.getBoundingClientRect()
  header.classList.toggle('is-dark', box.top <= 40 && box.bottom > 40)

  if (!why.classList.contains('is-driven')) return
  const shown = Math.min(features.length, Math.floor(progressIn(why) * (features.length + 1)))
  features.forEach((feature, i) => feature.classList.toggle('is-on', i < shown))

  const shade = Math.max(0, shown - 1) % brushes.length
  brushes.forEach((img, i) => img.classList.toggle('is-shown', i === shade))
}
