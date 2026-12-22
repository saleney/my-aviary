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

  // ---- The 28 birds already on the Aviary (redrawn 22 Dec 2026, replacing the old portraits) ----
  "allens-hummingbird": { body: "#6f8a5e", wing: "#3f4c3c", beak: { len: 0 },
    under: tail("#c8743e", 28),
    clip: belly("#c8743e", 150, 44, 24) + cheek("#d4552e", 124, 98, 24, 12) + `<path d="M104 114 Q126 124 150 112" stroke="${CREAM}" stroke-width="8" fill="none"/>`,
    over: `<path d="M140 81 L196 86 L140 89 Z" fill="${INK}"/>`, wingShape: true },
  "american-robin": { body: "#5f5a55", wing: "#4f4a46", beak: { len: 15, color: "#e2b23a" },
    under: tail("#3a3735", 46),
    clip: hood("#33312f", 64, 36) + breast("#c96a35", 120, 132, 36, 42) + belly(CREAM, 164, 22, 10),
    eye: { ring: "#e9e4d8" } },
  "annas-hummingbird": { body: "#6f8a5e", wing: "#3f4c3c", beak: { len: 0 },
    under: tail("#3f4c3c", 30),
    clip: cheek("#b3416e", 126, 84, 34, 34) + `<path d="M104 104 Q126 128 146 102 L146 120 Q122 136 100 116 Z" fill="#8f2f57"/>` + belly("#cfcbb8", 148, 34, 20),
    over: `<path d="M140 81 L196 86 L140 89 Z" fill="${INK}"/>`, wingShape: true },
  "barn-swallow": { body: "#2f4f86", wing: "#26406e", beak: { len: 9, color: INK },
    under: forkTail("#26406e", 74),
    clip: breast("#e8c9a5", 120, 138, 34, 38) + cheek("#b65a35", 128, 102, 18, 10) + `<ellipse cx="142" cy="74" rx="6" ry="5" fill="#b65a35"/>` },
  "bewicks-wren": { body: "#8a7a6a", wing: "#7a6a5a", beak: { len: 15, color: "#3a3330" },
    under: `<path d="M58 132 L34 86 L48 82 L70 128 Z" fill="#7a6a5a"/><path d="M38 92 l12 -3 M42 102 l12 -3 M46 112 l12 -3" stroke="#3a3330" stroke-width="2.5"/>`,
    clip: breast("#dcd8d0", 120, 134, 32, 38) + brow(CREAM, 6),
    wingExtra: bars("#5e5246", [104, 114, 124, 134]) },
  "black-capped-chickadee": { body: "#8c9087", wing: "#9da197", beak: { len: 10, color: INK },
    under: tail("#6e726a", 36),
    clip: cap("#232527", 80) + cheek(CREAM, 118, 96, 28, 13) + bib("#232527", 124) + belly("#d9c39d", 150, 36, 20) + breast("#eee7d8", 124, 140, 20, 20),
    wingExtra: bars(CREAM, [102, 114, 126]) },
  "black-phoebe": { body: "#2e2f33", wing: "#3a3b40", beak: { len: 14, color: INK },
    under: tail("#2e2f33", 46),
    clip: belly("#f1eee8", 156, 30, 22) + breast("#f1eee8", 124, 156, 18, 16),
    wingExtra: bars("#7d7f84", [110, 122]) },
  "blyths-leaf-warbler": { body: "#8f9c55", wing: "#7d8a48", beak: { len: 12, color: "#3a3a36" },
    under: tail("#7d8a48", 36),
    clip: breast("#ece8cf", 120, 136, 34, 36) + brow("#e7e0a6", 5) + eyeStripe("#4f5636", 3) + `<path d="M96 56 Q118 50 140 58" stroke="#d7d39a" stroke-width="4" fill="none"/>`,
    wingExtra: bars("#e7e0a6", [110]) },
  "dark-eyed-junco": { body: "#8a6a50", wing: "#7a5d46", beak: { len: 12, color: "#e3b8a8" },
    under: tail("#2f3033", 44, CREAM),
    clip: hood("#2f3033", 74, 44) + belly("#f1eee8", 160, 30, 18) + `<ellipse cx="96" cy="138" rx="18" ry="16" fill="#c9a083"/>` },
  "eurasian-tree-sparrow": { body: "#9a7b60", wing: "#8a5f43", beak: { len: 12, color: INK },
    under: tail("#6f5644", 34),
    clip: breast("#d9d1c3", 120, 134, 34, 38) + cap("#8a4a2c", 80) + cheek(CREAM, 118, 98, 26, 13) + `<ellipse cx="116" cy="98" rx="6" ry="5" fill="${INK}"/>` + bib(INK, 112),
    wingExtra: bars(CREAM, [114]) + `<path d="M66 100 l16 18 M78 96 l16 18" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>` },
  "house-finch": { body: "#8a7a6a", wing: "#7a6a5a", beak: { len: 13, color: "#9c8f84" },
    under: tail("#6f6152", 36),
    clip: breast("#e8e1d4", 116, 146, 34, 24) + streaks("#7a6a5a", [[104, 146], [120, 150], [134, 144]]) + hood("#c4473a", 64, 28) + breast("#c4473a", 124, 116, 26, 20),
    wingExtra: bars("#d8cfc2", [110, 122]) },
  "house-sparrow": { body: "#9a7b60", wing: "#8a5f43", beak: { len: 13, color: INK },
    under: tail("#6f5644", 34),
    clip: breast("#c9c4bc", 120, 134, 34, 38) + cap("#8d8f90", 78) + `<path d="M88 66 Q100 92 110 100" stroke="#8a4a2c" stroke-width="10" fill="none"/>` + cheek("#e9e5dc", 124, 98, 20, 11) + bib(INK, 132),
    wingExtra: bars(CREAM, [116]) + `<path d="M66 100 l16 18 M78 96 l16 18" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>` },
  "lesser-goldfinch": { body: "#6f7f3a", wing: "#45472f", beak: { len: 12, color: "#6e6c66" },
    under: tail("#2a2b2d", 30),
    clip: breast("#e6cf3a", 118, 130, 38, 44) + cap("#1f2022", 72),
    wingExtra: `<path d="M64 128 l28 -4" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/>` },
  "little-grebe": { body: "#4a3b30", wing: "#3e322a", beak: { len: 12, color: INK }, perch: "water",
    clip: cheek("#a5482f", 122, 104, 28, 22) + `<ellipse cx="138" cy="92" rx="5" ry="4" fill="#e2d36a"/>`,
    eye: { color: "#e2d36a" } },
  "orange-crowned-warbler": { body: "#9fa04a", wing: "#8d8e42", beak: { len: 12, color: "#4a4a40" },
    under: tail("#8d8e42", 34),
    clip: breast("#c9c25a", 120, 132, 34, 40) + streaks("#9a9440", [[110, 122], [128, 118], [118, 140], [134, 138]]) + eyeStripe("#7d7e3c", 3),
    eye: { ring: "#e2dc9a" } },
  "pacific-wren": { body: "#6b4e3a", wing: "#5e4433", beak: { len: 12, color: "#2f2622" },
    under: `<path d="M60 118 L46 92 L58 88 L70 114 Z" fill="#5e4433"/>`,
    clip: brow("#a8876a", 4) + `<g stroke="#3e2d22" stroke-width="2.5"><path d="M98 140 h40 M96 150 h40 M98 160 h32"/></g>`,
    wingExtra: bars("#3e2d22", [104, 114, 124, 134]) },
  "purple-finch": { body: "#8a6f68", wing: "#7a5f58", beak: { len: 13, color: "#8c8078" },
    under: tail("#6f5a52", 34),
    clip: hood("#b0475e", 66, 40) + breast("#c0607a", 122, 118, 30, 26) + belly("#efe6e2", 158, 30, 16),
    wingExtra: bars("#d9b8bf", [110, 122]) },
  "red-masked-parakeet": { body: "#4f9e4a", wing: "#448c40", beak: { len: 14, color: "#e8dcc0", hook: true },
    under: tail("#4f9e4a", 90),
    clip: cheek("#c23b2e", 120, 80, 32, 24),
    eye: { ring: CREAM } },
  "red-shouldered-hawk": { body: "#6b4a36", wing: "#2f2a26", beak: { len: 14, color: "#2a2522", hook: true, cere: "#d9b34a" },
    under: `<path d="M58 140 L22 186 L38 192 L74 158 Z" fill="#2a2522"/><path d="M28 180 l12 6 M36 168 l12 6 M44 156 l12 6" stroke="${CREAM}" stroke-width="4"/>`,
    clip: breast("#c0673e", 122, 130, 34, 40) + `<g stroke="${CREAM}" stroke-width="3"><path d="M100 120 h44 M98 132 h48 M100 144 h42 M104 156 h32"/></g>` + streaks("#4a3326", [[104, 62], [118, 58], [132, 66]]),
    wingExtra: `<ellipse cx="88" cy="98" rx="12" ry="9" fill="#b0583a"/>` + spots(CREAM, [[70, 116], [82, 124], [72, 134], [86, 138], [62, 126]]), eye: { color: "#6b3a22" } },
  "red-whiskered-bulbul": { body: "#6a5a4c", wing: "#7f6c5b", beak: { len: 15, color: INK },
    under: tail("#544638", 52) + `<ellipse cx="62" cy="162" rx="12" ry="8" fill="#c23b2e"/>`,
    clip: hood("#232527", 62, 34) + breast("#f1ece2", 122, 118, 30, 40) + cheek("#f1ece2", 124, 100, 22, 9) + `<path d="M98 104 Q100 124 106 136" stroke="#232527" stroke-width="7" fill="none"/>`,
    over: crest("#232527", "spike") + `<circle cx="128" cy="92" r="6" fill="#c23b2e"/>` },
  "ring-billed-gull": { body: "#f1f0ec", wing: "#b3bac0", beak: { len: 18, color: "#e2c34a", thick: true }, perch: "water",
    clip: `<path d="M30 30 H70 Q60 90 54 170 H30 Z" fill="#b3bac0"/>`,
    wingExtra: `<path d="M56 128 Q68 140 82 144 L70 150 Z" fill="${INK}"/><circle cx="66" cy="140" r="3" fill="${CREAM}"/>`,
    over: `<path d="M152 80 L152 92" stroke="${INK}" stroke-width="4"/>`, eye: { color: "#e2c34a" } },
  "song-sparrow": { body: "#8a6447", wing: "#b47d57", beak: { len: 15, color: "#8c7d72" },
    under: tail("#6f4f38", 40),
    clip: breast("#e8dcc5", 118, 128, 36, 40) + `<path d="M106 68 Q124 60 146 70" stroke="#d8c7a8" stroke-width="7" fill="none"/>` + streaks("#6b4630", [[106, 112], [120, 106], [134, 112], [112, 132], [128, 130]]) + `<circle cx="121" cy="124" r="6" fill="#6b4630"/><path d="M128 96 l14 -4" stroke="#6b4630" stroke-width="4"/>`,
    wingExtra: `<path d="M66 100 l18 22 M78 96 l18 22 M70 116 l14 18" stroke="#6b4630" stroke-width="3" stroke-linecap="round"/>` },
  "spotted-towhee": { body: "#222325", wing: "#2c2d30", beak: { len: 14, color: INK },
    under: tail("#222325", 64, CREAM),
    clip: `<ellipse cx="100" cy="140" rx="22" ry="22" fill="#b85a35"/>` + belly("#f1eee8", 158, 22, 16) + breast("#f1eee8", 128, 150, 16, 18),
    wingExtra: spots(CREAM, [[70, 106], [84, 112], [72, 124], [88, 128], [78, 138]]), eye: { color: "#c23b2e" } },
  "stellers-jay": { body: "#3f628f", wing: "#5d86bd", beak: { len: 20, color: INK },
    under: tail("#3f628f", 70) + `<path d="M28 172 l10 8 M40 162 l10 8" stroke="${INK}" stroke-width="3"/>`,
    clip: hood("#26292b", 62, 42),
    wingExtra: `<path d="M66 108 l26 -6 M66 120 l28 -6 M68 132 l26 -6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    over: `<path d="M116 70 l8 -4 M128 70 l6 -2" stroke="#9fc0e6" stroke-width="3" stroke-linecap="round"/>` + crest("#26292b", "double") },
  "swinhoes-white-eye": { body: "#9bb040", wing: "#879a38", beak: { len: 12, color: INK },
    under: tail("#7d9036", 32),
    clip: breast("#ecebe2", 118, 144, 34, 30) + cheek("#e8d43a", 128, 106, 22, 12) + `<ellipse cx="92" cy="142" rx="14" ry="14" fill="#b9b8ae"/>`,
    eye: { ring: CREAM } },
  "western-bluebird": { body: "#4b6fa6", wing: "#6f95c9", beak: { len: 14, color: INK },
    under: tail("#3c5c8e", 40),
    clip: breast("#c06f45", 122, 124, 32, 32) + belly("#c8c9c6", 160, 30, 14) },
  "white-crowned-sparrow": { body: "#9a8a76", wing: "#8a6f55", beak: { len: 13, color: "#e3a25a" },
    under: tail("#7a6a58", 40),
    clip: breast("#bdbfbe", 120, 134, 36, 40) + cap("#232527", 82) + `<path d="M96 60 Q118 52 142 60" stroke="${CREAM}" stroke-width="6" fill="none"/>` + brow(CREAM, 5) + eyeStripe("#232527", 4),
    wingExtra: bars(CREAM, [110, 122]) },
  "wilsons-warbler": { body: "#a5a03a", wing: "#94902f", beak: { len: 10, color: "#4a4630" },
    under: tail("#94902f", 34),
    clip: breast("#e2cd3a", 118, 126, 40, 46) + `<ellipse cx="116" cy="58" rx="24" ry="12" fill="#1f2022"/>` },
};

// Display names, used by the review page.
export const names = {
  "allens-hummingbird": "Allen’s Hummingbird",
  "american-robin": "American Robin",
  "annas-hummingbird": "Anna’s Hummingbird",
  "barn-swallow": "Barn Swallow",
  "bewicks-wren": "Bewick’s Wren",
  "black-capped-chickadee": "Black-capped Chickadee",
  "black-phoebe": "Black Phoebe",
  "blyths-leaf-warbler": "Blyth’s Leaf Warbler",
  "dark-eyed-junco": "Dark-eyed Junco",
  "eurasian-tree-sparrow": "Eurasian Tree Sparrow",
  "house-finch": "House Finch",
  "house-sparrow": "House Sparrow",
  "lesser-goldfinch": "Lesser Goldfinch",
  "little-grebe": "Little Grebe",
  "orange-crowned-warbler": "Orange-crowned Warbler",
  "pacific-wren": "Pacific Wren",
  "purple-finch": "Purple Finch",
  "red-masked-parakeet": "Red-masked Parakeet",
  "red-shouldered-hawk": "Red-shouldered Hawk",
  "red-whiskered-bulbul": "Red-whiskered Bulbul",
  "ring-billed-gull": "Ring-billed Gull",
  "song-sparrow": "Song Sparrow",
  "spotted-towhee": "Spotted Towhee",
  "stellers-jay": "Steller’s Jay",
  "swinhoes-white-eye": "Swinhoe’s White-eye",
  "western-bluebird": "Western Bluebird",
  "white-crowned-sparrow": "White-crowned Sparrow",
  "wilsons-warbler": "Wilson’s Warbler",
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
export function birdSvg(slug, uid = "a", label = "", { perch: showPerch = true } = {}) {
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
  const wing = b.wingShape
    ? `<ellipse cx="74" cy="112" rx="13" ry="38" transform="rotate(32 74 112)" fill="${b.wing}"/>`
    : `<ellipse cx="80" cy="116" rx="27" ry="31" transform="rotate(17 80 116)" fill="${b.wing}"/>`;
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
${showPerch ? perchFor(perch) : ""}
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
