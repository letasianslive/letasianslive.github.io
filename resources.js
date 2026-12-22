// The Resources page. Support contacts and figures come from the December Instagram posts.
// Phone numbers and figures checked against the organisations' own pages on 22 December 2026.
const aarForm = 'https://www.gemi-berlin.de/aktuelle-projekte-1/vielfalt-im-dialog-mit-ebav/meldestelle-aar/'
const support = {
  title: { en: 'Find support in Berlin', de: 'Hilfe in Berlin', zh: '在柏林寻求支持' },
  lead: {
    en: 'Have you experienced racism, violence or exploitation? You are not alone. In an emergency: <a href="tel:110">110</a> police, <a href="tel:112">112</a> ambulance.',
    de: 'Hast du Rassismus, Gewalt oder Ausbeutung erlebt? Du bist nicht allein. Im Notfall: <a href="tel:110">110</a> Polizei, <a href="tel:112">112</a> Rettungsdienst.',
    zh: '遭遇种族主义、暴力或剥削？你并不孤单。紧急情况请拨打 <a href="tel:110">110</a>（警察）或 <a href="tel:112">112</a>（救护）。'
  },
  places: [
    { name: 'AAR', url: aarForm,
      en: ['Anti-Asian racism', 'Report an incident. Anonymous, also in Chinese and Vietnamese.'],
      de: ['Antiasiatischer Rassismus', 'Vorfall melden. Anonym, auch auf Chinesisch und Vietnamesisch.'],
      zh: ['反亚裔种族主义', '报告事件，可匿名，有中文和越南语表格。'] },
    { name: 'ReachOut', url: 'https://www.reachoutberlin.de/', tel: '030 69568339',
      en: ['Racist violence and threats'],
      de: ['Rassistische Gewalt und Bedrohung'],
      zh: ['种族主义暴力与威胁'] },
    { name: { en: 'Violence against Women Helpline', de: 'Hilfetelefon Gewalt gegen Frauen', zh: '针对妇女暴力帮助热线' }, tel: '116 016',
      url: { en: 'https://www.hilfetelefon.de/', de: 'https://www.hilfetelefon.de/', zh: 'https://www.hilfetelefon.de/das-hilfetelefon/beratung/beratung-in-18-sprachen/chinesisch/' },
      en: ['Violence against women', '24/7, with Chinese and Vietnamese interpreting.'],
      de: ['Gewalt gegen Frauen', 'Rund um die Uhr, mit Dolmetschen auf Chinesisch und Vietnamesisch.'],
      zh: ['针对女性的暴力', '24 小时，提供中文和越南语口译。'] },
    { name: 'Ban Ying', url: { en: 'https://en.ban-ying.de/counseling-and-advice/counseling-and-advisory-services', de: 'https://www.ban-ying.de/', zh: 'https://en.ban-ying.de/counseling-and-advice/counseling-and-advisory-services' }, tel: '030 4406373',
      en: ['Exploitation of and violence against migrant women'],
      de: ['Ausbeutung von und Gewalt gegen migrantische Frauen'],
      zh: ['移民女性遭受的剥削与暴力'] },
    { name: 'LesMigraS', url: { en: 'https://lesmigras.de/en/what-we-offer', de: 'https://lesmigras.de/de/', zh: 'https://lesmigras.de/en/what-we-offer' }, tel: '030 21915090',
      en: ['Queerphobic violence and discrimination'],
      de: ['Queerfeindliche Gewalt und Diskriminierung'],
      zh: ['酷儿遭遇的暴力与歧视'] },
    { name: 'BEMA', url: 'https://www.bema.berlin/en/beratung-arbeitsrecht/',
      en: ['Wage theft and labour exploitation', 'Free advice on employment law.'],
      de: ['Lohnraub und Arbeitsausbeutung', 'Kostenlose arbeitsrechtliche Beratung.'],
      zh: ['克扣工资与劳动剥削', '免费劳动法咨询。'] },
    { name: { en: 'Federal Anti-Discrimination Agency', de: 'Antidiskriminierungsstelle des Bundes', zh: '联邦反歧视局' }, url: 'https://www.antidiskriminierungsstelle.gov.de/DE/startseite/startseite-node.html',
      en: ['Discrimination'],
      de: ['Diskriminierung'],
      zh: ['歧视'] }
  ]
}
const figures = {
  title: { en: 'Anti-Asian racism in figures', de: 'Antiasiatischer Rassismus in Zahlen', zh: '数字中的反亚裔种族主义' },
  lead: {
    en: 'In 2025 the reporting office AAR documented 141 anti-Asian incidents across Germany. Of these:',
    de: 'Die Meldestelle AAR hat 2025 bundesweit 141 antiasiatische Vorfälle dokumentiert. Davon:',
    zh: '2025 年，举报中心 AAR 在德国各地共记录 141 起反亚裔事件，其中：'
  },
  rows: [
    ['88 %', { en: 'were not reported to the police', de: 'wurden nicht bei der Polizei gemeldet', zh: '未向警方报案' }],
    ['56.7 %', { en: 'came from Berlin', de: 'stammen aus Berlin', zh: '来自柏林' }],
    ['56.1 %', { en: 'affected women and girls', de: 'betrafen Frauen und Mädchen', zh: '涉及女性' }],
    ['12.7 %', { en: 'involved physical violence', de: 'gingen mit körperlicher Gewalt einher', zh: '涉及身体暴力' }]
  ],
  sources: { en: 'Source', de: 'Quelle', zh: '来源' },
  links: [
    ['https://www.soziales.bremen.de/sixcms/media.php/13/Jahresbericht%2B2025%2Bvon%2Bder%2BMeldestelle%2BAAR.pdf', { en: 'AAR annual report 2025', de: 'AAR-Jahresbericht 2025', zh: 'AAR 2025 年度报告' }]
  ]
}
const learning = {
  en: 'Resources against anti-Asian racism', de: 'Ressourcenpool gegen antiasiatischen Rassismus', zh: '反亚裔种族主义资料库'
}

function resourcesPage() {
  const own = v => typeof v === 'string' ? v : v[lang]
  const contact = p => `<li><h3>${p[lang][0]}</h3><p>${external(own(p.url), own(p.name))}${p.tel ? ` <a class="tel" href="tel:${p.tel.replace(/ /g, '')}">${p.tel}</a>` : ''}</p>${p[lang][1] ? para(p[lang][1]) : ''}</li>`
  const number = n => lang === 'de' ? n.replace('.', ',') : n.replace(' ', '')
  return part(support.title[lang], para(support.lead[lang]) + `<ul class="contacts">${support.places.map(contact).join('')}</ul>`) +
    part(figures.title[lang], para(figures.lead[lang]) + `<dl class="figures">${figures.rows.map(([n, label]) => `<div><dt>${number(n)}</dt><dd>${label[lang]}</dd></div>`).join('')}</dl>` +
      `<p class="sources">${figures.sources[lang]}: ${figures.links.map(([url, label]) => external(url, label[lang], '')).join(' · ')}</p>`) +
    part(t[34], para(external('https://www.korientation.de/', t[35] + ' · korientation')) +
      para(external('https://www.korientation.de/ressourcenpool-gegen-anti-asiatischen-rassismus/', learning[lang] + ' · korientation')) + para(link('archive', t[22])))
}
