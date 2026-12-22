// Routes, shared pieces and the inner pages. The home page is in home.js.
const languages = ['en', 'de', 'zh']
const mainPages = ['about', 'events', 'memorial', 'articles', 'resources', 'involved']
const eventPages = ['archive', 'rallies', 'demonstrations', 'roundtables', 'art']
const helpPages = ['volunteer', 'donate']
const instagram = 'https://www.instagram.com/pilipata.berlin/'

let lang = 'en', page = 'home', t = words.en, session, article, articleLang

// Words that V23 did not need.
const ui = {
  en: { menu: 'Menu', next: 'Next session', past: 'Past session', nav: 'Main', langs: 'Language', line: 'Draw a line under the name', type: 'Typefaces' },
  de: { menu: 'Menü', next: 'Nächste Gesprächsrunde', past: 'Vergangene Gesprächsrunde', nav: 'Hauptnavigation', langs: 'Sprache', line: 'Zieh eine Linie unter den Namen', type: 'Schriften' },
  zh: { menu: '菜单', next: '下一场', past: '已结束', nav: '主导航', langs: '语言', line: '在名字下画一道线', type: '字体' }
}
const mailLabels = {
  volunteer: { en: 'Email us to volunteer', de: 'Per E-Mail mitmachen', zh: '邮件报名' },
  donate: { en: 'Ask about donations', de: 'Fragen zu Spenden', zh: '邮件咨询捐款' }
}
const roundtableInvite = {
  en: 'To attend or co-host a roundtable in Berlin, or to ask about the venue and accessibility, email us.',
  de: 'Ihr möchtet in Berlin teilnehmen, eine Gesprächsrunde mitgestalten oder habt Fragen zum Ort oder zur Barrierefreiheit? Schreibt uns.',
  zh: '想在柏林参加或合办圆桌讨论，或了解场地和无障碍信息，欢迎来信。'
}
const petitionText = {
  en: ['Petition', 'We’re drafting a petition in Berlin. It’s not yet open for signatures. If you have suggestions or can help with legal questions, message PILIPATA on Instagram.'],
  de: ['Petition', 'Wir arbeiten an einer Petition in Berlin. Unterschreiben könnt ihr sie noch nicht. Wenn ihr Ideen habt oder uns bei rechtlichen Fragen unterstützen könnt, schreibt PILIPATA auf Instagram.'],
  zh: ['请愿', '我们正在起草柏林请愿书，尚未开放签名。如果你有建议，或愿意提供法律方面的协助，欢迎在 Instagram 私信 PILIPATA。']
}
const htmlLang = l => l === 'zh' ? 'zh-Hans' : l

// Chinese titles break between words, never inside one.
const segmenter = window.Intl?.Segmenter && new Intl.Segmenter('zh', { granularity: 'word' })
const phrase = (text, l = lang) => l !== 'zh' || !segmenter ? text :
  '<span class="ph">' + [...segmenter.segment(text)].map(s => s.segment).reduce((out, s) => out + (/^[\p{P}的]/u.test(s) || /[「（]$/.test(out) || !out ? '' : '<wbr>') + s, '') + '</span>'

/* Pieces */

