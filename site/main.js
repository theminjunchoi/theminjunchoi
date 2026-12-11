document.getElementById("theme").onclick = () => {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"
  localStorage.setItem("theme", root.dataset.theme)
}

const phrases = ["재밌는 것을 만드는", "공상과 상상을 즐기는"]
const el = document.getElementById("rotate")
let phrase = 0
let length = phrases[0].length
let step = -1
const tick = () => {
  length += step
  el.textContent = phrases[phrase].slice(0, length)
  let delay = step > 0 ? 80 : 50
  if (length === 0) {
    phrase = (phrase + 1) % phrases.length
    step = 1
  } else if (length === phrases[phrase].length) {
    step = -1
    delay = 1500
  }
  setTimeout(tick, delay)
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(tick, 1500)

const links = [...document.querySelectorAll("aside a")]
const headings = [...document.querySelectorAll("article h2")]
const onScroll = () => {
  const current = headings.filter(h => h.getBoundingClientRect().top <= 120).pop()
  links.forEach(a => a.classList.toggle("active", !!current && a.hash === "#" + current.id))
}
addEventListener("scroll", onScroll, { passive: true })
onScroll()
