import { clamp, progressIn, reduceMotion } from './utils.js'

// hero : un slide par cran de scroll

const hero = document.querySelector('.hero')
const slides = [...hero.querySelectorAll('.slide')]
const bullets = [...hero.querySelectorAll('.bullet')]
const scrollLine = hero.querySelector('.scroll-line')

let currentSlide = 0
let leaveTimer = null

function showSlide(index) {
  if (index === currentSlide) return

  const from = slides[currentSlide]
  const to = slides[index]

  clearTimeout(leaveTimer)
  slides.forEach((slide) => slide.classList.remove('is-leaving'))

  // l'ancien slide reste en dessous le temps de l'animation
  from.classList.remove('is-active', 'is-entering', 'from-left')
  from.classList.add('is-leaving')

  to.classList.remove('is-entering')
  void to.offsetWidth // pour relancer l'animation
  to.classList.add('is-active', 'is-entering')
  to.classList.toggle('from-left', index < currentSlide)

  leaveTimer = setTimeout(() => from.classList.remove('is-leaving'), 900)

  currentSlide = index
  bullets.forEach((bullet, i) => {
    bullet.setAttribute('aria-selected', i === index)
    bullet.tabIndex = i === index ? 0 : -1
  })
}

export function goToSlide(index) {
  if (!hero.classList.contains('is-driven')) {
    slides[index].scrollIntoView()
    return
  }
  const total = hero.offsetHeight - window.innerHeight
  window.scrollTo({
    top: hero.offsetTop + (total * index) / (slides.length - 1),
    behavior: reduceMotion.matches ? 'auto' : 'smooth',
  })
}

export function initHero() {
  bullets.forEach((bullet, i) => {
    bullet.addEventListener('click', () => goToSlide(i))

    // flèches, début et fin au clavier
    bullet.addEventListener('keydown', (event) => {
      const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: bullets.length - 1 }
      if (!(event.key in keys)) return
      event.preventDefault()
      const next = clamp(keys[event.key], 0, bullets.length - 1)
      bullets[next].focus()
      goToSlide(next)
    })
  })
}

export function setupHero(moving) {
  hero.classList.toggle('is-driven', moving)
  document.documentElement.classList.toggle('has-snap', moving)
}

export function updateHero() {
  if (!hero.classList.contains('is-driven')) return
  const progress = progressIn(hero)
  scrollLine.style.setProperty('--progress', progress)
  showSlide(Math.round(progress * (slides.length - 1)))
}
