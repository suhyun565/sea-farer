var __common = window.__common || (function () {
// Site configuration. Edit this file only; no build step is needed.
// All paths are relative so the site works from a GitHub Pages subpath.

const CONFIG = {
  // Where the JSON data lives, relative to the site root.
  // "data/" is the real export. "data_sample/" is a small hand-made sample for development.
  // You can also switch for one browser tab by adding ?data=sample (or ?data=main) to any page URL.
  DATA_BASE: "data/",
  SAMPLE_DATA_BASE: "data_sample/",

  // Links shown in the header and footer. Keep them anonymous during review.
  PAPER_URL: "",            // empty = show "Paper (anonymous, under review)" without a link
  CODE_URL: "",             // empty = show "Code (link after review)" without a link

  // Submission service. Placeholder until the service is deployed.
  // A host ending in ".invalid" is treated as "not configured" and the form explains that.
  SUBMIT_API: "https://submit-api.example.invalid",
  SUBMIT_POLL_MS: 30000,

  // Limits shown on the Submit page. Plain text, one sentence each.
  LIMITS: {
    max_model_size: "Hugging Face models up to 72B parameters, safetensors weights only, no custom code.",
    daily_quota: "At most 3 evaluations per day in total (UTC), so a submission may wait until the next day.",
    queue: "Runs are queued and processed one at a time. A run takes about 2 to 6 hours.",
    api_budget: "An API run makes 60 agent runs, one per case, of up to 120 steps each, billed to your key.",
  },

  // Default sort on the leaderboard (a measure key). Falls back to the first measure.
  DEFAULT_SORT: "sound",

  // Citation shown on the Methodology page.
  PAPER_TITLE: "SEA-FARER: Understanding Agentic Reasoning in Southeast Asian Languages From Anchoring Answers to Retracing Each Reasoning Step",
  CITATION: "Anonymous. Under review.",
};

// Shared helpers for every page: data loading, labels, chips, badges, tooltips, theme.


const LANGS = {
  id: "Indonesian",
  vi: "Vietnamese",
  th: "Thai",
  ta: "Tamil",
  ms: "Malay",
};
const LANG_ORDER = ["id", "vi", "th", "ta", "ms"];

const ABILITIES = [
  { key: "overall", label: "Overall" },
  { key: "grounding", label: "Grounding" },
  { key: "integration", label: "Evidence integration", short: "Integration" },
  { key: "verifying", label: "Verifying evidence", short: "Verifying" },
  { key: "revising", label: "Revising a belief", short: "Revising" },
  { key: "stopping", label: "Stopping" },
];

const ROLES = {
  decisive: { label: "Decisive", desc: "Proves, for the murderer, the element that the innocent suspect lacks. Citing one makes a right answer Sound." },
  pivot: { label: "Pivot", desc: "One of two records that corroborate each other only when joined. Pivot records are decisive too." },
  decoy: { label: "Decoy", desc: "Seems to give the innocent suspect the missing element. The first record of the decoy pair." },
  clearing: { label: "Clearing", desc: "Shows that the innocent suspect lacks that element. The second record of the decoy pair." },
  red_herring: { label: "Red herring", desc: "Looks suspicious for the innocent suspect but proves nothing. It stands in for the missing element." },
  evidence: { label: "Evidence", desc: "Proves another element, means, motive or opportunity, for one suspect." },
  background: { label: "Background", desc: "Context such as the time of death, an everyday record or a contact card. It belongs to neither tree." },
};
const ROLE_ORDER = ["decisive", "pivot", "decoy", "clearing", "red_herring", "evidence", "background"];
// Priority when one step returns several labelled records (used for the replay timeline).
const ROLE_PRIORITY = ["decisive", "pivot", "clearing", "decoy", "red_herring"];

const ERROR_TYPES = {
  sound: ["Sound", "Names the murderer and cites a decisive record."],
  right_unsound: ["Right, not Sound", "Names the murderer without citing a decisive record."],
  join_error: ["Join error", "Wrong suspect. Takes the decoy pair as proof without reading, or by misreading, the clearing record."],
  red_herring: ["Red herring", "Wrong suspect. Offers a suspicious fact of the innocent suspect as proof."],
  misattribution: ["Misattribution", "Wrong suspect. Relies on records about someone else."],
  unsupported: ["Unsupported", "Wrong suspect, for none of the reasons above."],
  hallucinated: ["Hallucinated", "Wrong suspect. At least half of the cited records are not in the database."],
  not_assessable: ["Not assessable", "Names no suspect of the case, or gives no answer."],
};

const KINDS = {
  "open-weight": "Open-weight",
  frontier: "Frontier",
  human: "Humans",
};

// ---------- tiny DOM helpers ----------
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function params() { return new URLSearchParams(location.search); }
function setParams(obj, replace = true) {
  const p = params();
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined || v === "") p.delete(k); else p.set(k, v);
  }
  const url = location.pathname + (p.toString() ? "?" + p.toString() : "") + location.hash;
  try { if (replace) history.replaceState(null, "", url); else history.pushState(null, "", url); } catch (e) { /* sandboxed */ }
}

