+++
title = "Champion Heat Index"
date = 2023-10-25

[taxonomies]
categories = ["Sports"]

[extra]
charts = true
+++

So this is a fun little idea thats been noodling around, I was curious where the best place to live is geographically to see pro sports championships. Obviously New York and Los Angeles have literally double the number of teams as anyone else but thats not the point, I just want to know where the hottest sports cities are...

I wanted a championship to always provide a city with some score, albeit with more recent ones counting for more, so I decide on a simple inversion of years since championship. So the current champions in any sport will get a score of `1 / 1 = 1` while a championship 50 years ago would provide `1 / 50 = 0.02` points to a city's heat index. Stil counts for something, it will always be greater than `0` but you can see how strong the recency bias is.

This quickly divulged into figuring out which city is the current pro sports champion based the combined scores of all pro sports championships in each city. A champion of champions if you will. Spoilers, as of December 2026 its currently `Los Angeles` with a score of `3.096`.

Numbers are fun, but the whole goal is to look at geography and see where I need to move to. I dusted off the charting library (Apache ECharts these days) and mapped out the scores. Also, soooorry Canada, your data isn't on this US map...

The redder the better, and Los Angeles sticks out like a sore thumb. The East Coast Titans of New York and Boston perpetual remain high with some out-in-the-plains cities overperforming recently. The midwest fascinated me as well, because while there aren't any super hot cities, they are a lot of champions throughout history in the rust belt.

<div id="champ-map" class="chart chart-tall"></div>

Now to break down the data further. This is a chart of every city that has ever won a championship and the current points distribution across the five major sports. Keep in mind that a current year champion in a sport will get 1 full point, so you can easily pick out the current winners (Raleigh in hockey, New York in basketball).

I found it interesting that the only cities to have won in every sport are New York, Los Angeles, Chicago, DC, and now Miami - although Denver, Boston, Toronto, St. Louis, Philadelphia, and Dallas are quite close. It also tickles me that New York has such a high baseball score despite not having won a world series since the 2009 Yankees...

<div id="champ-index" class="chart chart-tall"></div>

Finally, I thought it would be interesting to see historically who has held the crown of Pro sports champion, so I ran the calculations for each year.

You can really see some sports eras in the data - the Yankees multi-decade chokehold on baseball, the 60's Boston Celtics, and the recent dominance of Los Angeles across a number of sports. Of course you would expect to see New York and Los Angeles on top most years but the occasional generational dynasty in a smaller city has made it to the top.

If your city was currently champion in every sport, you would of course have a minimum score of 5, but no city has ever achieved that. New York's `4.469` in 1955 is the peak anyone has accomplished, all the more impressive given that soccer and football weren't pro enough yet for my data.

In recent times, Los Angeles has seen a number of spikes with a peak during the Shaq-Kobe Laker era of `4.380` in 2002. Los Angeles has really done well across the board in the modern age, compared to New York's Bronx-Bombing to the top.

<div id="champ-history" class="chart chart-tall"></div>

<script>
// Data files are copies from github.com/tlee753/champion-heat-index (its README has the copy command).

// CHAMP MAP: hexagon per city on a US map, coloured by heat index.
chart('champ-map', async () => {
  const [usa, cities] = await Promise.all([
    fetch('usa-states.json').then(r => r.json()),
    loadCSV('champ-heat-map.csv'),  // columns: City, Score, 1 (lat), 0 (lon)
  ])
  echarts.registerMap('USA', usa, {
    Alaska: { left: -131, top: 25, width: 15 },  // tuck Alaska + Hawaii in as insets
    Hawaii: { left: -110, top: 28, width: 5 },
  })
  return {
    tooltip: { trigger: 'item' },
    visualMap: {
      min: 0, max: 3.5, calculable: true, orient: 'horizontal', left: 'center', bottom: 0,
      text: ['Hot', 'Cold'], seriesIndex: 0,
      inRange: { color: ['#5e4fa2', '#3288bd', '#66c2a5', '#abdda4', '#e6f598', '#fee08b', '#fdae61', '#f46d43', '#d53e4f', '#9e0142'] },
    },
    geo: {
      map: 'USA', roam: true, top: 24, bottom: 64,
      itemStyle: { areaColor: '#888', borderColor: '#fff', opacity: 0.5 },
      emphasis: { disabled: true }, tooltip: { show: false },
    },
    series: [{
      type: 'scatter',
      coordinateSystem: 'geo',
      symbol: 'path://M0,-1L0.866,-0.5L0.866,0.5L0,1L-0.866,0.5L-0.866,-0.5Z',  // hexagon
      symbolSize: 18,
      itemStyle: { borderColor: '#fff', borderWidth: 1 },
      // hottest last so they draw on top
      data: cities.sort((a, b) => a.Score - b.Score).map(c => ({ name: c.City, value: [c['0'], c['1'], c.Score] })),
      tooltip: { formatter: p => `${p.name}<br>${p.value[2].toFixed(3)}` },
    }],
  }
})

