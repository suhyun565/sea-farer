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
// One case: question, suspects (answer hidden until revealed), records with role chips.
const {
  initPage, loadJSON, esc, params, setParams, LANGS, langBadge, roleChip, legendHTML, topRole,
  ROLES, ROLE_ORDER, caseFile, showError,
} = __common;

const ELEMENTS = { means: "Means", motive: "Motive", opportunity: "Opportunity" };
const recordType = (t) => { const s = String(t || "record").replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); };

initPage();

const root = document.getElementById("case-root");
const state = { reveal: true, labels: true, onlyLabelled: false, role: "", sort: "date", q: "" };
let C = null;
let INFO = null;

const KEY_ROLES = new Set(["decisive", "pivot", "clearing", "decoy"]);
const isLabelled = (r) => (r.roles || []).some((x) => KEY_ROLES.has(x.kind));

function recordCard(r, lang) {
  const roles = (r.roles || []).slice().sort((a, b) => ROLE_ORDER.indexOf(a.kind) - ROLE_ORDER.indexOf(b.kind));
  const top = topRole(roles);
  const text = String(r.text ?? "");
  const long = text.length > 420;
  return `<article class="record${top && top !== "background" ? " has-" + top : ""}${long ? " collapsed" : ""}" id="rec-${esc(r.doc_id)}" aria-label="Record ${esc(r.doc_id)}">
    <div class="meta"><span class="type">${esc(String(r.type || "record").replace(/_/g, " "))}</span><span>${esc(String(r.date || "").replace("T", " "))}</span>${r.source ? `<span lang="${esc(lang)}">${esc(r.source)}</span>` : ""}<span class="doc-id">${esc(r.doc_id)}</span></div>
    ${roles.length ? `<div class="chips roles">${roles.map((x) => roleChip(x, state.reveal)).join("")}</div>` : ""}
    <p class="text" lang="${esc(lang)}">${esc(text)}</p>
    ${long ? `<button type="button" class="more" aria-expanded="false">Show more</button>` : ""}
  </article>`;
}

function renderRecords() {
  const recs = Array.isArray(C.records) ? C.records : [];
  const q = state.q.trim().toLowerCase();
  let list = recs.filter((r) =>
    (!state.onlyLabelled || isLabelled(r)) &&
    (!state.role || (r.roles || []).some((x) => x.kind === state.role)) &&
    (!q || [r.text, r.doc_id, r.type].some((v) => String(v ?? "").toLowerCase().includes(q))));
  const rank = (r) => { const t = topRole(r.roles); return t ? ROLE_ORDER.indexOf(t) : 99; };
  list = list.slice().sort((a, b) => {
    if (state.sort === "role") return rank(a) - rank(b) || String(a.date || "").localeCompare(String(b.date || ""));
    if (state.sort === "type") return String(a.type || "").localeCompare(String(b.type || "")) || String(a.date || "").localeCompare(String(b.date || ""));
    return String(a.date || "").localeCompare(String(b.date || "")) || String(a.doc_id).localeCompare(String(b.doc_id));
  });
  document.getElementById("rec-count").textContent = `${list.length} of ${recs.length} records shown`;
  const box = document.getElementById("records");
  box.classList.toggle("no-labels", !state.labels);
  box.classList.add("rt-mode");
  box.innerHTML = list.length ? recordTree(list) : `<p class="notice">No record matches these filters.</p>`;
}

function chipKind(r) {
  const ks = new Set((r.roles || []).map((x) => x.kind));
  if (ks.has("pivot")) return "pivot";
  return topRole(r.roles) || "background";
}