const isCurrent = id => page === id || id === 'events' && eventPages.includes(page) || id === 'involved' && helpPages.includes(page)
const link = (id, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="#${lang}/${id}"${isCurrent(id) ? ' aria-current="page"' : ''}>${label}</a>`
// Drawn, because phones turn the arrow character into an emoji.
const arrow = '<svg class="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M2.6 1H9V7.4"/></svg>'
const external = (href, label, cls = 'out') => `<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${href}">${cls ? label.replace(/[^\s;<>]{0,8}$/, end => `<span class="end">${end}${arrow}</span>`) : label}</a>`
const mail = (label = mailbox, subject = '') => `<a class="mail" href="mailto:${mailbox}${subject ? '?subject=' + encodeURIComponent(subject) : ''}">${label}</a>`
const news = () => external(instagram, t[36] + ' · Instagram @pilipata.berlin')
const navLabels = () => { const b = t[0].split('|'), n = navText[lang]; return [b[0], b[1], n[1], b[2], b[4], n[0]] }
// Articles stays out of sight until the first one is published.
const navLinks = () => navLabels().map((label, i) => mainPages[i] === 'articles' && !articles.length ? '' : link(mainPages[i], label)).join(' ')
const languageLinks = () => `<div class="langs" role="group" aria-label="${ui[lang].langs}">` + languages.map((l, i) =>
  `<a lang="${htmlLang(l)}" href="#${l}/${page}${session ? '/' + session.date : article ? '/' + article.slug : ''}"${l === lang ? ' aria-current="true"' : ''}>${['EN', 'DE', '中文'][i]}</a>`).join('') + '</div>'

const demandList = l => demands[l].map(item => { const [title, text] = item.split('|'); return { title, text } })
// Open on wide screens; folded on a phone, so the roundtables stay within reach.
const demandFolds = () => '<div class="eight">' + demandList(lang).map(d => matchMedia('(min-width:761px)').matches ?
  `<section><h3>${phrase(d.title)}</h3><p>${d.text}</p></section>` : `<details><summary>${phrase(d.title)}</summary><p>${d.text}</p></details>`).join('') + '</div>'
const slogan = l => l === 'zh' ? '反对种族主义、<wbr>性别压迫<wbr>与国家暴力。' : words[l][1]

function intro() {
  const tag = '<span class="tag" lang="en">#StopAsianHate</span>', name = '<i lang="en">Let Asians Live</i>'
  if (lang === 'zh') return `${name} 是在柏林举办的系列活动，包括${link('rallies', '集会')}、${link('demonstrations', '游行')}、${link('roundtables', '社群圆桌讨论')}和${link('art', '集体艺术创作')}，旨在声援 ${tag} 运动。`
  if (lang === 'de') return `Mit der Berliner Veranstaltungsreihe ${name} unterstützen wir die Bewegung ${tag} durch ${link('rallies', 'Kundgebungen')}, ${link('demonstrations', 'Demonstrationen')}, ${link('roundtables', 'Gesprächsrunden in der Community')} und ${link('art', 'gemeinsame Kunstprojekte')}.`
  return `${name} is a Berlin-based series of ${link('rallies', 'rallies')}, ${link('demonstrations', 'demonstrations')}, ${link('roundtables', 'community roundtables')} and ${link('art', 'collective art projects')} in support of the ${tag} movement.`
}

// A roundtable counts as past once its day in Berlin is over.
const berlinToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date())
const nextRound = roundtables.find(r => r.date >= berlinToday)
const shortDate = date => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(date))
const longDate = date => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(date))
// The hand-drawn line always means the same thing: this one, now.
const underline = '<svg class="under" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 8Q50 2 118 3Q70 4 34 9"/></svg>'
const roundLink = r => `<a href="#${lang}/roundtables/${r.date}"${session === r ? ' aria-current="date"' : ''}><time datetime="${r.date}">${shortDate(r.date)}${r === nextRound ? underline : ''}</time> <span class="topic">${phrase(r[lang])}</span></a>`
const programme = () => `<ol class="programme">` + roundtables.map((r, i) => {
  const state = r === nextRound ? 'next' : r.date < berlinToday ? 'past' : ''
  return `<li style="--i:${i}"${state ? ` class="${state}"` : ''}>${state ? `<span class="sr">${ui[lang][state]}: </span>` : ''}${roundLink(r)}</li>`
}).join('') + '</ol>'

/* Inner pages */

const part = (title, html, side = '') => `<section class="part"><header><h2>${title}</h2>${side}</header><div class="text">${html}</div></section>`
const para = text => `<p>${text}</p>`

