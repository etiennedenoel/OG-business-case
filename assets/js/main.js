// Spring Gloss · Fingerbrush Care Iconic
// compilé dans assets/script.js : npx esbuild assets/js/main.js --bundle --format=iife --outfile=assets/script.js

import { desktop, reduceMotion, shortScreen } from './utils.js'
import { initMenu } from './menu.js'
import { initHero, setupHero, updateHero } from './hero.js'
import { updateStory } from './story.js'
import { setupWhy, updateWhy } from './why.js'
import { reveal } from './reveal.js'

let ticking = false

function update() {
  updateHero()
  updateStory()
  updateWhy()
  ticking = false
}

// une seule mise à jour par frame
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(update)
}

// pas de section épinglée si l'utilisateur réduit les animations ou si l'écran est trop bas,
// et six reasons seulement sur desktop
function setup() {
  const moving = !reduceMotion.matches && !shortScreen.matches
  setupHero(moving)
  setupWhy(moving && desktop.matches)
  update()
}

document.documentElement.classList.add('js')

initMenu()
initHero()
reveal(document.querySelector('.story'), document.querySelector('.counter'))
setup()

window.addEventListener('scroll', onScroll, { passive: true })
window.addEventListener('resize', onScroll)
reduceMotion.addEventListener('change', setup)
desktop.addEventListener('change', setup)
shortScreen.addEventListener('change', setup)
