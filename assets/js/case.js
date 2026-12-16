// One case: question, suspects (answer hidden until revealed), records with role chips.
import {
  initPage, loadJSON, esc, params, setParams, LANGS, langBadge, roleChip, legendHTML, topRole,
  ROLES, ROLE_ORDER, caseFile, showError,
} from "./common.js";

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
    ${traces !== 0 ? `<h2 style="margin-top:2rem">Trace replay</h2>
    <p class="small muted prose">Follow, step by step, how agents and native speakers searched this case.</p>
    <iframe id="replay-frame" title="Trace replay" src="replay.html?case=${encodeURIComponent(C.case_id)}&embed=1" style="width:100%;min-height:600px;border:0;display:block"></iframe>` : ""}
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

// Keep the embedded replay as tall as its content.
setInterval(() => {
  const f = document.getElementById("replay-frame");
  try { const h = f && f.contentDocument && f.contentDocument.documentElement.scrollHeight; if (h && Math.abs(f.offsetHeight - h) > 4) f.style.height = h + "px"; } catch (e) {}
}, 500);
