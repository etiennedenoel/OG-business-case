// ajoute .is-visible une seule fois quand la section arrive à l'écran

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    entry.target.classList.add('is-visible')
    observer.unobserve(entry.target)
  })
}, { threshold: 0.25 })

export function reveal(...elements) {
  elements.forEach((el) => observer.observe(el))
}
