/* HotLaple multiplayer: 6-car, one-lap races on today's track.
   Lobby (one Durable Object) groups players who join within a few seconds of each other into a Room.
   Room (one Durable Object per race) runs the countdown, fills empty grid slots with bots, relays every
   car's position to the others, and decides the finishing order. One player's device (the host) drives the bots
   and sends them to everyone; if the host leaves, the next player takes over. */

const CARS = 6, LAPS = 1;
const FILL_MS = 12000;      // how long a room waits for more people after the first one joins
const LOCK_LEAD = 6500;     // the grid is locked this long before the lights go out (time for the lights to come on)
const AFTER_FIRST = 30000;  // after the first human finishes, everyone else has this long before the results are final
const MAX_RACE = 8 * 60000; // a room never lives longer than this once the lights are out

const BOT_NAMES = ['Kerb Kev', 'Apex Annie', 'Slipstream Sam', 'Late Brake Lou', 'Pit Lane Pete', 'Gravel Gary', 'Tyre Tina', 'Chicane Charlie',
  'Hairpin Hank', 'Draft Dana', 'Sector Sue', 'Pole Paulo', 'Flat-Out Flo', 'Diffuser Del', 'Lockup Larry', 'Rev Ronnie', 'Grid Greta', 'Turbo Tomas'];

function rng(seed){ let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function regionFor(cont, lon){
  if (cont === 'NA') return lon < -100 ? 'wnam' : 'enam';
  return { SA: 'sam', EU: 'weur', AS: 'apac', OC: 'oc', AF: 'afr' }[cont] || null;
}
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);

