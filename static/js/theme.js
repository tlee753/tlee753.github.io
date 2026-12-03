// Light / dark / auto theme. Loaded blocking in <head> so the theme is set before first paint.
(() => {
  const media = matchMedia('(prefers-color-scheme: dark)')
  const stored = () => localStorage.getItem('theme') || 'auto'
  const resolve = theme => theme === 'auto' ? (media.matches ? 'dark' : 'light') : theme

  const apply = theme => {
    document.documentElement.dataset.bsTheme = resolve(theme)
  }

  // Reflect the choice in the navbar menu + icon.
  const sync = theme => {
    document.querySelectorAll('[data-bs-theme-value]').forEach(btn => {
      const active = btn.dataset.bsThemeValue === theme
      btn.classList.toggle('active', active)
      btn.setAttribute('aria-pressed', active)
    })
    document.getElementById('theme-icon')?.setAttribute('href', `#theme-${theme}`)
  }

  apply(stored())
  media.addEventListener('change', () => stored() === 'auto' && apply('auto'))

  addEventListener('DOMContentLoaded', () => {
    sync(stored())
    document.addEventListener('click', event => {
      const btn = event.target.closest('[data-bs-theme-value]')
      if (!btn) return
      const theme = btn.dataset.bsThemeValue
      localStorage.setItem('theme', theme)
      apply(theme)
      sync(theme)
    })
  })
})()
