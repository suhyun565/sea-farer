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
// Trace replay: pick a case and run, step through it, compare two runs side by side.
const {
  initPage, loadJSON, esc, params, setParams, LANGS, LANG_ORDER, KINDS, kindBadge, langBadge, okBadge,
  roleChip, otherCaseChip, topRole, legendHTML, caseFile, traceFile, ROLE_PRIORITY, ROLES, ROLE_ORDER, ERROR_TYPES,
} = __common;

initPage();

const root = document.getElementById("replay-root");
const PLAY_MS = 1400;
const RETRIEVING = new Set(["search", "page", "open"]);

let INDEX = [];
let CTX = null; // { id, lang, runs, roles: Map, recs: Map, caseOk }
const view = { kinds: new Set(Object.keys(KINDS)), compare: false, sync: true, a: null, b: null };
const players = [];

// ---------- helpers ----------
// Keep one native-speaker run per case: the best one (Strict Sound, then Sound, then correct, then fewer searches).
function bestHuman(runs) {
  const hs = runs.filter((r) => r.solver_kind === "human");
  if (hs.length <= 1) return runs.map((r) => r.solver_kind === "human" ? { ...r, solver: "Native speaker" } : r);
  const score = (r) => [r.strict ? 1 : 0, r.sound ? 1 : 0, r.correct ? 1 : 0, -(typeof r.n_searches === "number" ? r.n_searches : 1e9)];
  const cmp = (a, b) => { const x = score(a), y = score(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return y[i] - x[i]; return 0; };
  const best = hs.slice().sort(cmp)[0];
  return runs.filter((r) => r.solver_kind !== "human" || r === best).map((r) => r === best ? { ...r, solver: "Native speaker" } : r);
}
function solverLabel(run) { return run.solver || run.run_id || "run"; }
function errBadge(run) {
  const e = run && run.error_type;
  if (!e || e === "sound") return "";
  const [label, desc] = ERROR_TYPES[e] || [e, ""];
  return `<span class="badge neutral" data-tip="${esc(desc)}">${esc(label)}</span>`;
}
function duration(sec) {
  if (typeof sec !== "number") return "";
  const m = Math.round(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}
function nSearches(run) { return typeof run.n_searches === "number" ? run.n_searches : stepsOf(run).filter((s) => s.action === "search").length; }
function filtersText(f) {
  if (!f || typeof f !== "object") return "";
  const parts = [];
  if (f.date_from || f.date_to) parts.push(`dates ${f.date_from || "\u2026"} to ${f.date_to || "\u2026"}`);
  if (f.doc_type) parts.push(`type ${f.doc_type}`);
  return parts.join(", ");
}
function stepsOf(run) { return Array.isArray(run && run.steps) ? run.steps : []; }
function runById(id) { return CTX.runs.find((r) => String(r.run_id) === String(id)) || null; }

function stepClass(step) {
  if (step.action === "answer") return "t-answer";
  if (!RETRIEVING.has(step.action)) return "";
  const kinds = new Set();
  for (const d of step.doc_ids || []) for (const r of CTX.roles.get(d) || []) kinds.add(r.kind);
  for (const k of ROLE_PRIORITY) if (kinds.has(k)) return "t-" + k;
  return "t-search";
}
function stepLabel(step, i) {
  const c = stepClass(step).replace("t-", "");
  const hit = ROLES[c] ? `, ${ROLES[c].label.toLowerCase()} record` : "";
  return `Step ${i + 1}, ${step.action || "step"}${hit}`;
}

// Distinct labelled records retrieved up to step i (inclusive), and which were new at step i.
function tallyUpTo(run, i) {
  const seen = new Set();
  const marked = new Set();
  const firstAt = new Map();
  const steps = stepsOf(run);
  for (let k = 0; k <= i && k < steps.length; k++) {
    const s = steps[k];
    if (RETRIEVING.has(s.action)) for (const d of s.doc_ids || []) { if (!seen.has(d)) { seen.add(d); firstAt.set(d, k); } }
    if (s.action === "mark" || s.action === "answer") for (const d of s.doc_ids || []) marked.add(d);
    if (s.action === "unmark") for (const d of s.doc_ids || []) marked.delete(d);
  }
  const count = { decisive: 0, pivot: 0, clearing: 0, decoy: 0 };
  for (const d of seen) {
    const kinds = new Set((CTX.roles.get(d) || []).map((r) => r.kind));
    for (const k of Object.keys(count)) if (kinds.has(k)) count[k] += 1;
  }
  const searches = steps.slice(0, i + 1).filter((s) => s.action === "search").length;
  return { count, seen: seen.size, marked: marked.size, firstAt, searches };
}

function miniRecord(docId, isNew) {
  const rec = CTX.recs.get(docId);
  const roles = CTX.roles.get(docId) || [];
  const inCase = !!rec || CTX.roles.has(docId);
  const top = topRole(roles);
  const chips = inCase ? roles.map((r) => roleChip(r, true)).join("") : (CTX.caseOk ? otherCaseChip() : "");
  const text = rec ? String(rec.text ?? "") : "";
  const long = text.length > 260;
  const link = inCase ? ` <a class="small" href="case.html?id=${encodeURIComponent(CTX.id)}#rec-${encodeURIComponent(docId)}">in case</a>` : "";
  return `<div class="record${top && top !== "background" ? " has-" + top : ""}${long ? " collapsed" : ""}">
    <div class="meta">${rec ? `<span class="type">${esc(String(rec.type || "record").replace(/_/g, " "))}</span><span>${esc(String(rec.date || "").replace("T", " "))}</span>` : ""}<span class="doc-id">${esc(docId)}</span>${isNew ? `<span class="badge neutral">first seen</span>` : ""}${link}</div>
    ${chips ? `<div class="chips">${chips}</div>` : ""}
    ${text ? `<p class="text" lang="${esc(CTX.lang)}">${esc(text)}</p>` : (inCase ? "" : `<p class="small muted" style="margin:0">A record of another case. Its text is not shown here.</p>`)}
    ${long ? `<button type="button" class="more" aria-expanded="false">Show more</button>` : ""}
  </div>`;
}

// ---------- thinking graph ----------
// Drawn like the paper's thinking graphs (Figure 3), but from what the searches return, since these runs have no
// thinking text: nodes are the case's labelled records in the order first found, node area grows with how often
// they come back, arcs mark a return to a record found earlier, and a dashed node marks a pivot record never found.
const DOC_ID = /doc_[0-9a-f]{6,}/g;
const TG_KEY = [["mur", "murderer's record"], ["pivot", "pivot pair"], ["inn", "innocent's record"], ["decoy", "decoy: incriminating"], ["clearing", "decoy: clearing"]];
function mentionsOf(run) {
  // Labelled records of this case, in the order the searches return them (repeats inside one step collapsed).
  const out = [];
  stepsOf(run).forEach((st, k) => {
    if (!RETRIEVING.has(st.action)) return;
    const seen = [];
    for (const d of st.doc_ids || []) { const nk = nodeKind(d); if (nk !== "none" && nk !== "other" && !seen.includes(d)) seen.push(d); }
    for (const d of seen) out.push({ d, k });
  });
  return out;
}
function nodeKind(d) {
  if (!CTX.roles.has(d) && !CTX.recs.has(d)) return "other";
  const rs = CTX.roles.get(d) || [];
  const kinds = new Set(rs.map((r) => r.kind));
  if (kinds.has("pivot")) return "pivot";
  if (kinds.has("decoy")) return "decoy";
  if (kinds.has("clearing")) return "clearing";
  const mur = (CTX.suspects.find((x) => x.role === "murderer") || {}).name;
  const f = rs.find((r) => r.for && r.kind !== "background");
  if (!f) return "none";
  return f.for === mur ? "mur" : "inn";
}
// Lanes: which suspect each step's records bear on. A step is placed by its most telling labelled record.
const LANES = ["murderer", "innocent", "other", "think", "answer"];
function stepMain(st) {
  if (!RETRIEVING.has(st.action)) return null;
  const mur = (CTX.suspects.find((x) => x.role === "murderer") || {}).name;
  let best = null, bi = 1e9;
  for (const d of st.doc_ids || []) for (const r of CTX.roles.get(d) || []) {
    if (!r.for || r.kind === "background") continue;
    const i = ROLE_PRIORITY.indexOf(r.kind); const rank = i < 0 ? 99 : i;
    if (rank < bi) { bi = rank; best = { d, lane: r.for === mur ? "murderer" : "innocent" }; }
  }
  return best;
}
function stepLane(st) {
  if (st.action === "answer") return "answer";
  if (!RETRIEVING.has(st.action)) return "think";
  const m = stepMain(st);
  return m ? m.lane : "other";
}
function thinkGraph(run, upto) {
  const steps = stepsOf(run), n = steps.length;
  if (!n) return "";
  const nm = (role) => (CTX.suspects.find((x) => x.role === role) || {}).name || "";
  const LL = { murderer: ["Murderer", nm("murderer")], innocent: ["Innocent suspect", nm("innocent")], other: ["Other records", "background, other case, none"], think: ["Think · mark", ""], answer: ["Answer", ""] };
  // records found per step, first step each labelled record was found, how often each came back
  const firstAt = new Map(), cnt = new Map(), stepNew = [], stepLab = [];
  steps.forEach((st, k) => {
    const lab = RETRIEVING.has(st.action) ? [...new Set((st.doc_ids || []).filter((d) => { const q = nodeKind(d); return q !== "none" && q !== "other"; }))] : [];
    stepLab.push(lab); stepNew.push(lab.filter((d) => !firstAt.has(d)));
    for (const d of lab) { if (!firstAt.has(d)) firstAt.set(d, k); if (k <= upto) cnt.set(d, (cnt.get(d) || 0) + 1); }
  });
  const LW = 150, dx = n > 70 ? 13 : n > 40 ? 19 : 27, dy = 40, arcH = 34, top = 10 + arcH;
  const pivots = [...CTX.roles.entries()].filter(([, rs]) => rs.some((r) => r.kind === "pivot")).map(([d]) => d);
  const done = upto >= n - 1;
  const missing = done && pivots.some((d) => cnt.has(d)) ? pivots.filter((d) => !cnt.has(d)) : [];
  const W = LW + (n + (missing.length ? 1.5 : 0)) * dx + 24, H = top + LANES.length * dy + 26;
  const y = (lane) => top + LANES.indexOf(lane) * dy + dy / 2;
  const X = (k) => LW + k * dx + dx / 2;
  const pts = steps.map((st, k) => [X(k), y(stepLane(st))]);
  let g = "";
  LANES.forEach((ln) => {
    const yy = y(ln);
    g += `<line x1="${LW - 6}" x2="${W - 8}" y1="${yy}" y2="${yy}" class="tg-lane${ln === "murderer" || ln === "innocent" ? " tg-sus" : ""}"/>`;
    g += `<text x="4" y="${yy - (LL[ln][1] ? 2 : -4)}" class="tg-lab">${esc(LL[ln][0])}</text>`;
    if (LL[ln][1]) g += `<text x="4" y="${yy + 11}" class="tg-sub" lang="${esc(CTX.lang)}">${esc(LL[ln][1].length > 24 ? LL[ln][1].slice(0, 23) + "…" : LL[ln][1])}</text>`;
  });
  for (let k = 1; k <= Math.min(upto, n - 1); k++) {
    const a = pts[k - 1], p = pts[k], mx = (a[0] + p[0]) / 2;
    g += `<path class="tg-edge" d="M${a[0]},${a[1]} C${mx},${a[1]} ${mx},${p[1]} ${p[0]},${p[1]}"/>`;
  }
  // returns: a step that finds only records found before gets an arc back to where its main record was first found
  let returns = 0;
  for (let k = 0; k <= Math.min(upto, n - 1); k++) {
    if (!stepLab[k].length || stepNew[k].length) continue;
    const m = stepMain(steps[k]); const d = m ? m.d : stepLab[k][0]; const f = firstAt.get(d);
    if (f === undefined || f === k) continue;
    returns += 1;
    const x1 = X(k), x2 = X(f), y1 = pts[k][1], y2 = pts[f][1], h = Math.min(arcH + (y1 - top), 12 + Math.abs(x1 - x2) * 0.3);
    g += `<path class="tg-arc k-${nodeKind(d)}" d="M${x1},${y1 - 5} C${x1},${Math.min(y1, y2) - h} ${x2},${Math.min(y1, y2) - h} ${x2},${y2 - 5}"><title>Step ${k + 1}: back to a record first found at step ${f + 1}</title></path>`;
  }
  for (let k = 0; k <= Math.min(upto, n - 1); k++) {
    const st = steps[k], m = stepMain(st);
    let cls, r;
    if (st.action === "answer") { cls = "n-answer"; r = 7; }
    else if (!RETRIEVING.has(st.action)) { cls = "n-think"; r = 3.5; }
    else if (!stepLab[k].length) { cls = "n-search"; r = 3.5; }
    else { const d = m ? m.d : stepLab[k][0]; cls = "k-" + nodeKind(d); r = Math.min(13, 4.5 + 2.2 * Math.sqrt(stepLab[k].length - 1) + 1.8 * Math.sqrt((cnt.get(d) || 1) - 1)); }
    g += `<circle data-k="${k}" class="tg-n ${cls}${k === upto && !done ? " current" : ""}" cx="${pts[k][0]}" cy="${pts[k][1]}" r="${r.toFixed(1)}"><title>${esc(stepLabel(st, k))}${stepLab[k].length ? `, ${stepLab[k].length} labelled records (${stepNew[k].length} new)` : ""}</title></circle>`;
  }
  if (missing.length) {
    const cx = X(n - 1) + dx * 1.3, cy = y("murderer"), last = pts[n - 1];
    g += `<line class="tg-miss-l" x1="${last[0] + 8}" x2="${cx - 9}" y1="${last[1]}" y2="${cy}"/><circle class="tg-miss" cx="${cx}" cy="${cy}" r="8"><title>Pivot record never found: ${esc(missing.join(", "))}</title></circle><text class="tg-q" x="${cx}" y="${cy - 12}">?</text>`;
  }
  const found = [...cnt.keys()], tot = [...cnt.values()].reduce((a, b) => a + b, 0);
  const parts = [`step ${Math.min(upto, n - 1) + 1} of ${n}`, `${found.length} labelled records`, `${returns} returns`];
  if (pivots.length) parts.push(`${pivots.filter((d) => cnt.has(d)).length} of ${pivots.length} pivot records found`);
  g += `<text class="tg-cap" x="${LW}" y="${H - 8}">${esc(parts.join(", "))}</text>`;
  const key = `<div class="tg-key">${TG_KEY.map(([k, l]) => `<span><i class="k-${k}"></i>${esc(l)}</span>`).join("")}<span><i class="k-none"></i>thinking · unlabelled search</span><span><i style="background:var(--fg)"></i>answer</span></div>`;
  return `<svg class="tgraph" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Thinking graph">${g}</svg>${key}<p class="small muted" style="margin:.1rem .8rem 0">Each step is a node on the lane of the suspect its records bear on. Colour shows the kind of record, and a node grows with the labelled records found and with how often the same record comes back. Arcs mark steps that found no new record and went back to one found earlier, and a dashed node marks a pivot record never found. Click a node to go to that step.</p>`;
}

// ---------- player ----------
class Player {
  constructor(el, side) {
    this.el = el; this.side = side; this.run = null; this.i = 0; this.timer = null; this.started = false;
  }
  setRun(run) {
    this.stop();
    this.run = run;
    this.i = 0;
    this.started = false;
    this.renderShell();
    this.renderStep();
  }
  get n() { return stepsOf(this.run).length; }
  go(i) {
    if (!this.run) return;
    this.started = true;
    const n = this.n;
    this.i = Math.max(0, Math.min(n - 1, i));
    this.renderStep();
  }
  step(delta, fromSync = false) {
    this.go(this.i + delta);
    if (!fromSync && view.compare && view.sync) for (const p of players) if (p !== this) p.go(p.i + delta);
  }
  jump(i, fromSync = false) {
    this.go(i);
    if (!fromSync && view.compare && view.sync) for (const p of players) if (p !== this) p.go(i);
  }
  togglePlay() { if (this.timer) this.stop(); else this.play(); }
  play() {
    if (!this.run || this.n < 2) return;
    if (this.i >= this.n - 1 || !this.started) this.jump(0);
    this.timer = setInterval(() => {
      if (this.i >= this.n - 1) { this.stop(); return; }
      this.step(1);
    }, PLAY_MS);
    this.syncPlayBtn();
  }
  stop() { if (this.timer) clearInterval(this.timer); this.timer = null; this.syncPlayBtn(); }
  syncPlayBtn() {
    const b = this.el.querySelector("[data-act='play']");
    if (b) { b.textContent = this.timer ? "Pause" : "Play"; b.setAttribute("aria-pressed", String(!!this.timer)); }
  }

  renderShell() {
    const run = this.run;
    if (!run) { this.el.innerHTML = `<p class="muted">No run selected.</p>`; return; }
    const steps = stepsOf(run);
    const options = CTX.runs.map((r) => `<option value="${esc(r.run_id)}"${r === run ? " selected" : ""}>${esc(solverLabel(r))} (${esc(KINDS[r.solver_kind] || r.solver_kind || "")})</option>`).join("");
    this.el.innerHTML = `
      <div class="player-head">
        <h3>${view.compare ? `<span class="badge neutral">${this.side}</span> ` : ""}${esc(solverLabel(run))} ${kindBadge(run.solver_kind)}</h3>
        ${view.compare ? `<label class="small">Run <select data-act="pick" aria-label="Run on side ${this.side}">${options}</select></label>` : ""}
      </div>
      <div class="small muted" style="margin-top:.3rem">Answer <b lang="${esc(CTX.lang)}">${esc(run.answer || "none")}</b> ${okBadge(run.correct, "Correct", "Wrong")} ${okBadge(run.sound, "Sound", "Not Sound")} ${okBadge(run.strict, "Strict Sound", "Not Strict")} ${errBadge(run)}</div>
      <div class="small muted">${steps.length} steps, ${nSearches(run)} searches${run.seconds ? `, ${esc(duration(run.seconds))}` : ""}${run.case_set ? ` &middot; ${esc(run.case_set === "h32" ? "32-case run" : run.case_set + "-case run")}` : ""} &middot; <span class="mono">${esc(run.run_id)}</span></div>
      <div class="controls" role="group" aria-label="Player controls, side ${this.side}">
        <button type="button" class="btn small" data-act="first" aria-label="First step">&laquo;</button>
        <button type="button" class="btn small" data-act="prev" aria-label="Previous step">&lsaquo; Prev</button>
        <button type="button" class="btn small" data-act="play" aria-pressed="false">Play</button>
        <button type="button" class="btn small" data-act="next" aria-label="Next step">Next &rsaquo;</button>
        <button type="button" class="btn small" data-act="last" aria-label="Last step">&raquo;</button>
        <span class="pos" aria-live="polite" data-role="pos"></span>
      </div>
      <div class="tgraph-wrap" data-role="timeline"></div>
      <div class="tally" data-role="tally"></div>
      <div class="step-view" data-role="step"></div>`;
    this.el.onclick = (e) => {
      const b = e.target.closest("[data-act]");
      if (b) {
        const act = b.dataset.act;
        if (act === "first") this.jump(0);
        else if (act === "last") this.jump(this.n - 1);
        else if (act === "prev") this.step(-1);
        else if (act === "next") this.step(1);
        else if (act === "play") this.togglePlay();
        return;
      }
      const t = e.target.closest(".tgraph [data-k]");
      if (t) { this.jump(parseInt(t.dataset.k, 10)); return; }
      const more = e.target.closest("button.more");
      if (more) {
        const card = more.closest(".record");
        const open = card.classList.toggle("collapsed") === false;
        more.textContent = open ? "Show less" : "Show more";
        more.setAttribute("aria-expanded", String(open));
      }
    };
    const pick = this.el.querySelector("[data-act='pick']");
    if (pick) pick.onchange = () => {
      const r = runById(pick.value);
      if (this.side === "A") { view.a = r; } else { view.b = r; }
      updateUrl(); renderRunList();
      this.setRun(r);
    };
  }

  renderStep() {
    const run = this.run;
    if (!run) return;
    const steps = stepsOf(run);
    const pos = this.el.querySelector("[data-role='pos']");
    const box = this.el.querySelector("[data-role='step']");
    if (!steps.length) { pos.textContent = "No steps"; box.innerHTML = `<p class="muted">This run has no recorded steps.</p>`; return; }
    const s = steps[this.i];
    pos.textContent = `Step ${this.i + 1} of ${steps.length}`;
    const tgw = this.el.querySelector(".tgraph-wrap");
    if (tgw) { tgw.innerHTML = thinkGraph(run, this.started ? this.i : steps.length - 1); const c = tgw.querySelector("circle.current"); if (c) { const x = parseFloat(c.getAttribute("cx")); if (x < tgw.scrollLeft + 20 || x > tgw.scrollLeft + tgw.clientWidth - 30) tgw.scrollLeft = Math.max(0, x - tgw.clientWidth / 2); } }
    const t = tallyUpTo(run, this.i);
    const c = (k) => `<span>${roleChip({ kind: k }, false).replace(/ data-tip="[^"]*"/, "")} <b>${t.count[k]}</b></span>`;
    this.el.querySelector("[data-role='tally']").innerHTML =
      `<span>Retrieved so far</span>${c("decisive")}${c("pivot")}${c("clearing")}${c("decoy")}<span>&middot; ${t.searches} searches, ${t.seen} records seen</span>`;

    const docs = Array.isArray(s.doc_ids) ? s.doc_ids : [];
    const recs = docs.map((d) => miniRecord(d, RETRIEVING.has(s.action) && t.firstAt.get(d) === this.i)).join("");
    let html = `<div><span class="action">${esc(s.action || "step")}</span></div>`;
    if (s.action === "search") {
      html += `<div class="query" lang="${esc(CTX.lang)}"><span class="visually-hidden">Query </span>${esc(s.query || "")}</div>`;
      if (filtersText(s.filters)) html += `<div class="filters">Filters ${esc(filtersText(s.filters))}</div>`;
      if (s.text) html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text)}</div>`;
      html += docs.length ? `<div class="small muted">${docs.length} records returned</div><div class="records">${recs}</div>` : `<p class="small muted">No records returned.</p>`;
    } else if (s.action === "page" || s.action === "open") {
      html += `<p class="small muted">${s.action === "page" ? "Next page of the last search" : docs.length ? "Opened a record" : "Opened the case"}${s.query ? `, <span class="mono" lang="${esc(CTX.lang)}">${esc(s.query)}</span>` : ""}</p>`;
      if (s.text) html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text)}</div>`;
      html += docs.length ? `<div class="records">${recs}</div>` : `<p class="small muted">No records returned.</p>`;
    } else if (s.action === "think") {
      html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text || "")}</div>`;
    } else if (s.action === "mark" || s.action === "unmark") {
      html += `<p class="small muted">${s.action === "mark" ? "Marked as evidence" : "Removed from the evidence"}</p>`;
      if (s.text) html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text)}</div>`;
      html += docs.length ? `<div class="records">${recs}</div>` : "";
    } else if (s.action === "answer") {
      html += `<div class="answer-box"><div>Final answer</div><div class="who" lang="${esc(CTX.lang)}">${esc(run.answer || "No suspect named")}</div>
        <div class="btn-row" style="margin-top:.3rem">${okBadge(run.correct, "Correct", "Wrong")} ${okBadge(run.sound, "Sound", "Not Sound")}</div></div>`;
      if (s.text) html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text)}</div>`;
      if (docs.length) html += `<div class="small muted" style="margin-top:.5rem">Cited records</div><div class="records">${docs.map((d) => miniRecord(d, false)).join("")}</div>`;
    } else {
      if (s.query) html += `<div class="query">${esc(s.query)}</div>`;
      if (s.text) html += `<div class="thinking" lang="${esc(CTX.lang)}">${esc(s.text)}</div>`;
      if (docs.length) html += `<div class="records">${recs}</div>`;
    }
    box.innerHTML = html;
  }
}

// ---------- page ----------
function updateUrl() {
  setParams({ case: CTX ? CTX.id : null, run: view.a ? view.a.run_id : null, cmp: view.compare && view.b ? view.b.run_id : null });
}

function renderRunList() {
  const list = document.getElementById("run-list");
  if (!list) return;
  const runs = CTX.runs.filter((r) => view.kinds.has(r.solver_kind));
  document.getElementById("run-count").textContent = `${runs.length} of ${CTX.runs.length} runs`;
  list.innerHTML = runs.length ? runs.map((r) => {
    const isA = r === view.a, isB = view.compare && r === view.b;
    const searches = nSearches(r);
    return `<li><button type="button" data-run="${esc(r.run_id)}" aria-pressed="${isA}" class="${isB ? "compare-sel" : ""}">
      <span class="row"><b>${esc(solverLabel(r))}</b>${isA && view.compare ? ` <span class="badge neutral">A</span>` : ""}${isB ? ` <span class="badge neutral">B</span>` : ""}</span>
      <span class="row">${kindBadge(r.solver_kind)} ${okBadge(r.correct, "Correct", "Wrong")} ${okBadge(r.sound, "Sound", "Not Sound")} ${errBadge(r)}</span>
      <span class="small muted">${stepsOf(r).length} steps, ${searches} searches${r.seconds ? `, ${esc(duration(r.seconds))}` : ""}${r.case_set ? `, ${esc(r.case_set === "h32" ? "32-case run" : r.case_set + "-case run")}` : ""}</span>
    </button></li>`;
  }).join("") : `<li class="muted small">No run of this kind.</li>`;
}

function renderPlayers() {
  const wrap = document.getElementById("players");
  wrap.className = "players" + (view.compare ? " compare" : "");
  for (const p of players) p.stop();
  players.length = 0;
  wrap.innerHTML = `<section class="player" id="player-a" aria-label="Run A"></section>` + (view.compare ? `<section class="player" id="player-b" aria-label="Run B"></section>` : "");
  const a = new Player(document.getElementById("player-a"), "A");
  players.push(a);
  a.setRun(view.a);
  if (view.compare) {
    const b = new Player(document.getElementById("player-b"), "B");
    players.push(b);
    b.setRun(view.b);
  }
}

function defaultCompare(a) {
  // Prefer a run of another kind (for example a human against a model), else any other run.
  return CTX.runs.find((r) => r !== a && r.solver_kind !== a.solver_kind) || CTX.runs.find((r) => r !== a) || a;
}

function renderCase(info) {
  const kindsPresent = new Set(CTX.runs.map((r) => r.solver_kind));
  root.innerHTML = `
    <h2 style="margin-top:1rem"><span class="mono">${esc(CTX.id)}</span> ${CTX.lang ? langBadge(CTX.lang) : ""}</h2>
    ${CTX.question ? `<div class="question" lang="${esc(CTX.lang)}">${esc(CTX.question)}</div>` : ""}
    <p class="small"><a href="case.html?id=${encodeURIComponent(CTX.id)}">Read all records of this case</a>${info && info.has_human_runs ? ` &middot; <span class="badge k-human">Solved by humans</span>` : ""}</p>
    ${CTX.caseOk ? "" : `<div class="notice">The records of this case are not available, so the steps show record ids without labels.</div>`}
    <div class="replay-layout" style="margin-top:1rem">
      <aside aria-label="Runs">
        <div class="seg" id="kind-filter" role="group" aria-label="Filter runs by kind" style="margin-bottom:.5rem">
          ${Object.entries(KINDS).map(([k, l]) => `<button type="button" data-kind="${k}" aria-pressed="${view.kinds.has(k)}"${kindsPresent.has(k) ? "" : " disabled"}>${esc(l)}</button>`).join("")}
        </div>
        <label class="check small"><input type="checkbox" id="compare-toggle"${view.compare ? " checked" : ""}> Compare two runs side by side</label>
        <label class="check small" id="sync-wrap" hidden style="display:none"><input type="checkbox" id="sync-toggle"${view.sync ? " checked" : ""}> Step both runs together</label>
        <div class="small muted" id="run-count" style="margin:.4rem 0"></div>
        <ul class="run-list" id="run-list"></ul>
        <p class="small muted" style="margin-top:.6rem">Keys <kbd>&larr;</kbd> <kbd>&rarr;</kbd> step, <kbd>Home</kbd> <kbd>End</kbd> jump, <kbd>P</kbd> plays or pauses.</p>
      </aside>
      <div class="players" id="players"></div>
    </div>`;

  document.getElementById("kind-filter").onclick = (e) => {
    const b = e.target.closest("button[data-kind]"); if (!b) return;
    const k = b.dataset.kind;
    if (view.kinds.has(k)) view.kinds.delete(k); else view.kinds.add(k);
    if (!view.kinds.size) view.kinds = new Set(Object.keys(KINDS));
    for (const x of document.querySelectorAll("#kind-filter button")) x.setAttribute("aria-pressed", String(view.kinds.has(x.dataset.kind)));
    renderRunList();
  };
  document.getElementById("compare-toggle").onchange = (e) => {
    view.compare = e.target.checked;
    
    if (view.compare && (!view.b || view.b === view.a)) view.b = defaultCompare(view.a);
    updateUrl(); renderRunList(); renderPlayers();
  };
  document.getElementById("sync-toggle").onchange = (e) => { view.sync = e.target.checked; };
  document.getElementById("run-list").onclick = (e) => {
    const b = e.target.closest("button[data-run]"); if (!b) return;
    view.a = runById(b.dataset.run);
    if (view.compare && view.b === view.a) view.b = defaultCompare(view.a);
    updateUrl(); renderRunList(); renderPlayers();
  };
  renderRunList();
  renderPlayers();
}

async function loadCase(id) {
  root.innerHTML = `<p class="loading">Loading case ${esc(id)}&hellip;</p>`;
  const [tr, cs] = await Promise.all([loadJSON(traceFile(id)), loadJSON(caseFile(id))]);
  const info = INDEX.find((c) => c.case_id === id) || null;
  if (!tr || !Array.isArray(tr.runs) || !tr.runs.length) {
    root.innerHTML = `<div class="notice">No runs are available for case <span class="mono">${esc(id)}</span>.${cs ? ` <a href="case.html?id=${encodeURIComponent(id)}">Read its records</a>.` : ""}</div>`;
    return;
  }
  const roles = new Map(), recs = new Map();
  for (const r of (cs && Array.isArray(cs.records)) ? cs.records : []) { recs.set(r.doc_id, r); roles.set(r.doc_id, Array.isArray(r.roles) ? r.roles : []); }
  CTX = {
    id, lang: (cs && cs.lang) || (info && info.lang) || "", question: cs && cs.question,
    runs: bestHuman(tr.runs.filter((r) => r && r.run_id !== undefined)), roles, recs, caseOk: !!cs,
    suspects: (cs && Array.isArray(cs.suspects)) ? cs.suspects : [],
  };
  const p = params();
  view.a = runById(p.get("run")) || CTX.runs.find((r) => r.solver_kind === "human") || CTX.runs[0];
  view.compare = !!p.get("cmp");
  view.b = view.compare ? (runById(p.get("cmp")) || defaultCompare(view.a)) : null;
  updateUrl();
  renderCase(info);
}

function fillDatalist() {
  const lang = document.getElementById("p-lang").value;
  const human = document.getElementById("p-human").checked;
  const opts = INDEX.filter((c) => (!lang || c.lang === lang) && (!human || c.has_human_runs) && (c.n_traces === undefined || c.n_traces > 0));
  document.getElementById("p-case-list").innerHTML = opts.slice(0, 3000).map((c) =>
    `<option value="${esc(c.case_id)}">${esc(LANGS[c.lang] || c.lang)}${c.victim ? ", " + esc(c.victim) : ""}${c.has_human_runs ? ", solved by humans" : ""}</option>`).join("");
  return opts;
}

function showSuggestions() {
  const opts = fillDatalist();
  const picks = [...opts.filter((c) => c.has_human_runs), ...opts.filter((c) => !c.has_human_runs)].slice(0, 8);
  root.innerHTML = picks.length
    ? `<p class="muted">${opts.length} cases have runs to replay. Some to start with:</p>
       <ul>${picks.map((c) => `<li><a class="mono" href="replay.html?case=${encodeURIComponent(c.case_id)}">${esc(c.case_id)}</a> ${langBadge(c.lang)} <span class="small muted">${esc(c.n_traces ?? "")} runs${c.has_human_runs ? ", solved by humans" : ""}</span></li>`).join("")}</ul>`
    : `<p class="muted">Type a case id above.</p>`;
}

document.addEventListener("keydown", (e) => {
  if (!players.length) return;
  const tag = (e.target && e.target.tagName) || "";
  if (["INPUT", "SELECT", "TEXTAREA"].includes(tag) || e.altKey || e.ctrlKey || e.metaKey) return;
  const a = players[0];
  if (e.key === "ArrowRight") { e.preventDefault(); a.step(1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); a.step(-1); }
  else if (e.key === "Home") { e.preventDefault(); a.jump(0); }
  else if (e.key === "End") { e.preventDefault(); a.jump(a.n - 1); }
  else if (e.key === "p" || e.key === "P") { e.preventDefault(); a.togglePlay(); }
});

(async function main() {
  const langSel = document.getElementById("p-lang");
  langSel.insertAdjacentHTML("beforeend", LANG_ORDER.map((l) => `<option value="${l}">${esc(LANGS[l])} (${l})</option>`).join(""));
  const idx = await loadJSON("cases/index.json");
  INDEX = Array.isArray(idx) ? idx : [];
  const input = document.getElementById("p-case");
  langSel.onchange = fillDatalist;
  document.getElementById("p-human").onchange = fillDatalist;
  document.getElementById("picker").onsubmit = (e) => {
    e.preventDefault();
    const id = input.value.trim();
    if (!id) { input.focus(); return; }
    setParams({ case: id, run: null, cmp: null }, false);
    loadCase(id);
  };
  const id = params().get("case") || (document.getElementById("case-root") ? params().get("id") : null);
  if (id) { input.value = id; fillDatalist(); loadCase(id); }
  else showSuggestions();
})();

window.addEventListener("popstate", () => {
  const id = params().get("case");
  if (id) { document.getElementById("p-case").value = id; loadCase(id); } else showSuggestions();
});

})();
