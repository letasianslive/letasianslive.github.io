// The Wall of Names as it stands in the HTML: every name with its story. memorial.js opens the stones.
function memorialPage() {
  const w = wallText[lang]
  const stone = a => {
    const [source, url] = memorialSources[a.source]
    return `<li id="person-${a.id}" data-name="${quote(a.name)}" data-year="${a.year}" data-find="${quote([a.name, a.city, a.year, a.aliases].join(' '))}"><button type="button" class="name" aria-expanded="false" aria-controls="life-${a.id}">
    <span class="yr">${a.year}</span> <span class="who" translate="no">${a.name}</span></button>
    <article class="life" id="life-${a.id}" hidden><p class="where">${a.city}</p><p class="story">${a[lang]}</p>
    ${a.source === 'atlanta' ? `<p class="context">${w[13]}</p>` : ''}<p class="credit">${w[6]}: ${external(url, source)}</p></article></li>`
  }
  const labels = { draw: w[7], undo: w[8], kept: w[9], lost: w[14], line: ui[lang].line + (lang === 'zh' ? '。' : '. '),
    prev: lang === 'zh' ? '上一位' : t[41], next: lang === 'zh' ? '下一位' : t[42], shut: t[40] }
  return `<section class="wall"><div class="wall-head"><h2>${w[0]}</h2><p>${w[3]}</p>
  <div class="filters"><input id="lookup" type="search" autocomplete="off" placeholder="${w[1]}" aria-label="${w[1]}">
  <select id="year" aria-label="${w[2]}"><option value="">${w[2]}</option>${[...new Set(people.map(a => a.year))].map(y => `<option>${y}</option>`).join('')}</select></div></div>
  <ol id="names">${people.map(stone).join('\n')}
  <li class="nameless"><p class="unlisted">${w[12]}</p></li></ol>
  <p id="none" role="status"><span hidden>${w[4]} <button type="button" id="reset">${w[5]}</button></span></p></section>
  <details class="scope"><summary>${w[10]}</summary><p>${w[11]}</p><p>${w[15]} · ${mail()}</p></details>
  <script type="application/json" id="wall-labels">${JSON.stringify(labels)}</script>`
}
