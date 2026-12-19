// Only needed to regenerate the illustration. The directory preview stays offline.
import { strict as assert } from "node:assert";
import { parseMermaid } from "beautiful-mermaid@1.1.3";

const assets = `${import.meta.dir}/../assets`;
const load = async (name) => parseMermaid(await Bun.file(`${assets}/${name}.mmd`).text());
const graph = await load("paths");
const labelFor = (graph) => (id) => {
  const node = graph.nodes.get(id);
  assert.ok(node, `Missing node: ${id}`);
  return Bun.escapeHTML(node.label);
};
const label = labelFor(graph);

// Original line drawings in a 40 × 40 space. The surrounding group supplies ink.
const drawings = new Map([
  ["evaluate", `<path fill="#99dfd2" d="M5 29V17h5v12zm9 0V7h5v22z"/>
    <circle cx="24" cy="22" r="10" fill="#fff"/><path d="m31 29 6 6m-18-12 4 3 6-8"/>`],
  ["build", `<rect x="3" y="6" width="34" height="28" rx="4" fill="#99dfd2"/>
    <path fill="#fff" d="M3 14h34v16q0 4-4 4H7q-4 0-4-4Z"/>
    <path d="M8 10h1m4 0h1m-1 10-5 4 5 4m14-8 5 4-5 4m-5-10-4 12"/>`],
  ["advise", `<path d="M20 5v29M6 13l28-4M12 35h16M9 13 3 25h12Zm22-3-6 12h12Z"/>
    <path fill="#ffd18a" d="M2 25h14q-7 11-14 0Zm22-3h14q-7 11-14 0Z"/>
    <circle cx="20" cy="11" r="3" fill="#fff"/>`],
  ["teach", `<path fill="#ffd18a" d="M3 10q10-2 17 4 7-6 17-4v23q-9-3-17 2-8-5-17-2Z"/>
    <path fill="#fff" d="M20 14q6-7 14-8v22q-8 0-14 7-6-7-14-7V6q8 1 14 8Z"/>
    <path d="M20 14v21m-10-21 6 3m-6 3 6 3m8-6 6-3m-6 9 6-3"/>`],
  ["organize", `<circle cx="10" cy="10" r="5" fill="#b7caff"/>
    <circle cx="30" cy="10" r="5" fill="#b7caff"/>
    <path d="M2 26q0-9 8-9t8 9m4 0q0-9 8-9t8 9"/>
    <rect x="9" y="22" width="22" height="14" rx="3" fill="#fff"/><path d="m15 29 4 3 6-7"/>`],
  ["lead", `<path d="m2 35 10-15 4 5 8-12 14 22Z" fill="#b7caff"/>
    <path d="m10 35 6-10m8-12V3l12 4-12 4" fill="#fff"/>
    <path d="m19 21 4 2 3-3 5 4"/>`],
]);

