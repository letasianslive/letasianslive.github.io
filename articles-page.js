// articles.js holds the texts. A text missing in one language is shown in another, and says so.
const languageNames = { en: 'English', de: 'Deutsch', zh: '中文' }
const textFor = (a, want) => a.texts[want] ? want : a.texts[lang] ? lang : languages.find(l => a.texts[l])
const articleDate = date => date && `<time datetime="${date}">${new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { year: 'numeric', month: 'long', ...(date.length > 7 && { day: 'numeric' }), timeZone: 'UTC' }).format(new Date(date))}</time>`
const articleHref = (a, l) => `#${lang}/articles/${a.slug}${l && l !== lang ? '/' + l : ''}`

const articleList = full => `<ol class="${full ? 'contents' : 'titles'}">` + articles.map(a => {
  const l = textFor(a), x = a.texts[l], note = l === lang ? '' : `<span lang="${htmlLang(l)}">${languageNames[l]}</span>`
  const small = [articleDate(a.date), note].filter(Boolean).join(' · ')
  return `<li><a href="${articleHref(a)}"><span class="name" lang="${htmlLang(l)}">${phrase(x.title, l)}</span></a>${small ? `<p class="when">${small}</p>` : ''}${full ? `<p class="lead" lang="${htmlLang(l)}">${x.lead.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>` : ''}</li>`
}).join('') + '</ol>'

function articlePage() {
  if (!article) return articleList(true)
  const l = textFor(article, articleLang), x = article.texts[l], at = articles.indexOf(article), next = articles[(at + 1) % articles.length]
  const others = languages.filter(k => article.texts[k])
  return `<article class="reading ${x.kind}"><header><p class="up">${link('articles', '← ' + navLabels()[3])}</p>
    ${[articleDate(article.date), x.by].filter(Boolean).map(s => `<p class="when">${s}</p>`).join('')}
    ${others.length > 1 || l !== lang ? `<p class="versions">${others.map(k => `<a lang="${htmlLang(k)}" href="${articleHref(article, k)}"${k === l ? ' aria-current="true"' : ''}>${languageNames[k]}</a>`).join(' ')}</p>` : ''}
    ${x.note ? `<p class="note" lang="${htmlLang(l)}">${x.note}</p>` : ''}</header>
    <div class="body" lang="${htmlLang(l)}"><h1>${phrase(x.title, l)}</h1><div class="prose">${x.kind === 'html' ? '' : x.html}</div>
    ${articles.length > 1 ? `<p class="onward">${link('articles/' + next.slug, next.texts[textFor(next)].title + ' →')}</p>` : ''}</div></article>`
}
// A finished HTML page keeps its own styles and cannot disturb the site's.
function startArticle() {
  if (!article) return
  const x = article.texts[textFor(article, articleLang)]
  if (x.kind !== 'html') return
  const page = document.createElement('html')
  page.innerHTML = x.html
  document.querySelector('.prose').attachShadow({ mode: 'open' }).append(page)
}
