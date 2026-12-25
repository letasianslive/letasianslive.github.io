// Templates: shared pieces and the inner pages. tools/build-site.mjs turns them into one HTML file
// per page and language. Visitors do not load this file; what runs in the browser is site.js and memorial.js.
const languages = ['en', 'de', 'zh']
const mainPages = ['about', 'events', 'memorial', 'articles', 'resources', 'involved']
const eventPages = ['archive', 'rallies', 'demonstrations', 'roundtables', 'art']
const helpPages = ['volunteer', 'donate']
const instagram = 'https://www.instagram.com/pilipata.berlin/'

let lang = 'en', page = 'home', t = words.en, session, article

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
// The English front page is the address people know: the bare domain.
const path = (l, id = 'home', detail) => id === 'home' ? (l === 'en' ? '/' : `/${l}/`) : `/${l}/${id}/${detail ? detail + '/' : ''}`
const htmlLang = l => l === 'zh' ? 'zh-Hans' : l

// Chinese titles break between words, never inside one.
const segmenter = new Intl.Segmenter('zh', { granularity: 'word' })
// Words the segmenter does not know and would split.
const whole = [['管<wbr>控', '管控'], ['规<wbr>训', '规训'], ['再<wbr>生产', '再生产']]
const phrase = (text, l = lang) => l !== 'zh' ? text :
  '<span class="ph">' + whole.reduce((out, [a, b]) => out.replace(a, b), [...segmenter.segment(text)].map(s => s.segment).reduce((out, s) => out + (/^[\p{P}的]/u.test(s) || /[「（]$/.test(out) || !out ? '' : '<wbr>') + s, '')) + '</span>'

/* Pieces */

const isCurrent = id => page === id || id === 'events' && eventPages.includes(page) || id === 'involved' && helpPages.includes(page)
const link = (id, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${path(lang, id)}"${isCurrent(id) ? ' aria-current="page"' : ''}>${label}</a>`
// Drawn, because phones turn the arrow character into an emoji.
const arrow = '<svg class="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M2.6 1H9V7.4"/></svg>'
const external = (href, label, cls = 'out') => `<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${href}">${cls ? label.replace(/[^\s;<>]{0,8}$/, end => `<span class="end">${end}${arrow}</span>`) : label}</a>`
const mail = (label = mailbox, subject = '') => `<a class="mail" href="mailto:${mailbox}${subject ? '?subject=' + encodeURIComponent(subject) : ''}">${label}</a>`
const news = () => external(instagram, t[36] + ' · Instagram @pilipata.berlin')
const navLabels = () => { const b = t[0].split('|'), n = navText[lang]; return [b[0], b[1], n[1], b[2], b[4], n[0]] }
// Articles stays out of sight until the first one is published.
const navLinks = () => navLabels().map((label, i) => mainPages[i] === 'articles' && !articles.length ? '' : link(mainPages[i], label)).join(' ')
const languageLinks = () => `<div class="langs" role="group" aria-label="${ui[lang].langs}">` + languages.map((l, i) =>
  `<a lang="${htmlLang(l)}" href="${path(l, page, session?.date || article?.slug)}"${l === lang ? ' aria-current="true"' : ''}>${['EN', 'DE', '中文'][i]}</a>`).join('') + '</div>'

const demandList = l => demands[l].map(item => { const [title, text] = item.split('|'); return { title, text } })
// Open on wide screens; folded on a phone, so the roundtables stay within reach. Folding happens before the first paint.
const fold = `<script>matchMedia('(min-width:761px)').matches||document.querySelectorAll('.eight section').forEach(s=>{const d=document.createElement('details'),m=document.createElement('summary');m.append(...s.firstChild.childNodes);d.append(m,s.lastChild);s.replaceWith(d)})</script>`
const demandFolds = () => '<div class="eight">' + demandList(lang).map(d => `<section><h3>${phrase(d.title)}</h3><p>${d.text}</p></section>`).join('') + '</div>' + fold
const slogan = l => l === 'zh' ? '反对种族主义、<wbr>性别压迫<wbr>与国家暴力。' : words[l][1]

function intro() {
  const tag = '<span class="tag" lang="en">#StopAsianHate</span>', name = '<i lang="en">Let Asians Live</i>'
  if (lang === 'zh') return `${name} 是在柏林举办的系列活动，包括${link('rallies', '集会')}、${link('demonstrations', '游行')}、${link('roundtables', '社群圆桌讨论')}和${link('art', '集体艺术创作')}，旨在声援 ${tag} 运动。`
  if (lang === 'de') return `Mit der Berliner Veranstaltungsreihe ${name} unterstützen wir die Bewegung ${tag} durch ${link('rallies', 'Kundgebungen')}, ${link('demonstrations', 'Demonstrationen')}, ${link('roundtables', 'Gesprächsrunden in der Community')} und ${link('art', 'gemeinsame Kunstprojekte')}.`
  return `${name} is a Berlin-based series of ${link('rallies', 'rallies')}, ${link('demonstrations', 'demonstrations')}, ${link('roundtables', 'community roundtables')} and ${link('art', 'collective art projects')} in support of the ${tag} movement.`
}

const shortDate = date => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(date))
const longDate = date => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(date))
const roundLink = r => `<a href="${path(lang, 'roundtables', r.date)}"${session === r ? ' aria-current="date"' : ''}><time datetime="${r.date}">${shortDate(r.date)}</time> <span class="topic">${phrase(r[lang])}</span></a>`
// site.js marks the next and the past sessions, because the date changes after the page is built.
const programme = () => `<ol class="programme" data-next="${ui[lang].next}" data-past="${ui[lang].past}">` + roundtables.map((r, i) => `<li style="--i:${i}">${roundLink(r)}</li>`).join('') + '</ol>'

