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
// Submit page: validated form, POST to the submission API, status polling, results with leaderboard comparison.
const {
  initPage, loadJSON, esc, params, CONFIG, LANGS, LANG_ORDER, kindBadge, measureFormat, fmt, compareValues,
} = __common;

initPage();

const MOCK = params().get("mock") === "1"; // local preview of the flow without a server
const POLL_MS = MOCK ? 2500 : (CONFIG.SUBMIT_POLL_MS || 30000);
const TERMINAL = new Set(["done", "failed", "rejected"]);
const STATE_TEXT = {
  queued: "Queued",
  running: "Running",
  done: "Done",
  failed: "Failed",
  rejected: "Rejected",
};
const PROVIDERS = ["openai", "anthropic", "gemini", "xai", "deepseek", "openrouter", "openai_compatible"];
const RE_HF = /^[A-Za-z0-9][A-Za-z0-9._-]{0,95}\/[A-Za-z0-9][A-Za-z0-9._-]{0,95}$/;
const RE_REV = /^[A-Za-z0-9._\/-]{1,128}$/;
const RE_TICKET = /^[A-Za-z0-9_-]{4,128}$/;

const $id = (x) => document.getElementById(x);
let pollTimer = null;
let currentTicket = null;

// ---------- API ----------
function apiBase() { return String(CONFIG.SUBMIT_API || "").replace(/\/+$/, ""); }
function apiState() {
  if (MOCK) return { ok: true };
  const base = apiBase();
  if (!base) return { ok: false, why: "not-configured" };
  let u;
  try { u = new URL(base); } catch (e) { return { ok: false, why: "not-configured" }; }
  if (u.hostname.endsWith(".invalid")) return { ok: false, why: "not-configured" };
  const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
  if (u.protocol !== "https:" && !local) return { ok: false, why: "insecure" };
  return { ok: true };
}

const mock = {
  polls: {},
  submit(body) {
    const t = "MOCK-" + Math.random().toString(36).slice(2, 10).toUpperCase();
    this.polls[t] = { n: 0, lang: body.lang };
    return { ticket: t, position: 2 };
  },
  async status(t) {
    const p = this.polls[t] || (this.polls[t] = { n: 3, lang: "ms" });
    p.n += 1;
    if (p.n <= 1) return { state: "queued", message: "Position 1 in the queue." };
    if (p.n <= 2) return { state: "running", message: "Running case 120 of 300." };
    const lb = await loadJSON("leaderboard.json");
    const values = {};
    for (const m of (lb && lb.measures) || []) {
      const ref = ((lb.rows || []).find((r) => r.lang === p.lang && String(r.case_set) === "300") || {}).values || {};
      values[m.key] = typeof ref[m.key] === "number" ? ref[m.key] * 0.9 : null;
    }
    return { state: "done", message: "Finished.", results: { lang: p.lang, n: 60, values } };
  },
};

