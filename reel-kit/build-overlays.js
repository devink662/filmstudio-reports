// Renders the three 1080x1920 transparent overlay grids for the reel.
// Usage: node build-overlays.js <path-to-lucide-static/icons> <out-dir>
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [iconDir, outDir] = process.argv.slice(2);
if (!iconDir || !outDir) {
  console.error('usage: node build-overlays.js <lucide icons dir> <out dir>');
  process.exit(1);
}

const TIERS = [
  { label: 'gets views', color: ['#ff5f6d', '#ffc371'] },
  { label: 'gets subscribers', color: ['#4facfe', '#00f2fe'] },
  { label: 'gets clients', color: ['#43e97b', '#38f9d7'] },
];

// Three rounds, each with 3 tiers x 3 tiles: [caption, lucide icon].
const ROUNDS = [
  [ // what you make
    [['trend reaction Shorts', 'flame'], ['"I tested it" videos', 'flask-conical'], ['ranked lists', 'list-ordered']],
    [['a recurring series', 'repeat'], ['behind the scenes', 'clapperboard'], ['one-problem tutorials', 'graduation-cap']],
    [['client breakdowns', 'briefcase'], ['before & after edits', 'square-split-horizontal'], ['FAQs about your service', 'messages-square']],
  ],
  [ // how you package it
    [['curiosity-gap titles', 'type'], ['high-contrast thumbnails', 'image'], ['a 3-second hook', 'zap']],
    [['a set upload day', 'calendar-check'], ['a signature look', 'fingerprint'], ['end screens to the next video', 'circle-arrow-right']],
    [['talking straight to camera', 'video'], ['real results on screen', 'chart-column-increasing'], ['one clear call to action', 'megaphone']],
  ],
  [ // what you do around it
    [['posting Shorts daily', 'smartphone'], ['collabs', 'users'], ['hot takes', 'swords']],
    [['replying to comments', 'message-circle-reply'], ['community posts', 'layout-list'], ['sharing your process', 'footprints']],
    [['pinned-comment link', 'link-2'], ['a free lead magnet', 'gift'], ['showing your numbers', 'badge-dollar-sign']],
  ],
];

// Vertical position of each tier's heading (px from top). The gap between
// tiers 1 and 2 leaves room for your face.
const TIER_TOP = [150, 860, 1340];

function icon(name) {
  return fs.readFileSync(path.join(iconDir, `${name}.svg`), 'utf8')
    .replace(/width="24"/, 'width="96"').replace(/height="24"/, 'height="96"')
    .replace(/stroke-width="2"/, 'stroke-width="1.8"');
}

function page(round) {
  const tiers = round.map((tiles, t) => `
    <section style="top:${TIER_TOP[t]}px">
      <h2>${TIERS[t].label}</h2>
      <div class="row">
        ${tiles.map(([cap, ic]) => `
          <figure>
            <div class="tile" style="background:linear-gradient(135deg,${TIERS[t].color[0]},${TIERS[t].color[1]})">${icon(ic)}</div>
            <figcaption>${cap}</figcaption>
          </figure>`).join('')}
      </div>
    </section>`).join('');
  return `<!DOCTYPE html><html><head><style>
    html,body{margin:0;width:1080px;height:1920px;background:transparent;font-family:Inter,sans-serif}
    section{position:absolute;left:0;right:0;text-align:center}
    h2{margin:0 0 22px;font:800 76px/1 Inter;color:#fff;letter-spacing:-1px;
       text-shadow:0 0 2px #000,0 4px 14px rgba(0,0,0,.75),0 0 30px rgba(0,0,0,.4)}
    .row{display:flex;justify-content:center;gap:44px}
    figure{margin:0;width:230px}
    .tile{width:230px;height:200px;border-radius:26px;display:flex;align-items:center;justify-content:center;
          color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.45);border:4px solid rgba(255,255,255,.9)}
    .tile svg{filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))}
    figcaption{margin-top:12px;font:700 30px/1.15 Inter;color:#fff;
       text-shadow:0 0 2px #000,0 2px 8px rgba(0,0,0,.85)}
  </style></head><body>${tiers}</body></html>`;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  for (let i = 0; i < ROUNDS.length; i++) {
    await p.setContent(page(ROUNDS[i]));
    await p.evaluate(() => document.fonts.ready);
    const out = path.join(outDir, `overlay-${i + 1}.png`);
    await p.screenshot({ path: out, omitBackground: true });
    console.log('wrote', out);
  }
  await browser.close();
})();
