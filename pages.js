// About, privacy and terms pages for hotlaple.fun (needed for Google AdSense approval).
// Text only, no tracking. Edit SITE in worker.js to change the contact email.

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const DISCORD = 'https://discord.gg/r4Bm84GCK';
const NAV = [['/', 'Play'], ['/about', 'How to play'], ['/guides', 'Guides'], ['/results', 'Leaderboard'], ['/contact', 'Contact'], [DISCORD, 'Discord']];
// ads: only pages that are mostly the site's own written content load Google's ad code (AdSense: no ads on screens without publisher content).
// Every page keeps the verification tag, which shows no ads.
function shell(title, desc, body, site, path, ads = false) {
  const head = site.adsenseClient
    ? `<meta name="google-adsense-account" content="${esc(site.adsenseClient)}">` + (ads ? `\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseClient)}" crossorigin="anonymous"></script>` : '')
    : '';
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}${h !== '/' && path.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · HotLaple</title>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#121a20">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://hotlaple.fun${esc(path)}">${path === '/404' ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(title)} · HotLaple">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://hotlaple.fun${esc(path)}">
${head}
<style>
:root{--ink:#121a20;--muted:#5a6a74;--accent:#ffcc00}
*{box-sizing:border-box}
body{margin:0;background:#f4f6f8;color:var(--ink);font:17px/1.7 Rubik,system-ui,-apple-system,"Segoe UI",sans-serif}
header{background:#0b1014;padding:12px 20px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}
header .logo{color:#fff;text-decoration:none;font:900 26px/1 Rubik,system-ui,sans-serif;font-style:italic;letter-spacing:-.03em;margin-right:auto}
header .logo i{background:var(--accent);color:var(--ink);padding:0 6px;border-radius:6px;margin-left:2px}
header nav{display:flex;flex-wrap:wrap;gap:4px 18px}
header nav a{color:#c9d3da;text-decoration:none;font-weight:700;font-size:15px;padding:6px 0}
header nav a:hover,header nav a[aria-current]{color:#fff;box-shadow:inset 0 -2px 0 var(--accent)}
main{max-width:760px;margin:0 auto;padding:30px 20px 40px}
h1{font-size:34px;line-height:1.15;margin:0 0 8px}
h2{font-size:22px;margin:32px 0 6px;line-height:1.3}
h3{font-size:18px;margin:22px 0 4px}
p,li{color:#2b363e}
.lede{color:var(--muted);margin-top:0;font-size:18px}
.play{display:inline-block;margin:10px 0 4px;background:var(--accent);color:#1a1400;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:14px;box-shadow:0 4px 0 #c79f00}
a{color:#0b5cad}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;padding:0;list-style:none}
.cards li{background:#fff;border-radius:14px;padding:16px 18px;box-shadow:0 1px 0 #e3e9ed}
.cards a{font-weight:800;text-decoration:none;color:var(--ink)}.cards p{margin:6px 0 0;font-size:15px;color:var(--muted)}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid #eef2f4}th{background:#e9eef1;font-size:14px;color:var(--muted)}
td.t{font-weight:700}tr:first-child td{font-weight:800}
.meta{color:var(--muted);font-size:14px}
footer{max-width:760px;margin:0 auto;padding:0 20px 40px;color:var(--muted);font-size:14px}
footer a{color:var(--muted);margin-right:14px}
kbd{font:700 13px Rubik,system-ui,sans-serif;background:#e6ebef;border-radius:6px;padding:1px 6px}
</style>
</head>
<body>
<header><a class="logo" href="/">Hot<i>Laple</i></a><nav aria-label="Main">${nav}</nav></header>
<main>
${body}
</main>
<footer><a href="/">Play</a><a href="/about">How to play</a><a href="/guides">Guides</a><a href="/results">Results</a><a href="/contact">Contact</a><a href="/sponsor">Advertise</a><a href="${DISCORD}" target="_blank" rel="noopener">Discord</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a> © ${new Date().getUTCFullYear()} HotLaple</footer>
</body>
</html>`;
}

const contactLine = site => site.contact
  ? `email <a href="mailto:${esc(site.contact)}">${esc(site.contact)}</a>`
  : `use the contact details on this page once they're added`;

export function aboutPage(site) {
  return shell('About', 'HotLaple is a free daily racing game: a new Grand Prix circuit every day, one lap, and a global leaderboard.', `
<h1>A new circuit every day. One lap.</h1>
<p class="lede">HotLaple is a free racing game you play in your browser, on a computer or a phone. No download and no account.</p>
<a class="play" href="/">Play today's track</a>

<h2>How it works</h2>
<p>Every day at midnight (US Central time) a brand-new circuit is built: new corners, new elevation, a new venue. Everyone in the world drives the same track that day. You get unlimited tries, and your fastest single lap is the one that counts on the global leaderboard.</p>
<p>When the day ends, the track is retired from the rankings. You can still go back and practise any of the last seven days' circuits from the <b>Past tracks</b> button.</p>

<h2>Controls</h2>
<ul>
<li><b>Computer:</b> <kbd>W</kbd> or <kbd>↑</kbd> gas, <kbd>S</kbd> or <kbd>↓</kbd> brake, <kbd>A</kbd> <kbd>D</kbd> or the arrow keys to steer. <kbd>R</kbd> puts you back on track, <kbd>F</kbd> restarts, <kbd>C</kbd> changes the camera, <kbd>G</kbd> toggles your ghost.</li>
<li><b>Phone:</b> the left and right buttons at the bottom left steer (you can slide your thumb between them), the green button is gas and the red one is brake. The flag restarts your lap and the arrow puts you back on track.</li>
</ul>

<h2>Racing tips</h2>
<ul>
<li><b>The start.</b> Five red lights come on one by one. Go the moment they turn green. If you're already holding the gas when they change, the wheels spin and you lose time.</li>
<li><b>Brake in a straight line.</b> The marker boards before big corners count down 150, 100 and 50 metres. Brake before you turn, not during.</li>
<li><b>Mind the rear.</b> Turn too hard at high speed and the back of the car steps out. Ease off the steering and the gas to catch it.</li>
<li><b>Surfaces.</b> Kerbs are fine to clip. Grass slows you down, gravel slows you down more, and walls cost a lot of speed.</li>
<li><b>Track limits.</b> Keep at least one wheel on the track or the kerb. Cut the inside of a corner, or run wide onto paved runoff with all four wheels off, and you get a 1-second penalty (from the 5 December 2026 track on).</li>
<li><b>Sectors.</b> Each lap is split into three sectors. Purple means your best of the day, green means faster than last time, yellow means slower.</li>
<li><b>Learn from the fastest.</b> On the leaderboard, tap <b>Watch</b> to see a top lap from behind the car, or <b>Ghost</b> to race against it.</li>
</ul>

<p>Want to go deeper? Read the <a href="/guides">racing guides</a>, or look back at <a href="/results">past results</a>.</p>

<h2>Who makes it</h2>
<p>HotLaple is an independent game. Questions, bug reports or ideas: ${contactLine(site)}, or come say hi in the <a href="${DISCORD}" target="_blank" rel="noopener">HotLaple Discord</a>.</p>
`, site, '/about', true);
}

export function privacyPage(site) {
  return shell('Privacy policy', 'What HotLaple stores, how ads work on the site, and your choices.', `
<h1>Privacy policy</h1>
<p class="lede">Last updated November 27, 2026</p>
<p>HotLaple ("we") runs the game at hotlaple.fun. This page explains what information is collected when you play and how it's used.</p>

<h2>No accounts</h2>
<p>You don't sign up and we don't ask for your name, email or any contact details to play.</p>

<h2>What's stored on your device</h2>
<p>The game uses your browser's local storage to remember a random player ID, the driver name you choose, your livery colour, your best times and your sound and camera settings. This stays on your device; clearing your browser's site data removes it.</p>

<h2>What we store on our server</h2>
<p>When you finish a lap, we store your random player ID, the driver name you chose, the day, your lap time, and a recording of your car's path around the track (so others can watch it or race it as a ghost). Driver names and lap times are public on the leaderboard, so don't use your real name if you'd rather not. Like nearly every website, our hosting provider (Cloudflare) briefly processes your IP address to deliver the site and protect it from abuse.</p>
<p>To count visitors, our server turns your network address and browser type into a one-way code that changes every day, and stores that code with the page you opened, your country and whether you're on a phone. It uses no cookies, can't be turned back into your address, and is only used to see how many people visit.</p>
<p>We don't sell this information. To have your laps and name removed, ${contactLine(site)} with your driver name.</p>

<h2>Advertising</h2>
<p>HotLaple is free because it shows ads. Ads are provided by Google AdSense. Google and its partners use cookies and similar technologies to show ads based on your visits to this and other websites and to measure how ads perform.</p>
<ul>
<li>You can turn off personalised ads at <a href="https://adssettings.google.com" rel="noopener">Google Ads Settings</a>, or opt out of many third-party vendors at <a href="https://www.aboutads.info/choices" rel="noopener">aboutads.info</a>.</li>
<li>Learn how Google uses information from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>.</li>
<li>Visitors in the European Economic Area, the UK and Switzerland are asked for consent before personalised ads are shown, through Google's consent message.</li>
</ul>

<h2>Children</h2>
<p>HotLaple isn't directed at children under 13, and we don't knowingly collect personal information from them.</p>

<h2>Changes</h2>
<p>If this policy changes, we'll update the date at the top of this page.</p>

<h2>Contact</h2>
<p>For privacy questions, ${contactLine(site)}.</p>
`, site, '/privacy');
}

export function termsPage(site) {
  return shell('Terms', 'The rules for playing HotLaple.', `
<h1>Terms of use</h1>
<p class="lede">Last updated November 27, 2026</p>
<p>By playing HotLaple you agree to these simple terms.</p>
<h2>Play fair</h2>
<p>Don't cheat, use bots or tamper with the game or its leaderboard. We may remove times or names that look faked, and we may block players who abuse the service.</p>
<h2>Driver names</h2>
<p>Names must not be offensive, hateful or impersonate someone else. Each name can only be used by one player. We may change or remove any name.</p>
<h2>The game</h2>
<p>HotLaple is provided free and as is. We may change, pause or end the game, the leaderboards or any feature at any time, and we're not responsible for lost times or data.</p>
<h2>Contact</h2>
<p>Questions: ${contactLine(site)}.</p>
`, site, '/terms');
}

// ===== Guides: original long-form articles =====
export const GUIDES = [
{ slug: 'faster-lap', title: 'How to set a faster lap', desc: 'Ten practical habits that take seconds off your HotLaple lap time, from the start lights to the chequered flag.', body: `
<p class="lede">Most drivers lose time in the same few places. Fix these and you'll climb the leaderboard on any track, whatever its shape.</p>

<h2>1. Nail the start</h2>
<p>Every lap begins with five red lights coming on one by one. When they go out and turn green, the race is on. The timer starts the moment the lights change, not when you press the gas, so every tenth of a second you wait counts against you.</p>
<p>The catch is that holding the gas before the lights change spins the rear wheels. The car bogs down, smokes its tyres and loses far more than a slow reaction would. The trick is to watch the lights, not the car, and press the instant you see green. With practice your reaction will settle around two tenths of a second.</p>

<h2>2. Learn the track before you push</h2>
<p>A new circuit appears every day, so the first lap is always a learning lap. Drive it at around eight tenths of your full pace. Notice where the big braking zones are, which corners tighten up on the exit, and where a crest hides the next turn. Your second and third laps will usually be faster than if you'd attacked straight away and crashed in sector one.</p>

<h2>3. Brake earlier, then later</h2>
<p>Before the biggest corners you'll see marker boards counting down 150, 100 and 50 metres. On your first few laps, brake at the 150 board. Once you're comfortable, move your braking point one board later each lap until you start running wide. Then step back to the last point that worked. That's your braking marker for the day.</p>

<h2>4. Brake in a straight line</h2>
<p>Tyres only have so much grip. If you ask them to slow the car and turn it at the same time, they give up. Do most of your braking with the wheels pointing straight, ease off the brake as you begin to turn, and you'll carry more speed through the corner and get on the gas sooner.</p>

<h2>5. Use all of the road</h2>
<p>The quickest way through a corner is rarely the shortest. Start from the outside edge, cut to the inside at the apex, and let the car drift back to the outside as you accelerate away. That shape makes the corner as wide and gentle as possible, which means more speed. Our guide to <a href="/guides/racing-line">the racing line</a> explains it in detail.</p>

<h2>6. Kerbs are your friend, grass is not</h2>
<p>The red and white kerbs are part of the track: clipping them costs nothing and lets you straighten the corner. Put two wheels on the grass and you'll feel the car slow down; drop into the gravel and it slows down a lot more. Walls cost the most of all. A lap with one small mistake on the grass is usually faster than a lap where you hit a wall trying to be perfect.</p>

<h2>7. Be smooth with the steering</h2>
<p>Sudden, big steering inputs at high speed are the fastest way to spin. Turn in progressively and unwind the wheel as the corner opens up. If the rear of the car starts to slide, read <a href="/guides/oversteer">how to catch oversteer</a>.</p>

<h2>8. Exit speed beats entry speed</h2>
<p>When a corner leads onto a long straight, the speed you carry out of it lasts all the way down the straight. It's worth giving up a little speed on the way in to get a clean, early exit. A corner that leads into another corner is different: there, a tidy entry matters more.</p>

<h2>9. Read your sectors</h2>
<p>Each lap is split into three sectors, shown as coloured bars under the timer. Purple means your best of the day in that sector, green means faster than your previous lap, yellow means slower. If sector two keeps coming up yellow, that's where to focus your next few laps.</p>

<h2>10. Race a ghost</h2>
<p>Your best lap is saved as a transparent ghost car that drives alongside you. You can also open the leaderboard, tap <b>Ghost</b> next to a faster driver and race their lap directly, or tap <b>Watch</b> to see it from behind their car with their gas, brake and steering shown on screen. Watching where a fast driver brakes is often the quickest way to find a second.</p>

<p><a class="play" href="/">Try it on today's track</a></p>
` },
{ slug: 'racing-line', title: 'The racing line explained', desc: 'What the racing line is, why outside-inside-outside works, and how to find the apex of any corner.', body: `
<p class="lede">The racing line is the path around a track that lets you keep the most speed. Here's how it works and how to find it on a circuit you've never seen before.</p>

<h2>Why the shortest way isn't the fastest</h2>
<p>A car's top cornering speed depends on how tight the corner is. A tight curve forces you to slow down a lot; a wide, sweeping curve can be taken much faster. The racing line uses the full width of the track to turn every corner into the widest, gentlest curve possible. You drive a few extra metres, but you drive them much faster.</p>

<h2>Outside, inside, outside</h2>
<p>For a single corner, the classic line has three parts:</p>
<ul>
<li><b>Turn-in.</b> Approach from the outside edge of the track. This is also where you finish braking.</li>
<li><b>Apex.</b> Steer toward the inside edge and clip it, usually with your inside wheels on the kerb. The apex is the point where you're closest to the inside of the corner.</li>
<li><b>Exit.</b> Unwind the steering and let the car run back out to the outside edge as you accelerate.</li>
</ul>

<h2>Early and late apexes</h2>
<p>Where exactly you clip the inside changes everything. An <b>early apex</b> feels fast on the way in, but it points the car at the outside of the exit too soon, and you'll have to lift or run wide. A <b>late apex</b> means turning in a little later and a little more sharply, so the car is pointing down the next straight sooner and you can get on the gas earlier. For most corners, especially ones before a long straight, a slightly late apex is quicker.</p>

<h2>Corners that come in pairs</h2>
<p>Real circuits link corners together. When a left-hander leads straight into a right-hander, you can't take the ideal line through both. Choose the corner that leads onto the longer straight and give it priority, even if that means a compromised line through the first. The time you gain on the straight is worth more than the time you lose in the first corner.</p>

<h2>Hills change the line</h2>
<p>HotLaple's tracks rise and fall. A corner at the bottom of a dip lets the car squat into the road and grip harder, so you can often carry more speed than you expect. A corner over a crest is the opposite: the car goes light, grip drops, and it's easy to run wide. Brake a little earlier for corners on a crest.</p>

<h2>Finding the line on a new track</h2>
<p>Because every HotLaple circuit is brand new, you'll be finding the line from scratch each day. A good routine:</p>
<ol>
<li>Drive one slow lap and look ahead to see where each corner goes, not just where it starts.</li>
<li>On the next lap, aim for the outside before every corner and the inside kerb at the middle of it.</li>
<li>Watch the minimap in the corner of the screen: it shows the shape of what's coming, which helps with linked corners.</li>
<li>Check the leaderboard and <b>Watch</b> the fastest lap. Fast drivers almost always use more of the track than you think.</li>
</ol>

<p><a class="play" href="/">Practise on today's track</a></p>
` },
{ slug: 'oversteer', title: 'Oversteer: why the rear slides and how to catch it', desc: 'What oversteer is, what causes it in HotLaple, and the simple steps that stop a slide turning into a spin.', body: `
<p class="lede">If the back of your car has ever swung around and left you facing the wrong way, that was oversteer. It's the most common cause of a spin, and it's very fixable.</p>

<h2>What oversteer is</h2>
<p>Oversteer is when the rear tyres lose grip before the front ones. The front of the car keeps turning, the rear slides outward, and the car rotates more than you asked it to. Its opposite, understeer, is when the front tyres give up first and the car pushes straight on instead of turning.</p>

<h2>What causes it in HotLaple</h2>
<p>HotLaple's cars are light, fast and have a lot of grip, but that grip has limits. The rear is most likely to step out when you:</p>
<ul>
<li><b>Turn hard at high speed.</b> A big, sudden steering input in a fast corner asks too much of the rear tyres.</li>
<li><b>Brake while turning.</b> Braking shifts the car's weight forward, which takes grip away from the rear.</li>
<li><b>Hit the gas too hard on the exit</b> of a slow corner, before the car is pointing straight.</li>
<li><b>Go over a crest or a kerb mid-corner,</b> where the rear tyres briefly have less weight on them.</li>
</ul>

<h2>How to catch a slide</h2>
<ol>
<li><b>Ease off the steering.</b> The instinct is to keep turning. Instead, straighten the wheel, or even steer slightly the other way if the slide is big. That's called countersteering.</li>
<li><b>Ease off the gas.</b> Don't stamp on the brake. A gentle lift gives the rear tyres a moment to grip again.</li>
<li><b>Look where you want to go,</b> not at the wall. Your hands tend to follow your eyes.</li>
<li><b>Wait for the car to settle,</b> then build the speed back up smoothly.</li>
</ol>

<h2>How to avoid it in the first place</h2>
<p>Most spins start a second or two before the slide. Brake earlier so you finish braking before you turn. Turn in with one smooth movement rather than several small jerks. On the exit, open the steering first and add the gas second. On the phone controls, short taps on the steer buttons through a fast corner are usually smoother than holding one down the whole way.</p>

<h2>When a little slide is fast</h2>
<p>A small amount of rotation can actually help the car turn into a tight hairpin. Fast drivers sometimes use a brief lift of the gas mid-corner to tuck the nose in. But there's a fine line between a useful slide and a spin, and on a one-lap leaderboard a spin ends your attempt. Learn to drive cleanly first.</p>

<h2>If you do spin</h2>
<p>Tap the back-on-track button (the circular arrow on a phone, or <kbd>R</kbd> on a keyboard) to be placed back on the road facing the right way, or restart the lap with the flag button or <kbd>F</kbd>. Laps are quick, so a fresh start is rarely a big loss.</p>

<p><a class="play" href="/">Put it into practice</a></p>
` },
{ slug: 'how-tracks-are-made', title: 'How a new track is made every day', desc: 'Behind the scenes of HotLaple: how a brand-new circuit, with its own corners, hills and scenery, is generated every day.', body: `
<p class="lede">Every day at midnight US Central time, HotLaple builds a circuit nobody has driven before. Here's how that works, and what it means for the way you race.</p>

<h2>One seed, the same track for everyone</h2>
<p>Each track grows from a single number, or seed, worked out from the date. Feed the same seed into the track builder and you get exactly the same circuit, down to the last kerb, on every phone and computer in the world. That's what makes the leaderboard fair: everyone is racing the same road.</p>

<h2>From scattered points to a circuit</h2>
<p>The builder starts by scattering points across an empty map and wrapping a loop around the outside of them. That rough loop is then broken up: points are pushed in and out to create bends, hairpins and kinks. Finally the loop is smoothed into flowing curves and checked to make sure it never crosses itself, has no impossible corners, and is a sensible length. If a candidate fails any test, it's thrown away and a new one is tried.</p>

<h2>Four styles of circuit</h2>
<p>Each day's track has a character:</p>
<ul>
<li><b>Flowing:</b> long, linked curves that reward a smooth rhythm and carrying speed.</li>
<li><b>High-speed:</b> long straights and fast sweepers. Braking points and exit speed matter most.</li>
<li><b>Technical:</b> tight corners close together. Precision and patience win here.</li>
<li><b>Street:</b> walls close to the road and sharp, right-angled corners, like a city circuit. Mistakes are costly.</li>
</ul>
<p>The style is shown on the home screen before you race, so you know what kind of day it is.</p>

<h2>Hills and scenery</h2>
<p>Once the shape is set, the builder adds elevation: gentle climbs, dips and crests, typically a few metres to a few dozen metres from the lowest to the highest point. Then a venue is chosen, with its own grass, trees, grandstands, mountains or desert, and its own Grand Prix name. Marker boards are placed before the big braking zones, and kerbs are laid on the corners.</p>

<h2>A human check</h2>
<p>An algorithm can make a track that's technically valid but just not fun. So each day's circuit is looked over before it goes live, and swapped for a fresh one if it doesn't feel right.</p>

<h2>What this means for you</h2>
<p>Because the track is new every day, nobody gets to memorise it in advance. Everyone starts from zero at midnight, which keeps the leaderboard open. The skills that transfer from day to day are the fundamentals: <a href="/guides/racing-line">the racing line</a>, <a href="/guides/faster-lap">braking and exits</a>, and <a href="/guides/oversteer">car control</a>. And if you miss a day, you can still practise any of the last seven days' tracks from the <b>Past tracks</b> button.</p>

<p><a class="play" href="/">See today's track</a></p>
` },
];

export function guidesIndex(site) {
  return shell('Racing guides', 'Free guides to driving faster in HotLaple: the racing line, braking, oversteer and how the daily tracks are made.', `
<h1>Racing guides</h1>
<p class="lede">Short, practical guides to help you climb the daily leaderboard.</p>
<ul class="cards">${GUIDES.map(g => `<li><a href="/guides/${g.slug}">${esc(g.title)}</a><p>${esc(g.desc)}</p></li>`).join('')}</ul>
<p>New to the game? Start with <a href="/about">how to play</a>.</p>
`, site, '/guides', true);
}

export function guidePage(site, slug) {
  const g = GUIDES.find(x => x.slug === slug); if (!g) return null;
  const others = GUIDES.filter(x => x !== g);
  return shell(g.title, g.desc, `
<p class="meta"><a href="/guides">Guides</a></p>
<h1>${esc(g.title)}</h1>
${g.body}
<h2>More guides</h2>
<ul class="cards">${others.map(o => `<li><a href="/guides/${o.slug}">${esc(o.title)}</a><p>${esc(o.desc)}</p></li>`).join('')}</ul>
`, site, '/guides/' + slug, true);
}

// ===== Results: built from the real leaderboard =====
const fmtT = t => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(3).padStart(6, '0')}`; };
const longDay = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function resultsIndex(site, days, today) {
  const rows = days.map(d => `<tr><td><a href="/results/${d.day}">${esc(longDay(d.day))}</a>${d.day === today ? ' <span class="meta">(today, still open)</span>' : ''}</td><td>${d.n}</td><td>${esc(d.name)}</td><td class="t">${fmtT(d.best)}</td></tr>`).join('');
  return shell('Daily results', 'Every day\'s HotLaple leaderboard: the winner, the fastest laps and how many drivers raced each daily circuit.', `
<h1>Daily results</h1>
<p class="lede">Every day is a new circuit and a fresh leaderboard. Here's who won each one.</p>
${days.length ? `<table><thead><tr><th>Day</th><th>Drivers</th><th>Winner</th><th>Fastest lap</th></tr></thead><tbody>${rows}</tbody></table>` : '<p>No results yet. Be the first: <a href="/">race today\'s track</a>.</p>'}
<p>Times are a single flying lap of that day's track. To get your name on tomorrow's list, <a href="/">race today</a>.</p>
`, site, '/results');
}

export function resultsDay(site, day, runs, today, races = 0) {
  if (!runs.length) return null;
  const live = day === today, n = runs.length, best = runs[0].time, T = runs.map(r => r.time);
  const rows = runs.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td><td class="t">${fmtT(r.time)}</td><td>${i ? '+' + (r.time - best).toFixed(3) : ''}</td></tr>`).join('');
  const med = n % 2 ? T[(n - 1) / 2] : (T[n / 2 - 1] + T[n / 2]) / 2, within1 = T.filter(t => t - best <= 1).length, top10 = T[Math.min(9, n - 1)] - best;
  const gap = n > 1 ? T[1] - best : null;
  const closeness = gap == null ? '' : gap < 0.1 ? 'an incredibly tight fight at the top' : gap < 0.5 ? 'a close battle for first' : gap < 1.5 ? 'a clear but catchable lead' : 'a dominant lap';
  const summary = n === 1
    ? `${esc(runs[0].name)} was the only driver to set a time, with a ${fmtT(best)}.`
    : `${esc(runs[0].name)} ${live ? 'leads' : 'won'} with a ${fmtT(best)}, ${gap.toFixed(3)} seconds ahead of ${esc(runs[1].name)}: ${closeness}. ${n} drivers ${live ? 'have set' : 'set'} a time${live ? ' so far' : ''}.`;
  const stats = n < 3 ? '' : `
<h2>Race stats</h2>
<ul>
<li><b>Drivers:</b> ${n}</li>
${races ? `<li><b>Races started:</b> ${races.toLocaleString()}${live ? ' so far' : ''}, about ${(races / n).toFixed(1)} per driver</li>` : ''}
<li><b>Fastest lap:</b> ${fmtT(best)} by ${esc(runs[0].name)}</li>
<li><b>Typical lap:</b> ${fmtT(med)} (the median: half the field was faster, half slower)</li>
<li><b>Within a second of the leader:</b> ${within1} driver${within1 === 1 ? '' : 's'}</li>
${n >= 10 ? `<li><b>Gap from 1st to 10th:</b> ${top10.toFixed(3)} seconds</li>` : ''}
</ul>
<h2>What the numbers say</h2>
<p>${within1 > 2 ? `With ${within1} drivers inside a second of the top time, this circuit rewarded consistency: small mistakes decided the order.` : `Only ${within1 === 1 ? 'the leader was' : within1 + ' drivers were'} within a second of the top time, so the fastest lap stood out from the field.`}
The gap between the winner and a typical lap was ${(med - best).toFixed(2)} seconds${med - best > 3 ? ', which usually comes down to braking points and getting a clean exit from the slowest corners' : ', a sign that most drivers found a similar line'}.
If you raced this track and want to find time, the guides on <a href="/guides/faster-lap">setting a faster lap</a> and <a href="/guides/racing-line">the racing line</a> cover where most drivers lose it.</p>`;
  return shell(`${live ? 'Live leaderboard' : 'Results'}: ${longDay(day)}`, `The HotLaple leaderboard for ${longDay(day)}: ${n} drivers, fastest lap ${fmtT(best)} by ${runs[0].name}.`, `
<p class="meta"><a href="/results">All results</a></p>
<h1>${live ? 'Today\'s leaderboard' : esc(longDay(day))}</h1>
<p class="lede">${live ? esc(longDay(day)) + '. ' : ''}${summary}${live ? ' The leaderboard stays open until midnight US Central time.' : ''}</p>
<table><thead><tr><th>#</th><th>Driver</th><th>Lap</th><th>Gap</th></tr></thead><tbody>${rows}</tbody></table>
${stats}
<p>${live ? 'Think you can beat it? <a href="/">Race today\'s track</a>.' : 'You can still practise this day\'s circuit from the <b>Past tracks</b> button for a week after it ran. <a href="/">Play HotLaple</a>.'}</p>
`, site, '/results/' + day, n >= 5);
}

export function contactPage(site) {
  return shell('Contact', 'How to get in touch with HotLaple: questions, bug reports, ideas and requests to remove your data.', `
<h1>Contact</h1>
<p class="lede">HotLaple is made by an independent developer, and every message gets read.</p>
<p>Email: ${site.contact ? `<a href="mailto:${esc(site.contact)}">${esc(site.contact)}</a>` : 'coming soon'}</p>
<p>Discord: <a href="${DISCORD}" target="_blank" rel="noopener">join the HotLaple server</a> to chat with other drivers, share lap times and report bugs.</p>
<h2>Good things to include</h2>
<ul>
<li><b>Bug reports:</b> what you were doing, the device and browser, and the date of the track.</li>
<li><b>Leaderboard problems:</b> your driver name and the day.</li>
<li><b>Removing your data:</b> your driver name, and we'll delete your laps and name. See the <a href="/privacy">privacy policy</a> for what's stored.</li>
<li><b>Ideas:</b> new features, track styles, anything. They're very welcome.</li>
</ul>
`, site, '/contact');
}

export function notFoundPage(site) {
  return shell('Page not found', 'This page does not exist.', `
<h1>Wrong turn</h1>
<p class="lede">That page doesn't exist. It might have moved, or the address might have a typo.</p>
<p><a class="play" href="/">Race today's track</a></p>
<p>Or try the <a href="/guides">racing guides</a> or <a href="/results">daily results</a>.</p>
`, { ...site, adsenseClient: '' }, '/404');
}

export function sponsorPage(site, st, prices) {
  const n = v => Number(v || 0).toLocaleString('en-US');
  const price = p => p ? esc(p) : 'Ask for pricing';
  const mail = site.contact ? `mailto:${site.contact}?subject=${encodeURIComponent('HotLaple billboard')}` : '/contact';
  return shell('Advertise on HotLaple', 'Put your brand on the billboards of a daily F1-style racing game played thousands of times a day.', `
<h1>Your brand, on the track</h1>
<p class="lede">HotLaple is a free daily F1-style racing game. Every day there's a new track, and players race it again and again to climb the leaderboard. Your billboard sits right on the circuit, where every driver passes it on every lap.</p>
<div class="stats">
<div><b>${n(st.today.races)}</b><span>races today so far</span></div>
<div><b>${n(st.today.visitors)}</b><span>players today so far</span></div>
<div><b>${n(st.views)}</b><span>passes of each board a month (est.)</span></div>
</div>
<p class="small">Yesterday: ${n(st.yday.races)} races by ${n(st.yday.visitors)} players. Players race about ${n(st.perPlayer)} laps each per day, and every lap passes every board. Live numbers from HotLaple's own servers, updated every 10 minutes.</p>
<h2>Placements</h2>
<div class="spot"><img src="/sponsor/start.jpg" alt="Billboards either side of the start line" loading="lazy" width="960" height="600">
<h3>Start-line billboards · ${price(prices.start)}</h3>
<p>Two boards either side of the track, right in front of the start gantry. Every driver stares straight at them while the start lights count down, before every single race.</p></div>
<div class="spot"><img src="/sponsor/corner.jpg" alt="A big billboard at a braking zone" loading="lazy" width="960" height="600">
<h3>Braking-zone billboards · ${price(prices.corner)}</h3>
<p>Three big boards facing the drivers at the heaviest braking points on every track, where players are slowing down and looking ahead. Your artwork appears on all three.</p></div>
<div class="spot"><img src="/sponsor/bridge.jpg" alt="The sponsor bridge over the track" loading="lazy" width="960" height="600">
<h3>Track bridge · ${price(prices.bridge)}</h3>
<p>The banner on the bridge over the track, on both sides. Every car drives straight under it, every lap. It also shows in replays and in the daily highlight videos posted on social media.</p></div>
<div class="spot">
<h3>Fence boards · ${price(prices.fence)}</h3>
<p>The boards along the trackside fences on the straights. A lower-cost way to be seen on every lap.</p></div>
<h2>How it works</h2>
<ul>
<li>Send your logo or artwork (a wide image works best, or just your name and colours) and the dates you want.</li>
<li>Your billboard goes live on every track for the whole period. No code or setup on your side.</li>
<li>We send you the numbers: races and players on each day your board was up.</li>
<li>Family-friendly brands only: no gambling, alcohol, vaping or adult content.</li>
</ul>
<p><a class="play" href="${esc(mail)}">Get in touch</a></p>
<p class="small">HotLaple also has a growing player community on <a href="${DISCORD}" target="_blank" rel="noopener">Discord</a>.</p>
<style>.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0 6px}.stats div{background:#f0f3f5;border-radius:14px;padding:14px 10px;text-align:center}.stats b{display:block;font-size:26px}.stats span{font-size:13px;color:#5a6670}
.small{font-size:13px;color:#5a6670}.spot{margin:18px 0}.spot img{width:100%;height:auto;border-radius:14px;display:block;margin-bottom:8px}.spot h3{margin:6px 0 4px}
@media (max-width:560px){.stats{grid-template-columns:1fr}}</style>
`, site, '/sponsor', true);
}
