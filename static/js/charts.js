// Site-wide Apache ECharts helper. Load after echarts.min.js (pages opt in with [extra] charts = true).
//
//   chart('my-div', { xAxis: …, series: … })          // plain option
//   chart('my-div', async () => ({ … await loadCSV('data.csv') … }))  // option built from data
//
// Every chart gets the site font, a transparent background, follows the light/dark switcher,
// and resizes with its container. Containers need a height: use class="chart" (see site.sass).
(() => {
  const charts = []
  const dark = () => document.documentElement.dataset.bsTheme === 'dark'

  const base = {
    backgroundColor: 'transparent',
    textStyle: { fontFamily: 'Lexend, system-ui, sans-serif' },
    tooltip: { confine: true },
  }

  const mount = entry => {
    entry.chart?.dispose()
    entry.chart = echarts.init(entry.el, dark() ? 'dark' : null, { renderer: 'svg' })
    entry.chart.setOption(base)
    entry.chart.setOption(entry.option)
  }

  window.chart = async (el, option) => {
    el = typeof el === 'string' ? document.getElementById(el) : el
    const entry = { el, option: await (typeof option === 'function' ? option() : option) }
    charts.push(entry)
    mount(entry)
    new ResizeObserver(() => entry.chart.resize()).observe(el)
    return entry.chart
  }

  // Re-theme every chart when the navbar switcher (or the OS) flips light/dark.
  new MutationObserver(() => charts.forEach(mount))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-bs-theme'] })

  // CSV -> array of row objects keyed by header; numeric-looking fields become numbers.
  // Handles quoted fields containing commas.
  window.loadCSV = async url => {
    const text = (await (await fetch(url)).text()).trim()
    const rows = text.split(/\r?\n/).map(line =>
      [...line.matchAll(/("([^"]*(?:""[^"]*)*)"|[^,]*)(,|$)/g)]
        .slice(0, -1)
        .map(m => (m[2] !== undefined ? m[2].replace(/""/g, '"') : m[1]).trim()))
    const [header, ...body] = rows
    return body.map(cells => Object.fromEntries(header.map((key, i) => {
      const value = cells[i] ?? ''
      return [key, value !== '' && !isNaN(value) ? Number(value) : value]
    })))
  }
})()