// CHAMP INDEX: each city's score, stacked by sport.
chart('champ-index', async () => {
  const rows = await loadCSV('champ-heat-index.csv')
  const sports = [['MLB', '#a855f7'], ['NFL', '#3b82f6'], ['NBA', '#22c55e'], ['MLS', '#f97316'], ['NHL', '#ef4444']]
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: v => v.toFixed(3) },
    legend: { top: 0 },
    grid: { left: 8, right: 8, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: rows.map(r => r.City), axisLabel: { rotate: 90, interval: 0 } },
    yAxis: { type: 'value', name: 'Score' },
    series: sports.map(([sport, color]) => ({
      name: sport, type: 'bar', stack: 'score', color,
      data: rows.map(r => r[sport]), emphasis: { focus: 'series' },
    })),
  }
})

// CHAMP HISTORY: the top city each year, one colour per dynasty.
chart('champ-history', async () => {
  const rows = await loadCSV('champ-heat-history.csv')
  const cities = [['Boston', '#ef4444'], ['New York', '#f97316'], ['Philadelphia', '#22c55e'],
                  ['Chicago', '#7dd4fc'], ['Los Angeles', '#3b82f6'], ['Montreal', '#a855f7']]
  const named = new Set(cities.map(([city]) => city))
  const groups = [...cities, ['Other', '#9ca3af']]
  const inGroup = (row, city) => city === 'Other' ? !named.has(row.City) : row.City === city
  return {
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      formatter: params => {
        const row = rows[params[0].dataIndex]
        return `${row.Year}<br><b>${row.City}</b>: ${row.Score.toFixed(3)}`
      },
    },
    legend: { top: 0 },
    grid: { left: 8, right: 8, top: 40, bottom: 48, containLabel: true },
    xAxis: { type: 'category', data: rows.map(r => r.Year) },
    yAxis: { type: 'value', name: 'Score' },
    dataZoom: [{ type: 'inside' }, { type: 'slider', height: 20, bottom: 8, showDataShadow: false, brushSelect: false }],
    series: groups.map(([city, color]) => ({
      name: city, type: 'bar', stack: 'year', color, barCategoryGap: '20%',
      data: rows.map(r => inGroup(r, city) ? r.Score : null),
    })),
  }
})
</script>

### Parsed Data
Should anyone care to spot check my data :) The winners, scores, and the script that crunches them all live on Github.

<div class="post-buttons">
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/champion-heat-index">Github</a>
<a class="btn-outline theme-primary btn-sm" href="https://github.com/tlee753/champion-heat-index/blob/main/data/winners.csv">Winners CSV</a>
</div>

<table id="champ-winners"></table>

<script>
// WINNERS: every champion by year, from the repo's input file.
loadCSV('winners.csv').then(rows => {
  const table = document.getElementById('champ-winners')
  const columns = Object.keys(rows[0])
  const head = table.createTHead().insertRow()
  columns.forEach(c => head.append(Object.assign(document.createElement('th'), { textContent: c })))
  const body = table.createTBody()
  rows.forEach(row => {
    const tr = body.insertRow()
    columns.forEach(c => { tr.insertCell().textContent = row[c] })
  })
})
</script>

### Sources
- MLB
  - Championship Inaugural Year: 1903
  - [Wikipedia World Series Champions](https://en.wikipedia.org/wiki/List_of_World_Series_champions)
- NFL
  - Championship Inaugural Year: 1967
  - [Wikipedia Super Bowl Champions](https://en.wikipedia.org/wiki/List_of_Super_Bowl_champions)
- NBA
  - Championship Inaugural Year: 1947
  - [Wikipedia NBA Champions](https://en.wikipedia.org/wiki/List_of_NBA_champions)
- MLS
  - Championship Inaugural Year: 1996
  - [Wikipedia MLS Cup Champions](https://en.wikipedia.org/wiki/MLS_Cup)
- NHL
  - Championship Inaugural Year: 1927
  - [Wikipedia Stanley CUp Champions](https://en.wikipedia.org/wiki/List_of_Stanley_Cup_champions)