export class Lobby {
  constructor(state, env){ this.state = state; this.env = env; this.open = new Map(); this.seen = new Map(); }   // open: track key -> { id, made, n }; seen: player id -> last heartbeat
  async fetch(req){
    const url = new URL(req.url);
    // who's online: every open game sends a heartbeat; anyone heard from in the last 70 seconds counts
    if (url.pathname === '/mp/online'){
      const now = Date.now(), id = clean(url.searchParams.get('pid'), 40);
      if (id) this.seen.set(id, now);
      let n = 0; for (const [k, t] of this.seen){ if (now - t > 70000) this.seen.delete(k); else n++; }
      return new Response(JSON.stringify({ n }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    const track = clean(url.searchParams.get('track'), 40);
    if (!/^\d{4}-\d{2}-\d{2}(~\d+)?$/.test(track)) return new Response('bad track', { status: 400 });
    const now = Date.now(); let r = this.open.get(track);
    // join the room that's filling for this track, unless it's full or about to lock
    if (!r || r.n >= CARS || now - r.made > FILL_MS - 2500){ r = { id: crypto.randomUUID(), made: now, n: 0, hint: regionFor(url.searchParams.get('cont'), +url.searchParams.get('lon')) }; this.open.set(track, r); }
    r.n++;
    for (const [k, v] of this.open) if (now - v.made > 60000) this.open.delete(k);
    // the room runs in the data-centre region of whoever started it, so the round trip for players is short
    const stub = r.hint ? this.env.ROOM.get(this.env.ROOM.idFromName(r.id), { locationHint: r.hint }) : this.env.ROOM.get(this.env.ROOM.idFromName(r.id));
    url.searchParams.set('room', r.id);
    return stub.fetch(new Request(url.toString(), req));
  }
}

export class Room {
  constructor(state, env){
    this.state = state; this.env = env;
    this.players = [];        // { ws, id, name, liv, slot, fin, left, last }
    this.phase = 'wait'; this.made = 0; this.lockAt = 0; this.goAt = 0; this.track = ''; this.roster = null;
    this.botTimes = {}; this.botProg = {}; this.hostSlot = -1; this.results = null; this.timers = [];
  }
  send(p, m){ try { p.ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch(e){} }
  all(m, except){ const s = JSON.stringify(m); for (const p of this.players) if (!p.left && p !== except) this.send(p, s); }
  live(){ return this.players.filter(p => !p.left); }
  later(ms, fn){ this.timers.push(setTimeout(fn, Math.max(0, ms))); }

  async fetch(req){
    if (req.headers.get('upgrade') !== 'websocket') return new Response('expected a websocket', { status: 426 });
    const url = new URL(req.url);
    if (this.phase !== 'wait' || this.live().length >= CARS) return new Response('race already started', { status: 409 });
    const pair = new WebSocketPair(), ws = pair[1]; ws.accept();
    const p = { ws, id: clean(url.searchParams.get('pid'), 40) || crypto.randomUUID(), name: clean(url.searchParams.get('name'), 16) || 'Driver',
      liv: Math.max(0, Math.min(5, Number(url.searchParams.get('liv')) | 0)), fin: null, left: false, prog: -1e9, last: Date.now() };
    if (!this.made){ this.made = Date.now(); this.track = clean(url.searchParams.get('track'), 40); this.lockAt = this.made + FILL_MS; this.later(FILL_MS, () => this.lock()); }
    this.players.push(p);
    ws.addEventListener('message', ev => this.onMsg(p, ev.data));
    ws.addEventListener('close', () => this.onLeave(p));
    ws.addEventListener('error', () => this.onLeave(p));
    this.send(p, { t: 'hello', now: Date.now(), lockAt: this.lockAt, you: p.id, cars: CARS, laps: LAPS });
    this.all({ t: 'lobby', now: Date.now(), n: this.live().length, names: this.live().map(x => x.name), lockAt: this.lockAt });
    // a full grid doesn't need to wait
    if (this.live().length >= CARS){ this.lockAt = Math.min(this.lockAt, Date.now() + 1500); this.later(1500, () => this.lock()); this.all({ t: 'lobby', now: Date.now(), n: CARS, names: this.live().map(x => x.name), lockAt: this.lockAt }); }
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  onMsg(p, raw){
    let m; try { m = JSON.parse(raw); } catch(e){ return; }
    p.last = Date.now();
    if (m.t === 'ping'){ this.send(p, { t: 'pong', c: m.c, s: Date.now() }); return; }
    if (m.t === 's' && (this.phase === 'race' || this.phase === 'done') && Array.isArray(m.p) && m.p.length >= 7 && m.p.length <= 9){   // position: x, z, y, heading, progress, race time, speed, velocity x, velocity z
      p.prog = +m.p[4] || p.prog;
      this.all({ t: 's', k: p.slot, p: m.p.map((v, i) => i === 5 ? Math.round(+v * 1000) / 1000 : Math.round(+v * 100) / 100) }, p); return;
    }
    // a player whose tab went to the background can't drive the bots: hand them to someone who's still playing
    if (m.t === 'away' || m.t === 'back'){ p.away = m.t === 'away';
      if (p.away && p.slot === this.hostSlot && this.phase !== 'wait'){ const next = this.live().find(x => !x.away); if (next){ this.hostSlot = next.slot; this.all({ t: 'host', k: next.slot }); } }
      return; }
    // the bots, from the host only: pass them on, and keep how far each has got for the results
    if (m.t === 'b' && this.phase === 'race' && p.slot === this.hostSlot && Array.isArray(m.a)){
      for (const a of m.a) if (Array.isArray(a)) this.botProg[a[0]] = +a[5] || 0;
      this.all({ t: 'b', rt: +m.rt || 0, a: m.a.slice(0, CARS) }, p); return;
    }
    if (m.t === 'botfin' && this.phase === 'race' && p.slot === this.hostSlot){
      const r = this.roster && this.roster[m.k], v = +m.time; if (r && r.bot && this.botTimes[m.k] == null && v > 10 && v < 2000) this.botTimes[m.k] = Math.round(v * 1000) / 1000;
      return;
    }
    if (m.t === 'fin' && this.phase === 'race' && p.fin == null){
      const v = +m.time; if (!(v > 20 && v < 2000)) return;
      p.fin = Math.round(v * 1000) / 1000; this.all({ t: 'fin', k: p.slot, time: p.fin });
      if (!this.firstFin){ this.firstFin = Date.now(); this.later(AFTER_FIRST, () => this.end()); }
      this.maybeEnd();
    }
  }

  onLeave(p){
    if (p.left) return; p.left = true;
    if (this.phase === 'wait') this.players = this.players.filter(x => x !== p);
    this.all({ t: this.phase === 'wait' ? 'lobby' : 'left', now: Date.now(), k: p.slot, n: this.live().length, names: this.live().map(x => x.name), lockAt: this.lockAt });
    // the host left: the next player still here runs the bots from now on
    if (this.phase !== 'wait' && p.slot === this.hostSlot){ const next = this.live().find(x => !x.away) || this.live()[0]; if (next){ this.hostSlot = next.slot; this.all({ t: 'host', k: next.slot }); } }
    if (this.phase === 'race') this.maybeEnd();
  }

  // bot pace comes from today's real leaderboard so they're a fair fight: one quick, a few mid-pack, one slow
  async botTargets(n){
    const out = [];
    try {
      if (this.env.DB){
        const rows = (await this.env.DB.prepare('SELECT time FROM runs WHERE game = ?1 AND day = ?2 AND time > 20 ORDER BY time').bind('gridline', this.track).all()).results || [];
        if (rows.length >= 20){ const at = q => rows[Math.min(rows.length - 1, Math.floor(q * rows.length))].time; for (const q of [.3, .45, .6, .72, .85, .92].slice(0, n)) out.push(at(q)); }
      }
    } catch(e){}
    return out;   // empty: the game falls back to pace set from the track length
  }

  async lock(){
    if (this.phase !== 'wait') return;
    const humans = this.live(); if (!humans.length){ this.phase = 'gone'; return; }
    this.phase = 'locked';
    const seed = (Math.random() * 2 ** 32) >>> 0, R = rng(seed);
    const nb = CARS - humans.length, targets = await this.botTargets(nb);
    const names = BOT_NAMES.slice(); for (let i = names.length - 1; i > 0; i--){ const j = Math.floor(R() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    const cars = humans.map(p => ({ name: p.name, liv: p.liv, bot: false, p }));
    for (let i = 0; i < nb; i++) cars.push({ name: names[i], liv: Math.floor(R() * 6), bot: true, target: targets[i] || null, skill: i });
    // grid order is shuffled: nobody gets pole just for joining first
    for (let i = cars.length - 1; i > 0; i--){ const j = Math.floor(R() * (i + 1)); [cars[i], cars[j]] = [cars[j], cars[i]]; }
    this.roster = cars.map((c, slot) => { if (c.p) c.p.slot = slot; return { slot, name: c.name, liv: c.liv, bot: c.bot, target: c.target, skill: c.skill, id: c.p ? c.p.id : null }; });
    this.goAt = Date.now() + LOCK_LEAD; this.hostSlot = humans[0].slot;   // the first to join drives the bots
    for (const p of humans) this.send(p, { t: 'start', now: Date.now(), goAt: this.goAt, seed, you: p.slot, host: this.hostSlot, laps: LAPS, track: this.track, roster: this.roster });
    this.later(LOCK_LEAD, () => { this.phase = 'race'; });
    this.later(LOCK_LEAD + MAX_RACE, () => this.end());
  }

  maybeEnd(){
    if (this.phase !== 'race' || !this.roster) return;
    const live = this.live();
    if (!live.length){ this.end(); return; }
    if (live.every(p => p.fin != null)) this.end();
  }

  end(){
    if (this.phase === 'done' || !this.roster) return; this.phase = 'done';
    const rows = this.roster.map(r => {
      if (r.bot) return { slot: r.slot, name: r.name, bot: true, time: this.botTimes[r.slot] ?? null, prog: this.botProg[r.slot] ?? -1e9 };
      const p = this.players.find(x => x.slot === r.slot);
      const gone = !p || p.left; return { slot: r.slot, name: r.name, bot: false, time: p ? p.fin : null, left: gone, prog: gone && (!p || p.fin == null) ? -1e9 : p.prog };   // left without finishing: last
    });
    // finishers by time, then everyone else by how far they got
    rows.sort((a, b) => (a.time == null) - (b.time == null) || (a.time != null ? a.time - b.time : b.prog - a.prog));
    this.results = rows.map((r, i) => ({ pos: i + 1, slot: r.slot, name: r.name, bot: r.bot, time: r.time, dnf: r.time == null && !!r.left, left: !!r.left }));   // DNF = left the race; still out on track = no time yet
    this.all({ t: 'results', rows: this.results });
    for (const t of this.timers) clearTimeout(t);
    setTimeout(() => { for (const p of this.players) try { p.ws.close(1000, 'race over'); } catch(e){} }, 20000);
  }
}
