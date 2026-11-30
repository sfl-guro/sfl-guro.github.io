import { FLOWER_ICON, COIN_ICON, escapeHtml } from "./calculator.js";

import { getIcon } from "./ui.js";

import { MEGASTORE_ICONS } from "./megastore_icons.js";

import { GAME_ICON_DATA } from "./game_icons.js";

import { MEGASTORE_DATA, MEGASTORE_ORDER } from "./megastore_data.js";

import { MEGASTORE_BOOSTS, MEGASTORE_BOOST_ICONS } from "./megastore_boosts.js";

const CHAPTER_INFO = {
  "Bull Run": { ticket: "Horseshoe", range: "Nov 2024 – Jan 2025" },
  "Winds of Change": { ticket: "Timeshard", range: "Feb 2025 – Apr 2025" },
  "Great Bloom": { ticket: "Geniseed", range: "May 2025 – Jul 2025" },
  "Better Together": { ticket: "Bracelet", range: "Aug 2025 – Oct 2025" },
  "Paw Prints": { ticket: "Pet Cookie", range: "Nov 2025 – Jan 2026" },
  "Crabs and Traps": { ticket: "Floater", range: "Feb 2026 – May 2026" },
  "Salt Awakening": { ticket: "Salt Rock", range: "May 2026 – Aug 2026" },
  "Ascension Age": { ticket: "Shiny Feather", range: "Aug 2026 – Nov 2026" },
  "Cave Dwellers": { ticket: "Duende Cap", range: "Nov 2026 – Jan 2027" }
};

const TIERS = [ [ "basic", "Basic" ], [ "rare", "Rare" ], [ "epic", "Epic" ], [ "mega", "Mega" ] ];

const state = {
  tab: "store",
  chapter: MEGASTORE_ORDER[MEGASTORE_ORDER.length - 1],
  selected: ""
};

const NO_BOLT = new Set([ "Treasure Key", "Rare Key", "Luxury Key", "Bronze Flower Box", "Silver Flower Box", "Gold Flower Box", "Pet Egg" ]);

let body = null;

function iconHtml(name, size) {
  const src = MEGASTORE_ICONS[name] || GAME_ICON_DATA[name];
  const px = size || 20;
  if (src) return `<img src="${src}" alt="${escapeHtml(name)}" style="width:${px}px;height:${px}px;object-fit:contain;image-rendering:pixelated;vertical-align:middle;">`;
  return getIcon(name);
}

function boostIconHtml(spec, size) {
  if (!spec) return "";
  const kind = spec.slice(0, 2);
  const key = spec.slice(2);
  if (spec[0] === "@") {
    const src = MEGASTORE_BOOST_ICONS[spec];
    return src ? `<img src="${src}" alt="" style="width:${size}px;height:${size}px;object-fit:contain;image-rendering:pixelated;vertical-align:middle;">` : "";
  }
  if (kind === "e:") return `<span class="ms-boost-emoji">${key}</span>`;
  if (kind === "c:") return COIN_ICON;
  return iconHtml(key, size);
}

function boostsHtml(name) {
  const list = MEGASTORE_BOOSTS[name];
  if (!list || !list.length) return "";
  const rows = list.map(([ text, kind, typeIcon, itemIcon ]) => `<div class="ms-boost ms-boost-${kind}">${boostIconHtml(typeIcon, 14)}<span>${escapeHtml(text)}</span>${boostIconHtml(itemIcon, 16)}</div>`).join("");
  return `<div class="ms-boosts">${rows}</div>`;
}

