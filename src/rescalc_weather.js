import * as calc from "./calculator.js";

const EVENT_EMOJI = {
  bountifulHarvest: "🌾",
  sunshower: "🌦️",
  heavyRains: "🌧️",
  beeMigration: "🐝",
  fishFrenzy: "🐟",
  insectPlague: "🪲",
  flood: "🌊",
  tornado: "🌪️",
  greatFreeze: "❄️"
};

const ITEM_BY_EVENT = {
  flood: "Sandbag",
  tornado: "Balk",
  insectPlague: "Pest Smoker",
  greatFreeze: "Thaw Stone",
  heavyRains: "Merino Wool Insulation",
  sunshower: "Shade Cloth",
  beeMigration: "Wildflower Lure",
  bountifulHarvest: "Bountiful Harvest",
  fishFrenzy: "Fish Frenzy"
};

let overlayEl = null;
let tab = "events";
let draftEvents = {};
let draftItems = {};

function esc(s) {
  return calc.escapeHtml(String(s == null ? "" : s));
}

function fmtDur(sec) {
  if (sec == null) return "";
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return d + "d " + h + "h";
  if (h > 0) return h + "h " + m + "m";
  return Math.max(1, m) + "m";
}

function iconBig(name, emoji) {
  const html = calc.getIconSmall(name);
  if (html && html.indexOf("<img") === 0) return html.replace(/width:11px;height:11px/, "width:26px;height:26px");
  return `<span class="rcw-emoji">${emoji || "🌾"}</span>`;
}

function eventIcon(row) {
  const item = ITEM_BY_EVENT[row.key];
  if (item) return iconBig(item, EVENT_EMOJI[row.key]);
  return `<span class="rcw-emoji">${EVENT_EMOJI[row.key] || "🌾"}</span>`;
}

function eventStatus(r) {
  if (r.locked) return `<span class="rcw-tag rcw-tag-lock">Not in season</span>`;
  if (r.activeNow) return `<span class="rcw-tag rcw-tag-live">Active now${r.durationSec ? " · " + fmtDur(r.durationSec) : ""}</span>`;
  if (r.inForecast && r.nextStartInSec != null) return `<span class="rcw-tag">In forecast · starts in ${fmtDur(r.nextStartInSec)}</span>`;
  return `<span class="rcw-tag rcw-tag-dim">Not in forecast</span>`;
}

function initDraft() {
  draftEvents = {};
  draftItems = {};
  calc.getWeatherEventRows().forEach(r => {
    draftEvents[r.id] = !!r.on;
  });
  calc.getWeatherItemRows().forEach(r => {
    draftItems[r.name] = !!r.on;
  });
}

function isDirty() {
  const evDirty = calc.getWeatherEventRows().some(r => !r.locked && draftEvents[r.id] !== !!r.on);
  const itDirty = calc.getWeatherItemRows().some(r => draftItems[r.name] !== !!r.on);
  return evDirty || itDirty;
}

function eventsHtml() {
  const rows = calc.getWeatherEventRows();
  const synced = calc.hasWeatherSyncData();
  const note = synced ? "" : `<div class="rcw-note">No synced forecast. Toggled events are assumed active for the whole window.</div>`;
  const list = rows.map(r => {
    const seasons = r.seasons.join(" · ");
    const itemOn = r.protectionItem && draftItems[r.protectionItem] != null ? draftItems[r.protectionItem] : r.protectedByItem;
    const evOn = draftEvents[r.id] != null ? draftEvents[r.id] : r.on;
    const prot = r.protectionItem ? `<div class="rcw-sub">${itemOn ? esc(r.protectionItem) + " placed - protected" : "No " + esc(r.protectionItem) + (evOn ? " - debuff applies" : "")}</div>` : "";
    const lockMsg = r.locked ? `<div class="rcw-sub rcw-lock-msg">Only toggleable in ${esc(seasons)}.</div>` : "";
    return `<div class="rcw-row guro-frame${r.locked ? " is-locked" : ""}">
      <div class="rcw-ico">${eventIcon(r)}</div>
      <div class="rcw-main">
        <div class="rcw-name">${esc(r.name)} ${eventStatus(r)}</div>
        <div class="rcw-sub">${esc(seasons)}</div>
        ${prot}${lockMsg}
        <div class="rcw-desc">${esc(r.note || "")}</div>
      </div>
      ${r.locked ? `<span class="rcw-lock" title="Not in season">🔒</span>` : `<input type="checkbox" class="rc-boost-check" data-rcw-event="${esc(r.id)}"${evOn ? " checked" : ""} aria-label="Toggle ${esc(r.name)}">`}
    </div>`;
  }).join("");
  return note + list;
}

function itemsHtml() {
  const rows = calc.getWeatherItemRows();
  const synced = calc.hasWeatherSyncData();
  const note = synced ? "" : `<div class="rcw-note">No synced farm. Toggle items manually to see their effect.</div>`;
  const list = rows.map(r => {
    const on = draftItems[r.name] != null ? draftItems[r.name] : r.on;
    const state = on ? (r.synced ? "Placed on farm (synced)" : "Placed") : (synced ? "Not placed" : "Off");
    return `<div class="rcw-row guro-frame">
      <div class="rcw-ico">${iconBig(r.name, "🧰")}</div>
      <div class="rcw-main">
        <div class="rcw-name">${esc(r.name)}</div>
        <div class="rcw-sub">Covers ${esc(r.eventName)} · ${esc(state)}</div>
      </div>
      <input type="checkbox" class="rc-boost-check" data-rcw-item="${esc(r.name)}"${on ? " checked" : ""} aria-label="Toggle ${esc(r.name)}">
    </div>`;
  }).join("");
  return note + list;
}

