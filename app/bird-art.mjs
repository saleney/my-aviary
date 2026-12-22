// Birds drawn in code, in the style of the two birds at the top of the Aviary:
// a pebble body, a wing patch, a beak, an eye and each species' main markings.
// No image generator is used. Shared by the site and by scripts/import-ebird.mjs.

// Body proportions Salene chose on 22 Dec 2026 (just a little slimmer than round).
export const SHAPE = { w: 0.955, h: 1.0125 };

const BODY = "M96 50 C130 49 147 79 146 111 C145 144 123 167 95 167 C66 167 44 146 44 113 C44 78 62 51 96 50 Z";
const INK = "#252622";
const CREAM = "#f3efe4";

// ---- Small drawing helpers (body coordinates: head top-right, tail lower-left) ----
const cap = (c, d = 80) => `<path d="M30 30 H170 V${d} Q126 ${d - 10} 104 ${d + 5} Q74 ${d - 4} 30 ${d} Z" fill="${c}"/>`;
const hood = (c, cy = 66, ry = 40) => `<ellipse cx="114" cy="${cy}" rx="56" ry="${ry}" fill="${c}"/>`;
const cheek = (c, cx = 118, cy = 96, rx = 27, ry = 13) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const bib = (c, low = 126) => `<path d="M114 104 Q134 100 150 104 L150 ${low} Q130 ${low + 8} 114 ${low - 10} Z" fill="${c}"/>`;
const breast = (c, cx = 120, cy = 126, rx = 33, ry = 36) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const belly = (c, cy = 158, rx = 38, ry = 18) => `<ellipse cx="104" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const back = (c) => `<path d="M30 30 H96 Q70 80 58 170 H30 Z" fill="${c}"/>`;
const brow = (c, w = 6) => `<path d="M104 72 Q122 63 146 68" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const eyeStripe = (c, w = 5) => `<path d="M104 82 Q124 78 148 83" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const nape = (c, cx = 98, cy = 70) => `<ellipse cx="${cx}" cy="${cy}" rx="9" ry="8" fill="${c}"/>`;
const streaks = (c, pts = [[108, 112], [122, 106], [136, 112], [114, 132], [130, 130], [104, 150], [122, 148]]) =>
  `<g fill="${c}">${pts.map(([x, y]) => `<path d="M${x} ${y} q4 7 0 13 q-4 -6 0 -13Z"/>`).join("")}</g>`;
const bars = (c, rows = [104, 116, 128]) => rows.map((y) => `<path d="M64 ${y} l30 -4" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join("");
const spots = (c, pts = [[70, 106], [84, 112], [72, 124], [88, 128]]) => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="${c}"/>`).join("");
const scallops = (c) => `<path d="M58 132 q8 6 16 0 q8 6 16 0 q8 6 16 0 M54 146 q8 6 16 0 q8 6 16 0 q8 6 16 0" stroke="${c}" stroke-width="2" fill="none" opacity=".55"/>`;

// Tails sit behind the body. len: short 30, medium 46, long 70+.
const tail = (c, len = 40, edge) => {
  const tx = 60 - len * 0.72, ty = 148 + len * 0.62;
  const body = `<path d="M58 140 L${tx} ${ty} L${tx + 15} ${ty + 6} L74 158 Z" fill="${c}"/>`;
  const rim = edge ? `<path d="M${tx + 1} ${ty + 2} L${tx + 15} ${ty + 6}" stroke="${edge}" stroke-width="4" stroke-linecap="round"/>` : "";
  return body + rim;
};
const forkTail = (c, len = 46) => {
  const tx = 60 - len * 0.72, ty = 148 + len * 0.62;
  return `<path d="M58 140 L${tx - 4} ${ty - 4} L${tx + 9} ${ty - 2} L${tx + 18} ${ty + 8} L74 158 Z" fill="${c}"/>`;
};

// Crests sit on top of the head.
const crest = (c, kind = "spike") => ({
  spike: `<path d="M98 56 L114 6 L124 54 Z" fill="${c}"/>`,
  double: `<path d="M92 60 L80 10 L104 44 L104 12 L122 56 Z" fill="${c}"/>`,
  tuft: `<path d="M126 56 Q138 38 150 50 Q140 50 136 60 Z" fill="${c}"/>`,
  back: `<path d="M84 64 L60 50 L74 72 Z" fill="${c}"/>`,
  nub: `<path d="M100 54 L108 34 L118 52 Z" fill="${c}"/>`,
}[kind]);
const plume = (c) => `<path d="M90 66 Q60 80 42 112 M92 70 Q66 88 52 120" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;

