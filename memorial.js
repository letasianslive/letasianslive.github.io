// Wall of Names. Every name is a stone; the last stone stands for those without a name here.
// Opening a stone makes room for the person inside the wall, below that row.
// A mark is a line the visitor draws under the name. It stays in this browser.
const markKey = name => 'lal.memorial.' + name
const plainLine = 'M4 17Q120 8 296 11'
const marks = new Map()
let marksPersist = true
try {
  for (const person of people) {
    const saved = localStorage.getItem(markKey(person.name))
    if (saved) marks.set(person.name, saved[0] === 'M' ? saved : plainLine) // V23 stored "1"
  }
} catch { marksPersist = false }

const fold = value => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^\p{L}\p{N}]/gu, '')
let shown = [], opened, query = '', year = ''

const line = path => `<svg class="line" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg>`

function memorialPage() {
  const w = wallText[lang]
  return `<section class="wall"><div class="wall-head"><h2>${w[0]}</h2><p>${w[3]}</p>
  <div class="filters"><input id="lookup" type="search" autocomplete="off" placeholder="${w[1]}" aria-label="${w[1]}">
  <select id="year" aria-label="${w[2]}"><option value="">${w[2]}</option>${[...new Set(people.map(a => a.year))].map(y => `<option>${y}</option>`).join('')}</select></div></div>
  <ol id="names"></ol><p id="none" role="status"></p></section>
  <details class="scope"><summary>${w[10]}</summary><p>${w[11]}</p><p>${w[15]} · ${mail()}</p></details>`
}

function startMemorial() {
  const search = document.getElementById('lookup'), select = document.getElementById('year')
  search.value = query
  select.value = year
  search.oninput = () => { query = search.value; paintNames() }
  select.onchange = () => { year = select.value; paintNames() }
  paintNames()
}

function paintNames() {
  const w = wallText[lang], needle = fold(query), list = document.getElementById('names'), none = document.getElementById('none')
  shown = people.filter(a => (!year || String(a.year) === year) && fold([a.name, a.city, a.year, a.aliases].join(' ')).includes(needle))
  if (!shown.includes(opened)) opened = undefined
  list.innerHTML = shown.map(a => `<li id="person-${a.id}"><button type="button" class="name" aria-expanded="false" aria-controls="life-${a.id}">
    <span class="yr">${a.year}</span> <span class="who" translate="no">${a.name}${marks.has(a.name) ? line(marks.get(a.name)) : ''}</span></button></li>`).join('') +
    (shown.length === people.length ? `<li class="nameless"><p class="unlisted">${w[12]}</p></li>` : '')
  shown.forEach(a => row(a).querySelector('.name').onclick = () => opened === a ? closePerson(true) : openPerson(a))
  none.innerHTML = shown.length ? '' : `${w[4]} <button type="button" id="reset">${w[5]}</button>`
  if (!shown.length) none.querySelector('#reset').onclick = () => { query = year = ''; startMemorial(); document.getElementById('lookup').focus() }
  if (opened) { const a = opened; opened = undefined; openPerson(a, false) }
}
const row = a => document.getElementById('person-' + a.id)

function closePerson(focus) {
  if (!opened) return
  const li = row(opened)
  document.querySelector('.room').remove()
  li.classList.remove('open')
  li.querySelector('.name').setAttribute('aria-expanded', 'false')
  document.getElementById('names').classList.remove('quiet')
  if (focus) li.querySelector('.name').focus()
  opened = undefined
}

