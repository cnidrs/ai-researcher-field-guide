// Run with Bun on reviewed local Markdown. No network requests.
import { strict as assert } from "node:assert";

const root = `${import.meta.dir}/..`;
const load = (name) => Bun.file(`${root}/${name}`).text();
const save = (name, content) => Bun.write(`${root}/.local/preview/${name}`, content, { createPath: true });
const html = Bun.escapeHTML;
const css = await load("tools/preview.css");
const sheet = `<style>${css}</style>`;

function page(title, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">
<title>${html(title)}</title>${sheet}</head><body class="directory"><main>${body}</main></body></html>`;
}

// Each program is one line. Accept CSV-quoted commas and escaped quotes.
function fields(line) {
  const tokens = [...line.matchAll(/("(?:[^"]|"")*"|[^",]*)(,|$)/g)];
  assert.equal(tokens.map(([raw]) => raw).join(""), line);
  const cells = tokens.filter(([raw]) => raw.length).map(([, cell]) =>
    cell.startsWith('"') ? cell.slice(1, -1).replaceAll('""', '"') : cell);
  assert.equal(cells.length, 12);
  return cells;
}

const [header, ...data] = (await load("data/directory.csv")).trim().split(/\r?\n/).map(fields);
assert.equal(header.join(","), "id,name,provider,kind,focus,applicant,support_usd,availability,deadline_or_window,first_check,source,checked_on");
const readme = await load("README.md");
assert.equal(new Set(data.map(([id]) => id)).size, data.length, "Duplicate program ID");
assert.ok(readme.includes(`[Compare all ${data.length} options]`), "Update the README total");
assert.ok(readme.includes(`**${data.filter((row) => row[3] === "cash").length} cash programs**`), "Update the README cash count");
for (const [id, , , , , , , , , , source] of data) {
  assert.match(id, /^[a-z][a-z0-9-]*$/);
  assert.ok(readme.includes(`](${source})`), `Missing README source for ${id}`);
}
const docs = new Map([
  ["README.md", readme],
  ["AGENTS.md", await load("AGENTS.md")],
  [".github/CONTRIBUTING.md", await load(".github/CONTRIBUTING.md")],
]);
const pages = new Map();
for (const [file, markdown] of docs) {
  const name = file.split("/").pop().replace(/\.md$/, ".html");
  const body = Bun.markdown.html(markdown, { headings: { ids: true } })
    .replace(/href="(?:\.\.\/|\.github\/)?(README|AGENTS|CONTRIBUTING)\.md(?=["#])/g, 'href="$1.html')
    .replaceAll('href="LICENSE"', 'href="../../LICENSE"')
    .replace(/href="(?:\.\.\/)?data\/directory.csv"/g, 'href="compare.html"')
    .replace(/href="(?:\.\.\/)?data\/bluedot\.csv"/g, 'href="awards.html"')
    .replace(/href="(?:\.\.\/)?data\/bluedot\.json"/g, 'href="../../data/bluedot.json"')
    .replaceAll('href="../assets/', 'href="../../assets/');
  pages.set(name, page(markdown.split("\n")[0].slice(2), body));
}
const kinds = ["All", ...new Set(data.map((row) => row[3]))];
const label = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const choices = kinds.map((name, i) =>
  `<label><input type="radio" name="type" value="${i}" ${i ? "" : "checked"}>${html(label(name))}</label>`).join("");
const filters = kinds.slice(1).map((_, i) =>
  `main:has(input[value="${i+1}"]:checked) article:not(.type-${i+1}){display:none}`).join("\n");
const formatDate = (text) => text.replace(/\d{4}-\d{2}-\d{2}/g, (day) =>
  new Date(day).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" }));
const entries = data.map((row) => {
  const [,name,provider,kind,focus,who,amount,status,when,note,source,date] = row.map(html);
  assert.equal(new URL(row[10]).protocol, "https:");
  const funding = amount.replace(/\d+/g, (value) => `$${Number(value).toLocaleString("en-US")}`);
  return `<article class="type-${kinds.indexOf(row[3])}"><h2><a href="${source}">${name}</a></h2>
<p>${provider} · ${focus} · ${who}</p><p><strong>${label(kind)}: ${funding}</strong><br>${label(status)} · ${formatDate(when)}</p>
<p>${note}</p><small>Checked ${formatDate(date)}</small></article>`;
});
pages.set("compare.html", page("Compare opportunities", `<style>${filters}</style>
<a href="README.html#ai-research-grants-and-support">Back to grants in the AI Researcher Field Guide</a><h1>Compare opportunities</h1>
<p>Choose one type of support. Amounts are in USD. Check dates with the provider.</p>
<fieldset><legend>Type of support</legend>${choices}</fieldset>
<p><a href="../../data/directory.csv">Download all ${data.length} as CSV</a></p>${entries.join("")}`));

const feed = JSON.parse(await load("data/bluedot.json"));
const awardFilters = ["All", "With updates", "Rapid", "Career Transition", "Seed", "Media"];
const awardTabs = awardFilters.map((name, i) =>
  `<label><input type="radio" name="award" value="${i}" ${i ? "" : "checked"}>${name}</label>`).join("");
const awardStyles = awardFilters.slice(1).map((_, i) =>
  `main:has(input[value="${i+1}"]:checked) article:not(.show-${i+1}){display:none}`).join("\n");
const awards = feed.items.map(item => {
  const kind = awardFilters.findIndex(name => item.title.endsWith(` · ${name}`));
  assert(kind >= 2 && new URL(item.url).origin === "https://bluedot.org");
  const [description, update] = item.content_text.split("\n\n");
  if (update) assert.equal(new URL(item.external_url).protocol, "https:");
  return `<article class="show-${kind}${update ? " show-1" : ""}">
<h3>${html(item.title)}</h3><p>${html(description)}</p>
${update ? `<p>${html(update.split("\n")[0])} <a href="${html(item.external_url)}">Read the source</a></p>` : ""}
<a href="${html(item.url)}">BlueDot listing</a></article>`;
});
pages.set("awards.html", page(feed.title, `<style>${awardStyles}
article{border-bottom:1px solid var(--rule);padding-bottom:1em}article h3{margin-top:1em}</style>
<a href="README.html#bluedot-grants">Back to BlueDot grants</a><h1>Who got funded?</h1>
<p>${html(feed.description)}</p><p>Choose a group, then use your browser’s Find command to search names or topics.</p>
<fieldset><legend>Browse ${awards.length.toLocaleString("en-US")} records</legend>${awardTabs}</fieldset>
<p><a href="../../data/bluedot.csv">Download CSV</a> · <a href="../../data/bluedot.json">JSON Feed</a></p>
${awards.join("")}`));

for (const [name, body] of pages) {
  for (const [, target, anchor] of body.matchAll(/href="(?!https?:)([^"#]*)(?:#([^"]+))?"/g)) {
    if (target.startsWith("../../")) {
      assert.ok(await Bun.file(`${root}/${target.slice(6)}`).exists(), `Missing resource: ${target}`);
      continue;
    }
    const dest = pages.get(target || name);
    assert.ok(dest, `${name}: unknown page ${target}`);
    if (anchor) assert.ok(dest.includes(`id="${anchor}"`), `${name}: missing ${target}#${anchor}`);
  }
  let output = body;
  for (const [, src] of body.matchAll(/<img src="(assets\/[a-z-]+\.svg)"/g)) {
    const image = encodeURIComponent(await load(src));
    output = output.replaceAll(`src="${src}"`, `src="data:image/svg+xml,${image}"`);
  }
  await save(name, output);
}
