// The wordmark. LET and LIVE are outlines from Anton (OFL), 1000 units high.
const LET = 'M0 1000V0H200V830H406V1000ZM450 1000V0H850V193H653V388H842V576H653V805H863V1000ZM1020 1000V192H901V0H1338V192H1220V1000Z' // 1338 wide
const LIVE = 'M0 1000V0H200V830H406V1000ZM444 1000V0H637V1000ZM798 1000 675 0H865L938 680L1004 0H1194L1071 1000ZM1232 1000V0H1632V193H1435V388H1624V576H1435V805H1645V1000Z' // 1645 wide
const black = (d, x, y, h) => `<path transform="translate(${x} ${y}) scale(${h / 1000})" d="${d}"/>`
// The red word is written over the black ones. A gap in the colour of the page keeps them apart.
const red = (d, x, y, k, gap) => `<path class="ink" stroke-width="${gap * 20 / k}" transform="translate(${x} ${y}) scale(${k / 10})" d="${d}"/>`
const markLine = () => `<svg class="line-mark" viewBox="0 0 1360 316" preserveAspectRatio="none" aria-hidden="true">${black(LET, 0, 38, 226)}${black(LIVE, 988, 38, 226)}${page === 'home' ? '' : red(hand.sweep, 218, -6, 1.72, 0)}${red(hand.asians, 218, 6, 1.72, 5)}</svg>`
const markStack = () => `<svg class="stack-mark" viewBox="0 0 360 330" aria-hidden="true">${black(LET, 0, 0, 128)}${black(LIVE, 145, 194, 128)}${red(hand.asians, 12, 78, .74, 3)}</svg>`
const wordmark = () => `<span class="wm" role="img" aria-label="Let Asians Live" translate="no">${markLine()}${page === 'home' ? markStack() : ''}</span>`
