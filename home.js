// The front of the leaflet: the name, how we want to live, what we are against, the next date, the crowd.
// The back: demands, roundtables, articles.
function home() {
  const [march, , join, attend] = bulletin[lang], [petition, ask] = petitionText[lang]
  return `<main>
  <section class="front">
    <div class="menu"><button type="button" aria-expanded="false" aria-controls="menu">${ui[lang].menu}</button>${languageLinks()}
      <nav id="menu" aria-label="${ui[lang].nav}">${navLinks()}</nav></div>
    <h1>${wordmark()}</h1>
    <img class="crowd" src="assets/crowd.webp" width="2880" height="1009" alt="${crowdAlt[lang]}">
    <p class="motto">${motto[lang].map(m => `<span>${m}</span>`).join(' ')}</p>
    <div class="who"><p class="against">${slogan(lang)}</p><p>${intro()}</p></div>
    <section class="march"><h2>${march}</h2>${link('demonstrations', marchDate(), 'hand')}
      <div><p>${marchNote[lang]}</p><p class="go">${link('involved', join)}</p></div></section>
    <section class="petition"><h2>${petition}</h2><p>${ask}</p>
      <p class="go"><a href="${instagram}" target="_blank" rel="noopener noreferrer">@pilipata.berlin</a></p></section>
  </section>
  <div class="back">
    <section class="claims" id="demands"><header><h2>${link('demands', t[6])}</h2><p class="draft">${t[7]}</p></header>
      ${demandFolds()}</section>
    <div class="side">
      <section class="weeks"><h2>${link('roundtables', t[17])}</h2>${programme()}<p class="go">${link('roundtables', attend)}</p></section>
      ${articles.length ? `<section class="reads"><h2>${link('articles', navLabels()[3])}</h2>${articleList(false)}</section>` : ''}
    </div>
  </div></main>${colophon()}`
}
function startHome() {
  const button = document.querySelector('.menu button')
  button.onclick = () => button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true')
}