function fmtNum(n) {
  const v = Number(n);
  if (!isFinite(v)) return "0";
  return v.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function chapterData() {
  return MEGASTORE_DATA[state.chapter];
}

function tierTotals(items) {
  const total = { sfl: 0, coins: 0, items: {} };
  items.forEach(it => {
    total.sfl += it[2];
    total.coins += it[3];
    Object.keys(it[4]).forEach(k => {
      total.items[k] = (total.items[k] || 0) + it[4][k];
    });
  });
  return total;
}

function costParts(sfl, coins, ing) {
  const parts = [];
  if (sfl > 0) parts.push(`${FLOWER_ICON} ${fmtNum(sfl)}`);
  if (coins > 0) parts.push(`${COIN_ICON} ${fmtNum(coins)}`);
  Object.keys(ing).forEach(k => parts.push(`${iconHtml(k, 14)} ${fmtNum(ing[k])}`));
  return parts.length ? parts.join(" · ") : "Free";
}

function itemCardHtml(it) {
  const [ type, name, sfl, coins, ing, limit, owned, cooldownHours ] = it;
  const tags = [ `<span>${type === "w" ? "Wearable" : "Collectible"}</span>` ];
  if (limit) tags.push(`<span>Limit ${fmtNum(limit)} per chapter</span>`);
  if (owned) tags.push(`<span>Own max ${fmtNum(owned)}</span>`);
  if (cooldownHours) tags.push(`<span>Every ${fmtNum(cooldownHours)}h</span>`);
  return `<div class="at-row ar-card"><div class="ar-head"><span class="ar-icon">${iconHtml(name, 28)}</span><div class="ar-title"><div class="ar-name">${escapeHtml(name)}</div><div class="ar-sub">${tags.join("")}</div></div></div><div class="ar-meta"><span class="ar-bid"><b>Cost</b> ${costParts(sfl, coins, ing)}</span></div>${boostsHtml(name)}</div>`;
}

function tileCostHtml(sfl, coins, ing) {
  const rows = [];
  if (sfl > 0) rows.push(`<span class="ms-cost">${FLOWER_ICON}<b>${fmtNum(sfl)}</b></span>`);
  if (coins > 0) rows.push(`<span class="ms-cost">${COIN_ICON}<b>${fmtNum(coins)}</b></span>`);
  Object.keys(ing).forEach(k => rows.push(`<span class="ms-cost">${iconHtml(k, 14)}<b>${fmtNum(ing[k])}</b></span>`));
  return rows.length ? rows.join("") : `<span class="ms-cost"><b>Free</b></span>`;
}

function tileHtml(it, index, tierKey) {
  const [ , name, sfl, coins, ing ] = it;
  const id = `${tierKey}:${index}`;
  const bolt = NO_BOLT.has(name) ? "" : `<span class="ms-bolt">\u26A1</span>`;
  return `<button type="button" class="ms-tile guro-frame${state.selected === id ? " active" : ""}" data-ms-item="${id}" aria-label="${escapeHtml(name)}">${state.selected === id ? `<span class="ms-name">${escapeHtml(name)}</span>` : ""}${bolt}<span class="ms-tile-icon">${iconHtml(name, 34)}</span><span class="ms-costs">${tileCostHtml(sfl, coins, ing)}</span></button>`;
}

function tabsHtml() {
  const tabs = [ [ "store", "Store" ], [ "chapters", "Chapters" ] ];
  return `<div class="ar-switch">${tabs.map(([k, label]) => `<button type="button" class="ar-chip ar-fixed guro-frame${state.tab === k ? " active" : ""}" data-ms-tab="${k}">${label}</button>`).join("")}</div>`;
}

function totalHtml(items) {
  const t = tierTotals(items);
  return `<div class="ar-meta"><span class="ar-bid"><b>Tier total</b> ${costParts(t.sfl, t.coins, t.items)}</span></div>`;
}

function tierSectionHtml(tierKey, number, label, tier) {
  const lock = tier.req > 0 ? `<div class="ms-lock">\u{1F512} Unlocks after buying ${fmtNum(tier.req)} items from the lower tiers</div>` : "";
  const tiles = tier.items.map((it, index) => tileHtml(it, index, tierKey)).join("");
  const sep = state.selected.indexOf(":");
  const picked = sep > 0 && state.selected.slice(0, sep) === tierKey ? tier.items[Number(state.selected.slice(sep + 1))] : null;
  const detail = picked ? `<div class="ms-detail">${itemCardHtml(picked)}</div>` : "";
  return `<div class="ms-tier"><div class="at-section-label">Tier ${number} · ${label} · ${fmtNum(tier.items.length)} items</div>${lock}<div class="ms-grid">${tiles}</div>${detail}${totalHtml(tier.items)}</div>`;
}

function storeTabHtml() {
  const info = CHAPTER_INFO[state.chapter];
  const data = chapterData();
  const sections = TIERS.filter(([k]) => data[k].items.length).map(([k, label], index) => tierSectionHtml(k, index + 1, label, data[k])).join("");
  return `<div class="at-list-wrap"><div class="ar-chapline">${iconHtml(info.ticket, 18)}<span>${escapeHtml(state.chapter)}</span></div>${sections}</div>`;
}

function chaptersTabHtml() {
  const rows = MEGASTORE_ORDER.slice().reverse().map(name => {
    const info = CHAPTER_INFO[name];
    const data = MEGASTORE_DATA[name];
    const count = TIERS.reduce((sum, [k]) => sum + data[k].items.length, 0);
    const tiers = TIERS.filter(([k]) => data[k].items.length).length;
    return `<button type="button" class="ar-chap guro-frame${state.chapter === name ? " active" : ""}" data-ms-chapter="${escapeHtml(name)}"><span class="ar-icon">${iconHtml(info.ticket, 26)}</span><span class="ar-chap-text"><span>${escapeHtml(name)}</span><small>${escapeHtml(info.range)} · ${fmtNum(count)} items · ${fmtNum(tiers)} tier${tiers === 1 ? "" : "s"}</small></span></button>`;
  }).join("");
  return `<div class="at-list-wrap"><div class="at-section-label">All chapters</div><div class="ar-chaps">${rows}</div></div>`;
}

function render() {
  if (!body) return;
  body.innerHTML = `${tabsHtml()}${state.tab === "chapters" ? chaptersTabHtml() : storeTabHtml()}`;
  const label = body.querySelector(".ms-name");
  if (label) {
    const box = body.getBoundingClientRect();
    const r = label.getBoundingClientRect();
    let shift = 0;
    if (r.left < box.left + 4) shift = box.left + 4 - r.left;
    else if (r.right > box.right - 4) shift = box.right - 4 - r.right;
    if (shift) label.style.marginLeft = `${Math.round(shift)}px`;
  }
}

function onClick(e) {
  const t = e.target.closest("[data-ms-tab],[data-ms-chapter],[data-ms-item]");
  if (!t || !body.contains(t)) return;
  if (t.hasAttribute("data-ms-item")) {
    const id = t.getAttribute("data-ms-item");
    state.selected = state.selected === id ? "" : id;
  } else if (t.hasAttribute("data-ms-tab")) {
    state.tab = t.getAttribute("data-ms-tab");
    state.selected = "";
  } else if (t.hasAttribute("data-ms-chapter")) {
    state.chapter = t.getAttribute("data-ms-chapter");
    state.selected = "";
    state.tab = "store";
    window.scrollTo({ top: 0 });
  }
  render();
}

export function mountMegastore(root) {
  body = root.querySelector("#megastoreBody");
  if (!body) return;
  body.onclick = onClick;
  render();
}

export function unmountMegastore() {
  body = null;
}
