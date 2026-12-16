// Generic page script: chrome, legends, citation, and measure definitions from the data (Methodology).
import { initPage, legendHTML, loadJSON, esc, ABILITIES, CONFIG, $$ } from "./common.js";

initPage();
for (const el of $$("[id^='legend-']")) el.innerHTML = legendHTML();
const cite = document.getElementById("citation");
if (cite && CONFIG.CITATION) cite.textContent = CONFIG.CITATION;

(async function measureDefs() {
  const box = document.getElementById("measure-defs");
  if (!box) return;
  const lb = await loadJSON("leaderboard.json");
  if (!lb || !Array.isArray(lb.measures) || !lb.measures.length) return; // keep the static fallback
  const known = new Set(ABILITIES.map((a) => a.key));
  const groups = ABILITIES.map((a) => ({ label: a.label, ms: lb.measures.filter((m) => m.ability === a.key) }));
  const other = lb.measures.filter((m) => !known.has(m.ability));
  if (other.length) groups.push({ label: "Other", ms: other });
  const dir = (m) => (m.higher_is_better === false ? " Lower is better." : m.higher_is_better === true ? " Higher is better." : "");
  box.innerHTML = groups.filter((g) => g.ms.length).map((g) => `<h3>${esc(g.label)}</h3>
    <dl class="measures">${g.ms.map((m) => `<dt>${esc(m.label)}</dt><dd>${esc((m.description || "") + dir(m))}</dd>`).join("")}</dl>`).join("");
})();
