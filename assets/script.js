(() => {
  // assets/js/utils.js
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var desktop = window.matchMedia("(min-width: 961px)");
  var shortScreen = window.matchMedia("(max-height: 519px)");
  var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function progressIn(section) {
    const total = section.offsetHeight - window.innerHeight;
    if (total <= 0) return 0;
    return clamp(-section.getBoundingClientRect().top / total, 0, 1);
  }

  // assets/js/hero.js
  var hero = document.querySelector(".hero");
  var slides = [...hero.querySelectorAll(".slide")];
  var bullets = [...hero.querySelectorAll(".bullet")];
  var scrollLine = hero.querySelector(".scroll-line");
  var currentSlide = 0;
  var leaveTimer = null;
  function showSlide(index) {
    if (index === currentSlide) return;
    const from = slides[currentSlide];
    const to = slides[index];
    clearTimeout(leaveTimer);
    slides.forEach((slide) => slide.classList.remove("is-leaving"));
    from.classList.remove("is-active", "is-entering", "from-left");
    from.classList.add("is-leaving");
    to.classList.remove("is-entering");
    void to.offsetWidth;
    to.classList.add("is-active", "is-entering");
    to.classList.toggle("from-left", index < currentSlide);
    leaveTimer = setTimeout(() => from.classList.remove("is-leaving"), 900);
    currentSlide = index;
    bullets.forEach((bullet, i) => {
      bullet.setAttribute("aria-selected", i === index);
      bullet.tabIndex = i === index ? 0 : -1;
    });
  }
  function goToSlide(index) {
    if (!hero.classList.contains("is-driven")) {
      slides[index].scrollIntoView();
      return;
    }
    const total = hero.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: hero.offsetTop + total * index / (slides.length - 1),
      behavior: reduceMotion.matches ? "auto" : "smooth"
    });
  }
  function initHero() {
    bullets.forEach((bullet, i) => {
      bullet.addEventListener("click", () => goToSlide(i));
      bullet.addEventListener("keydown", (event) => {
        const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: bullets.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = clamp(keys[event.key], 0, bullets.length - 1);
        bullets[next].focus();
        goToSlide(next);
      });
    });
  }
  function setupHero(moving) {
    hero.classList.toggle("is-driven", moving);
    document.documentElement.classList.toggle("has-snap", moving);
  }
  function updateHero() {
    if (!hero.classList.contains("is-driven")) return;
    const progress = progressIn(hero);
    scrollLine.style.setProperty("--progress", progress);
    showSlide(Math.round(progress * (slides.length - 1)));
  }

  // assets/js/menu.js
  var burger = document.querySelector(".burger");
  var menu = document.querySelector("#menu");
  var page = [document.querySelector("main"), document.querySelector(".footer")];
  function setMenu(open) {
    const box = burger.getBoundingClientRect();
    menu.style.setProperty("--x", `${box.left + box.width / 2}px`);
    menu.style.setProperty("--y", `${box.top + box.height / 2}px`);
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
    page.forEach((el) => el.inert = open);
    if (open) {
      menu.hidden = false;
      void menu.offsetWidth;
      menu.classList.add("is-open");
      menu.querySelector("a").focus();
    } else {
      menu.classList.remove("is-open");
      setTimeout(() => {
        if (!menu.classList.contains("is-open")) menu.hidden = true;
      }, reduceMotion.matches ? 0 : 800);
    }
  }
  function initMenu() {
    burger.addEventListener("click", () => {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        burger.focus();
      }
    });
    menu.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      setMenu(false);
      if (link.dataset.slide) {
        event.preventDefault();
        goToSlide(Number(link.dataset.slide));
      }
    });
  }

  // assets/js/story.js
  var story = document.querySelector(".story");
  var smallPhoto = story.querySelector(".small-photo");
  function updateStory() {
    if (reduceMotion.matches) return;
    const box = story.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    const shift = (box.top + box.height / 2 - window.innerHeight / 2) * -0.06;
    smallPhoto.style.setProperty("--shift", `${shift.toFixed(1)}px`);
  }

  // assets/js/why.js
  var header = document.querySelector(".header");
  var why = document.querySelector(".why");
  var features = [...why.querySelectorAll(".feature")];
  var brushes = [...why.querySelectorAll(".anatomy-brush img")];
  function setupWhy(moving) {
    why.classList.toggle("is-driven", moving);
  }
  function updateWhy() {
    const box = why.getBoundingClientRect();
    header.classList.toggle("is-dark", box.top <= 40 && box.bottom > 40);
    if (!why.classList.contains("is-driven")) return;
    const shown = Math.min(features.length, Math.floor(progressIn(why) * (features.length + 1)));
    features.forEach((feature, i) => feature.classList.toggle("is-on", i < shown));
    const shade = Math.max(0, shown - 1) % brushes.length;
    brushes.forEach((img, i) => img.classList.toggle("is-shown", i === shade));
  }

  // assets/js/reveal.js
  var observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  function reveal(...elements) {
    elements.forEach((el) => observer.observe(el));
  }

  // assets/js/main.js
  var ticking = false;
  function update() {
    updateHero();
    updateStory();
    updateWhy();
    ticking = false;
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }
  function setup() {
    const moving = !reduceMotion.matches && !shortScreen.matches;
    setupHero(moving);
    setupWhy(moving && desktop.matches);
    update();
  }
  document.documentElement.classList.add("js");
  initMenu();
  initHero();
  reveal(document.querySelector(".story"), document.querySelector(".counter"));
  setup();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  reduceMotion.addEventListener("change", setup);
  desktop.addEventListener("change", setup);
  shortScreen.addEventListener("change", setup);
})();
