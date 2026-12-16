// Case browser: filter by language, search by id or victim, human-solved flag, sortable, paged.
import { initPage, loadJSON, esc, params, setParams, LANGS, LANG_ORDER, langBadge, compareValues, fmtInt, showError } from "./common.js";

initPage();

const PAGE_SIZE = 50;
const state = { lang: "", set: "h32", q: "", human: false, traces: false, page: 1, sort: "case_id", dir: "asc" };
let ALL = [];

function readState() {
  const p = params();
  state.lang = p.get("lang") || "";
  state.q = p.get("q") || "";
  state.set = "h32"; // Korean edition: the 32 human cases only
  state.human = p.get("human") === "1";
  state.traces = p.get("traces") === "1";
  state.page = Math.max(1, parseInt(p.get("page") || "1", 10) || 1);
  if (p.get("sort")) state.sort = p.get("sort");
  if (p.get("dir") === "desc") state.dir = "desc";
}
function writeState() {
  setParams({
    lang: state.lang || null, q: state.q || null, human: state.human ? "1" : null, traces: state.traces ? "1" : null,
    page: state.page > 1 ? String(state.page) : null,
    sort: state.sort !== "case_id" ? state.sort : null, dir: state.dir === "desc" ? "desc" : null,
  });
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let rows = ALL.filter((c) =>
    (!state.lang || c.lang === state.lang) &&
    (!state.set || (Array.isArray(c.case_sets) ? c.case_sets.includes(state.set) : (state.set === "300" ? c.in_eval_set : c.has_human_runs))) &&
    (!state.human || c.has_human_runs) &&
    (!state.traces || (c.n_traces || 0) > 0) &&
    (!q || String(c.case_id).toLowerCase().includes(q) || String(c.victim || "").toLowerCase().includes(q)));
  const get = (c) => Array.isArray(c[state.sort]) ? c[state.sort].join(",") : c[state.sort] === true ? 1 : c[state.sort] === false ? 0 : c[state.sort];
  rows = rows.slice().sort((a, b) => compareValues(get(a), get(b), state.dir) || String(a.case_id).localeCompare(String(b.case_id), "en", { numeric: true }));
  return rows;
}

const COLS = [
  { key: "case_id", label: "Case" },
  { key: "lang", label: "Language" },
  { key: "victim", label: "Victim" },
];

function render() {
  writeState();
  const rows = filtered();
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  if (state.page > pages) state.page = pages;
  const slice = rows.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
  document.getElementById("count").textContent =
    `${fmtInt(rows.length)} cases` + (rows.length > PAGE_SIZE ? `, page ${state.page} of ${pages}` : "");

  const box = document.getElementById("cases");
  if (!rows.length) {
    box.innerHTML = `<p class="notice">No case matches these filters.</p>`;
  } else {
    const aria = (k) => (state.sort === k ? (state.dir === "asc" ? "ascending" : "descending") : "none");
    box.innerHTML = `<div class="table-wrap"><table class="data">
      <caption class="visually-hidden">Cases</caption>
      <thead><tr>${COLS.map((c) => `<th scope="col" class="${c.num ? "num" : ""}" aria-sort="${aria(c.key)}"><button type="button" class="sort" data-sort="${c.key}">${esc(c.label)}</button></th>`).join("")}</tr></thead>
      <tbody>${slice.map((c) => {
        const id = encodeURIComponent(c.case_id);
        return `<tr>
          <th scope="row"><a class="mono" href="case.html?id=${id}">${esc(c.case_id)}</a></th>
          <td>${langBadge(c.lang)} <span class="small muted">${esc(LANGS[c.lang] || "")}</span></td>
          <td lang="${esc(c.lang)}">${esc(c.victim || "–")}</td>
        </tr>`;
      }).join("")}</tbody></table></div>`;
    box.querySelector("thead").onclick = (e) => {
      const b = e.target.closest("button[data-sort]"); if (!b) return;
      const k = b.dataset.sort;
      if (state.sort === k) state.dir = state.dir === "asc" ? "desc" : "asc";
      else { state.sort = k; state.dir = COLS.find((c) => c.key === k)?.num || k === "has_human_runs" ? "desc" : "asc"; }
      state.page = 1;
      render();
      box.querySelector(`button[data-sort="${k}"]`)?.focus();
    };
  }

  const pager = document.getElementById("pager");
  if (pages <= 1) { pager.innerHTML = ""; return; }
  pager.innerHTML = `<button type="button" class="btn small" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>Previous</button>
    <span class="muted">Page ${state.page} of ${pages}</span>
    <button type="button" class="btn small" data-page="${state.page + 1}" ${state.page >= pages ? "disabled" : ""}>Next</button>`;
  pager.onclick = (e) => {
    const b = e.target.closest("button[data-page]"); if (!b || b.disabled) return;
    state.page = parseInt(b.dataset.page, 10); render();
    document.getElementById("count").scrollIntoView({ block: "start" });
  };
}

(async function main() {
  readState();
  const langSel = document.getElementById("f-lang");
  langSel.insertAdjacentHTML("beforeend", LANG_ORDER.map((l) => `<option value="${l}">${esc(LANGS[l])} (${l})</option>`).join(""));
  langSel.value = state.lang;
  const q = document.getElementById("f-q"); q.value = state.q;
  const setSel = document.getElementById("f-set"); setSel.value = state.set;
  setSel.onchange = () => { state.set = setSel.value; state.page = 1; render(); };
  const h = document.getElementById("f-human"); h.checked = state.human;
  const t = document.getElementById("f-traces"); t.checked = state.traces;
  langSel.onchange = () => { state.lang = langSel.value; state.page = 1; render(); };
  let timer = null;
  q.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { state.q = q.value; state.page = 1; render(); }, 150); };
  h.onchange = () => { state.human = h.checked; state.page = 1; render(); };
  t.onchange = () => { state.traces = t.checked; state.page = 1; render(); };

  const idx = await loadJSON("cases/index.json");
  if (!Array.isArray(idx)) {
    showError(document.getElementById("cases"), "The case list is not available yet. Please try again later.");
    return;
  }
  ALL = idx.filter((c) => c && c.case_id);
  render();
})();
