+++
title = "OS Battery Life"
date = 2020-02-13

[taxonomies]
categories = ["Tech"]

[extra]
charts = true
+++

I've seen plenty of people on the internet discussing battery life savings by operating system, but its always by instantaneous wattage or how the battery life "feels". Well, thats great an all but here in the real world, what matters is the time you can spend using the laptop until the battery gives out and you forget to save your presentation.

So anyways, I've been wanting to test this for awhile and finally got a blank laptop to upgrade for someone. In return for an ssd and windows install, I got a week to flash operating systems on the little bugger, charge it up, and run it into the ground.

### Testing Methodology

I decided to run two tests per operating system, one with it idling on the desktop until it dies and one rather glorious one where I load up ["10 hours of drinking water"](https://www.youtube.com/watch?v=-EZr-JdzeoI) on Youtube to see how much torture the OS can endure.

I kept everything as stock as possible for each OS, stock browsers (Edge on Windows, Firefox on Ubuntu/Arch), default wallpaper, connected to the same WiFi - only really changing the power settings such that the screen/system would stay on the whole time. I know there are things out there like `TLP` for Linux but I wanted to keep it simple. You can always go mad tuning things but this is just curiosity test to me to see if Linux or a lighter distro would show evidence of providing some extra juice.

**Test laptop:** Toshiba Portégé R705-P35

### Ugly Table

| OS | Idle | Youtube |
| ---- | ---- | ------- |
| Windows | 6:54:12 | 3:21:11 |
| Ubuntu | 7:20:29 | 2:54:55 |
| Arch + i3 | 7:15:19 | 3:19:16 |

### Beautiful Bar Graph
<div id="battery-chart" class="chart"></div>

<script>
chart('battery-chart', () => {
  // Same numbers as the table above (h:mm:ss until the battery died).
  const runs = [
    { os: 'Windows',   idle: '6:54:12', youtube: '3:21:11' },
    { os: 'Ubuntu',    idle: '7:20:29', youtube: '2:54:55' },
    { os: 'Arch + i3', idle: '7:15:19', youtube: '3:19:16' },
  ]
  const hours = t => t.split(':').reduce((acc, n) => acc * 60 + Number(n), 0) / 3600
  const hm = h => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` }
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: hm },
    legend: { top: 0 },
    grid: { left: 8, right: 24, bottom: 32, top: 40, containLabel: true },
    xAxis: { type: 'value', name: 'Hours', nameLocation: 'middle', nameGap: 28 },
    yAxis: { type: 'category', data: runs.map(r => r.os) },
    series: [
      { name: 'Idle', type: 'bar', data: runs.map(r => hours(r.idle)), itemStyle: { borderRadius: 6 } },
      { name: 'YouTube', type: 'bar', data: runs.map(r => hours(r.youtube)), itemStyle: { borderRadius: 6, color: '#ff0033' } }, // YouTube red
    ],
  }
})
</script>

### Conclusion
I have to admit, as scientific as I tried to be, there are still some variables at play. I controlled where the laptop sat relative to the WiFi, lowered the screen brightness all the way on every OS, and kept a reasonably similar temperature in the room, but without repeated trials and a device without mechanical parts (this one had a CPU fan), I really would only consider this a proof of concept (*shoutout Mythbusters*).

I thought for years that something super light like Arch + i3 windows manager would save battery life but alas it looks like the best thing to do is just lower your screen brightness, regardless of OS.
