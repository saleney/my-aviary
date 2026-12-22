import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Aviary experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /THE AVIARY/);
  assert.match(html, /Birds I.ve met/);
  assert.match(html, />57<\/b><small>species<\/small>/);
  assert.match(html, />148<\/b><small>encounters<\/small>/);
  assert.match(html, /World map showing broad regions where birds were encountered/);
  assert.match(html, /Search the canopy/);
  assert.match(html, /Cornell Lab/);
  assert.match(html, /eBird/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
});

test("keeps the public field journal assets and accessibility hooks intact", async () => {
  const [journal, css, pagesEntry, pagesCss, curationSource] = await Promise.all([
    readFile(new URL("../app/AviaryJournal.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/journal.css", import.meta.url), "utf8"),
    readFile(new URL("../pages/src/main.tsx", import.meta.url), "utf8"),
    readFile(new URL("../pages/src/pages.css", import.meta.url), "utf8"),
    readFile(new URL("../data/aviary-curation.json", import.meta.url), "utf8"),
  ]);

  assert.match(journal, /aria-label="Choose a bird"/);
  assert.match(journal, /aria-label="Choose a region"/);
  assert.match(journal, /aria-label="Sort birds"/);
  assert.match(journal, /role="dialog"/);
  assert.match(journal, /aria-modal="true"/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.encounterMap\{width:100%;height:auto;aspect-ratio:1280\/650\}/);
  assert.match(css, /\.mapPin\{transform:translate\(-50%,-50%\)\}/);
  assert.doesNotMatch(pagesEntry, /wheel|pointercapture|mapZoom/i);
  assert.doesNotMatch(pagesCss, /mapZoom|is-zoomed/i);
  const regions = JSON.parse(curationSource).regions;
  assert.deepEqual(
    Object.fromEntries(Object.entries(regions).map(([code, region]) => [code, [region.x, region.y]])),
    {
      "US-CA": [16.5, 27.1],
      "CA-ON": [27.1, 19.1],
      "US-NY": [28.6, 23.4],
      "CN-53": [74.6, 34.5],
      "CN-44": [78, 35.7],
      "HK-": [78.2, 36.2],
      "CN-31": [79.5, 30.7],
      "CN-32": [78.8, 29.6],
      "KR-11": [80.2, 26.7],
      "JP-25": [82.8, 28.4],
      "JP-26": [82.8, 28.4],
      "JP-27": [82.8, 28.4],
      "JP-29": [82.8, 28.4],
      "JP-13": [83.7, 27.9],
    },
  );
  await access(new URL("../public/world-map.png", import.meta.url));
  await access(new URL("../public/birds/american-robin.jpg", import.meta.url));
  await access(new URL("../public/og.png", import.meta.url));
});
