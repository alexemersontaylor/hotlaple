// About, privacy and terms pages for hotlaple.fun (needed for Google AdSense approval).
// Text only, no tracking. Edit SITE in worker.js to change the contact email.

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function shell(title, desc, body, site) {
  const head = site.adsenseClient
    ? `<meta name="google-adsense-account" content="${esc(site.adsenseClient)}">\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseClient)}" crossorigin="anonymous"></script>`
    : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · HotLaple</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://hotlaple.fun${title === 'About' ? '/about' : title === 'Privacy policy' ? '/privacy' : '/terms'}">
${head}
<style>
:root{--ink:#121a20;--muted:#5a6a74;--accent:#ffcc00}
*{box-sizing:border-box}
body{margin:0;background:#f4f6f8;color:var(--ink);font:16px/1.65 Rubik,system-ui,-apple-system,"Segoe UI",sans-serif}
header{background:#0b1014;padding:16px 20px}
header a{color:#fff;text-decoration:none;font:900 26px/1 Rubik,system-ui,sans-serif;font-style:italic;letter-spacing:-.03em}
header a i{background:var(--accent);color:var(--ink);padding:0 6px;border-radius:6px;margin-left:2px}
main{max-width:720px;margin:0 auto;padding:28px 20px 40px}
h1{font-size:32px;line-height:1.15;margin:0 0 6px}
h2{font-size:20px;margin:28px 0 6px}
p,li{color:#2b363e}
.lede{color:var(--muted);margin-top:0}
.play{display:inline-block;margin:10px 0 4px;background:var(--accent);color:#1a1400;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:14px;box-shadow:0 4px 0 #c79f00}
a{color:#0b5cad}
footer{max-width:720px;margin:0 auto;padding:0 20px 40px;color:var(--muted);font-size:14px}
footer a{color:var(--muted);margin-right:14px}
kbd{font:700 13px Rubik,system-ui,sans-serif;background:#e6ebef;border-radius:6px;padding:1px 6px}
</style>
</head>
<body>
<header><a href="/">Hot<i>Laple</i></a></header>
<main>
${body}
</main>
<footer><a href="/">Play</a><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a> © ${new Date().getUTCFullYear()} HotLaple</footer>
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
<li><b>Sectors.</b> Each lap is split into three sectors. Purple means your best of the day, green means faster than last time, yellow means slower.</li>
<li><b>Learn from the fastest.</b> On the leaderboard, tap <b>Watch</b> to see a top lap from behind the car, or <b>Ghost</b> to race against it.</li>
</ul>

<h2>Who makes it</h2>
<p>HotLaple is an independent game. Questions, bug reports or ideas: ${contactLine(site)}.</p>
`, site);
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
`, site);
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
`, site);
}
