import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { annotate, cell, csv, jsonFeed, records, totals } from "./bluedot.mjs";

const day = "2026-12-21";
const entry = {granteeName: "Example, A", amountUsd: 412.91, projectTitle: "GPU travel pilot", monthLabel: "Apr 2026"};
function page(method, data, slug = "rapid") {
  const query = {queryKey: [["grants", method], {input: {slug}}], state: {status: "success", data}};
  const props = {pageProps: {trpcState: {queries: [query]}}};
  return `<script id="__NEXT_DATA__" type="application/json">${JSON.stringify({props})}</script>`;
}
const rapid = rows => records("rapid", page("getNewestPublicRapidGrantees", {total: rows.length, grantees: rows.slice(0, 1)}), rows);

test("rejects truncated pages, stale lists, changed disclosures and invalid amounts", () => {
  const html = page("getNewestPublicRapidGrantees", {total: 2, grantees: [entry]});
  assert.throws(() => records("rapid", html, [entry]), /Incomplete/);
  assert.throws(() => records("rapid", html, [{...entry, amountUsd: 40}, entry]), /differ/);
  assert.throws(() => records("seed", page("getPublicGrantees", [{name:"Test", grantPlan:"Work", amountUsd:40}], "seed")), /disclosures/);
  assert.throws(() => rapid([{...entry, amountUsd: null}]), /Invalid award/);
  assert.throws(() => totals("error page"), /programs/);
});

test("same recipient can have multiple awards; never guess which one an update refers to", () => {
  const note = {program: "rapid", name: entry.granteeName, month: entry.monthLabel, usd: entry.amountUsd, purpose: "Travel"};
  const rows = rapid([entry, {...entry, projectTitle: "Other activity"}]);
  assert.notEqual(rows[0].id, rows[1].id);
  assert.throws(() => annotate(rows, [note], day), /ambiguous/);
  assert.throws(() => annotate([], [note], day), /missing/);
  assert.throws(() => jsonFeed(rapid([entry, entry]), day), /Duplicate/);
  assert.throws(() => annotate([rows[0]], [{...note, update: "Unsupported"}], day));
  annotate([rows[0]], [note], day);
  assert.equal(rows[0].id, rapid([entry])[0].id);
  assert.match(csv(rows, day), /412\.91,"Example, A",Travel,Reviewed/);
});

test("profiles stay undated with undisclosed amounts; omit contact data and pitches", () => {
  const profile = {name: "Project", grantPlan: "Write articles", bio: "Private", profileUrl: "https://example.org"};
  const rows = records("media", page("getPublicGrantees", [profile], "media"));
  assert.match(csv(rows, day), /Media,,,Project,/);
  const items = jsonFeed(rows.concat(rapid([entry])), day);
  assert.doesNotMatch(items, /Private|example\.org|GPU travel pilot|date_published/);
  assert.match(items, /amount undisclosed/);
  assert.equal(cell('a,"b"'), '"a,""b"""');
  for (const input of [" =1", "+SUM()", "@link", "-1", "two\nrows"]) assert.throws(() => cell(input));
});

test("saved CSV, JSON Feed, notes and README agree", () => {
  const load = name => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
  const md = load("README.md");
  const {items} = JSON.parse(load("data/bluedot.json"));
  const notes = JSON.parse(load("data/bluedot-notes.json"));
  const lines = load("data/bluedot.csv").trim().split(/\r?\n/).slice(1);
  assert.equal(lines.length, items.length);
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  const updates = items.filter(i => i.external_url);
  assert.equal(updates.length, notes.filter(n => n.update).length);
  assert(md.includes(`${updates.length} entries have a sourced update`));
  for (const [index, line] of lines.entries()) {
    const parts = [...line.matchAll(/(?:^|,)("(?:[^"]|"")*"|[^",]*)/g)].map(m => m[1].replace(/^"|"$/g,"").replaceAll('""','"'));
    assert.equal(parts.length, 11);
    const [program, month, amount, name, purpose, , listing, update, link, checked] = parts;
    const item = items[index];
    assert.equal(item.url, listing);
    assert(item.title.endsWith(`${name} · ${program}`));
    assert(item.content_text.includes(purpose));
    assert.equal(item.external_url ?? "", link);
    if (link) assert(item.content_text.includes(`Checked ${checked}: ${update}`));
    if (program === "Rapid") {
      assert(Number(amount) > 0 && item.title.includes(month));
      assert(item.title.startsWith(`$${Number(amount).toLocaleString("en-US")} ·`));
    } else assert.equal(amount + month, "");
  }
});