// ---------- data location ----------
function dataBase() {
  const q = params().get("data");
  try {
    if (q === "sample" || q === "main") sessionStorage.setItem("farer-data", q);
  } catch (e) { /* ignore */ }
  let mode = q;
  if (!mode) { try { mode = sessionStorage.getItem("farer-data"); } catch (e) { mode = null; } }
  if (mode === "sample") return CONFIG.SAMPLE_DATA_BASE || "data_sample/";
  return CONFIG.DATA_BASE || "data/";
}
function usingSample() { return dataBase() === (CONFIG.SAMPLE_DATA_BASE || "data_sample/"); }

const jsonCache = new Map();
// Returns parsed JSON, or null when the file is missing or broken. Never throws.
async function loadJSON(rel) {
  // Deployed copy: per-case files are bundled per language (data/b/<kind>-<lang>.json).
  const m = /^(cases|traces)\/([^/]+)\.json$/.exec(rel);
  if (m && m[2] === "index") return loadJSON("case-index.json");
  const file = m ? "c/" + decodeURIComponent(m[2]) : rel;
  const url = dataBase() + rel;
  if (jsonCache.has(url)) return jsonCache.get(url);
  const p = new Promise((resolve) => {
    const D = (window.__FARER_DATA = window.__FARER_DATA || {});
    if (rel in D) { resolve(D[rel]); return; }
    const src = dataBase() + "js/" + (m ? file : rel) + ".js";
    if (!window.__farerLoads) window.__farerLoads = new Map();
    let ld = window.__farerLoads.get(src);
    if (!ld) {
      ld = new Promise((done) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => done(true);
        s.onerror = () => { console.warn("Missing data file", src); done(false); };
        document.head.appendChild(s);
      });
      window.__farerLoads.set(src, ld);
    }
    ld.then(() => resolve(D[rel] ?? null));
  });
  jsonCache.set(url, p);
  return p;
}
function caseFile(id) { return "cases/" + encodeURIComponent(id) + ".json"; }
function traceFile(id) { return "traces/" + encodeURIComponent(id) + ".json"; }

// ---------- formatting ----------
const COUNT_HINT = /median|mean_|count|searches|steps|tokens/i;

// Decide how a measure is displayed. Uses measure.unit if the data gives one
// ("%", "percent", "fraction", "count"), otherwise guesses from key and values.
function measureFormat(measure, values) {
  const unit = (measure.unit || "").toLowerCase();
  if (unit === "count" || unit === "number") return { kind: "count" };
  if (unit === "fraction") return { kind: "pct", scale: 100 };
  if (unit === "%" || unit === "percent") return { kind: "pct", scale: 1 };
  if (COUNT_HINT.test(measure.key)) return { kind: "count" };
  const nums = values.filter((v) => typeof v === "number" && isFinite(v));
  const max = nums.length ? Math.max(...nums.map(Math.abs)) : 0;
  return { kind: "pct", scale: max <= 1.0001 ? 100 : 1 };
}
function fmt(v, f, digits = 1) {
  if (v === null || v === undefined || typeof v !== "number" || !isFinite(v)) return "–";
  if (f && f.kind === "count") return Number.isInteger(v) ? String(v) : v.toFixed(1);
  const x = v * ((f && f.scale) || 1);
  return x.toFixed(digits);
}
function fmtInt(n) { return typeof n === "number" ? n.toLocaleString("en-US") : "–"; }

// ---------- badges and chips ----------
function kindBadge(kind) {
  const label = KINDS[kind] || kind || "unknown";
  return `<span class="badge k-${esc(kind)}">${esc(kind === "human" ? "Human" : label)}</span>`;
}
function langBadge(lang) {
  return `<span class="badge lang" title="${esc(LANGS[lang] || lang)}">${esc(lang)}</span>`;
}
function okBadge(value, yes, no) {
  if (value === true) return `<span class="badge ok">${esc(yes)}</span>`;
  if (value === false) return `<span class="badge bad">${esc(no)}</span>`;
  return "";
}

// role = {kind, element, for}. showFor=false hides the suspect name (spoiler-free).
function roleChip(role, showFor = true) {
  const kind = ROLES[role.kind] ? role.kind : "background";
  const label = ROLES[kind].label;
  const elText = role.element || role.detail || "";
  const el = elText ? ` <span class="el">${esc(elText)}</span>` : "";
  const who = showFor && role.for ? ` <span class="el">· ${esc(role.for)}</span>` : "";
  const part = role.part ? `, ${role.part} record` : "";
  const tip = `${label}${elText ? " (" + elText + part + ")" : ""}${showFor && role.for ? " for " + role.for : ""}. ${ROLES[kind].desc}`;
  return `<span class="chip r-${kind}" data-tip="${esc(tip)}">${esc(label)}${el}${who}</span>`;
}
function otherCaseChip() {
  return `<span class="chip r-other" data-tip="This record belongs to another case in the same language database, for example a namesake.">Other case</span>`;
}
function topRole(roles) {
  const kinds = new Set((roles || []).map((r) => r.kind));
  for (const k of ROLE_PRIORITY) if (kinds.has(k)) return k;
  return kinds.size ? "background" : null;
}