/* Inner pages */

const part = (title, html, side = '') => `<section class="part"><header><h2>${title}</h2>${side}</header><div class="text">${html}</div></section>`
const para = text => `<p>${text}</p>`

const prints = [
  ['poster', () => t[23]], ['preview-en-1', () => t[24] + ' · EN 01'], ['preview-en-2', () => t[24] + ' · EN 02'],
  ['preview-de-1', () => t[24] + ' · DE 01'], ['preview-de-2', () => t[24] + ' · DE 02'], ['meeting-dec10', () => extra[lang][8]]
]
const gallery = ids => '<div class="gallery">' + ids.map(i => { const [file, name] = prints[i]; return `<a href="/assets/${file}.webp" data-print="${name()} · ${i === 5 ? extra[lang][0] : t[19]}"><img loading="lazy" src="/assets/${file}.webp" alt=""><span>${name()}</span></a>` }).join('') + '</div>'
const viewer = () => `<dialog id="viewer" aria-labelledby="caption"><div class="tools"><button type="button" data-step="-1">← ${t[41]}</button><button type="button" data-step="1">${t[42]} →</button><button type="button" data-close>${t[40]} ×</button></div><img alt=""><p id="caption"></p></dialog>`

const marchPart = () => part(bulletin[lang][0], para(t[15]) + para(link('involved', t[5])) + para(news()),
  `${link('demonstrations', marchDate(), 'hand')}<p class="when">${bulletin[lang][1]}</p>`)
const rallyPart = () => part(t[20], para(t[21]) + gallery([0, 1, 2, 3, 4]), `<p class="when">${t[19]}</p>`)
const meetingPart = () => part(labels[lang][2], para(extra[lang][1]) + gallery([5]), `<p class="when">${extra[lang][0]}</p>`)

function behindPart() {
  const [title, text] = behind[lang]
  return part(title, para(text.replace('PILIPATA', external(instagram, 'PILIPATA', ''))))
}

const wordParts = () => part({ en: 'The name', de: 'Der Name', zh: '关于名字' }[lang],
  '<dl class="live">' + [['Let', whyLet], ['Asians', whyAsian]].map(([word, text]) => `<dt><i lang="en">${word}</i></dt><dd>${text[lang].slice(1).map(para).join('')}</dd>`).join('') + '</dl>')

