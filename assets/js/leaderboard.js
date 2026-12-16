// Leaderboard: language, case set, kind filter, ability tabs, sortable columns, CIs.
import {
  initPage, loadJSON, esc, params, setParams, LANGS, LANG_ORDER, ABILITIES, KINDS,
  kindBadge, measureFormat, fmt, compareValues, CONFIG, showError,
} from "./common.js";

initPage();

const ABILITY_NOTES = {
  all: "All measures, grouped by ability.",
  overall: "Measures that do not belong to one ability.",
  grounding: "Grounding. Does the agent name the murderer from a decisive record rather than a vague guess?",
  integration: "Evidence integration. Does the agent prove all three elements, means, motive and opportunity?",
  verifying: "Verifying evidence. Holding one record of a pivot pair, does the agent go on to the record that corroborates it?",
  revising: "Revising a belief. When a record clears a suspect, does the agent withdraw the suspicion?",
  stopping: "Stopping. Does the agent stop searching and give an answer?",
};
const SET_LABELS = { "300": "300 cases (60 per language)", full: "Full test split (1,237 cases)", h32: "32 cases solved by humans" };
const SET_ORDER = ["300", "full", "h32"];
const SET_NOTES = {
  "300": "The 300 evaluation cases, 60 per language. Every open-weight and frontier model ran on them, so this is the main comparison. Submitted models are measured on these cases.",
  full: "The full test split of 1,237 cases, 244 to 250 per language. Only the open-weight models ran on all of it. Over all languages these rows reproduce the paper's main table.",
};

const state = {
  lang: "all",
  set: "h32",
  ability: "all",
  kinds: new Set(Object.keys(KINDS)),
  sort: null,
  dir: "desc",
  showCI: false,
};

let LB = null;
let FORMATS = {};

function readState() {
  const p = params();
  if (p.get("lang")) state.lang = p.get("lang");
  // Korean edition: only the 32 human cases and all abilities.
  if (p.get("sort")) state.sort = p.get("sort");
  if (p.get("dir") === "asc" || p.get("dir") === "desc") state.dir = p.get("dir");
  if (p.get("kinds")) state.kinds = new Set(p.get("kinds").split(",").filter((k) => KINDS[k]));
  state.showCI = p.get("ci") === "1";
}
function writeState() {
  setParams({
    lang: state.lang === "all" ? null : state.lang,
    set: state.set === "300" ? null : state.set,
    ability: state.ability === "all" ? null : state.ability,
    sort: state.sort,
    dir: state.sort ? state.dir : null,
    kinds: state.kinds.size === Object.keys(KINDS).length ? null : [...state.kinds].join(","),
    ci: state.showCI ? "1" : null,
  });
}

function measuresByGroup() {
  const known = new Set(ABILITIES.map((a) => a.key));
  const groups = ABILITIES.map((a) => ({ ...a, measures: LB.measures.filter((m) => m.ability === a.key) }));
  const other = LB.measures.filter((m) => !known.has(m.ability));
  if (other.length) groups.push({ key: "other", label: "Other", measures: other });
  return groups.filter((g) => g.measures.length);
}