function legendHTML(kinds = ROLE_ORDER, extra = []) {
  const items = kinds.map((k) => `<div class="item">${roleChip({ kind: k }, false).replace(/ data-tip="[^"]*"/, "")}<span class="desc">${esc(ROLES[k].desc)}</span></div>`);
  for (const x of extra) items.push(`<div class="item">${x.chip}<span class="desc">${esc(x.desc)}</span></div>`);
  return `<div class="legend" role="note" aria-label="Record labels">${items.join("")}</div>`;
}

// ---------- sorting ----------
function compareValues(a, b, dir) {
  const an = a === null || a === undefined || (typeof a === "number" && !isFinite(a));
  const bn = b === null || b === undefined || (typeof b === "number" && !isFinite(b));
  if (an && bn) return 0;
  if (an) return 1; // missing values always last
  if (bn) return -1;
  let c;
  if (typeof a === "number" && typeof b === "number") c = a - b;
  else c = String(a).localeCompare(String(b), "en", { numeric: true });
  return dir === "asc" ? c : -c;
}

// ---------- tooltips ----------
let tipEl = null;
function showTip(target) {
  const text = target.getAttribute("data-tip");
  if (!text) return;
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.className = "tip";
    tipEl.setAttribute("role", "tooltip");
    tipEl.id = "site-tip";
    document.body.appendChild(tipEl);
  }
  tipEl.textContent = text;
  tipEl.hidden = false;
  const r = target.getBoundingClientRect();
  const tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
  let left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
  let top = r.bottom + 8;
  if (top + th > window.innerHeight - 8) top = r.top - th - 8;
  tipEl.style.left = left + "px";
  tipEl.style.top = top + "px";
  target.setAttribute("aria-describedby", "site-tip");
}
function hideTip(target) {
  if (tipEl) tipEl.hidden = true;
  if (target && target.getAttribute) target.removeAttribute("aria-describedby");
}
function initTooltips() {
  const find = (e) => (e.target && e.target.closest ? e.target.closest("[data-tip]") : null);
  document.addEventListener("mouseover", (e) => { const t = find(e); if (t) showTip(t); });
  document.addEventListener("mouseout", (e) => { const t = find(e); if (t) hideTip(t); });
  document.addEventListener("focusin", (e) => { const t = find(e); if (t) showTip(t); });
  document.addEventListener("focusout", (e) => { const t = find(e); if (t) hideTip(t); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideTip(null); });
  window.addEventListener("scroll", () => hideTip(null), { passive: true });
}

// ---------- page chrome ----------
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const sync = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "Light" : "Dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  btn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") !== "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("farer-theme", dark ? "dark" : "light"); } catch (e) { /* ignore */ }
    sync();
  });
  sync();
}

function initLinks() {
  for (const a of $$("[data-paper-link]")) {
    if (CONFIG.PAPER_URL) { a.href = CONFIG.PAPER_URL; a.textContent = "Paper"; }
    else { a.removeAttribute("href"); a.textContent = "Paper (anonymous, under review)"; }
  }
  for (const a of $$("[data-code-link]")) {
    if (CONFIG.CODE_URL) { a.href = CONFIG.CODE_URL; a.textContent = "Code"; }
    else { a.removeAttribute("href"); a.textContent = "Code (link after review)"; }
  }
}

function initDataBanner() {
  if (!usingSample()) return;
  const b = document.createElement("div");
  b.className = "notice data-banner";
  b.setAttribute("role", "status");
  const p = params(); p.set("data", "main");
  b.innerHTML = `Showing the small development sample (<code>${esc(dataBase())}</code>), not the real results. <a href="?${esc(p.toString())}">Use the real data</a>.`;
  const header = $(".site-header");
  if (header) header.after(b); else document.body.prepend(b);
}

function initPage() {
  initTheme();
  initLinks();
  initTooltips();
  initDataBanner();
}

function showError(container, msg) {
  container.innerHTML = `<div class="notice error" role="alert">${esc(msg)}</div>`;
}

return { CONFIG, LANGS, LANG_ORDER, ABILITIES, ROLES, ROLE_ORDER, ROLE_PRIORITY, ERROR_TYPES, KINDS, esc, $, $$, params, setParams, dataBase, usingSample, loadJSON, caseFile, traceFile, measureFormat, fmt, fmtInt, kindBadge, langBadge, okBadge, roleChip, otherCaseChip, topRole, legendHTML, compareValues, initPage, showError };
})();
(function () {
// Leaderboard: language, case set, kind filter, ability tabs, sortable columns, CIs.
const {
  initPage, loadJSON, esc, params, setParams, LANGS, LANG_ORDER, ABILITIES, KINDS,
  kindBadge, measureFormat, fmt, compareValues, CONFIG, showError,
} = __common;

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

})();
