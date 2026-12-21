// Public, signed-out grant listings only. Never fetch links supplied by grantees.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const base = "https://bluedot.org/grants";
const rapidList = "https://bluedot.org/api/trpc/grants.getAllPublicRapidGrantees";
const programs = {
  rapid: ["Rapid", "Up to $20,000", "$20k", "Time, travel, compute or a pilot"],
  "career-transition": ["Career Transition", "Usually $20,000–$200,000", "$20k–$200k", "Switch to safety work full-time"],
  seed: ["Seed", "$20,000–$200,000", "$20k–$200k", "Start a project or lab"],
  media: ["Media", "$20,000–$200,000", "$20k–$200k", "Reach an existing audience"],
  stof: ["Short Timelines Orientation", "Typically $20,000–$50,000", "$20k–$50k", "Change direction on a short timeline"],
};
const slugs = Object.keys(programs);
const start = "<!-- bluedot:start -->";
const end = "<!-- bluedot:end -->";
const file = path => new URL(`../${path}`, import.meta.url);
const read = path => readFile(file(path), "utf8");
const money = usd => "$" + usd.toLocaleString("en-US", {maximumFractionDigits: 2});
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

// Use labels, not the free-text pitches, bios, contact info or links on the site.
const topics = [
  ["Compute / API", /\b(compute|gpus?|api|tokens?|cloud credits?)\b/i],
  ["Travel", /travel|flight|airfare|accommodation|transport|\bvisit\b|hotel/i],
  ["Time / stipend", /stipend|living (cost|expense)|full.time|salary|time to/i],
  ["Policy", /governance|policy|policies|congress|treat(y|ies)|regulat|legal|\blaw\b|contracts|washington says/i],
  ["Education", /course|bootcamp|study group|teaching|curriculum|upskill|learn|mentoring|intensive|tabletop/i],
  ["Events", /event|meetup|conference|workshop|summit|hackathon|retreat|seminar|attend|neurips|bootcamp|sprint|hosting|forum|\btalks?\b|networking|meeting|lunch series|tech week|safety day|weekend|hack weeks|organizing|iclr|raffle/i],
  ["Community", /community|communities|field.build|outreach|club|reading group|discussion|campus|advocacy|safety (group|initiative|hub|association)|local group|uni group|matchmaker|matching people|london interface|BAISH/i],
  ["Career", /career|transition|fellowship|trial role|job search|residency|upskill|coaching/i],
  ["Founding", /founder|founding|start.up|startup|launching|new organi[sz]ation|build an AI safety nonprofit/i],
  ["Security", /security|cyber|screening|defen[sc]e|adversarial|watermark|prompt injection|jailbreak/i],
  ["Media", /media|video|film|podcast|journalism|documentar|essays?|communication|microphone|youtube|translating|writing|cinema/i],
  ["Economics", /economi|profitab/i],
  ["Interpretability", /interpretabil|mechanistic|activation|feature steering/i],
  ["Evaluations", /eval|benchmark|monitor|measur|test(ing)?\b|detect/i],
  ["Agents", /\bagent(s|ic)?\b/i],
  ["Alignment", /align|corrigib|decept|sycophan|reward hack/i],
  ["Research", /research|studying|paper|replicat|experiment|investigat|spar project|arxiv|hypothesis|theories/i],
  ["Tools", /tool|software|platform|infrastructure|library|website|domain|open.source|telemetry|\bcode\b|subscription/i],
  ["Model behavior", /\bmodels?\b|reasoning|\bllms?\b|refusal|persona|fine.tuning|latent|diffing|chain.of.thought|generalization|autoencoder|transformer|assistant axis|rlvr/i],
  ["Oversight", /oversight|compliance|auditing|power concentration|verification|escalation criteria|control arena|AI control/i],
  ["Training", /\btraining\b|pretraining|midtraining|gradient descent/i],
];

function queries(html) {
  const json = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]+?)<\/script>/);
  assert(json, "Public page format changed");
  return JSON.parse(json[1]).props.pageProps.trpcState.queries;
}

