// Bootstrap 6 is an ES module; importing it here activates its data-API (drawer, menu, dialog).
import './bootstrap.bundle.min.js'

// Markdown output has no Bootstrap classes; add the few that matter.
document.querySelectorAll('.post-content table').forEach(table => table.classList.add('table'))

// ---------------------------------------------------------------- lightbox
const lightbox = document.getElementById('lightbox')

if (lightbox) {
  // Story-style posts: make inline photos open the viewer too.
  // Images that are already links (e.g. photo grids) are left alone.
  document.querySelectorAll('[data-lightbox-images] img:not(a img)').forEach(img => {
    const link = Object.assign(document.createElement('a'), { href: img.currentSrc || img.src })
    link.dataset.bsToggle = 'dialog'
    link.dataset.bsTarget = '#lightbox'
    link.dataset.lightbox = ''
    img.replaceWith(link)
    link.append(img)
  })

  const links = [...document.querySelectorAll('[data-lightbox]')]
  const image = lightbox.querySelector('.lightbox-img')
  const counter = lightbox.querySelector('.lightbox-counter')
  let index = 0

  const show = i => {
    index = (i + links.length) % links.length
    image.src = links[index].href
    image.alt = links[index].querySelector('img')?.alt ?? ''
    counter.textContent = `${index + 1} / ${links.length}`
    // Warm the cache for the neighbours so arrowing feels instant.
    for (const n of [index - 1, index + 1]) new Image().src = links[(n + links.length) % links.length].href
  }

  // Bootstrap opens the dialog via data-bs-toggle; we only pick the photo.
  links.forEach((link, i) => link.addEventListener('click', () => show(i)))

  lightbox.querySelectorAll('[data-lightbox-step]').forEach(btn =>
    btn.addEventListener('click', () => show(index + Number(btn.dataset.lightboxStep))))

  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  })

  let touchX = null
  lightbox.addEventListener('touchstart', event => { touchX = event.touches[0].clientX }, { passive: true })
  lightbox.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - touchX
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1))
  })
}
