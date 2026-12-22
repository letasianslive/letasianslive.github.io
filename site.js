// What runs in the browser on every page. The pages are complete without it.

// Changing the language keeps the reader's place.
const pageKey = location.pathname.replace(/^\/(en|de|zh)(?=\/)/, '')
let place
try {
  place = JSON.parse(sessionStorage.getItem('lal.place'))
  sessionStorage.removeItem('lal.place')
  if (place?.page !== pageKey) place = undefined
} catch {}
document.querySelectorAll('.langs a').forEach(a => a.addEventListener('click', () => {
  try { sessionStorage.setItem('lal.place', JSON.stringify({ page: pageKey, y: scrollY, wall: window.wallState?.() })) } catch {}
}))
addEventListener('DOMContentLoaded', () => { if (place) scrollTo(0, place.y) })

const menu = document.querySelector('.menu button')
if (menu) menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')

// A roundtable counts as past once its day in Berlin is over.
// The hand-drawn line always means the same thing: this one, now.
const underline = '<svg class="under" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 8Q50 2 118 3Q70 4 34 9"/></svg>'
const berlinToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date())
document.querySelectorAll('.programme').forEach(list => {
  let next
  for (const li of list.children) {
    const time = li.querySelector('time'), state = time.dateTime < berlinToday ? 'past' : next ? '' : 'next'
    if (!state) continue
    if (state === 'next') { next = li; time.insertAdjacentHTML('beforeend', underline) }
    li.classList.add(state)
    li.insertAdjacentHTML('afterbegin', `<span class="sr">${list.dataset[state]}: </span>`)
  }
})

const box = document.getElementById('viewer')
if (box) {
  const prints = [...document.querySelectorAll('[data-print]')]
  let at = 0
  const show = i => {
    at = (i + prints.length) % prints.length
    const img = box.querySelector('img')
    img.src = prints[at].href
    img.alt = prints[at].textContent
    box.querySelector('#caption').textContent = prints[at].dataset.print
    if (!box.open) box.showModal()
    box.scrollTop = 0
  }
  prints.forEach((a, i) => a.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); show(i) })
  box.querySelectorAll('[data-step]').forEach(b => { b.hidden = prints.length < 2; b.onclick = () => show(at + +b.dataset.step) })
  box.querySelector('[data-close]').onclick = () => box.close()
  box.onkeydown = e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1) }
  box.onclick = e => { if (e.target === box) box.close() }
}
