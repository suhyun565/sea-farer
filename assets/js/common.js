// Shared helpers for every page: data loading, labels, chips, badges, tooltips, theme.
import { CONFIG } from "../../config.js";

export { CONFIG };

export const LANGS = {
  id: "Indonesian",
  vi: "Vietnamese",
  th: "Thai",
  ta: "Tamil",
  ms: "Malay",
};
export const LANG_ORDER = ["id", "vi", "th", "ta", "ms"];

export const ABILITIES = [
  { key: "overall", label: "Overall" },
  { key: "grounding", label: "Grounding" },
  { key: "integration", label: "Evidence integration", short: "Integration" },
  { key: "verifying", label: "Verifying evidence", short: "Verifying" },
  { key: "revising", label: "Revising a belief", short: "Revising" },
  { key: "stopping", label: "Stopping" },
];

export const ROLES = {
  decisive: { label: "Decisive", desc: "Proves, for the murderer, the element that the innocent suspect lacks. Citing one makes a right answer Sound." },
  pivot: { label: "Pivot", desc: "One of two records that corroborate each other only when joined. Pivot records are decisive too." },
  decoy: { label: "Decoy", desc: "Seems to give the innocent suspect the missing element. The first record of the decoy pair." },
  clearing: { label: "Clearing", desc: "Shows that the innocent suspect lacks that element. The second record of the decoy pair." },
  red_herring: { label: "Red herring", desc: "Looks suspicious for the innocent suspect but proves nothing. It stands in for the missing element." },
  evidence: { label: "Evidence", desc: "Proves another element, means, motive or opportunity, for one suspect." },
  background: { label: "Background", desc: "Context such as the time of death, an everyday record or a contact card. It belongs to neither tree." },
};
export const ROLE_ORDER = ["decisive", "pivot", "decoy", "clearing", "red_herring", "evidence", "background"];
// Priority when one step returns several labelled records (used for the replay timeline).
export const ROLE_PRIORITY = ["decisive", "pivot", "clearing", "decoy", "red_herring"];

export const ERROR_TYPES = {
  sound: ["Sound", "Names the murderer and cites a decisive record."],
  right_unsound: ["Right, not Sound", "Names the murderer without citing a decisive record."],
  join_error: ["Join error", "Wrong suspect. Takes the decoy pair as proof without reading, or by misreading, the clearing record."],
  red_herring: ["Red herring", "Wrong suspect. Offers a suspicious fact of the innocent suspect as proof."],
  misattribution: ["Misattribution", "Wrong suspect. Relies on records about someone else."],
  unsupported: ["Unsupported", "Wrong suspect, for none of the reasons above."],
  hallucinated: ["Hallucinated", "Wrong suspect. At least half of the cited records are not in the database."],
  not_assessable: ["Not assessable", "Names no suspect of the case, or gives no answer."],
};

export const KINDS = {
  "open-weight": "Open-weight",
  frontier: "Frontier",
  human: "Humans",
};

// ---------- tiny DOM helpers ----------
export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function params() { return new URLSearchParams(location.search); }
export function setParams(obj, replace = true) {
  const p = params();
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined || v === "") p.delete(k); else p.set(k, v);
  }
  const url = location.pathname + (p.toString() ? "?" + p.toString() : "") + location.hash;
  if (replace) history.replaceState(null, "", url); else history.pushState(null, "", url);
}

// ---------- data location ----------
export function dataBase() {
  const q = params().get("data");
  try {
    if (q === "sample" || q === "main") sessionStorage.setItem("farer-data", q);
  } catch (e) { /* ignore */ }
  let mode = q;
  if (!mode) { try { mode = sessionStorage.getItem("farer-data"); } catch (e) { mode = null; } }
  if (mode === "sample") return CONFIG.SAMPLE_DATA_BASE || "data_sample/";
  return CONFIG.DATA_BASE || "data/";
}
export function usingSample() { return dataBase() === (CONFIG.SAMPLE_DATA_BASE || "data_sample/"); }

