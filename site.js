// ===== Ads and site settings: the only lines you need to edit for ads =====
// adsenseClient: your AdSense publisher ID, like 'ca-pub-1234567890123456' (empty = no ads, placeholders show)
// slots: the ad unit IDs from AdSense > Ads > By ad unit (each a number like '1234567890'); empty = that spot stays blank
// gameAds: load ad code on the game page. Keep false until AdSense has approved the site (Google rejected it once for ad
//          code on the game screen). When true, only slots that have an ID show. Recommended: set only `board`, the ad in the
//          leaderboard card, which appears after a lap once at least 5 drivers are listed. Leave left/right/top empty: those
//          sit beside live gameplay, which is the kind of screen Google flagged.
// contact: the email shown on the About / Privacy / Contact pages
export const SITE = {
  adsenseClient: 'ca-pub-9362722922688516',
  gameAds: false,
  slots: { left: '', right: '', top: '', bottom: '', board: '' },
  // Google H5 game ads (need gameAds: true, and the site accepted for H5 Games Ads in AdSense):
  //   breaks: a full-screen ad when starting the next lap, once every `every` finished laps (never mid-race)
  //   rewards: an optional ad that unlocks racing the top-3 ghosts for the day (free if there's no ad to show)
  //   test: true shows Google's test ads instead of real ones, to check it works before going live
  h5: { breaks: false, rewards: false, every: 5, test: false },
  contact: 'alexanderemersontaylor@gmail.com',
};