const prints = [
  ['poster', () => t[23]], ['preview-en-1', () => t[24] + ' · EN 01'], ['preview-en-2', () => t[24] + ' · EN 02'],
  ['preview-de-1', () => t[24] + ' · DE 01'], ['preview-de-2', () => t[24] + ' · DE 02'], ['meeting-dec10', () => extra[lang][8]]
]
const gallery = ids => '<div class="gallery">' + ids.map(i => `<button type="button" data-print="${i}"><img loading="lazy" src="assets/${prints[i][0]}.webp" alt=""><span>${prints[i][1]()}</span></button>`).join('') + '</div>'
const viewer = () => `<dialog id="viewer" aria-labelledby="caption"><div class="tools"><button type="button" data-step="-1">← ${t[41]}</button><button type="button" data-step="1">${t[42]} →</button><button type="button" data-close>${t[40]} ×</button></div><img alt=""><p id="caption"></p></dialog>`

const marchPart = () => part(bulletin[lang][0], para(t[15]) + para(link('involved', t[5])) + para(news()),
  `${link('demonstrations', marchDate(), 'hand')}<p class="when">${bulletin[lang][1]}</p>`)
const rallyPart = () => part(t[20], para(t[21]) + gallery([0, 1, 2, 3, 4]), `<p class="when">${t[19]}</p>`)
const meetingPart = () => part(labels[lang][2], para(extra[lang][1]) + gallery([5]), `<p class="when">${extra[lang][0]}</p>`)

function behindPart() {
  const [title, text, rest] = behind[lang]
  return part(title, para(text.replace('PILIPATA', external(instagram, 'PILIPATA', ''))) + '<ul class="partners">' + partners.map(p =>
    `<li><span class="partner" translate="no">${p.url ? external(p.url, p.name, '') : p.name}</span>${p[lang] ? `<span>${p[lang]}</span>` : ''}</li>`).join('') + `</ul>` + para(rest))
}

const views = {
  about: () => part('Let Asians Live', para(intro()) + para(t[12])) + behindPart() +
    part({ en: 'What we mean by <i>live</i>', de: 'Was <i>leben</i> für uns heißt', zh: '我们如何理解 <i lang="en">live</i>' }[lang],
      '<dl class="live">' + meaning[lang].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('') + '</dl>' + para(link('demands', t[44]))) +
    part(t[13], para(t[14]) + para(mail())),
  events: () => `<h2 class="era">${labels[lang][0]}</h2>` + marchPart() +
    part(t[17], programme() + para(link('roundtables', bulletin[lang][3])), `<p class="when">${t[16]}</p>`) +
    part(artText[lang][0], para(link('art', artText[lang][1]))) +
    `<h2 class="era">${labels[lang][1]}</h2>` + rallyPart() + meetingPart() + viewer(),
  archive: () => rallyPart() + meetingPart() + viewer(),
  rallies: () => rallyPart() + para(link('events', t[9])) + viewer(),
  demonstrations: () => part(slogan(lang), para(t[15]) + para(link('involved', t[5])) + para(news())) +
    part(link('demands', t[6]), `<div class="claims">${demandFolds()}</div>`, `<p class="when">${t[7]}</p>`) + para(link('events', t[9])),
  roundtables: () => {
    const subject = session ? [t[17], session.date, session[lang]].join(' · ') : t[17]
    return part(session ? link('roundtables', t[17]) : t[16], para(roundtableInvite[lang]) + para(mail(mailbox, subject))) +
      programme() + para(link('events', t[9]))
  },
  art: () => part(artText[lang][1], para(artText[lang][2]) + para(mail()) + para(link('archive', t[22]))),
  articles: () => articlePage(),
  resources: () => part(t[31], para(external('https://www.gemi-berlin.de/aktuelle-projekte-1/vielfalt-im-dialog-mit-ebav/meldestelle-aar/', t[32] + ' · AAR')) + para(external('https://www.antidiskriminierungsstelle.de/', t[33]))) +
    part(t[34], para(external('https://www.korientation.de/', t[35] + ' · korientation')) + para(link('archive', t[22]))),
  involved: () => part(link('volunteer', navText[lang][2]), para(t[38]) + para(mail(mailLabels.volunteer[lang]))) +
    part(link('donate', navText[lang][3]), para(t[30]) + para(mail(mailLabels.donate[lang]))),
  volunteer: () => part(t[37], para(t[38]) + para(mail())) + part(t[13], para(t[14]) + para(link('events', t[9]))),
  donate: () => part(t[29], para(t[30]) + para(mail())),
  demands: () => `<ol class="demands-full">` + demandList(lang).map(d => `<li><h2>${phrase(d.title)}</h2><p>${d.text}</p></li>`).join('') + '</ol>',
  memorial: () => memorialPage()
}
const pageTitle = () => ({
  rallies: t[47], demonstrations: t[43], donate: navText[lang][3], volunteer: navText[lang][2],
  roundtables: t[17], art: artText[lang][0], archive: labels[lang][1], demands: t[6]
})[page] || navLabels()[mainPages.indexOf(page)]