async function apiSubmit(body) {
  if (MOCK) return mock.submit(body);
  const r = await fetch(apiBase() + "/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "omit",
    referrerPolicy: "no-referrer",
    cache: "no-store",
  });
  let data = null;
  try { data = await r.json(); } catch (e) { data = null; }
  if (!r.ok) throw new Error((data && (data.message || data.error)) || `The service answered with status ${r.status}.`);
  if (!data || !data.ticket) throw new Error("The service did not return a ticket.");
  return data;
}
async function apiStatus(ticket) {
  if (MOCK) return mock.status(ticket);
  const r = await fetch(apiBase() + "/api/status/" + encodeURIComponent(ticket), { credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer" });
  let data = null;
  try { data = await r.json(); } catch (e) { data = null; }
  if (r.status === 404) return { state: "rejected", message: (data && data.message) || "No submission has this ticket." };
  if (!r.ok) throw new Error((data && data.message) || `The service answered with status ${r.status}.`);
  return data || {};
}

// ---------- form ----------
function kind() { return document.querySelector("input[name='kind']:checked").value; }

function syncKind() {
  const api = kind() === "api";
  $id("hf-fields").hidden = api;
  $id("api-fields").hidden = !api;
  syncProvider();
}
function syncProvider() {
  $id("f-base-url").hidden = !(kind() === "api" && $id("provider").value === "openai_compatible");
}

function setError(fieldId, inputId, msg) {
  const f = $id(fieldId);
  const err = $id(inputId + "-err");
  if (f) f.classList.toggle("invalid", !!msg);
  if (err) err.textContent = msg || "";
  const input = $id(inputId);
  if (input) { if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
  return !msg;
}

function validate() {
  const errs = [];
  const check = (fieldId, inputId, msg) => { if (!setError(fieldId, inputId, msg) && msg) errs.push(inputId); };
  const k = kind();
  if (k === "hf") {
    const id = $id("hf_model").value.trim();
    check("f-hf-model", "hf_model",
      !id ? "Enter a model id." :
      !RE_HF.test(id) || id.includes("--") || id.includes("..") ? "Use the form org/model-name, with letters, digits, dots, dashes and underscores." : "");
    const rev = $id("hf_revision").value.trim();
    check("f-hf-revision", "hf_revision", rev && (!RE_REV.test(rev) || rev.includes("..")) ? "Use a branch, tag or commit hash, without spaces." : "");
  } else {
    const prov = $id("provider").value;
    check("f-provider", "provider", PROVIDERS.includes(prov) ? "" : "Choose a provider.");
    if (prov === "openai_compatible") {
      const raw = $id("base_url").value.trim();
      let msg = "";
      if (!raw) msg = "Enter the base URL.";
      else {
        try {
          const u = new URL(raw);
          if (u.protocol !== "https:") msg = "The base URL must start with https://.";
          else if (u.username || u.password) msg = "Do not put credentials in the URL. Use the API key field.";
        } catch (e) { msg = "Enter a full URL, for example https://api.example.com/v1."; }
      }
      check("f-base-url", "base_url", msg);
    } else setError("f-base-url", "base_url", "");
    const name = $id("model_name").value.trim();
    check("f-model-name", "model_name", !name ? "Enter the model name." : /\s/.test(name) || name.length > 200 ? "The model name cannot contain spaces." : "");
    const key = $id("api_key").value.trim();
    check("f-api-key", "api_key", !key ? "Enter the API key." : /\s/.test(key) ? "The API key cannot contain spaces." : key.length < 8 ? "This key looks too short." : "");
  }
  check("f-lang", "lang", LANG_ORDER.includes($id("lang").value) ? "" : "Choose one of the five languages.");
  check("f-ack", "ack", $id("ack").checked ? "" : "Please confirm to continue.");
  return errs;
}

function payload() {
  const k = kind();
  const prov = $id("provider").value;
  return {
    kind: k,
    hf_model: k === "hf" ? $id("hf_model").value.trim() : null,
    hf_revision: k === "hf" ? ($id("hf_revision").value.trim() || null) : null,
    provider: k === "api" ? prov : null,
    base_url: k === "api" && prov === "openai_compatible" ? $id("base_url").value.trim() : null,
    model_name: k === "api" ? $id("model_name").value.trim() : null,
    api_key: k === "api" ? $id("api_key").value.trim() : null,
    lang: $id("lang").value,
  };
}

// ---------- tickets kept in this browser (never the key) ----------
function recent() { try { return JSON.parse(localStorage.getItem("farer-tickets") || "[]"); } catch (e) { return []; } }
function remember(t) {
  const list = [t, ...recent().filter((x) => x.ticket !== t.ticket)].slice(0, 5);
  try { localStorage.setItem("farer-tickets", JSON.stringify(list)); } catch (e) { /* ignore */ }
  renderRecent();
}
function renderRecent() {
  const list = recent();
  const box = $id("recent-tickets");
  box.innerHTML = list.length ? `<p style="margin:.8rem 0 .3rem">Your recent tickets in this browser</p><ul style="margin:0;padding-left:1.1rem">${list.map((t) =>
    `<li><button type="button" class="btn small" data-ticket="${esc(t.ticket)}" style="margin:.15rem 0">${esc(t.ticket)}</button> ${esc(t.model || "")} ${t.lang ? `(${esc(t.lang)})` : ""}</li>`).join("")}</ul>` : "";
}

// ---------- status ----------
function stopPolling() { if (pollTimer) clearTimeout(pollTimer); pollTimer = null; }

async function poll(ticket) {
  stopPolling();
  currentTicket = ticket;
  $id("status-section").hidden = false;
  const box = $id("status-box");
  let data;
  try {
    data = await apiStatus(ticket);
  } catch (e) {
    if (currentTicket !== ticket) return;
    box.querySelector("[data-role='net']")?.remove();
    box.insertAdjacentHTML("beforeend", `<p class="notice error" data-role="net">Could not reach the service (${esc(e.message)}). Trying again in ${Math.round(POLL_MS / 1000)} seconds.</p>`);
    pollTimer = setTimeout(() => poll(ticket), POLL_MS);
    return;
  }
  if (currentTicket !== ticket) return;
  await renderStatus(ticket, data);
  if (!TERMINAL.has(data.state)) pollTimer = setTimeout(() => poll(ticket), POLL_MS);
}

async function renderStatus(ticket, data, position) {
  const box = $id("status-box");
  const st = data.state || "queued";
  const when = new Date().toLocaleTimeString();
  box.innerHTML = `
    <dl class="kv">
      <dt>Ticket</dt><dd><span class="mono">${esc(ticket)}</span> <button type="button" class="btn small" data-act="copy">Copy</button></dd>
      <dt>State</dt><dd><span class="state state-${esc(st)}">${esc(STATE_TEXT[st] || st)}</span></dd>
      ${position !== undefined && position !== null ? `<dt>Position</dt><dd>${esc(position)} in the queue</dd>` : ""}
      ${data.message ? `<dt>Message</dt><dd>${esc(data.message)}</dd>` : ""}
      <dt>Checked</dt><dd>${esc(when)}${TERMINAL.has(st) ? "" : `, again in ${Math.round(POLL_MS / 1000)} seconds`}</dd>
    </dl>
    <div class="btn-row">${TERMINAL.has(st) ? "" : `<button type="button" class="btn small" data-act="refresh">Check now</button><button type="button" class="btn small" data-act="stop">Stop checking</button>`}</div>
    <div data-role="results"></div>`;
  box.onclick = (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    if (b.dataset.act === "refresh") poll(ticket);
    if (b.dataset.act === "stop") { stopPolling(); b.closest(".btn-row").innerHTML = `<span class="small muted">Stopped. Use Check a ticket to look again later.</span>`; }
    if (b.dataset.act === "copy") navigator.clipboard?.writeText(ticket).then(() => { b.textContent = "Copied"; }, () => {});
  };
  if (st === "done" && data.results) await renderResults(box.querySelector("[data-role='results']"), data.results);
}

async function renderResults(el, res) {
  const lb = await loadJSON("leaderboard.json");
  const values = res.values || {};
  const measures = lb && Array.isArray(lb.measures) && lb.measures.length
    ? lb.measures
    : Object.keys(values).map((k) => ({ key: k, label: k, description: "", higher_is_better: true }));
  const rows = lb && Array.isArray(lb.rows)
    ? lb.rows.filter((r) => r.lang === res.lang && String(r.case_set) === "300" && r.kind !== "human")
    : [];
  rows.sort((a, b) => compareValues((a.values || {}).sound, (b.values || {}).sound, "desc"));
  const fmts = {};
  for (const m of measures) fmts[m.key] = measureFormat(m, [values[m.key], ...(lb ? lb.rows.map((r) => (r.values || {})[m.key]) : [])]);
  const cell = (m, v) => `<td class="num${v === null || v === undefined ? " null" : ""}">${fmt(v, fmts[m.key])}</td>`;
  el.innerHTML = `
    <h3>Results in ${esc(LANGS[res.lang] || res.lang || "")}${res.n ? `, ${esc(res.n)} cases` : ""}</h3>
    <p class="small muted">Your model is the highlighted row. The other rows are the public leaderboard for the same language and the same 300 cases.</p>
    <div class="table-wrap"><table class="data">
      <caption class="visually-hidden">Your results beside the leaderboard</caption>
      <thead><tr><th scope="col">Model</th>${measures.map((m) => `<th scope="col" class="num"><span data-tip="${esc(m.description || m.label)}" tabindex="0">${esc(m.label)}</span> <span class="dir" aria-hidden="true">${m.higher_is_better === false ? "\u2193" : m.higher_is_better === true ? "\u2191" : ""}</span></th>`).join("")}</tr></thead>
      <tbody>
        <tr style="background:var(--accent-soft)"><th scope="row"><b>Your model</b></th>${measures.map((m) => cell(m, values[m.key])).join("")}</tr>
        ${rows.map((r) => `<tr><th scope="row"><div class="model-cell"><span>${esc(r.model)}</span>${kindBadge(r.kind)}</div></th>${measures.map((m) => cell(m, (r.values || {})[m.key])).join("")}</tr>`).join("")}
      </tbody>
    </table></div>`;
}

// ---------- wiring ----------
function init() {
  $id("lang").insertAdjacentHTML("beforeend", LANG_ORDER.map((l) => `<option value="${l}">${esc(LANGS[l])} (${l})</option>`).join(""));
  const L = CONFIG.LIMITS || {};
  $id("limits").textContent = [L.max_model_size, L.daily_quota, L.queue, L.api_budget].filter(Boolean).join(" ");

  const s = apiState();
  const notice = $id("api-notice");
  if (MOCK) notice.innerHTML = `<div class="notice info">Preview mode. Nothing is sent, and the status and results are simulated.</div>`;
  else if (!s.ok && s.why === "not-configured") notice.innerHTML = `<div class="notice">The submission service is not open yet. You can fill in the form, but it cannot be sent.</div>`;
  else if (!s.ok && s.why === "insecure") notice.innerHTML = `<div class="notice error">The submission service is not configured with https, so the form is disabled to protect API keys.</div>`;

  for (const r of document.querySelectorAll("input[name='kind']")) r.onchange = syncKind;
  $id("provider").onchange = syncProvider;
  syncKind();

  $id("submit-form").onsubmit = async (e) => {
    e.preventDefault();
    const msg = $id("form-msg");
    msg.innerHTML = "";
    const errs = validate();
    if (errs.length) { $id(errs[0])?.focus(); msg.innerHTML = `<p class="notice error">Please fix the marked fields.</p>`; return; }
    const st = apiState();
    if (!st.ok) {
      msg.innerHTML = `<p class="notice error">${st.why === "insecure" ? "The service is not configured with https, so nothing was sent." : "The submission service is not open yet, so nothing was sent."}</p>`;
      return;
    }
    const body = payload();
    const btn = $id("submit-btn");
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const res = await apiSubmit(body);
      $id("api_key").value = "";
      const model = body.kind === "hf" ? body.hf_model : body.model_name;
      remember({ ticket: res.ticket, model, lang: body.lang });
      msg.innerHTML = `<p class="notice ok">Submitted. Keep your ticket <span class="mono">${esc(res.ticket)}</span> to check the result later.</p>`;
      $id("status-section").hidden = false;
      currentTicket = res.ticket;
      stopPolling();
      await renderStatus(res.ticket, { state: "queued", message: "" }, res.position);
      $id("status-section").scrollIntoView({ block: "start" });
      pollTimer = setTimeout(() => poll(res.ticket), POLL_MS);
    } catch (err) {
      msg.innerHTML = `<p class="notice error">The submission failed. ${esc(err.message || "")}</p>`;
    } finally {
      body.api_key = null;
      btn.disabled = false; btn.textContent = "Start evaluation";
    }
  };

  $id("ticket-form").onsubmit = (e) => {
    e.preventDefault();
    const t = $id("ticket-input").value.trim();
    const err = $id("ticket-err");
    if (!RE_TICKET.test(t)) { err.textContent = "Enter the ticket you received, letters, digits, dashes and underscores only."; $id("ticket-input").setAttribute("aria-invalid", "true"); return; }
    err.textContent = ""; $id("ticket-input").removeAttribute("aria-invalid");
    if (!MOCK && !apiState().ok) { err.textContent = "The submission service is not open yet."; return; }
    poll(t);
    $id("status-section").scrollIntoView({ block: "start" });
  };
  $id("recent-tickets").onclick = (e) => {
    const b = e.target.closest("button[data-ticket]"); if (!b) return;
    $id("ticket-input").value = b.dataset.ticket;
    $id("ticket-form").requestSubmit();
  };
  renderRecent();

  const t = params().get("ticket");
  if (t && RE_TICKET.test(t)) { $id("ticket-input").value = t; if (MOCK || apiState().ok) poll(t); }
}

init();

})();
