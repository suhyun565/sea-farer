// Submit page: validated form, POST to the submission API, status polling, results with leaderboard comparison.
import {
  initPage, loadJSON, esc, params, CONFIG, LANGS, LANG_ORDER, kindBadge, measureFormat, fmt, compareValues,
} from "./common.js";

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
