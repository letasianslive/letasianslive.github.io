// Wall of Names. Every name is a stone; the last stone stands for those without a name here.
// Opening a stone makes room for the person inside the wall, below that row.
// A mark is a line the visitor draws under the name. It stays in this browser.
const markKey = name => 'lal.memorial.' + name
const plainLine = 'M4 17Q120 8 296 11'
const w = JSON.parse(document.getElementById('wall-labels').textContent)
const list = document.getElementById('names'), search = document.getElementById('lookup'), select = document.getElementById('year')
const stones = [...list.querySelectorAll('[data-name]')]
const marks = new Map()
let marksPersist = true
try {
  for (const { dataset: { name } } of stones) {
    const saved = localStorage.getItem(markKey(name))
    if (saved) marks.set(name, saved[0] === 'M' ? saved : plainLine) // V23 stored "1"
  }
} catch { marksPersist = false }

const fold = value => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^\p{L}\p{N}]/gu, '')
let shown = stones, opened

const line = path => `<svg class="line" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg>`

function filter() {
  const needle = fold(search.value)
  shown = stones.filter(li => (!select.value || li.dataset.year === select.value) && fold(li.dataset.find).includes(needle))
  if (opened && !shown.includes(opened)) closePerson()
  stones.forEach(li => li.hidden = !shown.includes(li))
  list.querySelector('.nameless').hidden = shown.length < stones.length
  document.querySelector('#none span').hidden = shown.length > 0
  replaceRoom()
}

function closePerson(focus) {
  if (!opened) return
  const li = opened, life = document.querySelector('.room .life')
  life.querySelectorAll('.mark,.tools').forEach(e => e.remove())
  life.hidden = true
  li.append(life)
  document.querySelector('.room').remove()
  li.classList.remove('open')
  li.querySelector('.name').setAttribute('aria-expanded', 'false')
  list.classList.remove('quiet')
  if (focus) li.querySelector('.name').focus()
  opened = undefined
}

function openPerson(li, move = true) {
  closePerson()
  opened = li
  const life = li.querySelector('.life'), room = document.createElement('li')
  life.insertAdjacentHTML('beforeend', `<div class="mark"><svg id="pad" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
    <button type="button" id="stamp"></button><small id="privacy"></small></div>
    <div class="tools"><button type="button" data-go="-1">← ${w.prev}</button><button type="button" data-go="1">${w.next} →</button><button type="button" data-shut>${w.shut} ×</button></div>`)
  life.hidden = false
  room.className = 'room'
  room.append(life)
  placeRoom(li, room)
  li.classList.add('open')
  li.querySelector('.name').setAttribute('aria-expanded', 'true')
  list.classList.add('quiet')
  life.querySelectorAll('[data-go]').forEach(b => {
    b.disabled = shown.length < 2
    b.onclick = () => openPerson(shown[(shown.indexOf(opened) + +b.dataset.go + shown.length) % shown.length])
  })
  life.querySelector('[data-shut]').onclick = () => closePerson(true)
  li.onkeydown = room.onkeydown = e => { if (e.key === 'Escape' && opened === li) closePerson(true) }
  const name = li.dataset.name
  life.querySelector('#stamp').onclick = () => setMark(li, marks.has(name) ? null : plainLine)
  startPad(li, life.querySelector('#pad'))
  paintMark(li)
  if (move) {
    li.querySelector('.name').focus({ preventScroll: true })
    const fits = room.getBoundingClientRect().bottom - li.getBoundingClientRect().top < innerHeight
    ;(fits ? room : li).scrollIntoView({ block: fits ? 'nearest' : 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
}

// The room follows the last stone of the row, and its text starts under the opened stone.
function placeRoom(li, room) {
  room.remove()
  const last = [...li.parentNode.children].filter(stone => !stone.hidden && stone.offsetTop === li.offsetTop).at(-1)
  last.after(room)
  room.style.setProperty('--x', li.offsetLeft - li.parentNode.offsetLeft + 'px')
}
function replaceRoom() {
  const room = document.querySelector('.room')
  if (room) placeRoom(opened, room)
}
addEventListener('resize', replaceRoom)

function setMark(li, path) {
  const { name } = li.dataset
  if (path) marks.set(name, path); else marks.delete(name)
  try { if (path) localStorage.setItem(markKey(name), path); else localStorage.removeItem(markKey(name)) } catch { marksPersist = false }
  paintMark(li)
}

function paintName(li) {
  li.querySelector('.name .line')?.remove()
  if (marks.has(li.dataset.name)) li.querySelector('.who').insertAdjacentHTML('beforeend', line(marks.get(li.dataset.name)))
}

function paintMark(li) {
  const path = marks.get(li.dataset.name)
  paintName(li)
  document.querySelector('#pad path').setAttribute('d', path || '')
  document.querySelector('.mark').classList.toggle('has', !!path)
  document.querySelector('#stamp').textContent = path ? w.undo : w.draw
  document.querySelector('#privacy').textContent = (path ? '' : w.line) + (marksPersist ? w.kept : w.lost)
}

// The stroke is recorded in a 300 × 24 space, so it fits a name of any length.
function startPad(li, pad) {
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
    if (points?.length > 2) setMark(li, path()); else paintMark(li)
    points = undefined
  }
}

stones.forEach(li => {
  paintName(li)
  li.querySelector('.name').onclick = () => opened === li ? closePerson(true) : openPerson(li)
})
search.oninput = select.onchange = filter
document.getElementById('reset').onclick = () => { search.value = select.value = ''; filter(); search.focus() }

// site.js carries the search and the opened person over to the other language.
window.wallState = () => ({ find: search.value, year: select.value, open: opened?.id })
if (place?.wall) { search.value = place.wall.find; select.value = place.wall.year }
filter()
if (place?.wall?.open) openPerson(document.getElementById(place.wall.open), false)