/* Frame */

// The yellow band of every inner page. A session's own question is its title.
const band = () => `<div class="band${session ? ' question' : ''}"><h1 class="title">${session ? session[lang].split(/(?<=[:：])\s*/).map(s => phrase(s)).join('<br>') : pageTitle()}</h1>` +
  (session ? `<p class="when">${longDate(session.date)}</p>` : page === 'demonstrations' ? `<div class="hand">${marchDate()}<p>${bulletin[lang][1]}</p></div>` :
    page === 'demands' ? `<p class="when">${t[7]}</p>` : '') + '</div>'

const masthead = () => `<header class="bar">${link('home', wordmark(), 'home')}
  <nav aria-label="${ui[lang].nav}">${navLinks()}</nav>${languageLinks()}</header>`
const typefaces = '<a href="https://typotheque.genderfluid.space/" target="_blank" rel="noopener noreferrer">BBB Baskervvol</a> (Bye Bye Binary, ANRT, Khải Nguyễn), Karrik, Sofia Sans, Noto'
const colophon = () => `<footer><p>${link('home', 'Let Asians Live · Berlin')}</p><p>${mail()}</p>
  <p class="type">${ui[lang].type}: ${typefaces}</p></footer>`

function render() {
  const [l, id, detail, version] = location.hash.slice(1).split('/')
  const before = { lang, page, article }
  lang = languages.includes(l) ? l : 'en'
  page = id && Object.hasOwn(views, id) && (id !== 'articles' || articles.length) ? id : 'home'
  t = words[lang]
  session = page === 'roundtables' ? roundtables.find(r => r.date === detail) : undefined
  article = page === 'articles' ? articles.find(a => a.slug === detail) : undefined
  articleLang = version
  document.documentElement.lang = htmlLang(lang)
  document.body.dataset.page = article ? 'article' : page
  document.title = 'Let Asians Live · ' + (session ? session[lang] : article ? article.texts[textFor(article, articleLang)].title : page === 'home' ? t[2] : pageTitle())
  document.getElementById('app').innerHTML = page === 'home' ? home() :
    masthead() + (article ? `<main>${articlePage()}</main>` : `<main class="inner">${band()}<div class="stack">${views[page]()}</div></main>`) + colophon()
  if (page === 'home') startHome()
  if (page === 'memorial') startMemorial()
  if (page === 'articles') startArticle()
  if (document.getElementById('viewer')) startViewer()
  // Changing the language keeps the reader's place.
  if (before.page !== page || before.article !== article || before.lang === lang) scrollTo(0, 0)
}

function startViewer() {
  const box = document.getElementById('viewer'), buttons = [...document.querySelectorAll('[data-print]')]
  let at = 0
  const show = i => {
    at = (i + buttons.length) % buttons.length
    const id = +buttons[at].dataset.print, [file, name] = prints[id]
    const label = name() + ' · ' + (id === 5 ? extra[lang][0] : t[19])
    box.querySelector('img').src = `assets/${file}.webp`
    box.querySelector('img').alt = name()
    box.querySelector('#caption').textContent = label
    if (!box.open) box.showModal()
    box.scrollTop = 0
  }
  buttons.forEach((b, i) => b.onclick = () => show(i))
  box.querySelectorAll('[data-step]').forEach(b => { b.hidden = buttons.length < 2; b.onclick = () => show(at + +b.dataset.step) })
  box.querySelector('[data-close]').onclick = () => box.close()
  box.onkeydown = e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1) }
  box.onclick = e => { if (e.target === box) box.close() }
}
