import { reduceMotion } from './utils.js'
import { goToSlide } from './hero.js'

// menu : s'ouvre en goutte depuis le burger

const burger = document.querySelector('.burger')
const menu = document.querySelector('#menu')
const page = [document.querySelector('main'), document.querySelector('.footer')]

function setMenu(open) {
  // la goutte part du centre du burger
  const box = burger.getBoundingClientRect()
  menu.style.setProperty('--x', `${box.left + box.width / 2}px`)
  menu.style.setProperty('--y', `${box.top + box.height / 2}px`)

  burger.setAttribute('aria-expanded', open)
  document.body.classList.toggle('menu-open', open)
  page.forEach((el) => (el.inert = open))

  if (open) {
    menu.hidden = false
    void menu.offsetWidth
    menu.classList.add('is-open')
    menu.querySelector('a').focus()
  } else {
    menu.classList.remove('is-open')
    setTimeout(() => {
      if (!menu.classList.contains('is-open')) menu.hidden = true
    }, reduceMotion.matches ? 0 : 800)
  }
}

export function initMenu() {
  burger.addEventListener('click', () => {
    setMenu(burger.getAttribute('aria-expanded') !== 'true')
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenu(false)
      burger.focus()
    }
  })

  // les tuiles des teintes vont directement au bon slide
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a')
    if (!link) return
    setMenu(false)
    if (link.dataset.slide) {
      event.preventDefault()
      goToSlide(Number(link.dataset.slide))
    }
  })
}