// A narrow tree keeps all six forks legible without a horizontal scroll.
const branches = graph.edges.filter((edge) => edge.source === "start");
assert.equal(branches.length, drawings.size);
assert.equal(graph.edges.length, branches.length * 2);
assert.equal(graph.nodes.size, 1 + graph.edges.length);
const height = 58 + branches.length * 52;
const routes = branches.map(({ target }) => {
  const drawing = drawings.get(target);
  assert.ok(drawing, `Add a drawing for ${target}`);
  const next = graph.edges.filter((edge) => edge.source === target);
  assert.equal(next.length, 1, `Expected one work sample for ${target}`);
  return { drawing, action: label(target), sample: label(next[0].target) };
});
const rows = routes.map(({drawing, action, sample}, index) => {
  const ink = ["#09655f", "#954413", "#245487"][Math.floor(index / 2)];
  return `<g transform="translate(0 ${73 + index * 52})">
    <path d="M18 0H34" stroke="#577487" stroke-width="1.8"/>
    <circle cx="18" cy="0" r="3" fill="${ink}"/>
    <g transform="translate(39 -20)" stroke="${ink}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
    <text x="89" y="6" font-weight="700" fill="${ink}">${action}</text>
    <path d="M200 0h19m-6-6 6 6-6 6" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="232" y="6">${sample}</text>
  </g>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="552" height="${height * 1.38}" viewBox="0 0 400 ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${label("start")}</title>
  <desc id="desc">${routes.map(({action, sample}) => `${action}: ${sample}.`).join(" ")}</desc>
  <rect width="400" height="${height}" rx="10" fill="#fff8ea"/>
  <path d="M0 10Q0 0 10 0H390Q400 0 400 10V47H0Z" fill="#102b48"/>
  <path d="M275 46L310 24 320 29 344 17 359 25 370 21 400 35V47H275Z" fill="#30667c"/>
  <path d="M295 47L337 30 350 36 383 24 400 29V47Z" fill="#1b465d"/>
  <path d="M299 17l18-9 22 3 18-5" fill="none" stroke="#8bd5cc" stroke-dasharray="2 2"/>
  <path d="M299 17h.1M317 8h.1M339 11h.1M357 6h.1" stroke="#fff2b6" stroke-width="3" stroke-linecap="round"/>
  <path d="M18 23V${height - 37}" stroke="#63778e" stroke-width="2"/>
  <g font-family="Arial, sans-serif" font-size="19" fill="#152b44">
  ${rows.join("\n  ")}
  <circle cx="18" cy="23" r="6" fill="#ffca85"/>
  <text x="39" y="30" font-size="21" font-weight="700" fill="#fff8ea">${label("start")}</text>
  </g>
</svg>
`;
const check = await load("check");
const text = labelFor(check);
const [first] = check.edges;
const forks = check.edges.filter(edge => edge.source === first.target);
assert.equal(forks.length, 2);
assert.equal(check.edges.length, 5);
const lanes = forks.map(({target, label}) => {
  const next = check.edges.filter(edge => edge.source === target);
  assert.equal(next.length, 1);
  assert.ok(label === "Yes" || label === "No");
  const yes = label === "Yes";
  const status = text(target);
  const action = text(next[0].target);
  const symbol = yes
    ? `<circle r="16" fill="#94e5cc"/><path d="m-8 0 5 6L9-7"/>`
    : `<path d="M-8-15H8L15-8V8L8 15H-8L-15 8V-8Z" fill="#ffcf8f"/><path d="M-4-6V6M4-6V6"/>`;
  return {
    description: `${label}: ${status}. ${action}.`,
    body: `<g transform="translate(${yes ? 101 : 299} 0)">
    <text y="122" font-size="17" fill="#fff4d7">${label}</text>
    <g transform="translate(0 150)" stroke="#102b48" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">${symbol}</g>
    <text y="190" font-weight="700">${status}</text>
    <path d="M0 200v14m-5-5 5 5 5-5" stroke="#427482" stroke-width="2" fill="none"/>
    <text y="238">${action}</text>
  </g>`,
  };
});
const diagram = `<svg xmlns="http://www.w3.org/2000/svg" width="552" height="358.8" viewBox="0 0 400 260" role="img" aria-labelledby="title desc">
  <title id="title">${text(first.source)}</title>
  <desc id="desc">${text(first.target)} ${lanes.map(lane => lane.description).join(" ")}</desc>
  <rect width="400" height="260" rx="10" fill="#fff8ea"/>
  <path d="M0 10Q0 0 10 0H390Q400 0 400 10V145Q300 134 200 145T0 145Z" fill="#102b48"/>
  <path d="M200 38V52m-5-5 5 5 5-5M200 88v8H101v8m99-8h99v8" fill="none" stroke="#95d9ce" stroke-width="2"/>
  <g font-family="Arial, sans-serif" text-anchor="middle" font-size="19" fill="#102b48">
    <text x="200" y="29" fill="#fff8ea">${text(first.source)}</text>
    <text x="200" y="77" fill="#9fe6d9" font-weight="700">${text(first.target)}</text>
    ${lanes.map(lane => lane.body).join("\n    ")}
  </g>
</svg>
`;
await Bun.write(`${assets}/paths.svg`, svg);
await Bun.write(`${assets}/check.svg`, diagram);