function bodyHtml() {
  return tab === "items" ? itemsHtml() : eventsHtml();
}

function overlayHtml() {
  return `<div class="rc-pop guro-frame" role="dialog" aria-modal="true" aria-label="Weather">
    <div class="rc-pop-head"><div class="rc-pop-title">Weather</div><button type="button" class="rc-pop-close" data-rcw-close aria-label="Close">×</button></div>
    <div class="rcw-switch" role="tablist">
      <button type="button" class="rcw-pick guro-frame${tab === "events" ? " is-on" : ""}" data-rcw-tab="events" role="tab">Weather Events</button>
      <button type="button" class="rcw-pick guro-frame${tab === "items" ? " is-on" : ""}" data-rcw-tab="items" role="tab">Weather Items</button>
    </div>
    <div class="rcw-body" id="rcwBody">${bodyHtml()}</div>
    <div class="rc-pop-foot"><div class="skill-save-bar${isDirty() ? " dirty" : ""}"><button type="button" class="skill-save-btn" id="rcwSaveBtn" data-rcw-save${isDirty() ? "" : " disabled"}>💾 Save Changes</button><div class="skill-save-note"${isDirty() ? "" : ' style="display:none;"'}>⚠️ You have unsaved weather changes — click Save to apply them.</div></div></div>
  </div>`;
}

function rerender() {
  if (!overlayEl) return;
  const body = overlayEl.querySelector("#rcwBody");
  const top = body ? body.scrollTop : 0;
  overlayEl.innerHTML = overlayHtml();
  const nb = overlayEl.querySelector("#rcwBody");
  if (nb) nb.scrollTop = top;
}

function open() {
  if (overlayEl) return;
  initDraft();
  overlayEl = document.createElement("div");
  overlayEl.className = "rc-overlay";
  overlayEl.innerHTML = overlayHtml();
  document.body.appendChild(overlayEl);
  document.body.classList.add("rc-no-scroll");
}

function close() {
  if (!overlayEl) return;
  overlayEl.remove();
  overlayEl = null;
  document.body.classList.remove("rc-no-scroll");
}

let saving = false;

function save() {
  if (saving || !isDirty()) return;
  const btn = overlayEl && overlayEl.querySelector("#rcwSaveBtn");
  if (!btn) return;
  saving = true;
  btn.classList.add("saving");
  btn.classList.remove("saved");
  btn.disabled = true;
  btn.innerHTML = `<span class="skill-save-spinner"></span> Saving…`;
  setTimeout(() => {
    applyDraft();
    saving = false;
    if (!overlayEl) return;
    const b = overlayEl.querySelector("#rcwSaveBtn");
    if (!b) return;
    b.classList.remove("saving");
    b.classList.add("saved");
    b.innerHTML = "✅ Saved";
    setTimeout(() => {
      if (!overlayEl) return;
      rerender();
    }, 900);
  }, 400);
}

function applyDraft() {
  const items = calc.getWeatherItemRows();
  items.forEach(r => {
    if (draftItems[r.name] !== !!r.on) calc.toggleWeatherItem(r.name);
  });
  const current = id => {
    const row = calc.getWeatherEventRows().find(r => r.id === id);
    return !!(row && row.on);
  };
  const ids = calc.getWeatherEventRows().filter(r => !r.locked).map(r => r.id);
  ids.filter(id => !draftEvents[id] && current(id)).forEach(id => calc.toggleWeatherEvent(id));
  ids.filter(id => draftEvents[id] && !current(id)).forEach(id => calc.toggleWeatherEvent(id));
}

function onClick(e) {
  const opener = e.target.closest && e.target.closest('[data-rc-open="weather"]');
  if (opener) {
    e.stopPropagation();
    e.preventDefault();
    open();
    return;
  }
  if (!overlayEl) return;
  if (e.target === overlayEl || e.target.closest("[data-rcw-close]")) {
    close();
    return;
  }
  if (e.target.closest("[data-rcw-save]")) {
    save();
    return;
  }
  if (saving) return;
  const t = e.target.closest("[data-rcw-tab]");
  if (t) {
    tab = t.getAttribute("data-rcw-tab");
    rerender();
    return;
  }
  const ev = e.target.closest("[data-rcw-event]");
  if (ev && !ev.disabled) {
    const id = ev.getAttribute("data-rcw-event");
    const turnOn = !draftEvents[id];
    Object.keys(draftEvents).forEach(k => {
      draftEvents[k] = false;
    });
    draftEvents[id] = turnOn;
    rerender();
    return;
  }
  const it = e.target.closest("[data-rcw-item]");
  if (it) {
    const name = it.getAttribute("data-rcw-item");
    draftItems[name] = !draftItems[name];
    rerender();
  }
}

document.addEventListener("click", onClick, true);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && overlayEl) close();
});