// ---- Species ----------------------------------------------------------------
// body / wing: main colours. beak: { len, color, hook, thick }. eye: { color, ring }.
// perch: "branch" (default), "water" or "ground".
export const drawings = {
  "american-crow": { body: "#2c2d31", wing: "#3a3c41", beak: { len: 22, color: "#1d1e20", thick: true },
    under: tail("#2c2d31", 46) },
  "asian-tit": { body: "#8d9399", wing: "#7d848b", beak: { len: 10, color: INK },
    under: tail("#55595e", 40, "#e9e6df"),
    clip: breast("#ece8de", 120, 132, 34, 40) + cap("#232527", 82) + cheek(CREAM, 118, 96, 28, 13) + `<path d="M120 104 L132 104 L130 166 L122 166 Z" fill="#232527"/>` + nape("#a8b38a", 90, 76),
    wingExtra: bars(CREAM, [112]) },
  "black-kite": { body: "#6b5444", wing: "#4f3e32", beak: { len: 14, color: "#2a2522", hook: true, cere: "#d9b34a" },
    under: forkTail("#5a4739", 56),
    clip: hood("#8a7461", 64, 34) + streaks("#4f3e32", [[110, 116], [126, 112], [138, 122], [118, 136], [132, 140]]),
    eye: { color: "#d9b34a" } },
  "black-crowned-night-heron": { body: "#aeb3b6", wing: "#9aa0a4", beak: { len: 26, color: "#1d1e20", thick: true }, perch: "water",
    clip: back("#2d3a42") + cap("#2d3a42", 84) + cheek("#f2f0ea", 120, 104, 30, 18) + breast("#ecebe6", 122, 132, 30, 38),
    over: plume(CREAM), eye: { color: "#c23b2e" } },
  "brown-eared-bulbul": { body: "#808792", wing: "#6f6a62", beak: { len: 18, color: INK },
    under: tail("#6f6a62", 62),
    clip: cheek("#8a5a3e", 116, 94, 22, 12) + `<g stroke="#c9ccd1" stroke-width="2" opacity=".8"><path d="M96 62 l8 4 M110 58 l8 4 M118 112 l8 4 M110 126 l8 4 M124 136 l8 4"/></g>` },
  "california-scrub-jay": { body: "#4b74b0", wing: "#5b84c0", beak: { len: 18, color: INK },
    under: tail("#4b74b0", 66),
    clip: breast("#d9d7d1", 122, 132, 32, 38) + `<path d="M112 108 Q128 116 148 108" stroke="#4b74b0" stroke-width="5" fill="none"/>` + cheek("#3a4c66", 120, 90, 22, 9) + brow(CREAM, 4) + back("#8c8478") },
  "canada-goose": { body: "#8b7a66", wing: "#6d5e4e", beak: { len: 16, color: "#1d1e20", thick: true }, perch: "water",
    clip: hood("#1f2022", 62, 34) + cheek(CREAM, 116, 92, 20, 12) + breast("#d8cbb8", 126, 140, 28, 30) + scallops("#e9dfcf") },
  "coal-tit": { body: "#7f8780", wing: "#6d746d", beak: { len: 9, color: INK },
    under: tail("#5b615b", 34),
    clip: belly("#e1cfae", 152, 40, 24) + cap("#222426", 82) + cheek(CREAM, 118, 96, 26, 12) + bib("#222426", 122) + nape(CREAM, 92, 74),
    over: crest("#222426", "nub"), wingExtra: bars(CREAM, [106, 120]) },
  "common-kingfisher": { body: "#2f7f9a", wing: "#2a6f86", beak: { len: 34, color: "#1d1e20", thick: true },
    under: tail("#2f6d8a", 24),
    clip: breast("#d5753d", 118, 132, 36, 42) + cheek("#d5753d", 118, 90, 24, 9) + `<ellipse cx="132" cy="104" rx="10" ry="7" fill="${CREAM}"/>` + `<ellipse cx="100" cy="92" rx="7" ry="6" fill="${CREAM}"/>`,
    wingExtra: spots("#7fc6d6") },
  "crested-goshawk": { body: "#6a5545", wing: "#58473a", beak: { len: 14, color: "#2a2522", hook: true, cere: "#c9b55a" },
    under: tail("#6a5545", 52),
    clip: hood("#7d8085", 64, 34) + breast("#efe9df", 122, 130, 32, 38) + `<g stroke="#b4744e" stroke-width="3"><path d="M100 122 h44 M98 134 h46 M100 146 h40 M104 158 h30"/></g>` + `<path d="M126 100 L130 100 L129 118 L127 118 Z" fill="#3a3330"/>`,
    over: crest("#5a5a5e", "back"), eye: { color: "#d9b34a" } },
  "crested-myna": { body: "#28292c", wing: "#2f3034", beak: { len: 14, color: "#e2c77a" },
    under: tail("#28292c", 40, CREAM),
    wingExtra: `<ellipse cx="84" cy="124" rx="9" ry="6" fill="${CREAM}"/>`,
    over: crest("#28292c", "tuft"), eye: { color: "#d9b34a" } },
  "eurasian-coot": { body: "#2b2d30", wing: "#35373b", beak: { len: 14, color: "#f2efe8" }, perch: "water",
    over: `<path d="M136 70 Q146 72 146 82 L138 82 Z" fill="#f2efe8"/>`, eye: { color: "#c23b2e" } },
  "eurasian-wigeon": { body: "#9ea2a3", wing: "#8c9091", beak: { len: 12, color: "#8b98a6" }, perch: "water",
    clip: hood("#a5482f", 66, 36) + `<path d="M110 52 Q124 50 136 56" stroke="#e8d48a" stroke-width="7" fill="none" stroke-linecap="round"/>` + breast("#c79a8f", 128, 124, 22, 24),
    wingExtra: `<ellipse cx="86" cy="104" rx="12" ry="6" fill="${CREAM}"/>` },
  gadwall: { body: "#8c8680", wing: "#7a746e", beak: { len: 12, color: "#4a4a48" }, perch: "water",
    clip: scallops("#5e5954") + hood("#9a9288", 62, 32),
    wingExtra: `<ellipse cx="82" cy="126" rx="10" ry="6" fill="${CREAM}"/><ellipse cx="72" cy="112" rx="8" ry="5" fill="#9a5a3e"/>` },
  "gray-wagtail": { body: "#7f8790", wing: "#5d636a", beak: { len: 14, color: INK }, perch: "ground",
    under: tail("#2f3236", 74, CREAM),
    clip: breast("#e3c84a", 118, 132, 36, 42) + brow(CREAM, 5) + cheek("#f1ece0", 128, 104, 14, 8),
    wingExtra: bars(CREAM, [118]) },
  "light-vented-bulbul": { body: "#8b8f6e", wing: "#a39c52", beak: { len: 14, color: INK },
    under: tail("#7b7f5f", 54),
    clip: breast("#efece4", 120, 134, 34, 40) + `<path d="M100 104 Q124 112 150 104" stroke="#a8aa98" stroke-width="7" fill="none"/>` + cap("#232527", 86) + cheek(CREAM, 122, 96, 18, 9) + nape(CREAM, 98, 64) },
  "long-tailed-tit": { body: "#d6b1aa", wing: "#c79d97", beak: { len: 7, color: INK },
    under: tail("#2c2c2e", 92, CREAM),
    clip: hood("#f1eee8", 76, 44) + `<path d="M98 72 Q122 64 148 70" stroke="#2c2c2e" stroke-width="9" fill="none"/>` + belly("#f1eee8", 150, 30, 18),
    wingExtra: `<path d="M62 100 Q74 92 92 96" stroke="#2c2c2e" stroke-width="9" fill="none" stroke-linecap="round"/>` },
  "marsh-tit": { body: "#8d8170", wing: "#7d7262", beak: { len: 9, color: INK },
    under: tail("#7d7262", 40),
    clip: belly("#e6d8c0", 148, 44, 26) + cap("#1f2023", 80) + cheek(CREAM, 118, 96, 28, 13) + bib("#1f2023", 114) },
  "mourning-dove": { body: "#b8a088", wing: "#a89077", beak: { len: 11, color: INK },
    under: tail("#9a8470", 66, CREAM),
    clip: breast("#c9a79b", 120, 120, 32, 32) + `<ellipse cx="126" cy="92" rx="4" ry="3" fill="${INK}"/>`,
    wingExtra: spots("#2f2a26", [[72, 112], [86, 120], [76, 130]]), eye: { ring: "#9ab7c9" } },
  "oriental-magpie": { body: "#1f2124", wing: "#2f5f6e", beak: { len: 18, color: "#1d1e20", thick: true },
    under: tail("#2a4f5c", 96),
    clip: belly(CREAM, 154, 34, 22),
    wingExtra: `<ellipse cx="86" cy="104" rx="14" ry="8" fill="${CREAM}"/>` },
  "oriental-magpie-robin": { body: "#232527", wing: "#2c2e31", beak: { len: 14, color: INK },
    under: `<path d="M56 122 L20 62 L36 56 L70 116 Z" fill="#232527"/><path d="M22 64 L36 58" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>`,
    clip: belly(CREAM, 156, 38, 24),
    wingExtra: `<path d="M66 106 l26 18" stroke="${CREAM}" stroke-width="7" stroke-linecap="round"/>` },
  "red-flanked-bluetail": { body: "#4d6fa8", wing: "#456394", beak: { len: 11, color: INK },
    under: tail("#3f5e95", 44),
    clip: breast("#ebe6dc", 124, 132, 28, 40) + `<ellipse cx="104" cy="128" rx="14" ry="20" fill="#e08a3c"/>` + brow("#cbd6e8", 3),
    eye: { ring: CREAM } },
  "rose-ringed-parakeet": { body: "#6fae4e", wing: "#5b9a3e", beak: { len: 14, color: "#c23b2e", hook: true },
    under: tail("#5a9bb0", 96),
    clip: `<path d="M98 100 Q122 112 150 98" stroke="#1d1e20" stroke-width="4" fill="none"/><path d="M96 94 Q118 104 150 92" stroke="#e39aa8" stroke-width="3" fill="none"/>` },
  "savannah-sparrow": { body: "#8c7458", wing: "#a77f5a", beak: { len: 12, color: "#b9a48f" },
    under: tail("#6f5a44", 34),
    clip: breast("#efe8da", 120, 130, 34, 40) + streaks("#6b4f38") + brow("#e2cd6a", 5) + `<path d="M118 98 l20 -4" stroke="#6b4f38" stroke-width="3"/>`,
    wingExtra: `<path d="M66 100 l18 22 M78 96 l18 22" stroke="#6b4f38" stroke-width="3" stroke-linecap="round"/>` },
  "spotted-dove": { body: "#a88f80", wing: "#8f7a68", beak: { len: 11, color: INK },
    under: tail("#7d6b5e", 70, CREAM),
    clip: hood("#a9a39d", 62, 30) + `<path d="M100 74 Q112 88 110 104" stroke="#1d1e20" stroke-width="10" fill="none"/><g fill="${CREAM}"><circle cx="103" cy="80" r="2"/><circle cx="108" cy="88" r="2"/><circle cx="109" cy="97" r="2"/><circle cx="103" cy="91" r="2"/></g>`,
    wingExtra: spots("#5e4f45", [[72, 110], [86, 116], [76, 126], [90, 130]]) },
  "warbling-white-eye": { body: "#9aae3e", wing: "#86993a", beak: { len: 12, color: INK },
    under: tail("#7d9036", 34),
    clip: breast("#d9d6c8", 118, 142, 34, 30) + cheek("#e2d14a", 128, 104, 20, 10),
    eye: { ring: CREAM } },
  "white-wagtail": { body: "#8c9096", wing: "#55595f", beak: { len: 13, color: INK }, perch: "ground",
    under: tail("#232527", 74, CREAM),
    clip: breast("#f1eee8", 120, 138, 36, 36) + cap("#232527", 76) + cheek("#f1eee8", 120, 92, 28, 14) + bib("#232527", 130),
    wingExtra: bars(CREAM, [108, 120]) },
  "yellow-browed-warbler": { body: "#8f9c55", wing: "#7d8a48", beak: { len: 12, color: "#3a3a36" },
    under: tail("#7d8a48", 36),
    clip: breast("#e6e3cf", 120, 136, 34, 36) + brow("#e0d78a", 6) + eyeStripe("#4f5636", 3),
    wingExtra: bars("#e0d78a", [108, 120]) },
  "yellow-rumped-warbler": { body: "#8b8577", wing: "#6f6a5f", beak: { len: 12, color: INK },
    under: tail("#5f5a50", 40, CREAM),
    clip: breast("#ebe6da", 120, 132, 32, 38) + streaks("#5f5a50", [[110, 124], [128, 120], [116, 142], [134, 140]]) + `<ellipse cx="102" cy="122" rx="8" ry="6" fill="#e3c44a"/>` + `<ellipse cx="58" cy="140" rx="10" ry="8" fill="#e3c44a"/>`,
    wingExtra: bars(CREAM, [110, 122]), eye: { ring: CREAM } },
};