const views = {
  about: () => part('Let Asians Live', para(intro()) + para(t[12])) + behindPart() + wordParts() +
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
  resources: () => resourcesPage(),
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

// The green band of every inner page. A session's own question is its title.
const band = () => `<div class="band${session ? ' question' : ''}"><h1 class="title">${session ? session[lang].split(/(?<=[:：])\s*/).map(s => phrase(s)).join('<br>') : pageTitle()}</h1>` +
  (session ? `<p class="when">${longDate(session.date)}</p>` : page === 'demonstrations' ? `<div class="hand">${marchDate()}<p>${bulletin[lang][1]}</p></div>` :
    page === 'demands' ? `<p class="when">${t[7]}</p>` : '') + '</div>'

const masthead = () => `<header class="bar">${link('home', wordmark(), 'home')}
  <nav aria-label="${ui[lang].nav}">${navLinks()}</nav>${languageLinks()}</header>`
const typefaces = '<a href="https://typotheque.genderfluid.space/" target="_blank" rel="noopener noreferrer">BBB Baskervvol</a> (Bye Bye Binary, ANRT, Khải Nguyễn), Archivo, Sofia Sans, Noto'
const colophon = () => `<footer><p>${link('home', 'Let Asians Live · Berlin')}</p><p>${mail()}</p>
  <p class="type">${ui[lang].type}: ${typefaces}</p></footer>`

/* The whole document */

const site = 'https://letasianslive.github.io'
const plain = html => html.replace(/<(script|h\d)[\s\S]*?<\/\1>|<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const quote = text => text.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;')
// Search results and shared links show this text. It always repeats something the page itself says.
const summary = () => plain(session ? `${longDate(session.date)}${lang === 'zh' ? '。' : '. '}${roundtableInvite[lang]}` :
  article ? article.texts[textFor(article)].lead.slice(0, 200) :
  ({ home: intro, about: () => t[12], events: () => t[18], archive: () => t[21], rallies: () => t[21], demonstrations: () => `${t[43]} · ${t[3]} · ${bulletin[lang][1]}${lang === 'zh' ? '。' : '. '}${t[15]}`,
    roundtables: () => t[18], art: () => artText[lang][2], resources: () => support.lead[lang], involved: () => t[38], volunteer: () => t[38],
    donate: () => t[30], demands: () => demandList(lang).map(d => d.title).join(' · '), memorial: () => wallText[lang][3], articles: () => navLabels()[3] })[page]())

// Links that were shared before the pages had addresses of their own: #zh/roundtables/2027-01-23
const oldLinks = () => `<script>(m=>{if(m){const p=${JSON.stringify(pages())};let a=m[2]&&m[2]!=='home'?m[2].replace(/\\/$/,'')+'/':'';if(!p.includes(a))a=p.includes(a.split('/')[0]+'/')?a.split('/')[0]+'/':'';location.replace(m[1]==='en'&&!a?'/':'/'+m[1]+'/'+a)}})(location.hash.match(/^#(en|de|zh)(?:\\/(.*))?$/))</script>`

// Every page of one language, as the part of the address after the language.
const pages = () => Object.keys(views).filter(id => id !== 'articles' || articles.length).flatMap(id =>
  [id + '/', ...(id === 'roundtables' ? roundtables.map(r => `${id}/${r.date}/`) : id === 'articles' ? articles.map(a => `${id}/${a.slug}/`) : [])])

function setPage(l, id = 'home', detail) {
  lang = l
  page = id
  t = words[l]
  session = id === 'roundtables' ? roundtables.find(r => r.date === detail) : undefined
  article = id === 'articles' ? articles.find(a => a.slug === detail) : undefined
}

function frame(body, { title, head = '', name = page }) {
  return `<!doctype html>
<html lang="${htmlLang(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${quote(title)}</title>
${head}<link rel="icon" href="/assets/icon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="stylesheet" href="/base.css">
<link rel="stylesheet" href="/home.css">
<noscript><style>.menu button,.filters{display:none!important}.menu nav{display:flex!important}.life[hidden]{display:block!important;margin:0;padding:0 var(--edge) 1em}</style></noscript>
<script src="/site.js" defer></script>
${page === 'memorial' ? '<script src="/memorial.js" defer></script>\n' : ''}</head>
<body data-page="${name}">
${body}
</body>
</html>
`
}

function documentFor(l, id, detail) {
  setPage(l, id, detail)
  const title = 'Let Asians Live · ' + (session ? session[lang] : article ? article.texts[textFor(article)].title : page === 'home' ? t[2] : pageTitle())
  const here = k => site + path(k, page, detail), about = quote(summary())
  const head = `<meta name="description" content="${about}">
<link rel="canonical" href="${here(lang)}">
${languages.map(k => `<link rel="alternate" hreflang="${htmlLang(k)}" href="${here(k)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${here('en')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Let Asians Live">
<meta property="og:title" content="${quote(title)}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${here(lang)}">
<meta property="og:image" content="${site}/assets/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${quote(crowdAlt[lang])}">
<meta name="twitter:card" content="summary_large_image">
${page === 'home' && lang === 'en' ? oldLinks() + '\n' : ''}`
  return frame(page === 'home' ? home() :
    masthead() + (article ? `<main>${articlePage()}</main>` : `<main class="inner">${band()}<div class="stack">${views[page]()}</div></main>`) + colophon(),
  { title, head, name: article ? 'article' : page })
}

// GitHub Pages shows this for an address that does not exist.
function missingPage() {
  setPage('en', 'missing')
  const lines = [['en', 'This page does not exist.', 'Home'], ['de', 'Diese Seite gibt es nicht.', 'Startseite'], ['zh', '这个页面不存在。', '首页']]
  return frame(masthead().replace(/\/missing\//g, '/') + `<main class="inner"><div class="band"><h1 class="title">404</h1></div><div class="stack">` +
    lines.map(([l, text, go]) => `<p lang="${htmlLang(l)}">${text} <a href="${path(l)}">${go}</a></p>`).join('') + '</div></main>' + colophon(),
  { title: 'Let Asians Live · 404', head: '<meta name="robots" content="noindex">\n' })
}
