// Texts carried over line by line from let-asians-live-23/voices.js. The date drawing is new.
const extra={
en:['10 December 2026','Open meeting and banner making in Berlin. The poster shows the original march date. The rally took place on 13 December.','Gold','Paper','Print colour','March planned for','Date to be confirmed','March','Open meeting poster'],
de:['10. Dezember 2026','Offenes Treffen und gemeinsames Malen von Transparenten in Berlin. Das Plakat zeigt noch den ursprünglichen Termin. Die Kundgebung fand am 13. Dezember statt.','Gold','Papier','Druckfarbe','Demo geplant am','Termin noch offen','Demo','Plakat zum offenen Treffen'],
zh:['2026 年 12 月 10 日','柏林开放会议与横幅制作。海报上保留了原定游行日期，集会实际于 12 月 13 日举行。','金黄','纸白','印刷配色','柏林游行暂定','日期待确认','游行','开放会议海报']}
const labels={
  en:['Upcoming','Past events','Open meeting & banner making','Memorial','Explore the archive','Berlin · Proposed march','Eight demands','View all events'],
  de:['Demnächst','Vergangene Termine','Offenes Treffen und Transparente malen','Gedenkraum','Zum Archiv','Berlin · Demo in Planung','Acht Forderungen','Alle Termine'],
  zh:['近期活动','往期活动','开放会议与横幅制作','纪念馆','浏览活动档案','柏林 · 游行暂定','八项诉求','全部活动']
}
const navText={
 en:['Get involved','Memorial','Volunteer','Donate','Reading room','Community remembrance in Germany','Names and incarceration','History through everyday objects'],
 de:['Mitmachen','Gedenkraum','Mitarbeiten','Spenden','Leseraum','Erinnerungsarbeit in Deutschland','Namen und Inhaftierung','Geschichte in Alltagsgegenständen'],
 zh:['参与支持','纪念馆','志愿参与','捐款','阅览室','德国的社群纪念行动','姓名与拘禁史','日常物件中的历史']
}
// The handwritten date, with a readable date for everyone who cannot see the drawing.
const marchDate=()=>`<time datetime="2027-02-28" title="${t[3]}"><span class="sr">${t[3]}</span><svg viewBox="30 -70 4430 860" aria-hidden="true"><path d="${hand.date}"/></svg></time>`
const roundtables=[
 {date:'2027-01-09',
  zh:'制度之外：我们如何行动、互助与联结',
  en:'Beyond the State: How Can We Resist, Organise and Connect?',
  de:'Jenseits des Staates: Wie können wir Widerstand leisten, uns organisieren und vernetzen?'},
 {date:'2027-01-16',
  zh:'谁被包含在「亚裔」之中？',
  en:'Who Counts as Asian?',
  de:'Wer gilt als asiatisch?'},
 {date:'2027-01-23',
  zh:'教育、规训与社会想象',
  en:'Education, Discipline and the Social Imaginary',
  de:'Bildung, Disziplinierung und das soziale Imaginäre'},
 {date:'2027-01-30',
  zh:'性别、身体与规范的再生产',
  en:'Gender, the Body and the Reproduction of Norms',
  de:'Geschlecht, Körper und die Reproduktion von Normen'},
 {date:'2027-02-06',
  zh:'劳工、阶级与住房',
  en:'Labour, Class and Housing',
  de:'Arbeit, Klasse und Wohnen'},
 {date:'2027-02-13',
  zh:'亚裔内部的种族主义与殖民主义',
  en:'Racism and Colonialism within Asian Communities',
  de:'Rassismus und Kolonialismus in asiatischen Communities'},
 {date:'2027-02-20',
  zh:'国家与警察暴力',
  en:'State and Police Violence',
  de:'Staatliche Gewalt und Polizeigewalt'}
]
const bulletin={
 en:['Berlin march', 'Provisional date', 'Join the march', 'Attend or co-host a session'],
 de:['Demo in Berlin','Vorläufiger Termin','Mitmachen','Teilnehmen oder mitgestalten'],
 zh:['柏林游行','暂定日期','参与游行','报名参加或合办一场']
}
const artText={
 en:['Collective art projects','Make banners with us','What would you like to see on the streets of Berlin? Send us a slogan in your language, a sketch or an idea for a banner we can make together.'],
 de:['Gemeinsame Kunstprojekte','Transparente gestalten','Was möchtet ihr auf den Straßen Berlins lesen oder sehen? Schickt uns einen Spruch in eurer Sprache, eine Skizze oder eine Idee für ein gemeinsames Transparent.'],
 zh:['集体艺术创作','一起制作横幅','你想在柏林街头看到什么？可以用自己的语言写一句标语，画一张草图，或来信说说你想和大家一起做一幅怎样的横幅。']
}
const motto={
 en:['In safety.', 'In dignity.', 'In solidarity.'],
 de:['In Sicherheit.', 'In Würde.', 'In Solidarität.'],
 zh:['平安地生活。', '有尊严地生活。', '彼此声援。']
}
const meaning={
 en:[
  ['Survive', 'Freedom from murder, racist violence, violence by law enforcement and the exploitation of labour. Exposure to them is unequally distributed along lines of race, gender, sexuality, class and residence status.'],
  ['Live freely', 'Gender self-determination and bodily autonomy, freedom of movement and expression. None of these should be conditional on permission.'],
  ['Live fully', 'A livable life depends on others and on material and social conditions: time, housing, care, recognition and equal participation in public life. Norms regulate whose relationships, labour and deaths are recognised. We organise to transform these conditions and norms collectively.']
 ],
 de:[
  ['Überleben', 'Freiheit von Mord, rassistischer Gewalt, Gewalt durch Polizei und Behörden und Ausbeutung der Arbeitskraft. Diese Risiken sind ungleich verteilt: entlang von Rassifizierung, Geschlecht, Sexualität, Klasse und Aufenthaltsstatus.'],
  ['Frei leben', 'Geschlechtliche und körperliche Selbstbestimmung, Bewegungsfreiheit und freie Meinungsäußerung. Nichts davon darf an eine Erlaubnis gebunden sein.'],
  ['Am Leben teilhaben', 'Ein lebbares Leben ist auf andere angewiesen und auf materielle und soziale Bedingungen: Zeit, Wohnraum, Sorge, Anerkennung und gleichberechtigte Teilhabe am öffentlichen Leben. Normen regulieren, wessen Beziehungen, wessen Arbeit und wessen Tod Anerkennung finden. Wir organisieren uns, um diese Bedingungen und Normen kollektiv zu verändern.']
 ],
 zh:[
  ['活下去', '免于谋杀、种族主义暴力、执法暴力与劳动剥削。这些风险沿种族、性别、性取向、阶级与居留身份不平等地分布。'],
  ['自由地生活', '性别自决与身体自主，迁徙与表达自由。这些都不应以获得许可为前提。'],
  ['充分地生活', '可活的生命依存于他者，也依存于物质与社会条件：时间、住房、照护、承认，以及对公共生活的平等参与。规范划定谁的关系、劳动与死亡得到承认。我们组织起来，共同改变这些条件与规范。']
 ]
}
const marchNote={
 en:'The date is provisional. We’ll share the time, meeting point and route once confirmed.',
 de:'Der Termin ist vorläufig. Uhrzeit, Treffpunkt und Route geben wir noch bekannt.',
 zh:'日期暂定。具体时间、<span>集合地点和路线确认后公布。</span>'
}
// The print on the home page: photo 17 of the rally post on Instagram, seen from behind the crowd.
const crowdAlt={
 en:'People seen from behind at the rally in Berlin on 13 December 2026, holding handmade signs: “Reis für alle, Hass für keinen!” and “Justice for Jacky, no more silence”',
 de:'Menschen von hinten bei der Kundgebung in Berlin am 13. Dezember 2026 mit selbst gemalten Schildern: „Reis für alle, Hass für keinen!“ und „Justice for Jacky, no more silence“',
 zh:'2026 年 12 月 13 日柏林集会上人群的背影，手举自制标语：“Reis für alle, Hass für keinen!”（米饭给所有人，仇恨一个也不给）和 “Justice for Jacky, no more silence”（为 Jacky 讨回公道，不再沉默）'
}
// Who is behind it.
const behind={
 en:['Who we are','<i>Let Asians Live</i> was initiated by the PILIPATA community in Berlin. It is made together by Asian people from across the diaspora, community groups, organisations and researchers.'],
 de:['Wer wir sind','Die Community PILIPATA in Berlin hat die Reihe <i lang="en">Let Asians Live</i> ins Leben gerufen. Asiatische Menschen aus der Diaspora, Communitys, Organisationen und Forschende gestalten sie gemeinsam.'],
 zh:['我们是谁','<i lang="en">Let Asians Live</i> 由柏林的 PILIPATA 社群发起，由散居各地的亚裔、社群、机构和研究者共同完成。']
}
// The first two words of the name. Only the texts are used; the headings are in app.js.
const whyAsian={
 en:['Why we say <i>Asian</i>',
  'BIPoC (Black, Indigenous and People of Colour) names a political alliance of racialised people. Asian people are part of it. Within this alliance, racialisation takes different forms: Asians are called a “model minority”, a label used to disparage other migrants; Asian women and queer people are sexualised; during the pandemic, disease was blamed on Asians.',
  '“Asian” is itself multiple and intersectional. It spans different regions, languages, histories of migration, genders and classes.'],
 de:['Warum wir <i>asiatisch</i> sagen',
  'BIPoC (Black, Indigenous and People of Color) bezeichnet ein politisches Bündnis rassifizierter Menschen. Asiatische Menschen gehören dazu. Innerhalb dieses Bündnisses nimmt Rassifizierung unterschiedliche Formen an: Asiatische Menschen gelten als „Vorzeigeminderheit“, und damit werden andere Migrant*innen abgewertet; asiatische Frauen und queere Menschen werden sexualisiert; in der Pandemie wurde asiatischen Menschen die Krankheit angelastet.',
  '„Asiatisch“ ist selbst vielfältig und intersektional. Das Wort umfasst verschiedene Regionen, Sprachen, Migrationsgeschichten, Geschlechter und Klassen.'],
 zh:['为什么说「亚裔」',
  'BIPoC（Black, Indigenous and People of Colour）是被种族化的人结成的政治联盟，亚裔也在其中。联盟之内，种族化的方式并不相同：亚裔被称为「模范少数族裔」，用以贬低其他移民；亚裔女性与酷儿被情欲化；疫情中，疾病被归咎于亚裔。',
  '「亚裔」同样具有多重性与交叉性，涵盖不同的地区、语言、迁徙历史、性别与阶级。']
}
const whyLet={
 en:['Why we say <i>let</i>','To <i>let</i> is to allow. The word presupposes that one side may grant and the other must wait. Borders, residence and asylum law work this way. So do language and other social norms: they delimit which speech can be understood, and thereby who can speak as a subject. We use the word to make a demand, and at the same time contest this power to grant.'],
 de:['Warum wir <i lang="en">let</i> sagen','<i lang="en">Let</i> heißt „lassen“, auch „erlauben“. Das Wort setzt voraus, dass die eine Seite gewähren darf und die andere warten muss. So funktionieren Grenzen, Aufenthalts- und Asylrecht. So wirken auch die Sprache und andere soziale Normen: Sie legen fest, welches Sprechen verstanden werden kann, und damit, wer als Subjekt sprechen kann. Wir formulieren mit diesem Wort eine Forderung und stellen zugleich diese Macht, zu gewähren, infrage.'],
 zh:['为什么说 <i lang="en">let</i>','<i lang="en">Let</i> 意为「允许」，预设了一方有权批准，另一方等待批准。边境、居留与庇护制度正是这样运作的。语言和其他社会规范也是：它们划定何种言说可被理解，由此划定谁能作为主体说话。我们以这个词提出要求，同时质疑这种批准的权力。']
}
