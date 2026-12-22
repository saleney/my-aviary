// Builds public/og.png (the link-preview image) from the code-drawn birds. No image generator.
// Run: node scripts/make-og-image.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { birdSvg } from "../app/bird-art.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 1730, H = 909;
const inner = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const bird = (slug, x, y, size) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 200 200">${inner(birdSvg(slug, "og", "", { perch: false }))}</svg>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f0efeb"/>
  <circle cx="1320" cy="330" r="240" fill="#c99a72" opacity=".42"/>
  <path d="M780 742 Q1200 650 1760 560 L1760 586 Q1200 676 780 760 Z" fill="#615749"/>
  ${bird("stellers-jay", 926, 434, 320)}
  ${bird("annas-hummingbird", 1200, 430, 270)}
  ${bird("song-sparrow", 1430, 388, 270)}
  <text x="120" y="190" font-family="Menlo, monospace" font-size="26" letter-spacing="6" fill="#72736c">THE AVIARY</text>
  <text x="112" y="370" font-family="Georgia, serif" font-size="124" fill="#252622" letter-spacing="-5">Birds I’ve met</text>
  <text x="112" y="510" font-family="Georgia, serif" font-style="italic" font-size="124" fill="#98543f" letter-spacing="-5">along the way.</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(path.join(root, "public", "og.png"));
console.log("Wrote public/og.png");
