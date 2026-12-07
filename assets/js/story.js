import { reduceMotion } from './utils.js'

// la petite photo glisse un peu au scroll

const story = document.querySelector('.story')
const smallPhoto = story.querySelector('.small-photo')

export function updateStory() {
  if (reduceMotion.matches) return
  const box = story.getBoundingClientRect()
  if (box.bottom < 0 || box.top > window.innerHeight) return
  const shift = (box.top + box.height / 2 - window.innerHeight / 2) * -0.06
  smallPhoto.style.setProperty('--shift', `${shift.toFixed(1)}px`)
}