const jsonCache = new Map();
// Returns parsed JSON, or null when the file is missing or broken. Never throws.
export async function loadJSON(rel) {
  // Deployed copy: per-case files are bundled per language (data/b/<kind>-<lang>.json).
  const m = /^(cases|traces)\/([^/]+)\.json$/.exec(rel);
  if (m && m[2] === "index") return loadJSON("case-index.json");
  if (m) {
    const id = decodeURIComponent(m[2]);
    const all = await loadJSON("b/" + m[1] + "-" + id.split("-")[0] + ".json");
    return (all && all[id]) || null;
  }
  const url = dataBase() + rel;
  if (jsonCache.has(url)) return jsonCache.get(url);
  const p = (async () => {
    try {
      const r = await fetch(url, { cache: "no-cache" });
      if (!r.ok) { console.warn("Missing data file", url, r.status); return null; }
      return await r.json();
    } catch (e) {
      console.warn("Could not load", url, e);
      return null;
    }
  })();
  jsonCache.set(url, p);
  return p;
}
export function caseFile(id) { return "cases/" + encodeURIComponent(id) + ".json"; }
export function traceFile(id) { return "traces/" + encodeURIComponent(id) + ".json"; }

// ---------- formatting ----------
const COUNT_HINT = /median|mean_|count|searches|steps|tokens/i;

// Decide how a measure is displayed. Uses measure.unit if the data gives one
// ("%", "percent", "fraction", "count"), otherwise guesses from key and values.
export function measureFormat(measure, values) {
  const unit = (measure.unit || "").toLowerCase();
  if (unit === "count" || unit === "number") return { kind: "count" };
  if (unit === "fraction") return { kind: "pct", scale: 100 };
  if (unit === "%" || unit === "percent") return { kind: "pct", scale: 1 };
  if (COUNT_HINT.test(measure.key)) return { kind: "count" };
  const nums = values.filter((v) => typeof v === "number" && isFinite(v));
  const max = nums.length ? Math.max(...nums.map(Math.abs)) : 0;
  return { kind: "pct", scale: max <= 1.0001 ? 100 : 1 };
}
export function fmt(v, f, digits = 1) {
  if (v === null || v === undefined || typeof v !== "number" || !isFinite(v)) return "–";
  if (f && f.kind === "count") return Number.isInteger(v) ? String(v) : v.toFixed(1);
  const x = v * ((f && f.scale) || 1);
  return x.toFixed(digits);
}
export function fmtInt(n) { return typeof n === "number" ? n.toLocaleString("en-US") : "–"; }

// ---------- badges and chips ----------
export function kindBadge(kind) {
  const label = KINDS[kind] || kind || "unknown";
  return `<span class="badge k-${esc(kind)}">${esc(kind === "human" ? "Human" : label)}</span>`;
}
export function langBadge(lang) {
  return `<span class="badge lang" title="${esc(LANGS[lang] || lang)}">${esc(lang)}</span>`;
}
export function okBadge(value, yes, no) {
  if (value === true) return `<span class="badge ok">${esc(yes)}</span>`;
  if (value === false) return `<span class="badge bad">${esc(no)}</span>`;
  return "";
}

// role = {kind, element, for}. showFor=false hides the suspect name (spoiler-free).
export function roleChip(role, showFor = true) {
  const kind = ROLES[role.kind] ? role.kind : "background";
  const label = ROLES[kind].label;
  const elText = role.element || role.detail || "";
  const el = elText ? ` <span class="el">${esc(elText)}</span>` : "";
  const who = showFor && role.for ? ` <span class="el">· ${esc(role.for)}</span>` : "";
  const part = role.part ? `, ${role.part} record` : "";
  const tip = `${label}${elText ? " (" + elText + part + ")" : ""}${showFor && role.for ? " for " + role.for : ""}. ${ROLES[kind].desc}`;
  return `<span class="chip r-${kind}" data-tip="${esc(tip)}">${esc(label)}${el}${who}</span>`;
}
export function otherCaseChip() {
  return `<span class="chip r-other" data-tip="This record belongs to another case in the same language database, for example a namesake.">Other case</span>`;
}
export function topRole(roles) {
  const kinds = new Set((roles || []).map((r) => r.kind));
  for (const k of ROLE_PRIORITY) if (kinds.has(k)) return k;
  return kinds.size ? "background" : null;
}

export function legendHTML(kinds = ROLE_ORDER, extra = []) {
  const items = kinds.map((k) => `<div class="item">${roleChip({ kind: k }, false).replace(/ data-tip="[^"]*"/, "")}<span class="desc">${esc(ROLES[k].desc)}</span></div>`);
  for (const x of extra) items.push(`<div class="item">${x.chip}<span class="desc">${esc(x.desc)}</span></div>`);
  return `<div class="legend" role="note" aria-label="Record labels">${items.join("")}</div>`;
}

// ---------- sorting ----------
export function compareValues(a, b, dir) {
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

export function initPage() {
  initTheme();
  initLinks();
  initTooltips();
  initDataBanner();
}

export function showError(container, msg) {
  container.innerHTML = `<div class="notice error" role="alert">${esc(msg)}</div>`;
}