export function totals(html) {
  const cards = [...html.matchAll(/<a [^>]*href="\/grants\/([\w-]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter(m => m[2].includes("awarded across"));
  assert.deepEqual(cards.map(m => m[1]).sort(), [...slugs].sort(), "Review changed programs");
  return Object.fromEntries(cards.map(([, slug, card]) => {
    const text = card.replaceAll("<!-- -->", "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const [name, , amount] = programs[slug];
    assert(text.includes(` ${slug === "rapid" ? "Up to " : ""}${amount} Average decision:`), `Review ${name} range`);
    const match = text.match(/(\$[\d.]+[kM]?) awarded across ([\d,]+) grants/);
    assert(match, `Missing totals: ${name}`);
    return [slug, {amount: match[1], count: match[2]}];
  }));
}

export function records(slug, html, rapid) {
  const data = queries(html).filter(q => q.queryKey[0][0] === "grants");
  if (slug === "stof") {
    assert(!data.some(q => /grantee/i.test(q.queryKey[0][1])), "Review new Orientation profiles");
    return [];
  }
  const rapidMode = slug === "rapid";
  const query = data.find(q => q.queryKey[0][1] === (rapidMode ? "getNewestPublicRapidGrantees" : "getPublicGrantees"));
  assert(query?.state.status === "success", `No public list for ${slug}`);
  const list = query.state.data;
  if (rapidMode) {
    assert.equal(rapid.length, list.total, "Incomplete Rapid list or stale page");
    assert.deepEqual(rapid.slice(0, list.grantees.length), list.grantees, "Rapid page and feed differ");
  } else {
    assert.equal(query.queryKey[1].input.slug, slug);
  }
  const entries = rapidMode ? rapid : list;
  assert(Array.isArray(entries) && entries.length, `Empty list: ${slug}`);
  return entries.map(item => {
    const name = (rapidMode ? item.granteeName : item.name)?.trim() || "Not disclosed";
    assert(!/[\r\n@<>]|https?:/i.test(name), "Review unusual public name");
    const text = rapidMode ? item.projectTitle : item.imageKind === "logo" ? item.bio : item.grantPlan;
    assert(text?.trim(), `Missing project text for ${slug}`);
    const tags = topics.filter(([, pattern]) => pattern.test(text)).map(([tag]) => tag);
    const fallback = {"career-transition": "Career transition", seed: "New project", media: "Media"};
    const key = rapidMode ? [slug, name, item.monthLabel, item.amountUsd, text] : [slug, name];
    const id = createHash("sha256").update(JSON.stringify(key)).digest("hex");
    const row = {id, program: slug, name, purpose: tags.join("; ") || fallback[slug] || "See listing"};
    if (rapidMode) {
      assert(Number.isFinite(item.amountUsd) && item.amountUsd > 0, "Invalid award");
      const [month, year] = item.monthLabel.split(" ");
      assert(months.includes(month) && /^\d{4}$/.test(year), "Invalid month");
      row.month = item.monthLabel;
      row.usd = item.amountUsd;
      row.order = Number(year) * 12 + months.indexOf(month);
    } else {
      assert(item.amountUsd == null && item.monthLabel == null, "Review new individual disclosures");
    }
    return row;
  });
}

export function annotate(rows, notes, date) {
  for (const note of notes) {
    const matches = rows.filter(r => r.program === note.program && r.name === note.name &&
      r.month === note.month && r.usd === note.usd);
    assert.equal(matches.length, 1, `Review missing or ambiguous note: ${note.name}`);
    const [row] = matches;
    assert(!row.note && row.name !== "Not disclosed", "Duplicate or unattributed note");
    assert(note.purpose?.trim());
    if (note.update || note.url || note.checked) {
      assert(note.update?.trim() && /^https:\/\/[a-z0-9.-]+\/[\w./-]*$/i.test(note.url));
      assert(/^\d{4}-\d{2}-\d{2}$/.test(note.checked) && note.checked <= date);
    }
    row.note = note;
  }
}

export function cell(value) {
  const text = String(value);
  assert(!/^\s*[=+@-]|[\r\n\t]/.test(text), "Unsafe CSV value");
  return /[",]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function csv(rows, date) {
  const lines = ["program,month,award_usd,recipient_or_team,purpose_or_inferred_topics,description_type,public_listing,professional_update,update_source,update_checked,listing_checked"];
  for (const r of rows) {
    lines.push([programs[r.program][0], r.month ?? "", r.usd ?? "", r.name, r.note?.purpose ?? r.purpose,
      r.note ? "Reviewed" : "Keyword tags", `${base}/${r.program}`, r.note?.update ?? "",
      r.note?.url ?? "", r.note?.checked ?? "", date].map(cell).join(","));
  }
  return lines.join("\n") + "\n";
}

export function jsonFeed(rows, date) {
  assert.equal(new Set(rows.map(r => r.id)).size, rows.length, "Duplicate public record");
  const items = rows.map(r => {
    const award = r.month ? `${money(r.usd)} · ${r.month}` : "Profile · amount undisclosed";
    const note = r.note?.update ? `\n\nChecked ${r.note.checked}: ${r.note.update}\n${r.note.url}` : "";
    return {
      id: r.id, url: `${base}/${r.program}`,
      title: `${award} · ${r.name} · ${programs[r.program][0]}`,
      content_text: (r.note?.purpose ?? `Inferred topics: ${r.purpose}`) + note,
      ...(r.note?.url ? {external_url: r.note.url} : {}),
    };
  });
  return JSON.stringify({
    version: "https://jsonfeed.org/version/1.1",
    title: "AI Researcher Field Guide · BlueDot public grants",
    description: `Independent snapshot checked ${date}. Public Rapid awards first, then selected undated profiles. USD. Not a complete ledger.`,
    items,
  }, null, 2) + "\n";
}

function block(stats, rows, date) {
  const rapid = rows.filter(r => r.program === "rapid");
  const updates = rows.filter(r => r.note?.update);
  const heading = new Date(date).toLocaleDateString("en-GB", {dateStyle: "long", timeZone: "UTC"});
  const table = slugs.map(slug => {
    const [name, range, , use] = programs[slug];
    const {amount, count} = stats[slug];
    return `| **${range.replace("–", " to ")}** | [${name}](${base}/${slug}) · ${use}. **${amount}** across ${count} grants. |`;
  });
  const latest = rapid.slice(0, 5).map(r => {
    const safe = s => s.replace(/[^\p{L}\p{M}\p{N} .,;’'()/$?:-]/gu, c => `&#${c.codePointAt(0)};`);
    return `| **${money(r.usd)}** · ${r.month} | ${safe(r.name)} · ${safe(r.note?.purpose ?? r.purpose)} |`;
  });
  const exceptions = rapid.filter(r => r.usd > 20000).length;
  return [
    start, `**[BlueDot Impact](${base}) · ${heading} · USD.** Compare the amount for one grant with the total BlueDot reports for the whole program, including awards without public profiles.`, "",
    "| Per grant | Purpose and total awarded |", "| :--- | :--- |", ...table, "",
    "### Who got funded?", "",
    `**[Search the public grant feed](data/bluedot.csv)** · [JSON Feed](data/bluedot.json) · ${rapid.length.toLocaleString("en-US")} [Rapid awards](${base}/rapid) and ${rows.length - rapid.length} selected profiles across Seed, Media and Career Transition. ${updates.length} entries have a sourced update.`, "",
    "| Recent Rapid awards | Recipient or team · purpose or topics |", "| :--- | :--- |", ...latest, "",
    `This is a dated snapshot, not a complete list of recipients. A person can have several awards. BlueDot lists no individual Orientation profiles here. Blank amounts or dates mean undisclosed, not zero.${exceptions ? ` ${exceptions} Rapid records exceed the advertised $20,000 ceiling. Use the current terms when budgeting.` : ""}`,
    end,
  ].join("\n");
}

async function get(url) {
  const response = await fetch(url, {redirect: "error", signal: AbortSignal.timeout(20000)});
  assert(response.ok, `${url}: ${response.status}`);
  return response;
}

async function refresh() {
  const date = new Date().toISOString().slice(0, 10);
  const stats = totals(await (await get(base)).text());
  const rapid = (await (await get(rapidList)).json()).result.data;
  const rows = [];
  for (const slug of slugs) {
    const entries = records(slug, await (await get(`${base}/${slug}`)).text(), rapid);
    console.log(slug, entries.length);
    rows.push(...entries);
  }
  rows.sort((a, b) => (b.order ?? 0) - (a.order ?? 0));
  annotate(rows, JSON.parse(await read("data/bluedot-notes.json")), date);
  const feed = csv(rows, date);
  const json = jsonFeed(rows, date);
  const md = await read("README.md");
  assert(md.indexOf(start) >= 0 && md.indexOf(end) > md.indexOf(start));
  const updated = md.slice(0, md.indexOf(start)) + block(stats, rows, date) + md.slice(md.indexOf(end) + end.length);
  // Validate every source and note before replacing either generated view.
  await writeFile(file("data/bluedot.csv"), feed);
  await writeFile(file("data/bluedot.json"), json);
  await writeFile(file("README.md"), updated);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await refresh();