// Display names, used by the review page.
export const names = {
  "american-crow": "American Crow",
  "asian-tit": "Asian Tit",
  "black-kite": "Black Kite",
  "black-crowned-night-heron": "Black-crowned Night Heron",
  "brown-eared-bulbul": "Brown-eared Bulbul",
  "california-scrub-jay": "California Scrub-Jay",
  "canada-goose": "Canada Goose",
  "coal-tit": "Coal Tit",
  "common-kingfisher": "Common Kingfisher",
  "crested-goshawk": "Crested Goshawk",
  "crested-myna": "Crested Myna",
  "eurasian-coot": "Eurasian Coot",
  "eurasian-wigeon": "Eurasian Wigeon",
  "gadwall": "Gadwall",
  "gray-wagtail": "Gray Wagtail",
  "light-vented-bulbul": "Light-vented Bulbul",
  "long-tailed-tit": "Long-tailed Tit",
  "marsh-tit": "Marsh Tit",
  "mourning-dove": "Mourning Dove",
  "oriental-magpie": "Oriental Magpie",
  "oriental-magpie-robin": "Oriental Magpie-Robin",
  "red-flanked-bluetail": "Red-flanked Bluetail",
  "rose-ringed-parakeet": "Rose-ringed Parakeet",
  "savannah-sparrow": "Savannah Sparrow",
  "spotted-dove": "Spotted Dove",
  "warbling-white-eye": "Warbling White-eye",
  "white-wagtail": "White Wagtail",
  "yellow-browed-warbler": "Yellow-browed Warbler",
  "yellow-rumped-warbler": "Yellow-rumped Warbler",
};