function openPerson(a, move = true) {
  closePerson()
  opened = a
  const w = wallText[lang], li = row(a), [source, url] = memorialSources[a.source]
  const life = document.createElement('article')
  life.className = 'life'
  life.id = 'life-' + a.id
  life.innerHTML = `<p class="where">${a.city}</p><p class="story">${a[lang]}</p>
    ${a.source === 'atlanta' ? `<p class="context">${w[13]}</p>` : ''}
    <p class="credit">${w[6]}: ${external(url, source)}</p>
    <div class="mark"><svg id="pad" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
    <button type="button" id="stamp"></button><small id="privacy"></small></div>
    <div class="tools"><button type="button" data-go="-1">← ${lang === 'zh' ? '上一位' : t[41]}</button><button type="button" data-go="1">${lang === 'zh' ? '下一位' : t[42]} →</button><button type="button" data-shut>${t[40]} ×</button></div>`
  const room = document.createElement('li')
  room.className = 'room'
  room.append(life)
  placeRoom(li, room)
  li.classList.add('open')
  li.querySelector('.name').setAttribute('aria-expanded', 'true')
  document.getElementById('names').classList.add('quiet')
  life.querySelectorAll('[data-go]').forEach(b => {
    b.disabled = shown.length < 2
    b.onclick = () => openPerson(shown[(shown.indexOf(opened) + +b.dataset.go + shown.length) % shown.length])
  })
  life.querySelector('[data-shut]').onclick = () => closePerson(true)
  li.onkeydown = room.onkeydown = e => { if (e.key === 'Escape' && opened === a) closePerson(true) }
  life.querySelector('#stamp').onclick = () => setMark(a, marks.has(a.name) ? null : plainLine)
  startPad(a, life.querySelector('#pad'))
  paintMark(a)
  if (move) {
    li.querySelector('.name').focus({ preventScroll: true })
    const fits = room.getBoundingClientRect().bottom - li.getBoundingClientRect().top < innerHeight
    ;(fits ? room : li).scrollIntoView({ block: fits ? 'nearest' : 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
}

// The room follows the last stone of the row, and its text starts under the opened stone.
function placeRoom(li, room) {
  room.remove()
  const last = [...li.parentNode.children].filter(stone => stone.offsetTop === li.offsetTop).at(-1)
  last.after(room)
  room.style.setProperty('--x', li.offsetLeft - li.parentNode.offsetLeft + 'px')
}
addEventListener('resize', () => {
  const room = document.querySelector('.room')
  if (room) placeRoom(row(opened), room)
})

function setMark(a, path) {
  if (path) marks.set(a.name, path); else marks.delete(a.name)
  try { if (path) localStorage.setItem(markKey(a.name), path); else localStorage.removeItem(markKey(a.name)) } catch { marksPersist = false }
  paintMark(a)
}

function paintMark(a) {
  const w = wallText[lang], li = row(a), has = marks.has(a.name)
  li.querySelector('.name .line')?.remove()
  if (has) li.querySelector('.who').insertAdjacentHTML('beforeend', line(marks.get(a.name)))
  document.querySelector('#pad path').setAttribute('d', has ? marks.get(a.name) : '')
  document.querySelector('.mark').classList.toggle('has', has)
  document.querySelector('#stamp').textContent = w[has ? 8 : 7]
  document.querySelector('#privacy').textContent = (has ? '' : ui[lang].line + (lang === 'zh' ? '。' : '. ')) + w[marksPersist ? 9 : 14]
}

// The stroke is recorded in a 300 × 24 space, so it fits a name of any length.
function startPad(a, pad) {
  let points
  const at = e => {
    const r = pad.getBoundingClientRect(), clamp = (v, max) => Math.round(Math.min(max, Math.max(0, v)) * 10) / 10
    return [clamp((e.clientX - r.left) / r.width * 300, 300), clamp((e.clientY - r.top) / r.height * 24, 24)]
  }
  const path = () => 'M' + points.map(p => p.join(' ')).join('L')
  pad.onpointerdown = e => { points = [at(e)]; pad.setPointerCapture(e.pointerId); e.preventDefault() }
  pad.onpointermove = e => {
    if (!points) return
    const p = at(e), last = points.at(-1)
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 1.5 || points.length > 200) return
    points.push(p)
    pad.firstElementChild.setAttribute('d', path())
  }
  pad.onpointerup = pad.onpointercancel = () => {
    if (points?.length > 2) setMark(a, path()); else paintMark(a)
    points = undefined
  }
}