function renderControls() {
  const langsPresent = new Set(LB.rows.map((r) => r.lang));
  const langs = ["all", ...LANG_ORDER, ...[...langsPresent].filter((l) => l !== "all" && !LANG_ORDER.includes(l))];
  const langSeg = document.getElementById("lang-seg");
  langSeg.innerHTML = langs.map((l) => {
    const label = l === "all" ? "All" : l;
    const title = l === "all" ? "All five languages" : (LANGS[l] || l);
    const dis = !langsPresent.has(l) ? " disabled" : "";
    return `<button type="button" data-lang="${esc(l)}" aria-pressed="${state.lang === l}" title="${esc(title)}"${dis}>${esc(label)}${l === "all" ? "" : `<span class="visually-hidden"> ${esc(title)}</span>`}</button>`;
  }).join("");
  langSeg.onclick = (e) => {
    const b = e.target.closest("button[data-lang]"); if (!b) return;
    state.lang = b.dataset.lang; update();
  };

  const setsPresent = new Set(LB.rows.map((r) => String(r.case_set)));
  const sets = [...SET_ORDER, ...[...setsPresent].filter((s) => !SET_ORDER.includes(s))];
  const setSeg = document.getElementById("set-seg");
  setSeg.innerHTML = sets.map((s) =>
    `<button type="button" data-set="${esc(s)}" aria-pressed="${state.set === s}"${setsPresent.has(s) ? "" : " disabled"}>${esc(SET_LABELS[s] || s)}</button>`).join("");
  setSeg.onclick = (e) => {
    const b = e.target.closest("button[data-set]"); if (!b) return;
    state.set = b.dataset.set; update();
  };

  const kindSeg = document.getElementById("kind-seg");
  kindSeg.innerHTML = Object.entries(KINDS).map(([k, label]) =>
    `<button type="button" data-kind="${esc(k)}" aria-pressed="${state.kinds.has(k)}">${esc(label)}</button>`).join("");
  kindSeg.onclick = (e) => {
    const b = e.target.closest("button[data-kind]"); if (!b) return;
    const k = b.dataset.kind;
    if (state.kinds.has(k)) state.kinds.delete(k); else state.kinds.add(k);
    if (!state.kinds.size) state.kinds = new Set(Object.keys(KINDS));
    update();
  };

  const ci = document.getElementById("show-ci");
  ci.checked = state.showCI;
  ci.onchange = () => { state.showCI = ci.checked; update(); };

  const groups = measuresByGroup();
  if (state.ability !== "all" && !groups.some((g) => g.key === state.ability)) state.ability = "all";
  const tabs = document.getElementById("ability-tabs");
  const tabList = [{ key: "all", label: "All abilities" }, ...groups];
  tabs.innerHTML = tabList.map((g) =>
    `<button type="button" role="tab" id="tab-${esc(g.key)}" data-ability="${esc(g.key)}" aria-controls="board" aria-selected="${state.ability === g.key}" tabindex="${state.ability === g.key ? 0 : -1}">${esc(g.label)}</button>`).join("");
  tabs.onclick = (e) => {
    const b = e.target.closest("button[data-ability]"); if (!b) return;
    state.ability = b.dataset.ability; update(); document.getElementById("tab-" + state.ability)?.focus();
  };
  tabs.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const keys = tabList.map((g) => g.key);
    let i = keys.indexOf(state.ability);
    if (e.key === "ArrowLeft") i = (i - 1 + keys.length) % keys.length;
    if (e.key === "ArrowRight") i = (i + 1) % keys.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = keys.length - 1;
    state.ability = keys[i]; update(); document.getElementById("tab-" + state.ability)?.focus();
  };
}

// Rows shown for reference but not ranked: humans, pooled rows and rows with few runs.
function isRef(r) { return r.kind === "human" || !!r.aggregate || !!r.small_n; }
function arrow(m) { return m.higher_is_better === false ? "\u2193" : m.higher_is_better === true ? "\u2191" : ""; }
function betterText(m) { return m.higher_is_better === false ? " Lower is better." : m.higher_is_better === true ? " Higher is better." : ""; }

function ciText(r, m) {
  const ci = r.ci && r.ci[m.key];
  if (!Array.isArray(ci) || ci.length < 2 || typeof ci[0] !== "number") return null;
  return `${fmt(ci[0], FORMATS[m.key])}–${fmt(ci[1], FORMATS[m.key])}`;
}

function renderTable() {
  state.ability = "all";
  renderBoard("h32", "board");
  renderBoard("full", "board-public");
}

