import {
  CONFIRM_ICON
} from "./chunk.XKJMJZUJ.js";
import {
  ICON_DATA
} from "./chunk.VR6FV3KR.js";
import "./chunk.AS3VMXOQ.js";

// src/sfl_token_icon.js
var SFL_TOKEN_ICON = '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACz0lEQVR42uWXv2sUQRTHP7N7cgYOiWfOi6ghFhYm6B8g+OOSQhEx2iiXShBsLbQSUglWsRIsArYe2khEghYmauEfEEksLBR/EJNLLkcSiIe7MxazM9nN3W5yScADp7ljZ973vXnvzfe9J2hyjV84oZL2+8YmRTN4Dv94pWJu+SROoPd2DmV8sFrVv23tAAgB48TL9o1NDm7KAKAYB7L/TAZ8BQhYWtYf92QABa5g6kG5mHDhwdYNQeD2IkDheTcA3utP8PtPVKI6AwpwBN7EnAbpFyAVCDh1fSl6fvcuUueOaR1XMMErmXC0ZhLazbNHQSkQAu/VNAA3B6o4xuxaIP5wEQAp4dGtQPZ8j5XdsgGkg+0QSGVe4q7327IEwJdR1689l2YNMApCgPbWSZgqdG6Tqd7QgImBrwCcfHyYdNYFB4pD+mhXPpt4o+JQBYCnlwEfahWfDze+ty4TCsPtPXdy5E9n9NelGZ1wFxeplHUcujr3AfCjvICISSylFIdy+ty3XwsAZHMOIy/3BoR1AIDZ9ytMD5fXhUASMJx2HYDjCtxUVJlIyOrwnpFzXGHxLL6MzYEAwBE762eLJxKScLVqud0wnH3n21k1ifdmVisrBB5Y9VuxHLe1B1Ut4HbDcMtyexrSDqn+vP6f6Qx0rQDlRjlgkkTt7DUtnkrwgAO4wc3dQM5X+J6qe2pJz9AsIyd9ZfEsvlOX9tFybJZlQldw7fgUAAc7kpnw53zAhB97wVdxTNji5bgw2h0lDAmlex4AV+9WcN3GYL4Pz+57Edl01rV4psZsXA0bJL6UsVwSCag552yAt7l+oObVNRXZDifUkEj71CJGgm7ljGw6tTUDvLef63rCkdH2tZ7QMFx/3vaE3rhmUdNBhXvC1izHzY5fhRdHQnPBTKjM6rlg4tKXpsa2lu2KS3ECc+9WimujmR/idpurpW2H4L+ajv8CnrgDEgvZTfQAAAAASUVORK5CYII=" alt="SFL" style="width:13px;height:13px;vertical-align:-2px;image-rendering:pixelated;">';

