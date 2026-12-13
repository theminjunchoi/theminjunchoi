document.getElementById("theme").onclick = () => {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"
  localStorage.setItem("theme", root.dataset.theme)
}

const links = [...document.querySelectorAll("aside a")]
const headings = [...document.querySelectorAll("article h2")]
const onScroll = () => {
  const current = headings.filter(h => h.getBoundingClientRect().top <= 120).pop()
  links.forEach(a => a.classList.toggle("active", !!current && a.hash === "#" + current.id))
}
addEventListener("scroll", onScroll, { passive: true })
onScroll()