export const hasDrawing = (slug) => Object.prototype.hasOwnProperty.call(drawings, slug);

const perchFor = (kind) => ({
  branch: `<path d="M-10 182 Q100 166 210 150 L210 158 Q100 174 -10 190 Z" fill="#615749" opacity=".9"/>`,
  ground: `<path d="M-10 180 Q100 172 210 176 L210 200 L-10 200 Z" fill="#615749" opacity=".35"/>`,
  water: "",
}[kind]);
const water = `<path d="M-10 160 Q20 152 50 160 T110 160 T170 160 T230 160 V200 H-10 Z" fill="#6f8f95" opacity=".85"/><path d="M14 176 q14 -6 28 0 M88 182 q14 -6 28 0 M150 174 q14 -6 28 0" stroke="#d8e4e2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;

// Returns the SVG markup for one bird. uid keeps ids unique when the same bird shows twice.
export function birdSvg(slug, uid = "a", label = "") {
  const b = drawings[slug];
  if (!b) return "";
  const id = `bird-${slug}-${uid}`;
  const { w, h } = SHAPE;
  const X = (x) => 95 + (x - 95) * w, Y = (y) => 108 + (y - 108) * h;
  const perch = b.perch || "branch";
  const beak = b.beak || { len: 14, color: INK };
  const bx = X(140) - 1, top = Y(beak.thick ? 76 : 79), bot = Y(beak.thick ? 96 : 93), mid = Y(86);
  const beakSvg = beak.hook
    ? `<path d="M${bx} ${top} Q${bx + beak.len + 4} ${top - 2} ${bx + beak.len} ${mid + 6} Q${bx + beak.len * 0.6} ${mid} ${bx} ${bot} Z" fill="${beak.color}"/>` +
      (beak.cere ? `<path d="M${bx - 2} ${top} Q${bx + 5} ${top - 2} ${bx + 6} ${mid - 2} L${bx - 2} ${mid} Z" fill="${beak.cere}"/>` : "")
    : beak.len ? `<path d="M${bx} ${top} L${bx} ${bot} L${bx + beak.len} ${mid} Z" fill="${beak.color}"/>` : "";
  const wing = `<ellipse cx="80" cy="116" rx="27" ry="31" transform="rotate(17 80 116)" fill="${b.wing}"/>`;
  const eye = b.eye || {};
  const ex = X(123), ey = Y(80);
  const eyeSvg = (eye.ring ? `<circle cx="${ex}" cy="${ey}" r="8" fill="${eye.ring}"/>` : "") +
    `<circle cx="${ex}" cy="${ey}" r="5" fill="${eye.color || INK}"/>` +
    (eye.color ? `<circle cx="${ex}" cy="${ey}" r="2.4" fill="${INK}"/>` : "") +
    `<circle cx="${ex + 1.6}" cy="${ey - 1.6}" r="1.5" fill="${CREAM}"/>`;
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `<svg viewBox="0 0 200 200" ${a11y} focusable="false" xmlns="http://www.w3.org/2000/svg">
<defs><clipPath id="${id}c"><path d="${BODY}"/></clipPath>
<mask id="${id}m"><rect width="200" height="200" fill="#000"/><path d="${BODY}" fill="#fff"/><path d="${BODY}" fill="#000" transform="translate(-11 -7)"/></mask></defs>
${perchFor(perch)}
<g transform="translate(16 ${perch === "water" ? 14 : 24}) scale(.84) rotate(-7 95 108)">
<g transform="translate(95 108) scale(${w} ${h}) translate(-95 -108)">
${perch === "water" ? "" : b.under || ""}
<path d="${BODY}" fill="${b.body}"/>
<g clip-path="url(#${id}c)">${b.clip || ""}${wing}${b.wingExtra || ""}</g>
<rect width="200" height="200" fill="#000" opacity=".22" mask="url(#${id}m)"/>
${b.over || ""}
</g>
${beakSvg}${eyeSvg}
</g>
${perch === "water" ? water : ""}
</svg>`;
}