function recordTree(list) {
  const sus = (Array.isArray(C.suspects) ? C.suspects : []).slice().sort((a, b) => (a.role === "murderer" ? 0 : 1) - (b.role === "murderer" ? 0 : 1));
  const EL = ["means", "motive", "opportunity"];
  const ORDER = ["decisive", "pivot", "red_herring", "decoy", "clearing", "evidence"];
  const place = new Map();
  const bg = [];
  for (const r of list) {
    const x = (r.roles || []).find((y) => y.for && y.element);
    if (!x) { bg.push(r); continue; }
    const k = x.for + "|" + x.element;
    if (!place.has(k)) place.set(k, []);
    place.get(k).push(r);
  }
  const chip = (r) => {
    const k = chipKind(r);
    return `<button type="button" class="rt-chip k-${esc(k)}" data-doc="${esc(r.doc_id)}" title="${esc(recordType(r.type) + " · " + String(r.date || "").replace("T", " "))}"><span class="rt-chip-role">${esc((ROLES[k] || {}).label || k)}</span><span class="rt-chip-type">${esc(recordType(r.type))}</span></button>`;
  };
  const trees = sus.map((s) => {
    const mur = s.role === "murderer";
    const cols = EL.map((e) => {
      const rs = (place.get(s.name + "|" + e) || []).slice().sort((a, b) => ORDER.indexOf(chipKind(a)) - ORDER.indexOf(chipKind(b)) || String(a.date || "").localeCompare(String(b.date || "")));
      return `<div class="rt-col"><div class="rt-el">${esc(ELEMENTS[e] || e)}</div><div class="rt-stack">${rs.map(chip).join("") || `<span class="small muted">no records</span>`}</div></div>`;
    }).join("");
    return `<div class="rt-tree">
      <div class="rt-root"><div class="rt-title">${mur ? "Murderer killed the victim" : "Innocent suspect killed the victim"}</div><div class="rt-name" lang="${esc(C.lang)}">${esc(s.name)}</div><div class="rt-sub">${mur ? "has all three elements" : "lacks the decisive element"}</div></div>
      <div class="rt-cols">${cols}</div></div>`;
  }).join("");
  return `<div class="rt-wrap">${trees}</div><div id="rt-detail" class="rt-detail"><p class="small muted">Click a record above to read it here.</p></div>`;
}

