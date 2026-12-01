// Erzeugt die Pressekit-Seiten (press/index.html, press/verdigris.html, press/purrfect-order.html)
// und je Spiel eine factsheet.txt für das ZIP. Aufruf im Website-Ordner:  node tools/build_press.js
// Texte und Fakten stehen unten in GAMES / STUDIO; die Seiten nie von Hand ändern, sondern hier.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const press = path.join(root, 'press');

const CONTACT = 'ara@macao-games.com';
const STUDIO = {
  name: 'Macao Games',
  // Über das Studio (ohne Person). Die Person kommt nur unter „About the developer“ vor (Nutzer 01.12.: Name Ara, nie der bürgerliche Name).
  bio: [
    'Macao Games is an independent one-person studio from Hannover, Germany, making cozy games.',
  ],
  developer: [
    'Behind Macao Games is Ara, who studied ecology, works as an editor and makes games, usually with two cats curled up in a little bed in front of the screen.',
    'Both games grew out of old loves: as a kid, Ara hunted for coins at flea markets and sorted them into an album, and cats have been part of Ara’s life for just as long.',
  ],
};

const GAMES = [
  {
    slug: 'verdigris', title: 'Verdigris', app: '5710960',
    tagline: 'A calm, tactile coin restoration game.',
    facts: [
      ['Developer', 'Macao Games, Hannover, Germany'],
      ['Platform', 'PC (Steam)'],
      ['Free demo', 'Steam Next Fest, October 2027 (planned)'],
      ['Release', 'Q4 2027 (planned)'],
      ['Price', 'To be announced'],
      ['Languages', 'English, German'],
    ],
    short: 'Verdigris is a calm, tactile coin restoration game: clean historical coins layer by layer in 3D, uncover who struck them and decide whether to sell them or keep them.',
    medium: 'Verdigris is a calm, tactile coin restoration game. Clean historical coins layer by layer in 3D, uncover who struck them and when, and decide what to do with them: sell them, or keep them in your own collection. No timer, no rush. Just you, the lamp and the rain on the window.',
    long: [
      ['Brush away the years', ['Verdigris is a calm, tactile coin restoration game. Clean historical coins layer by layer in 3D, uncover who struck them and when, and decide what to do with them: sell them, or keep them in your own collection.']],
      ['Clean every coin by hand', ['Turn each coin freely in 3D and work on the obverse, the reverse and the rim. Remove soil, hard calcified crust and active corrosion with a nylon brush, a toothpick, a glass-fibre pen and treatment solution. Preserve the precious patina, it is part of the coin’s value: too much pressure or the wrong tool leaves permanent scratches. Finish with polishing cloth and wax to seal the coin and secure its full value.']],
      ['Discover what you’re holding', ['Every coin starts as a mystery. As you clean, hidden details emerge (a portrait, a date, an inscription) and the coin’s name and estimated value grow with every feature you uncover. Common small change or a rare find? And not everything that glitters is what it claims to be: the scale on your desk has the final word.', 'From a Hawaiian silver dollar of King Kalākaua to a gold dinar of Hārūn al-Rashīd, the coins and medals are based on real historical pieces.']],
      ['Buy, sell, collect', ['Visit Mrs Berger’s flea market stall, dig through the junk tin and rub coins with your thumb for a first peek. Sell from your smartphone and weigh up the offers from interested buyers. Keep your favourites in a leather album, sorted into gold, silver, copper and nickel, medals and more.']],
      ['A story to begin, endless days to follow', ['Four days of story lead you through an inherited workshop, all the way to an old safe and the secret of its combination. After that, the workshop is yours: new days, a flea market every Wednesday and Sunday, and new coins to bring back to life.']],
      ['A workshop to feel at home in', ['Rain, wind, snow flurries and the occasional thunderstorm outside the window, a cat asleep beside the lamp, and an old radio on the desk, playing the game’s music or your own.']],
    ],
    features: [
      ['Clean by hand', 'turn every coin in 3D and work away soil, crust and corrosion with brush, toothpick, glass-fibre pen and treatment solution'],
      ['Keep the patina', 'too much pressure or the wrong tool leaves permanent scratches'],
      ['Real historical coins', 'from King Kalākaua’s silver dollar to Hārūn al-Rashīd’s gold dinar'],
      ['Discover what you hold', 'portraits, dates and inscriptions emerge, and name and value grow with every detail'],
      ['Buy, sell, collect', 'a flea market stall, offers on your smartphone and a leather album for your favourites'],
      ['No timer, no rush', 'rain on the window, a cat by the lamp and an old radio on the desk'],
    ],
    story: [
      'Verdigris began with a childhood hobby: collecting coins, hunting for them at flea markets and sorting them into an album.',
      'The game brings back a piece of that fascination: the moment a dull, crusted coin from the junk tin turns out to be something special.',
    ],
    credits: 'Created by Macao Games. Made with Godot. A full list of third-party music and sound credits will be published with the game.',
    shots: 6,
  },
  {
    slug: 'purrfect-order', title: 'Purrfect Order', app: '5707330',
    tagline: 'A cozy first-person game about putting every cat to bed.',
    facts: [
      ['Developer', 'Macao Games, Hannover, Germany'],
      ['Platform', 'PC (Steam)'],
      ['Free demo', 'Steam Next Fest, June 2027'],
      ['Release', 'Q3 2027 (planned)'],
      ['Price', 'To be announced'],
      ['Languages', 'English'],
    ],
    short: 'Purrfect Order is a cozy first-person game about putting every cat to bed. Each fur colour has its own kind of bed.',
    medium: 'Somebody let the cats out. In every level, sixty to a hundred and eighty cats roam free, napping in plain sight or hiding in drawers, lockers and overhead bins. Find them, scoop them up, carry them over and watch them curl up and purr. Every coat has its own kind of bed, there is no timer and no way to fail.',
    long: [
      ['Where did they all go?', ['Sixty to a hundred and eighty cats are loose in every level. Some nap in plain sight, others are tucked into drawers, lockers, overhead bins and the claw machine. Listen closely: a hidden cat gives itself away with a muffled meow.']],
      ['Every coat has its bed', ['Sorting goes by fur colour, never by collar or hat. Eleven coats, eleven kinds of bed: grey cats go in the basket, siamese on the cushion, tuxedos in the suitcase. Put a cat in the right spot and it curls up and sleeps; put it in the wrong one and it hops out and wanders off to think about what you did.']],
      ['Thirteen places to tidy', ['From the Cat Café, the Manor House and the Jumbo Jet to the Cruise Ship, the Moon Base, the Starship Meowtiny and the Carnival, every level has its own hiding spots, secrets and a set of collectible trading cards to find.']],
      ['A pocketful of mischief', ['Cats are fast and you only have two hands. Lure them with a laser pointer or a rustling treat bag, carry two at once in a cat box, roll them across the floor in bubble wrap, or float up to the gallery with a cat-head balloon.']],
      ['No timer, no fail state', ['The clock only counts up, so you can chase a best time or ignore it entirely. Stop and pet a cat whenever you like: scratch its head and it purrs, stroke its back and it arches, and if you go for the tail, you will hear about it.']],
    ],
    features: [
      ['13 levels', 'from the Cat Café and the Manor House to the Moon Base, the Starship Meowtiny and the Carnival'],
      ['60 to 180 cats per level', 'each of the eleven fur colours has its own kind of bed'],
      ['Tools of the trade', 'laser pointer, treat bag, cat box, bubble wrap, cat-head balloon and glider'],
      ['Secrets and trading cards', '44 collectible cards in eleven sets and hidden secrets in many levels'],
      ['Pet every cat', 'head and back are fine, the tail is not'],
      ['No timer, no fail state', 'the clock only counts up, for anyone who wants a best time'],
    ],
    story: [
      'Purrfect Order began as an antidote to grey days: something cute and funny that takes your mind off the everyday and lets you unwind.',
      'It was made by a passionate cat lover, with two cats asleep in a little bed in front of the screen for most of its development.',
    ],
    credits: 'Created by Macao Games. Made with Godot. A full list of third-party music and sound credits is included in the game.',
    shots: 10,
  },
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kb = f => { try { const b = fs.statSync(path.join(press, f)).size; return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; } catch (e) { return ''; } };
const dims = { 'keyart': '3840 × 1240', 'keyart-logo': '3840 × 1240', 'capsule-main': '1232 × 706', 'capsule-header': '920 × 430', 'capsule-vertical': '600 × 900', 'logo': 'transparent PNG' };

const head = (title, desc) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">
<link rel="icon" href="../favicon.png" type="image/png">
<link rel="stylesheet" href="press.css">
</head>
<body>
<div class="wrap">`;
const nav = cur => `  <div class="top"><a href="../"><img src="../img/macao-white.png" alt="Macao Games"></a><nav aria-label="Press kits"><a href="./"${cur === 'studio' ? ' aria-current="page"' : ''}>Studio</a>${GAMES.map(g => `<a href="${g.slug}.html"${cur === g.slug ? ' aria-current="page"' : ''}>${g.title}</a>`).join('')}<a href="../">Website</a></nav></div>`;
const foot = `  <footer><span>© 2026 Macao Games · Press contact: <a href="mailto:${CONTACT}">${CONTACT}</a></span><span><a href="../impressum.html">Imprint</a><a href="../datenschutz.html">Privacy</a></span></footer>
</div>
<script>
document.querySelectorAll('.copy button').forEach(b => b.addEventListener('click', async () => {
  const t = b.closest('.copy').querySelector('.txt').innerText.trim();
  try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Select and copy'; }
  setTimeout(() => b.textContent = 'Copy', 1800);
}));
</script>
</body>
</html>
`;
const copyBox = (label, inner) => `<div class="copy"><div class="lbl"><span>${label}</span><button type="button">Copy</button></div><div class="txt">${inner}</div></div>`;
const item = (href, thumb, label, meta, cls = '') => `<a class="item" href="${href}" download><div class="pic ${cls}"><img src="${thumb}"${thumb !== href ? ` srcset="${thumb} 1x, ${href} 2x"` : ''} alt="${esc(label)}" loading="lazy"></div><span><b>${esc(label)}</b>${esc(meta)}</span></a>`;

for (const g of GAMES) {
  const d = g.slug;
  const steam = `https://store.steampowered.com/app/${g.app}/`;
  const zip = `${d}-presskit.zip`;
  const facts = [...g.facts, ['Steam', `<a href="${steam}">${steam.replace('https://', '')}</a>`], ['Website', '<a href="https://macao-games.com">macao-games.com</a>'], ['Press contact', `<a href="mailto:${CONTACT}">${CONTACT}</a>`]];
  const shots = Array.from({length: g.shots}, (_, i) => item(`${d}/${d}-screenshot-${i + 1}.jpg`, `${d}/thumbs/${d}-screenshot-${i + 1}.jpg`, `Screenshot ${i + 1}`, kb(`${d}/${d}-screenshot-${i + 1}.jpg`))).join('\n');
  const art = [['keyart-logo', 'Key art with logo', 'jpg'], ['keyart', 'Key art without logo', 'jpg'], ['capsule-main', 'Main capsule', 'png'], ['capsule-header', 'Header capsule', 'png'], ['capsule-vertical', 'Vertical capsule', 'png']]
    .map(([k, l, ext]) => item(`${d}/${d}-${k}.${ext}`, `${d}/thumbs/${d}-${k}.jpg`, l, `${dims[k]} · ${kb(`${d}/${d}-${k}.${ext}`)}`, k === 'capsule-vertical' ? 'contain' : '')).join('\n');
  const logos = item(`${d}/${d}-logo.png`, `${d}/thumbs/${d}-logo.png`, `${g.title} logo`, `${dims.logo} · ${kb(`${d}/${d}-logo.png`)}`, 'contain check')
    + '\n' + item('studio/macao-games-logo-white.png', 'studio/macao-games-logo-white.png', 'Macao Games logo, light', 'transparent PNG', 'contain check')
    + '\n' + item('studio/macao-games-logo-black.png', 'studio/macao-games-logo-black.png', 'Macao Games logo, dark', 'transparent PNG', 'contain light');
  const html = head(`${g.title} press kit · Macao Games`, `Press kit for ${g.title}: fact sheet, descriptions, screenshots, key art and logos.`) + `
${nav(d)}
  <div class="hero"><img src="${d}/${d}-keyart-logo.jpg" alt="${esc(g.title)} key art"></div>
  <div class="lead">
    <div><h1>${esc(g.title)} <i>press kit</i></h1><p>${esc(g.tagline)}</p></div>
    <div class="acts"><a class="btn solid" href="${zip}" download>Download everything <small>ZIP · ${kb(zip)}</small></a><a class="btn" href="#keys">Request a key</a></div>
  </div>

  <div class="cols">
    <div><h2>Fact sheet</h2><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v.startsWith('<a') ? v : esc(v)}</dd></div>`).join('')}</dl></div>
    <div><h2>Features</h2><ul class="feat">${g.features.map(([a, b]) => `<li><strong>${esc(a)}:</strong> ${esc(b)}</li>`).join('')}</ul></div>
  </div>

  <section><h2>Descriptions</h2>
    ${copyBox('Short (one sentence)', `<p>${esc(g.short)}</p>`)}
    ${copyBox('Medium (one paragraph)', `<p>${esc(g.medium)}</p>`)}
    ${copyBox('Long (as on Steam)', g.long.map(([h, ps]) => `<p><strong>${esc(h)}</strong></p>` + ps.map(p => `<p>${esc(p)}</p>`).join('')).join(''))}
  </section>

  <section class="cols">
    <div><h2>Behind the game</h2>${g.story.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div><h2>About the developer</h2>${STUDIO.developer.map(p => `<p>${esc(p)}</p>`).join('')}</div>
  </section>

  <section><h2>Screenshots</h2><p>Click to download in full resolution.</p><div class="grid">
${shots}
  </div></section>

  <section><h2>Key art and capsules</h2><div class="grid wide">
${art}
  </div></section>

  <section><h2>Logos</h2><div class="grid">
${logos}
  </div></section>

  <section class="cols">
    <div id="keys"><h2>Keys</h2><p>Steam keys will be available as soon as the store page is live. Write to <a href="mailto:${CONTACT}">${CONTACT}</a> with your name and your outlet or channel.</p></div>
    <div><h2>Credits and usage</h2><p>${esc(g.credits)}</p><p>All material on this page may be used freely for articles, videos and streams about ${esc(g.title)}.</p></div>
  </section>
` + foot;
  fs.writeFileSync(path.join(press, `${d}.html`), html);

  // Faktenblatt für das ZIP
  const txt = [`${g.title} – press kit`, '', g.tagline, '', ...[...g.facts, ['Steam', steam], ['Website', 'https://macao-games.com'], ['Press contact', CONTACT]].map(([k, v]) => `${k}: ${v}`), '',
    'SHORT DESCRIPTION', g.short, '', 'MEDIUM DESCRIPTION', g.medium, '', 'LONG DESCRIPTION', ...g.long.flatMap(([h, ps]) => [h.toUpperCase(), ...ps, '']),
    'FEATURES', ...g.features.map(([a, b]) => `- ${a}: ${b}`), '', 'BEHIND THE GAME', ...g.story, '', 'ABOUT THE DEVELOPER', ...STUDIO.developer, '', 'CREDITS', g.credits, '',
    `All material in this press kit may be used freely for articles, videos and streams about ${g.title}.`, ''].join('\r\n');
  fs.writeFileSync(path.join(press, d, 'factsheet.txt'), txt);
}

// Studio-Übersicht
fs.writeFileSync(path.join(press, 'index.html'), head('Press · Macao Games', 'Press kits for Verdigris and Purrfect Order by Macao Games.') + `
${nav('studio')}
  <h1>Macao Games <i>press</i></h1>
  <p style="font-size:19px;margin:10px 0 36px;max-width:60ch">${esc(STUDIO.bio[0])}</p>
  <div class="games">${GAMES.map(g => `<a href="${g.slug}.html"><img src="${g.slug}/thumbs/${g.slug}-capsule-main.jpg" alt="${esc(g.title)}"><h3>${esc(g.title)} press kit</h3><p>${esc(g.tagline)}</p></a>`).join('')}</div>
  <section><h2>Studio logos</h2><div class="grid">
${item('studio/macao-games-logo-white.png', 'studio/macao-games-logo-white.png', 'Logo, light', 'transparent PNG', 'contain check')}
${item('studio/macao-games-logo-black.png', 'studio/macao-games-logo-black.png', 'Logo, dark', 'transparent PNG', 'contain light')}
${item('studio/macao-games-icon.png', 'studio/macao-games-icon.png', 'Icon', 'PNG', 'contain check')}
  </div></section>
` + foot);
console.log('Pressekits erzeugt:', GAMES.map(g => g.slug).join(', '), '+ index');
