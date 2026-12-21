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
// Case browser: filter by language, search by id or victim, human-solved flag, sortable, paged.
const { initPage, loadJSON, esc, params, setParams, LANGS, LANG_ORDER, langBadge, compareValues, fmtInt, showError } = __common;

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

})();