function showRecord(id, scroll) {
  const r = (C.records || []).find((x) => x.doc_id === id);
  const box = document.getElementById("rt-detail");
  if (!r || !box) return;
  box.innerHTML = recordCard(r, C.lang);
  document.querySelectorAll(".rt-chip").forEach((b) => b.classList.toggle("on", b.dataset.doc === id));
  if (scroll) box.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function renderSuspects() {
  const sus = Array.isArray(C.suspects) ? C.suspects : [];
  const box = document.getElementById("suspects");
  box.innerHTML = sus.length ? sus.map((s) => {
    const role = s.role === "murderer" ? "murderer" : "innocent";
    const label = state.reveal ? (role === "murderer" ? `<span class="badge bad">Murderer</span>` : `<span class="badge ok">Innocent</span>`) : `<span class="badge neutral">Suspect</span>`;
    return `<div class="suspect ${role}${state.reveal ? " revealed" : ""}"><div class="name" lang="${esc(C.lang)}">${esc(s.name)}</div>${s.occupation ? `<div class="small muted" lang="${esc(C.lang)}">${esc(s.occupation)}</div>` : ""}<div>${label}</div></div>`;
  }).join("") : `<p class="muted">The suspects are not listed for this case.</p>`;
  const key = document.getElementById("answer-key");
  if (key) {
    const parts = [];
    if (C.decisive_element) parts.push(`The decisive element is <b>${esc(C.decisive_element)}</b>. The innocent suspect lacks it, and only the murderer's records prove it.`);
    if (C.pivot_type) parts.push(`The pivot pair is ${esc(C.pivot_type)}.`);
    key.innerHTML = parts.join(" ");
    key.hidden = !state.reveal || !parts.length;
  }
  const btn = document.getElementById("reveal");
  btn.setAttribute("aria-pressed", String(state.reveal));
  btn.textContent = state.reveal ? "Hide answer" : "Reveal answer";
}

function facts() {
  const lang = C.lang || "";
  const rows = [["City", C.city], ["Scene", C.scene], ["Weapon", C.weapon], ["Date of the murder", C.murder_date], ["Date of the investigation", C.investigation_date]]
    .filter(([, v]) => v);
  if (!rows.length) return "";
  return `<dl class="facts-dl">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd lang="${esc(lang)}">${esc(v)}</dd>`).join("")}</dl>`;
}

function render() {
  const lang = C.lang || (INFO && INFO.lang) || "";
  const traces = INFO ? INFO.n_traces || 0 : null;
  root.innerHTML = `
    <h1><span class="mono">${esc(C.case_id)}</span> ${lang ? langBadge(lang) : ""}</h1>
    <p class="muted">${esc(LANGS[lang] || "")}${C.victim ? ` &middot; Victim <span lang="${esc(lang)}">${esc(C.victim)}</span>` : ""}${INFO && INFO.has_human_runs ? ` &middot; <span class="badge k-human">Solved by humans</span>` : ""}</p>

    <h2>Question</h2>
    <div class="question" lang="${esc(lang)}">${esc(C.question || "The question is not available for this case.")}</div>
    <p class="small muted">The agent sees only this question. No suspect is named in it.</p>

    ${facts()}

    <div style="display:none">
    <h2>Suspects</h2>
    <div class="suspects" id="suspects"></div>
    <p id="answer-key" class="small" hidden></p>
    <div class="btn-row">
      <button type="button" class="btn" id="reveal" aria-pressed="false" aria-controls="suspects">Reveal answer</button>
      ${traces !== 0 ? `<a class="btn" href="replay.html?case=${encodeURIComponent(C.case_id)}">Replay runs on this case${traces ? ` (${traces})` : ""}</a>` : ""}
    </div>
    </div>

    <h2>Records</h2>
    <p class="small muted prose">Labels come from the case's reasoning trees and show what each record proves and for whom.</p>
    <div class="toolbar" role="group" aria-label="Record filters" style="display:none">
      <div class="group"><label class="check"><input type="checkbox" id="only-labelled"> Only labelled records <span class="muted small">(decisive, pivot, clearing, decoy)</span></label>
      <label class="check"><input type="checkbox" id="show-labels" checked> Show labels</label></div>
      <div class="group"><label class="label" for="role-filter">Role</label>
        <select id="role-filter"><option value="">All roles</option>${ROLE_ORDER.map((k) => `<option value="${k}">${esc(ROLES[k].label)}</option>`).join("")}</select></div>
      <div class="group"><label class="label" for="sort">Sort by</label>
        <select id="sort"><option value="date">Date</option><option value="role">Role</option><option value="type">Type</option></select></div>
      <div class="group"><label class="label" for="rec-q">Find in records</label>
        <input type="search" id="rec-q" placeholder="Word or record id" autocomplete="off"></div>
    </div>
    <div id="legend-box" style="display:none">${legendHTML()}</div>
    <div id="rec-count" class="small muted" role="status" aria-live="polite"></div>
    <div id="records" class="records"></div>
  `;
  document.title = `${C.case_id} · SEA-FARER`;
  document.getElementById("crumb").textContent = C.case_id;

  renderSuspects();
  renderRecords();

  document.getElementById("reveal").onclick = () => { state.reveal = !state.reveal; renderSuspects(); renderRecords(); };
  const only = document.getElementById("only-labelled");
  only.checked = state.onlyLabelled;
  only.onchange = () => { state.onlyLabelled = only.checked; setParams({ labelled: only.checked ? "1" : null }); renderRecords(); };
  const show = document.getElementById("show-labels");
  show.onchange = () => {
    state.labels = show.checked;
    document.getElementById("legend-box").hidden = !show.checked;
    renderRecords();
  };
  const roleSel = document.getElementById("role-filter");
  roleSel.onchange = () => { state.role = roleSel.value; renderRecords(); };
  const sortSel = document.getElementById("sort");
  sortSel.onchange = () => { state.sort = sortSel.value; renderRecords(); };
  let t = null;
  const qi = document.getElementById("rec-q");
  qi.oninput = () => { clearTimeout(t); t = setTimeout(() => { state.q = qi.value; renderRecords(); }, 150); };

  document.getElementById("records").addEventListener("click", (e) => {
    const c = e.target.closest("button.rt-chip");
    if (c) { showRecord(c.dataset.doc, true); return; }
    const b = e.target.closest("button.more"); if (!b) return;
    const card = b.closest(".record");
    const open = card.classList.toggle("collapsed") === false;
    b.textContent = open ? "Show less" : "Show more";
    b.setAttribute("aria-expanded", String(open));
  });

  // Jump to a record given in the hash, for links from the replay page.
  if (location.hash.startsWith("#rec-")) {
    showRecord(decodeURIComponent(location.hash.slice(5)), false);
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) { el.scrollIntoView({ block: "center" }); el.classList.remove("collapsed"); el.setAttribute("tabindex", "-1"); el.focus(); }
  }
}

(async function main() {
  const id = params().get("id");
  if (!id) {
    root.innerHTML = `<h1>Case</h1><p class="notice">No case chosen. <a href="cases.html">Pick one in the case browser</a>.</p>`;
    return;
  }
  state.onlyLabelled = params().get("labelled") === "1";
  const [c, idx] = await Promise.all([loadJSON(caseFile(id)), loadJSON("cases/index.json")]);
  INFO = Array.isArray(idx) ? idx.find((x) => x.case_id === id) || null : null;
  if (!c) {
    document.getElementById("crumb").textContent = id;
    showError(root, `The records of case ${id} are not available.`);
    if (INFO && (INFO.n_traces || 0) > 0) root.insertAdjacentHTML("beforeend", `<p><a href="replay.html?case=${encodeURIComponent(id)}">Replay its runs</a></p>`);
    return;
  }
  C = { case_id: id, ...c };
  render();
})();


})();
