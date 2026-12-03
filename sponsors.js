// ===== Billboard sponsors =====
// Each sponsor shows on the placements listed in `slots`, on every track, from `from` to `to` (YYYY-MM-DD, both included).
//   slots: 'bridge' – the sponsor bridge over the track (one sponsor at a time)
//          'start'  – the two billboards either side of the track just before the start gantry, seen from the grid during the start lights
//          'corner' – the three big billboards at the heaviest braking zones (one sponsor gets all three, or up to three share)
//          'fence'  – the boards along the trackside fences (each sponsor gets about 3 in 8 of them)
//   Artwork: either `img` (a data: URL of a PNG/JPG, wide: about 4:1 for corner boards, 10:1 for bridge, 6:1 for fence)
//            or plain `text` with `bg` and `fg` colours.
// Unsold big billboards show "YOUR AD HERE · hotlaple.fun/sponsor". Unsold bridge and fence boards keep the made-up brands.
// Example:
//   { name: 'Acme Energy', slots: ['corner'], text: 'ACME ENERGY', bg: '#e0392b', fg: '#ffffff', from: '2026-12-05', to: '2026-12-11' },
export const SPONSORS = [
];

// Shown on hotlaple.fun/sponsor. Leave a price empty to show "Ask for pricing".
export const SPONSOR_PRICES = { start: '', bridge: '', corner: '', fence: '' };