function renderBoard(set, boardId) {
  const board = document.getElementById(boardId);
  const shown = LB.rows.filter((r) => r.lang === state.lang && String(r.case_set) === set && state.kinds.has(r.kind) && !r.aggregate);
  const hasAll = (m) => shown.every((r) => { const v = (r.values || {})[m.key]; return v !== null && v !== undefined; });
  const groups = measuresByGroup().map((g) => ({ ...g, measures: g.measures.filter(hasAll) })).filter((g) => g.measures.length);
  const measures = groups.flatMap((g) => g.measures);
  let rows = shown;

  if (!rows.length) {
    board.innerHTML = `<p class="notice">No rows for this selection.</p>`;
    return;
  }

  // sorting
  const sortKey = state.sort && (state.sort === "model" || state.sort === "n" || measures.some((m) => m.key === state.sort))
    ? state.sort
    : (measures.find((m) => m.key === CONFIG.DEFAULT_SORT) || measures[0] || { key: "model" }).key;
  const sortMeasure = measures.find((m) => m.key === sortKey);
  const dir = state.sort === sortKey ? state.dir : (sortKey === "model" ? "asc" : (sortMeasure && sortMeasure.higher_is_better === false ? "asc" : "desc"));
  const getter = (r) => sortKey === "model" ? r.model : sortKey === "n" ? r.n : (r.values || {})[sortKey];
  rows = rows.slice().sort((a, b) => compareValues(getter(a), getter(b), dir) || String(a.model).localeCompare(String(b.model)));

  // best value per column, among models only
  const best = {};
  for (const m of measures) {
    const vals = rows.filter((r) => !isRef(r)).map((r) => (r.values || {})[m.key]).filter((v) => typeof v === "number" && isFinite(v));
    if (vals.length > 1 && typeof m.higher_is_better === "boolean") best[m.key] = m.higher_is_better === false ? Math.min(...vals) : Math.max(...vals);
  }

  const ariaSort = (k) => (k === sortKey ? (dir === "asc" ? "ascending" : "descending") : "none");
  const multi = groups.length > 1;
  const groupRow = multi
    ? `<tr class="groups"><th colspan="2" scope="colgroup"><span class="visually-hidden">Model</span></th>${groups.map((g) =>
        `<th colspan="${g.measures.length}" scope="colgroup">${esc(g.short || g.label)}</th>`).join("")}</tr>`
    : "";
  const firstOfGroup = new Set(groups.map((g) => g.measures[0].key));
  const head = `<tr>
      <th scope="col" class="num">#</th>
      <th scope="col" class="sticky-col" aria-sort="${ariaSort("model")}"><button type="button" class="sort" data-sort="model">Model</button></th>
      ${measures.map((m) => `<th scope="col" class="num${multi && firstOfGroup.has(m.key) ? " group-start" : ""}" aria-sort="${ariaSort(m.key)}"><button type="button" class="sort" data-sort="${esc(m.key)}" data-tip="${esc((m.description || m.label) + betterText(m))}">${esc(m.label)} <span class="dir" aria-hidden="true">${arrow(m)}</span><span class="visually-hidden">${esc(betterText(m))}</span></button></th>`).join("")}
    </tr>`;

  const allSmall = rows.filter((r) => r.kind !== "human").every((r) => r.small_n);
  let rank = 0;
  const body = rows.map((r) => {
    const human = r.kind === "human";
    const ref = isRef(r);
    if (!ref) rank += 1;
    const smallTip = human
      ? `${r.notes ? r.notes + " " : ""}${r.n ?? "?"} runs on ${r.n_cases ?? "?"} cases, so intervals are wide. Strict Sound has no re-judge for humans.`
      : `Only ${r.n ?? "?"} runs, so the interval matters more than the rank.`;
    const small = human || (r.small_n && !allSmall) ? ` <span class="badge neutral" data-tip="${esc(smallTip)}" tabindex="0">small sample</span>` : "";
    const agg = r.aggregate ? ` <span class="badge neutral" data-tip="All runs of every model of this kind pooled. Not ranked.">pooled</span>` : "";
    const alias = r.paper_name && r.paper_name !== r.model ? ` data-tip="${esc("In the paper, " + r.paper_name)}"` : "";
    const cells = measures.map((m) => {
      const v = (r.values || {})[m.key];
      const ci = ciText(r, m);
      const cls = ["num"];
      if (multi && firstOfGroup.has(m.key)) cls.push("group-start");
      if (v === null || v === undefined) cls.push("null");
      else if (!ref && best[m.key] !== undefined && v === best[m.key]) cls.push("best");
      const tip = ci ? ` data-tip="${esc(m.label)}, 95% interval ${esc(ci)}"` : "";
      return `<td class="${cls.join(" ")}"${tip}>${fmt(v, FORMATS[m.key])}${state.showCI && ci ? `<span class="ci">${esc(ci)}</span>` : ""}</td>`;
    }).join("");
    return `<tr class="${human ? "human-row" : r.aggregate ? "agg-row" : ""}">
      <td class="rank num">${ref ? "" : rank}</td>
      <th scope="row"><div class="model-cell"><span class="model-name"${alias}>${esc(r.model)}</span>${kindBadge(r.kind)}${agg}${small}</div></th>
      ${cells}
    </tr>`;
  }).join("");

  const capLang = state.lang === "all" ? "all languages" : (LANGS[state.lang] || state.lang);
  const scrollHint = false ? `<p class="small muted" style="margin:.2rem 0 .4rem">The table scrolls sideways.</p>` : "";
  board.innerHTML = scrollHint + (allSmall ? `<p class="small muted">Every row here has fewer than 30 runs, so no rank is given. Turn on the 95% intervals to compare.</p>` : "") + `<div class="table-wrap"><table class="data" id="lb-${esc(set)}">
    <caption class="visually-hidden">Leaderboard, ${esc(capLang)}, ${esc(SET_LABELS[set] || set)}. Sorted by ${esc(sortMeasure ? sortMeasure.label : sortKey === "model" ? "model" : sortKey)}.</caption>
    <thead>${groupRow}${head}</thead>
    <tbody>${body}</tbody>
  </table></div>`;

  board.querySelector("thead").onclick = (e) => {
    const b = e.target.closest("button[data-sort]"); if (!b) return;
    const k = b.dataset.sort;
    if (k === sortKey) state.dir = dir === "asc" ? "desc" : "asc";
    else {
      const m = measures.find((x) => x.key === k);
      state.dir = k === "model" ? "asc" : (m && m.higher_is_better === false ? "asc" : "desc");
    }
    state.sort = k;
    update();
    document.getElementById(boardId).querySelector(`button[data-sort="${CSS.escape(k)}"]`)?.focus();
  };
}

function update() {
  writeState();
  renderControls();
  renderTable();
}

(async function main() {
  readState();
  LB = await loadJSON("leaderboard.json");
  const board = document.getElementById("board");
  if (!LB || !Array.isArray(LB.rows) || !Array.isArray(LB.measures)) {
    showError(board, "The leaderboard data is not available yet. Please try again later.");
    return;
  }
  for (const m of LB.measures) FORMATS[m.key] = measureFormat(m, LB.rows.map((r) => (r.values || {})[m.key]));
  if (!LB.rows.some((r) => r.lang === state.lang)) state.lang = "all";
  if (!LB.rows.some((r) => String(r.case_set) === state.set)) state.set = String(LB.rows[0]?.case_set ?? "300");
  const upd = document.getElementById("updated");
  const parts = [];
  if (LB.updated) parts.push(`Last updated ${esc(LB.updated)}.`);
  if (LB.n_cases_per_lang) parts.push(`${esc(LB.n_cases_per_lang)} cases per language in the main set.`);
  upd.innerHTML = parts.join(" ");
  update();
})();
