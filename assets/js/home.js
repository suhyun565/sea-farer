// Home page: legend and a short preview of the leaderboard.
import { initPage, legendHTML, loadJSON, kindBadge, measureFormat, fmt, esc, compareValues, CONFIG } from "./common.js";

initPage();
const legend = document.getElementById("legend-home");
if (legend) legend.innerHTML = legendHTML();

(async function preview() {
  const box = document.getElementById("top-table");
  const lb = await loadJSON("leaderboard.json");
  if (!lb || !Array.isArray(lb.rows) || !Array.isArray(lb.measures)) {
    box.innerHTML = `<p class="muted">The leaderboard is not available yet.</p>`;
    return;
  }
  const want = ["sound", "accuracy"];
  const measures = want.map((k) => lb.measures.find((m) => m.key === k)).filter(Boolean);
  if (!measures.length) measures.push(...lb.measures.slice(0, 2));
  const sortKey = (lb.measures.find((m) => m.key === CONFIG.DEFAULT_SORT) || measures[0]).key;
  const rows = lb.rows
    .filter((r) => r.lang === "all" && String(r.case_set) === "h32" && !r.aggregate && r.kind !== "human")
    .sort((a, b) => compareValues((a.values || {})[sortKey], (b.values || {})[sortKey], "desc"))
    .slice(0, 5);
  const human = lb.rows.find((r) => r.lang === "all" && String(r.case_set) === "h32" && r.kind === "human" && !r.aggregate);
  if (human) {
    const v = (human.values || {})[sortKey];
    const at = rows.findIndex((r) => compareValues((r.values || {})[sortKey], v, "desc") > 0);
    rows.splice(at < 0 ? rows.length : at, 0, human);
  }
  if (!rows.length) { box.innerHTML = `<p class="muted">No rows for all languages yet.</p>`; return; }
  const fmts = measures.map((m) => measureFormat(m, lb.rows.map((r) => (r.values || {})[m.key])));
  box.innerHTML = `<div class="table-wrap"><table class="data">
    <caption class="visually-hidden">Top five models by ${esc(measures[0].label)}</caption>
    <thead><tr><th scope="col">#</th><th scope="col">Model</th>${measures.map((m) => `<th scope="col" class="num"><span data-tip="${esc(m.description || "")}">${esc(m.label)}</span></th>`).join("")}</tr></thead>
    <tbody>${rows.map((r, i) => `<tr><td class="rank">${r.kind === "human" ? "" : rows.slice(0, i + 1).filter((x) => x.kind !== "human").length}</td><td><div class="model-cell"><span class="model-name">${esc(r.model)}</span>${kindBadge(r.kind)}</div></td>${measures.map((m, j) => `<td class="num">${fmt((r.values || {})[m.key], fmts[j])}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>`;
})();