// src/pages/profile.js
var FLOWER_ICON = "";
var escapeHtml = (s) => String(s);
var getIcon = () => "";
var getFarm = () => null;
var loadGoals = () => [];
var saveGoals = () => {
};
var evaluateGoals = () => ({
  inv: {
    rows: [],
    net: 0,
    ready: false
  },
  goals: []
});
var sftCandidates = () => [];
var sftPrice = () => null;
var loadSource = () => ({
  balance: true,
  inventory: true
});
var saveSource = () => {
};
var SEARCH_ICON = `<svg class="pf-search-icon" viewBox="0 0 12 12" width="14" height="14" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M3 1h4v1h1v1h1v4H8v1H7v1H3V8H2V7H1V3h1V2h1zm1 1v1H3v1H2v2h1v1h1v1h2V8h1V7h1V4H8V3H7V2zM8 8h1v1h1v1h1v1h-1v-1H9V9H8z"/></svg>`;
var rootEl = null;
var query = "";
var picked = null;
var menuOpen = false;
var listenersOn = false;
var apiRef = null;
var tab = "trades";
var chainMode = "all";
var harvestMod = null;
var craftedMod = null;
function tabsHtml() {
  return `<div class="pf-switch"><button type="button" class="fd-lb-tab pf-sw-btn${tab === "trades" ? " active" : ""}" data-pf-tab="trades">Trades</button><button type="button" class="fd-lb-tab pf-sw-btn${tab === "info" ? " active" : ""}" data-pf-tab="info">Info</button><button type="button" class="fd-lb-tab pf-sw-btn${tab === "harvest" ? " active" : ""}" data-pf-tab="harvest">Harvest Log</button><button type="button" class="fd-lb-tab pf-sw-btn${tab === "crafted" ? " active" : ""}" data-pf-tab="crafted">Crafted Tools</button></div>`;
}
async function renderHarvest() {
  if (!rootEl) return;
  rootEl.innerHTML = `${tabsHtml()}<div class="pf-hlog-host" id="pfHarvestHost"></div>`;
  const host = rootEl.querySelector("#pfHarvestHost");
  try {
    if (!harvestMod) harvestMod = await import("./harvest_log.26B7COO2.js");
  } catch (e) {
    if (host) host.innerHTML = `<div class="dh-hlog-msg">Couldn't load history. Check your connection.</div>`;
    return;
  }
  if (!rootEl || tab !== "harvest" || !host || !host.isConnected) return;
  harvestMod.harvestLogInlineOpen(host);
}
async function renderCrafted() {
  if (!rootEl) return;
  rootEl.innerHTML = `${tabsHtml()}<div class="pf-hlog-host ct-host" id="pfCraftedHost"></div>`;
  const host = rootEl.querySelector("#pfCraftedHost");
  try {
    if (!craftedMod) craftedMod = await import("./crafted_tools.WS4SWIRT.js");
  } catch (e) {
    if (host) host.innerHTML = `<div class="dh-hlog-msg">Couldn't load crafted tools. Check your connection.</div>`;
    return;
  }
  if (!rootEl || tab !== "crafted" || !host || !host.isConnected) return;
  craftedMod.craftedToolsOpen(host);
}
function tradeMoney(n) {
  if (n == null || !isFinite(n)) return "\u2014";
  const neg = n < 0;
  const fixed = Math.abs(n).toFixed(10);
  const cut = fixed.slice(0, fixed.indexOf(".") + 5);
  const val = Number(cut);
  if (val === 0) return neg ? "-0" : "0";
  return (neg ? "-" : "") + String(val);
}
function fullMoney(n) {
  if (n == null || !isFinite(n)) return "\u2014";
  const fixed = Math.abs(n).toFixed(10);
  const val = Number(fixed.slice(0, fixed.indexOf(".") + 5));
  if (val === 0) return "0";
  const out = val.toLocaleString(void 0, {
    maximumFractionDigits: 4
  });
  return n < 0 ? "-" + out : out;
}
function perUnit(n) {
  return tradeMoney(n);
}
function tradeListings() {
  const g = getFarm();
  const raw = g && g.trades && g.trades.listings;
  const active = [];
  const sold = [];
  if (raw && typeof raw === "object") {
    Object.keys(raw).forEach((id) => {
      const l = raw[id];
      if (!l || typeof l !== "object") return;
      const entries = Object.entries(l.items || l.wearables || {});
      if (!entries.length) return;
      const qty = entries.reduce((sum, [, q]) => sum + (Number(q) || 0), 0);
      const sfl = Number(l.sfl) || 0;
      const tax = Number(l.tax) || 0;
      const row = {
        id,
        entries,
        qty,
        sfl,
        net: sfl - tax,
        at: Number(l.fulfilledAt) || Number(l.createdAt) || 0,
        sold: !!l.fulfilledAt
      };
      (row.sold ? sold : active).push(row);
    });
  }
  active.sort((a, b) => b.at - a.at);
  sold.sort((a, b) => b.at - a.at);
  return {
    ready: !!g,
    active,
    sold
  };
}
function tradeRowHtml(r) {
  const first = r.entries[0];
  const name = first[0];
  const extra = r.entries.length > 1 ? ` +${r.entries.length - 1}` : "";
  const unit = r.qty > 0 ? r.sfl / r.qty : NaN;
  const badge = r.sold ? `<span class="hive-time-pill guro-frame pf-sold-pill">Sold</span>` : "";
  return `<div class="pf-trade-row"><span class="pf-trade-item"><b>${qtyText(Number(first[1]) || 0)}</b>${getIcon(name)}<span class="pf-trade-name">${escapeHtml(name)}${extra}</span></span><span class="pf-trade-unit">${perUnit(unit)}/U</span><span class="pf-trade-price">${tradeMoney(r.sfl)}${FLOWER_ICON}<span class="pf-trade-net">(+${tradeMoney(r.net)}${FLOWER_ICON})</span></span>${badge}</div>`;
}
function tradeSectionHtml(label, rows, ready) {
  const total = rows.reduce((sum, r) => sum + r.net, 0);
  const body = rows.length ? rows.map(tradeRowHtml).join("") : `<div class="pf-empty">${ready ? "Nothing here yet" : "Sync a Farm ID to see your listings"}</div>`;
  return `<div class="pf-box guro-frame pf-trades-box"><div class="pf-title">${label}</div><div class="pf-list">${body}</div><div class="pf-value-row pf-trade-total"><span class="pf-value-label">Total</span><span class="pf-value-num">${tradeMoney(total)}${FLOWER_ICON}</span></div></div>`;
}
function renderTrades() {
  if (!rootEl) return;
  const t = tradeListings();
  rootEl.innerHTML = `${tabsHtml()}<div class="pf-trades">${tradeSectionHtml("Active Listing", t.active, t.ready)}${tradeSectionHtml("Sold Listing", t.sold, t.ready)}</div>`;
}
function setTab(next) {
  if (next === tab) return;
  tab = next;
  if (tab !== "harvest" && harvestMod) harvestMod.harvestLogInlineClose();
  if (tab !== "crafted" && craftedMod) craftedMod.craftedToolsClose();
  render();
  if (tab === "trades") fetchTrades();
}
function fetchTrades(force) {
  const root = rootEl;
  if (!root || !apiRef) return;
  apiRef.calc.profileTradesSync(force).then((updated) => {
    if (updated && rootEl === root) refresh();
  });
}
function qtyText(n) {
  if (n < 1) return n.toFixed(2);
  return Math.floor(n).toLocaleString();
}
function inventoryRowHtml(r) {
  return `<div class="pf-row">${getIcon(r.name)}<span class="pf-row-name">${escapeHtml(r.name)} \xD7${qtyText(r.qty)}</span><span class="pf-row-val">${fullMoney(r.value)}${FLOWER_ICON}</span></div>`;
}
function goalPriceRowHtml(g) {
  const val = g.price != null ? `${fullMoney(g.price)}${FLOWER_ICON}` : "\u2014";
  return `<div class="pf-row">${getIcon(g.name)}<span class="pf-row-name">${escapeHtml(g.name)}</span><span class="pf-row-val">${val}</span><button type="button" class="pf-remove" data-pf-remove="${escapeHtml(g.name)}" aria-label="Remove ${escapeHtml(g.name)}"><img src="${ICON_DATA["close.png"]}" alt="Remove"></button></div>`;
}
function goalTileHtml(g, net) {
  const hasPrice = g.price != null;
  const pct = hasPrice ? g.pct : 0;
  const fill = Math.max(0, Math.min(pct, 100));
  const status = g.reached ? CONFIRM_ICON : `<span class="pf-missing-val">${hasPrice ? fullMoney(g.missing) : "\u2014"}${FLOWER_ICON}</span>`;
  return `<div class="pf-tile guro-frame${g.reached ? " is-reached" : ""}">
    <div class="pf-tile-head">${getIcon(g.name)}<span class="pf-tile-name">${escapeHtml(g.name)}</span></div>
    <div class="pf-tile-ratio">${fullMoney(net)} / ${hasPrice ? fullMoney(g.price) : "\u2014"}</div>
    <div class="pf-bar guro-frame"><div class="pf-bar-fill" style="width:${fill}%"></div><span class="pf-bar-text">${hasPrice ? pct.toFixed(2) : "0.00"}%</span></div>
    <div class="pf-tile-foot"><span class="pf-missing-label">Still Need</span>${status}</div>
  </div>`;
}
function menuHtml() {
  if (!menuOpen) return "";
  const q = query.trim().toLowerCase();
  const list = sftCandidates().filter((c) => !q || c.name.toLowerCase().indexOf(q) !== -1).slice(0, 40);
  if (!list.length) return `<div class="pf-menu guro-frame"><div class="pf-menu-empty">No priced collectibles or wearables found</div></div>`;
  return `<div class="pf-menu guro-frame">${list.map((c) => `<div class="pf-menu-opt" data-pf-pick="${escapeHtml(c.name)}">${getIcon(c.name)}<span class="pf-row-name">${escapeHtml(c.name)}</span><span class="pf-kind">${c.kind === "wearable" ? "Wearable" : "Collectible"}</span><span class="pf-row-val">${fullMoney(sftPrice(c.name))}${FLOWER_ICON}</span></div>`).join("")}</div>`;
}
function renderMenuOnly() {
  const slot = rootEl && rootEl.querySelector("[data-pf-menu-slot]");
  if (slot) slot.innerHTML = menuHtml();
}
function chainAmountHtml(sfl, flower) {
  if (chainMode !== "all") return `<span class="pf-value-num">${fullMoney(flower)}${FLOWER_ICON}</span>`;
  return `<span class="pf-value-num">${fullMoney((sfl || 0) + (flower || 0))}${SFL_TOKEN_ICON}${FLOWER_ICON}</span>`;
}
function render() {
  if (!rootEl) return;
  rootEl.classList.toggle("pf-harvest-active", tab === "harvest");
  if (tab === "trades") {
    renderTrades();
    return;
  }
  if (tab === "harvest") {
    renderHarvest();
    return;
  }
  if (tab === "crafted") {
    renderCrafted();
    return;
  }
  const keep = rootEl.querySelector("#pfSearchInput");
  const hadFocus = keep && document.activeElement === keep;
  const { inv, chain, total, goals, source } = evaluateGoals();
  const playerType = chainMode === "all" ? chain.typeAll : chain.type;
  const invRows = inv.rows.length ? inv.rows.map(inventoryRowHtml).join("") : `<div class="pf-empty">${inv.ready ? "No tradable resources found" : "Sync a Farm ID to see your inventory"}</div>`;
  const priceRows = goals.length ? goals.map(goalPriceRowHtml).join("") : `<div class="pf-empty">No SFT added yet</div>`;
  const cards = goals.length ? goals.map((g) => goalTileHtml(g, total)).join("") : `<div class="pf-empty">Add an SFT to track your goal</div>`;
  rootEl.innerHTML = `${tabsHtml()}<div class="pf-wrap">
    <div class="pf-side">
    <div class="pf-value guro-frame">
      <div class="pf-title">On Chain History</div>
      <div class="pf-value-row"><span class="pf-value-label">Net Inventory Value</span><span class="pf-value-num">${fullMoney(inv.net)}${FLOWER_ICON}</span></div>
      <div class="pf-source-row">
        <label class="pf-source-opt"><span>All Time</span><input type="checkbox" class="pf-source-check" data-pf-chain="all"${chainMode === "all" ? " checked" : ""}></label>
        <label class="pf-source-opt"><span>FLOWER Only</span><input type="checkbox" class="pf-source-check" data-pf-chain="flower"${chainMode === "flower" ? " checked" : ""}></label>
      </div>
      <div class="pf-value-row"><span class="pf-value-label">Deposit</span>${chainAmountHtml(chain.sflDeposit, chain.deposit)}</div>
      <div class="pf-value-row"><span class="pf-value-label">Withdraw</span>${chainAmountHtml(chain.sflWithdraw, chain.withdraw)}</div>
      <div class="pf-value-row"><span class="pf-value-label">Player Type</span>${playerType ? `<span class="pf-badge pf-badge-${playerType.toLowerCase()} guro-frame">${playerType}</span>` : `<span class="pf-value-num">\u2014</span>`}</div>
    </div>
    <div class="pf-box guro-frame">
      <div class="pf-title">Inventory</div>
      <div class="pf-list">${invRows}</div>
    </div>
    </div>
    <div class="pf-box pf-main guro-frame">
      <div class="pf-title">SFT GOAL</div>
      <div class="pf-source-row">
        <label class="pf-source-opt"><span>Balance</span><input type="checkbox" class="pf-source-check" data-pf-source="balance"${source.balance ? " checked" : ""}></label>
        <label class="pf-source-opt"><span>Inventory</span><input type="checkbox" class="pf-source-check" data-pf-source="inventory"${source.inventory ? " checked" : ""}></label>
      </div>
      <div class="pf-add-row">
        <div class="pf-search-wrap">
          <div class="pf-search guro-frame">${SEARCH_ICON}<input type="text" id="pfSearchInput" placeholder="Search collectibles or wearables" autocomplete="off" value="${escapeHtml(query)}"></div>
          <div data-pf-menu-slot>${menuHtml()}</div>
        </div>
        <button type="button" class="pf-add-btn guro-frame" id="pfAddBtn">Add SFT</button>
      </div>
      <div class="pf-cols">
        <div class="pf-col guro-frame"><div class="pf-list">${priceRows}</div></div>
        <div class="pf-col pf-col-tiles guro-frame"><div class="pf-tiles">${cards}</div></div>
      </div>
    </div>
  </div>`;
  if (hadFocus) {
    const el = rootEl.querySelector("#pfSearchInput");
    if (el) {
      el.focus();
      const len = el.value.length;
      try {
        el.setSelectionRange(len, len);
      } catch (e) {
      }
    }
  }
}
function addCurrent() {
  const candidates = sftCandidates();
  const q = query.trim().toLowerCase();
  let hit = null;
  if (picked) hit = candidates.find((c) => c.name === picked);
  if (!hit && q) hit = candidates.find((c) => c.name.toLowerCase() === q) || candidates.find((c) => c.name.toLowerCase().indexOf(q) !== -1);
  if (!hit) {
    menuOpen = true;
    renderMenuOnly();
    return;
  }
  const list = loadGoals();
  if (!list.some((g) => g.name === hit.name)) {
    list.push({
      name: hit.name,
      kind: hit.kind
    });
    saveGoals(list);
  }
  query = "";
  picked = null;
  menuOpen = false;
  render();
  window.dispatchEvent(new Event("guroGoalsChanged"));
}
function onClick(e) {
  const tabBtn = e.target.closest("[data-pf-tab]");
  if (tabBtn) {
    const nextTab = tabBtn.dataset.pfTab;
    setTab(nextTab === "harvest" || nextTab === "crafted" || nextTab === "trades" ? nextTab : "info");
    return;
  }
  if (tab === "crafted" || tab === "trades") return;
  if (tab === "harvest") {
    const hBadge = e.target.closest("[data-dh-h]");
    rootEl.querySelectorAll(".dh-hlog-h.open").forEach((el) => {
      if (el !== hBadge) el.classList.remove("open");
    });
    if (hBadge) {
      hBadge.classList.toggle("open");
      return;
    }
    const hPeriod = e.target.closest("[data-pf-hperiod]");
    if (hPeriod) {
      if (harvestMod) harvestMod.harvestLogInlinePeriod(hPeriod.getAttribute("data-pf-hperiod"));
      return;
    }
    if (e.target.closest("[data-pf-hmore]")) {
      if (harvestMod) harvestMod.harvestLogInlineMore();
      return;
    }
    if (e.target.closest("[data-pf-hretry]")) {
      renderHarvest();
      return;
    }
    return;
  }
  const rm = e.target.closest("[data-pf-remove]");
  if (rm) {
    saveGoals(loadGoals().filter((g) => g.name !== rm.dataset.pfRemove));
    render();
    window.dispatchEvent(new Event("guroGoalsChanged"));
    return;
  }
  const pick = e.target.closest("[data-pf-pick]");
  if (pick) {
    picked = pick.dataset.pfPick;
    query = picked;
    menuOpen = false;
    render();
    return;
  }
  if (e.target.closest("#pfAddBtn")) {
    addCurrent();
    return;
  }
  if (!e.target.closest(".pf-search-wrap") && menuOpen) {
    menuOpen = false;
    renderMenuOnly();
  }
}
function onChange(e) {
  const mode = e.target.closest && e.target.closest("[data-pf-chain]");
  if (mode) {
    chainMode = mode.dataset.pfChain;
    render();
    return;
  }
  const box = e.target.closest && e.target.closest("[data-pf-source]");
  if (!box) return;
  const src = loadSource();
  src[box.dataset.pfSource] = box.checked;
  saveSource(src);
  render();
  window.dispatchEvent(new Event("guroGoalsChanged"));
}
function onInput(e) {
  if (e.target.id !== "pfSearchInput") return;
  query = e.target.value;
  picked = null;
  menuOpen = true;
  renderMenuOnly();
}
function onFocusIn(e) {
  if (e.target.id !== "pfSearchInput") return;
  menuOpen = true;
  renderMenuOnly();
}
function onKey(e) {
  if (e.target.id === "pfSearchInput" && e.key === "Enter") {
    e.preventDefault();
    addCurrent();
  }
}
function refresh() {
  if (!rootEl || tab !== "info" && tab !== "trades" || !document.body.classList.contains("guro-show-profile")) return;
  render();
}
async function mount(root, api) {
  apiRef = api;
  FLOWER_ICON = api.calc.FLOWER_ICON;
  escapeHtml = api.calc.escapeHtml;
  getIcon = api.ui.getIcon;
  getFarm = api.calc.profileGetG;
  const goals = await import("./sft_goals.W6GTMIWW.js");
  goals.bindApi(api);
  loadGoals = goals.loadGoals;
  saveGoals = goals.saveGoals;
  evaluateGoals = goals.evaluateGoals;
  sftCandidates = goals.sftCandidates;
  sftPrice = goals.sftPrice;
  loadSource = goals.loadSource;
  saveSource = goals.saveSource;
  rootEl = root;
  tab = "trades";
  query = "";
  picked = null;
  menuOpen = false;
  root.addEventListener("click", onClick);
  root.addEventListener("input", onInput);
  root.addEventListener("change", onChange);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("keydown", onKey);
  if (!listenersOn) {
    listenersOn = true;
    window.addEventListener("guroFarmSaved", refresh);
    window.addEventListener("guroPricesUpdated", refresh);
  }
  try {
    api.prices.ensureCosmeticPricesLoaded();
  } catch (e) {
  }
  render();
  fetchTrades();
}
function unmount() {
  if (!rootEl) return;
  tab = "trades";
  rootEl.classList.remove("pf-harvest-active");
  if (harvestMod) harvestMod.harvestLogInlineClose();
  if (craftedMod) craftedMod.craftedToolsClose();
  rootEl.removeEventListener("click", onClick);
  rootEl.removeEventListener("input", onInput);
  rootEl.removeEventListener("change", onChange);
  rootEl.removeEventListener("focusin", onFocusIn);
  rootEl.removeEventListener("keydown", onKey);
  rootEl = null;
}
export {
  mount,
  unmount
};
