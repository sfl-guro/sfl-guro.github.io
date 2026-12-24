import {
  applySelection,
  currentRatio
} from "./chunk.F7REBWYF.js";
import {
  ANIMAL_DATA,
  ANIMAL_LOVE_ITEM_XP,
  ANIMAL_XP_THRESHOLDS,
  BASE_COMPOSTERS,
  BASE_CROPS,
  BASE_CROP_MACHINE,
  BASE_FRUITS,
  BASE_GREENHOUSE,
  BASE_STOCK_CROPS,
  BASE_STOCK_FRUITS,
  BASE_STOCK_GREENHOUSE,
  BASE_STOCK_TOOLS,
  BEETLE_FEED_XP,
  BEE_SWARM_ICON,
  BOOSTS,
  CM_MODULE_SKILL_IDS,
  COIN_ICON,
  CROPS_GLOBAL_EXCLUDED_FROM_GREENHOUSE,
  FARM_LEVEL_NODES,
  FEED_LABELS,
  FEED_RECIPE,
  FLOWER_ICON,
  FLOWER_VARIETIES,
  GEM_ICON,
  GRAPE_FRUIT_GLOBAL_BOOSTS,
  IMAGE_ICONS,
  LAVA_PIT_RECIPES,
  LURE_HONEY,
  OBSIDIAN_WEEKLY_PURCHASE_CAP,
  OBSIDIAN_WEEKLY_SELL_CAP,
  PET_AURA_TRAITS,
  PET_BIB_TRAITS,
  PET_CATEGORIES,
  PET_CATEGORY_ICON,
  PET_COMMON_TYPES,
  PET_COST_TRACK_RESOURCES,
  PET_FOOD_LISTS,
  PET_LEVEL_PERKS,
  PET_MAX_LEVEL,
  PET_NAMES_BY_TYPE,
  PET_NFT_TYPES,
  PET_NOT_TRADABLE,
  PET_RESOURCE_ENERGY,
  PET_RESOURCE_ICON,
  PIG_BRISTLES_PER_LEVEL,
  PIG_FEEDS,
  PIG_FEED_KEYS,
  PIG_MUD_PER_APPLICATION,
  RESOURCE_DATA,
  RESOURCE_NODE_TIERS,
  SCULPTURE_EFFECTS_LIST,
  SCULPTURE_LEVELS,
  SEASON_COMPOST_REQUIREMENTS,
  SEASON_EMOJI,
  SEASON_ORDER,
  SPICE_ANIMAL_TYPES,
  __set_cmOilTank,
  animalAffectionTools,
  animalSicknessEstimate,
  beetlesCalculatorCanLeave,
  cmOilTank,
  cmQueue,
  coinsToFlower,
  computeAnimalAffectionSummary,
  computeAnimalTypeFigures,
  computeAnimalWeeklyFigures,
  computeBoostedCropStats,
  computeBoostedFruitStats,
  computeBoostedGreenhouseStats,
  computeBoostedStock,
  computeComposterFigures,
  computeCropMachineBatch,
  computeCropMachineOilMult,
  computeHiveEconomics,
  computeLavaPitFigures,
  computeMachineRestockGems,
  computeObsidianWeeklyProfit,
  computePigBristlesPlan,
  computeResourceFigures,
  computeRestockCost24hDetailedIndividual,
  computeSaltFarmFigures,
  computeSpiceFigures,
  cookFoodIcon,
  cookingCostMode,
  discardSkillBoostDrafts,
  draftToggleBoost,
  escapeHtml,
  farmLevelMaxNodes,
  farmPanelGetMarketPriceFlower,
  feePercent,
  findTool,
  flowerPerGem,
  fmt,
  formatDuration,
  gemsToFlower,
  getActiveBoostsForCrop,
  getActiveSeasonGuardianName,
  getActiveShrineDailyCost,
  getActiveShrineDailyCostStable,
  getAnimalCount,
  getAnimalFoodXpTable,
  getBeetleCollectUnitFlower,
  getBeetleFeed,
  getBeetleFeedMode,
  getBoostIcon,
  getBoostIconAnyFallback,
  getBoostIconSkillFallback,
  getBoostedMedicineRecipe,
  getBoostedToolRecipe,
  getCropCostCoins,
  getCropMachineOilCap,
  getCropMachineOilCapHours,
  getCropMachinePackMax,
  getCropMachinePlots,
  getCropMachineQueueSlots,
  getCropSeasons,
  getEffectiveYieldAdd,
  getFruitCount,
  getFruitSeasons,
  getFruitSeedFertCoins,
  getGreenhouseCount,
  getGreenhouseSeedCoins,
  getGuardianCropNotes,
  getHiveCount,
  getIcon,
  getInstantRegrowChance,
  getInstantRegrowSources,
  getItemCostByName,
  getKaleMixKaleQty,
  getLimitedBoostRemainingSec,
  getLureFlowerChoices,
  getLureFlowerName,
  getLureInfo,
  getMaterialMode,
  getMaterialUnitCostCoins,
  getMedicineIngredientMode,
  getNodeCount,
  getNodeTierCounts,
  getPetIcon,
  getPetResourceIcon,
  getPetResourceMarket,
  getPigSlopIngredientChoice,
  getPigSlopOptions,
  getPlotCount,
  getRestockGemCostIndividual,
  getSicknessEstimate,
  getSpiceDurationHarvests,
  getSpiceEffectForAnimalType,
  getSpiceLickDurationHarvests,
  getTruffleSeasoningSleeps,
  hasFreeSaltRakeCost,
  hasManualMaterialMode,
  invalidateCostCache,
  isBoostActive,
  isBoostDraftActive,
  isBoostDraftDirty,
  isCropMachineUnlocked,
  isFlowerVarietySeasonLocked,
  isLureOn,
  isOmnifeedEnabled,
  isPetFoodChecked,
  isSculpturePerkOn,
  isSeasonLocked,
  isSkillActive,
  isSkillDraftDirty,
  isTieredResource,
  isWeatherEventBoost,
  loadBaseCropsIfNeeded,
  loadBaseHoneyIfNeeded,
  loadBaseSaltMarketIfNeeded,
  loadPetResourcesIfNeeded,
  loadSavedSeason,
  marketItems,
  mountBeetlesCalculator,
  normalizeSeason,
  petAuraInfoText,
  petAvgFoodCostForDifficulty,
  petBibInfoText,
  petBoostActiveWithField,
  petBoostSum,
  petComputeCardCached,
  petEnergyPerFeed,
  petFeedCounts,
  petFetchConfig,
  petFetchYieldPerFetch,
  petFoodBaseXp,
  petFoodChecks,
  petFoodCostCoins,
  petLevelFromXp,
  petPerkApplies,
  petResourceCostOverride,
  petResourceCostPerUnit,
  petTierBase,
  petXpForLevel,
  petXpPerFeed,
  petsData,
  previewSeason,
  renderAnimalsList,
  renderAscensionBar,
  renderBoostPanel,
  renderHoneyList,
  renderLibraryLists,
  renderSkillPanel,
  resolvePigSlopIngredient,
  restockSeedIconsHtml,
  restockShareCount,
  saltFarmLevel,
  saltSculptureLevel,
  saveAnimalSicknessEstimate,
  saveCmOilTank,
  saveCmQueue,
  savePetFoodChecks,
  saveSeason,
  saveSpiceUsage,
  seasonCardsHtml,
  selectedHoneyFlower,
  selectedSwarmCrop,
  setAnimalAffectionCount,
  setAnimalAffectionTool,
  setAnimalCount,
  setAutoMaterialModes,
  setBeetleFeed,
  setBeetleFeedMode,
  setCookingCostMode,
  setFruitCount,
  setGreenhouseCount,
  setHiveCount,
  setLureFlowerName,
  setMaterialMode,
  setMedicineIngredientMode,
  setNodeCount,
  setNodeTierQty,
  setOmnifeedEnabled,
  setPigSlopIngredient,
  setPlotCount,
  setSaltFarmLevel,
  setSculptureLevel,
  setSculpturePerk,
  setSeasonOverride,
  setSelectedHoneyFlower,
  setSelectedSwarmCrop,
  setSkillCategory,
  setSpiceMaterialMode,
  simulateStockCycles,
  skillCategory,
  spiceMaterialMode,
  spiceUsage,
  toast,
  toggleWeatherItem,
  toolRestockIconsHtml,
  toolRestockShareCount,
  unmountBeetlesCalculator,
  updateCalcSummary,
  updateSkillSaveBarState
} from "./chunk.4KFSPM6N.js";
import "./chunk.XKJMJZUJ.js";
import "./chunk.LPEVZJ4B.js";
import "./chunk.D3PHX6VZ.js";
import "./chunk.VR6FV3KR.js";
import "./chunk.AS3VMXOQ.js";

// src/rescalc_boosts.js
var CATEGORIES = ["Yield", "Time", "Cost", "Stock", "Swarm", "Other"];
function esc(s) {
  return escapeHtml(String(s));
}
function n2(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function signed(v) {
  return `${v > 0 ? "+" : ""}${n2(v)}`;
}
function iconSpan(html) {
  return `<span class="rc-share-icon">${html}</span>`;
}
function targetIcons(b, subjects) {
  const seen = /* @__PURE__ */ new Set();
  let out = "";
  const push = (key, html) => {
    if (!html || seen.has(key)) return;
    seen.add(key);
    out += iconSpan(html);
  };
  (subjects || []).forEach((s) => {
    if (s.products) {
      if (b.productIndex != null) {
        const n = s.products[b.productIndex];
        if (n) push(n, getIcon(n));
      } else {
        s.products.forEach((n) => push(n, getIcon(n)));
      }
    } else {
      push(s.name, s.yieldIcon || s.icon);
    }
  });
  return out;
}
function effectParts(b, ctx) {
  const parts = [];
  const add = (kind, text) => parts.push({
    kind,
    html: esc(text)
  });
  const addRaw = (kind, html) => parts.push({
    kind,
    html
  });
  const target = targetIcons(b, ctx.subjects);
  const val = (lead) => `<span class="rc-yield-val">${esc(lead)}</span>`;
  const yieldHtml = (lead) => `${val(lead)}${target} Yield`;
  const keyed = (map, key, byResource) => {
    const keys = Object.keys(map);
    if (key != null && keys.includes(key)) return `${val(signed(map[key]))}${target} Yield`;
    return keys.map((k) => byResource ? `${val(signed(map[k]))}${iconSpan(getIcon(k))} Yield` : `${val(signed(map[k]))}${target} Yield (${esc(k)})`).join(" / ");
  };
  if (b.tierEffects) addRaw("Yield", keyed(b.tierEffects, ctx.tier, false));
  else if (b.resourceEffects) addRaw("Yield", keyed(b.resourceEffects, ctx.name, true));
  else if (b.yieldAdd) addRaw("Yield", yieldHtml(signed(b.yieldAdd)));
  if (b.yieldAddAll) addRaw("Yield", yieldHtml(signed(b.yieldAddAll)));
  if (b.yieldMult) addRaw("Yield", yieldHtml(`\xD7${b.yieldMult}`));
  if (b.saltYieldAdd) addRaw("Yield", yieldHtml(signed(b.saltYieldAdd)));
  if (b.saltRechargeTimeMult) add("Time", `\xD7${b.saltRechargeTimeMult} time`);
  if (b.harvestAdd) addRaw("Yield", `${val(`+${n2(b.harvestAdd)}`)}${target} Harvest`);
  if (b.honeyYieldAdd) addRaw("Yield", yieldHtml(signed(b.honeyYieldAdd)));
  if (b.flowerExtraChance) addRaw("Yield", yieldHtml(`+${n2(b.flowerExtraChance)}`));
  if (b.flowerExtraFlat) addRaw("Yield", yieldHtml(`+${n2(b.flowerExtraFlat)}`));
  if (b.timeMult) add("Time", `\xD7${b.timeMult} time`);
  if (b.timeMultAll) add("Time", `\xD7${b.timeMultAll} time`);
  if (b.yieldMultAll) addRaw("Yield", yieldHtml(`\xD7${b.yieldMultAll}`));
  if (b.feedMult) add("Cost", `\xD7${b.feedMult} feed`);
  if (b.feedMultAll) add("Cost", `\xD7${b.feedMultAll} feed`);
  if (b.freeFeed) add("Cost", "free feed");
  if (b.freeCure) add("Cost", "free medicine");
  if (b.cureCostMult) add("Cost", `\xD7${b.cureCostMult} medicine cost`);
  if (b.speedAdd) add("Time", `${signed(b.speedAdd)} speed`);
  if (b.flowerTimeMult) add("Time", `\xD7${b.flowerTimeMult} flower time`);
  if (b.freeCost) add("Cost", b.scope === "saltGlobal" ? "free rake" : "free seeds");
  if (b.coinCostMultAll) add("Cost", `\xD7${b.coinCostMultAll} cost`);
  if (b.toolCostMult) add("Cost", `\xD7${b.toolCostMult} tool cost`);
  if (b.coinCostMult) add("Cost", `\xD7${b.coinCostMult} tool cost`);
  if (b.noTool) add("Cost", "free tool");
  if (b.noWood) add("Cost", "free axe");
  if (b.materialSwap) add("Cost", `${b.materialSwap.from} \u2192 ${b.materialSwap.to}`);
  if (b.seedQtyMult) add("Cost", `\xD7${b.seedQtyMult} seeds`);
  if (b.oilQtyMult) add("Cost", `\xD7${b.oilQtyMult} oil`);
  if (b.oilFlatReduce) add("Cost", `-${n2(b.oilFlatReduce)} oil`);
  if (b.oilPostMult) add("Cost", `\xD7${b.oilPostMult} oil`);
  if (b.stockAdd) add("Stock", `+${n2(b.stockAdd)} stock`);
  if (b.swarmChanceAdd) add("Swarm", `+${n2(b.swarmChanceAdd * 100)}% swarm chance`);
  if (b.swarmChanceMult) add("Swarm", `\xD7${b.swarmChanceMult} swarm chance`);
  if (b.woodReturnPenalty) add("Other", `-${n2(b.woodReturnPenalty)} wood`);
  if (b.woodReturnAdd) add("Other", `+${n2(b.woodReturnAdd)} wood`);
  if (b.plotCap) add("Other", `AOE ${b.plotCap} ${ctx.unit || "plots"}`);
  return parts;
}
function rowHtml(b, text, noteSkip) {
  const locked = isSeasonLocked(b);
  const active = isBoostDraftActive(b.id);
  const mark = locked ? "\u{1F512}" : `<input type="checkbox" class="rc-boost-check" tabindex="-1" aria-hidden="true"${active ? " checked" : ""}>`;
  const note = b.note && !noteSkip.test(b.note) && b.note.length < 60 ? ` \xB7 ${b.note}` : "";
  return `<div class="lib-item-row rc-boost-pick${active ? " boost-active" : ""}${locked ? " season-locked" : ""}" data-boost-id="${b.id}"><span class="lib-item-icon">${mark}</span><div class="lib-item-main"><div class="lib-item-name">${getBoostIcon(b.name)}${esc(b.name)}</div><div class="lib-item-meta">${text}${note}</div></div></div>`;
}
function subjectHtml(title, icon, list, ctx, noteSkip) {
  const buckets = {};
  list.forEach((b) => {
    const parts = effectParts(b, ctx);
    if (!parts.length) {
      (buckets.Other = buckets.Other || []).push(rowHtml(b, "", noteSkip));
      return;
    }
    const kinds = [];
    parts.forEach((p) => {
      if (!kinds.includes(p.kind)) kinds.push(p.kind);
    });
    kinds.forEach((k) => {
      const text = parts.filter((p) => p.kind === k).map((p) => p.html).join(", ");
      (buckets[k] = buckets[k] || []).push(rowHtml(b, text, noteSkip));
    });
  });
  const sections = CATEGORIES.filter((k) => buckets[k]).map((k) => `<div class="rc-boost-section"><div class="rc-boost-section-title">${k}</div>${buckets[k].join("")}</div>`).join("");
  if (!sections) return "";
  return `<div class="rc-boost-subject"><div class="rc-boost-subject-title guro-frame">${icon ? `<span class="rc-boost-subject-icon">${icon}</span>` : ""}<span>${esc(title)}</span></div>${sections}</div>`;
}
var GOLDEN_EFFECTS = [{
  id: "sparrow_shrine",
  cat: "crops",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Sunflower"],
    text: "crop speed"
  }]
}, {
  id: "toucan_shrine",
  cat: "fruits",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Apple"],
    text: "fruit speed"
  }]
}, {
  id: "tortoise_shrine",
  cat: "greenhouse",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Rice"],
    text: "greenhouse speed"
  }]
}, {
  id: "tortoise_shrine_machine",
  cat: "cropmachine",
  rows: (b) => [{
    val: `-${n2((1 - b.timeMult) * 100)}%`,
    icons: ["Crop Machine"],
    text: "batch time"
  }]
}, {
  id: "stag_shrine",
  cat: "resources",
  rows: (b) => [{
    val: `+${n2(b.yieldAdd)}`,
    icons: ["Oil"],
    text: "per drill"
  }, {
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Oil"],
    text: "recovery speed"
  }]
}, {
  id: "badger_shrine",
  cat: "resources",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: b.resources,
    text: "recovery speed"
  }]
}, {
  id: "mole_shrine",
  cat: "resources",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: b.resources,
    text: "recovery speed"
  }]
}, {
  id: "bear_shrine",
  cat: "honey",
  rows: (b) => [{
    val: `+${n2(b.speedAdd)}`,
    icons: ["Honey"],
    text: "hive speed"
  }, {
    val: `+${n2(b.swarmChanceAdd * 100)}%`,
    icons: ["Honey"],
    text: "swarm chance"
  }]
}, {
  id: "moth_shrine",
  cat: "honey",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.flowerTimeMult)}`,
    icons: ["Red Pansy"],
    text: "flower speed"
  }, {
    val: `+${n2(b.flowerExtraChance * 100)}%`,
    icons: ["Red Pansy"],
    text: "chance of +1 flower"
  }]
}, {
  id: "bantam_shrine",
  cat: "animals",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Egg"],
    text: "chicken sleep speed"
  }, {
    val: `-${n2((1 - b.feedMult) * 100)}%`,
    icons: ["Egg"],
    text: "feed to feed chickens"
  }]
}, {
  id: "collie_shrine",
  cat: "animals",
  rows: (b) => [{
    val: `\xD7${n2(1 / b.timeMult)}`,
    icons: ["Milk", "Wool"],
    text: "cow and sheep sleep speed"
  }, {
    val: `-${n2((1 - b.feedMult) * 100)}%`,
    icons: ["Milk", "Wool"],
    text: "feed to feed barn animals"
  }]
}, {
  id: "boar_shrine",
  cat: "cooking",
  rows: (b) => [{
    val: `-${n2((1 - b.timeMult) * 100)}%`,
    icons: ["Fire Pit"],
    text: "cooking time"
  }]
}, {
  id: "hound_shrine_pet",
  cat: "pets",
  rows: (b) => [{
    val: `+${n2(b.petXpAdd)}`,
    icons: ["Hound Shrine"],
    text: "XP per food request"
  }]
}];
function goldenEffectRowsHtml(categories) {
  let out = "";
  GOLDEN_EFFECTS.forEach((e) => {
    if (!categories.has(e.cat)) return;
    const b = BOOSTS.find((x) => x.id === e.id);
    if (!b) return;
    e.rows(b).forEach((r) => {
      out += `<div class="rc-golden-eff"><span class="rc-yield-val">${esc(r.val)}</span>${r.icons.map((n) => iconSpan(getIcon(n))).join("")}<span class="rc-golden-eff-txt">${esc(r.text)}</span></div>`;
    });
  });
  return out;
}
function goldenShrineRowHtml(categories) {
  const cats = categories instanceof Set ? categories : new Set(categories);
  const effects = goldenEffectRowsHtml(cats);
  if (!effects) return "";
  const active = isBoostDraftActive("golden_shrine");
  const mark = `<input type="checkbox" class="rc-boost-check" tabindex="-1" aria-hidden="true"${active ? " checked" : ""}>`;
  return `<div class="lib-item-row rc-boost-pick${active ? " boost-active" : ""}" data-boost-id="golden_shrine"><span class="lib-item-icon">${mark}</span><div class="lib-item-main"><div class="lib-item-name">${getBoostIcon("Golden Shrine")}Golden Shrine</div><div class="lib-item-meta">Counts as every covered shrine while placed \xB7 never expires. Covered shrines do not stack with it.</div><div class="rc-golden-effects">${effects}</div></div></div>`;
}
function goldenBlockHtml(boosts, forced) {
  const cats = new Set(forced || (boosts || []).map((b) => b.category || "crops"));
  const row = goldenShrineRowHtml(cats);
  if (!row) return "";
  return `<div class="rc-boost-subject"><div class="rc-boost-subject-title guro-frame"><span>Golden Shrine</span></div><div class="rc-boost-section">${row}</div></div>`;
}
function boostsBySubjectHtml(opts) {
  const noteSkip = opts.noteSkip || /AOE|free seeds|expected/i;
  const subjects = opts.subjects;
  const perSubject = subjects.map((s) => ({
    subject: s,
    list: opts.boosts.filter((b) => !isWeatherEventBoost(b) && opts.appliesTo(b, s))
  }));
  let html = opts.golden === false ? "" : goldenBlockHtml(opts.boosts, opts.goldenCats);
  let shared = [];
  if (subjects.length > 1) {
    shared = opts.boosts.filter((b) => perSubject.every((p) => p.list.includes(b)));
    if (shared.length) html += subjectHtml(`${opts.allLabel || "All Selected"}`, "", shared, {
      unit: opts.unit,
      subjects
    }, noteSkip);
  }
  perSubject.forEach((p) => {
    const list = p.list.filter((b) => !shared.includes(b));
    html += subjectHtml(`Boost for ${p.subject.name}`, p.subject.icon, list, {
      name: p.subject.name,
      tier: p.subject.tier,
      unit: opts.unit,
      subjects: [p.subject]
    }, noteSkip);
  });
  return html;
}

// src/rescalc_crops.js
var STORE_KEY = "guro_rc_crops_v1";
var MAX_CUSTOM_CYCLES = 1e5;
var MODES = [{
  id: "restock",
  label: "Per Restock Mode",
  short: "Per Restock Mode"
}, {
  id: "24h",
  label: "24Hrs Mode",
  short: "24Hrs Mode"
}];
var host = null;
var api = null;
var state = null;
var popup = null;
var overlayEl = null;
var promptEl = null;
var restoreFns = [];
var nodesDraft = null;
var listening = false;
var detailsOpen = false;
function esc2(s) {
  return escapeHtml(String(s));
}
function loadState() {
  const base = {
    mode: "restock",
    season: normalizeSeason(previewSeason),
    selected: [],
    cycles: {}
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "restock") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter((n) => BASE_CROPS[n]);
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (BASE_CROPS[k] && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES);
      });
    }
  } catch (e) {
  }
  if (base.mode === "24h" && base.selected.length > 1) base.selected = base.selected.slice(0, 1);
  return base;
}
function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
  }
}
function n22(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed2(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned(n) {
  return `${signed2(n, fl)}${FLOWER_ICON}`;
}
function flowerHtml(n) {
  return `${fl(n)}${FLOWER_ICON}`;
}
function gemHtml(n) {
  return `${n22(n)}${GEM_ICON}`;
}
function cropNames() {
  return Object.keys(BASE_CROPS);
}
function visibleCrops() {
  const all = cropNames();
  return all.filter((n) => getCropSeasons(n).includes(state.season));
}
function ratioInfo() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function compute(name, mode, share) {
  const d = BASE_CROPS[name];
  const boosted = computeBoostedCropStats(name, d.baseYield, d.timeSec);
  const nodes = getPlotCount(name) || 0;
  const sell = farmPanelGetMarketPriceFlower(name) || 0;
  const feeRate = (feePercent || 0) / 100;
  const seedCost = coinsToFlower(getCropCostCoins(name)) * boosted.yieldVal;
  const shrine = getActiveShrineDailyCost(boosted.activeBoosts);
  const stockBase = BASE_STOCK_CROPS[name] || 0;
  const stockQty = stockBase ? computeBoostedStock(stockBase, "seed", name) : 0;
  const gemPerRestock = getRestockGemCostIndividual("seed");
  const fullRestockFlower = gemsToFlower(gemPerRestock);
  const yieldPlot = boosted.yieldVal;
  const yieldAll = nodes * yieldPlot;
  const grossCycle = yieldAll * sell;
  const costCycle = nodes * seedCost;
  const shrineCycle = shrine.total * boosted.timeVal / 86400;
  const out = {
    name,
    tier: d.tier,
    nodes,
    timeSec: boosted.timeVal,
    yieldPlot,
    yieldAll,
    sell,
    grossCycle,
    costCycle,
    shrineCycle,
    feeRate,
    gemPerRestock,
    fullRestockFlower,
    stockQty,
    activeBoosts: boosted.activeBoosts,
    shareCount: share,
    mode
  };
  const customCycles = state.cycles[name] > 0 ? state.cycles[name] : 0;
  let cycles = 0;
  let totalYield = 0;
  let shrineTotal = 0;
  let costTotal = 0;
  let restockCost = 0;
  let restockQty = 0;
  let restockGems = 0;
  if (nodes > 0) {
    if (mode === "restock") {
      const sim = stockQty > 0 ? simulateStockCycles((pc) => computeBoostedCropStats(name, d.baseYield, d.timeSec, pc), nodes, stockQty) : {
        cycles: 0,
        totalUnits: 0,
        totalTimeSec: 0
      };
      cycles = sim.cycles;
      totalYield = sim.totalUnits;
      shrineTotal = shrine.total * sim.totalTimeSec / 86400;
      costTotal = stockQty * seedCost;
      restockQty = stockQty > 0 ? 1 : 0;
      restockCost = restockQty ? fullRestockFlower / Math.max(1, share) : 0;
      restockGems = restockQty ? gemPerRestock / Math.max(1, share) : 0;
      out.totalTimeSec = sim.totalTimeSec;
    } else {
      cycles = customCycles > 0 ? customCycles : Math.round(86400 / boosted.timeVal);
      const spanSec = customCycles > 0 ? cycles * boosted.timeVal : 86400;
      totalYield = yieldAll * cycles;
      shrineTotal = shrine.total * spanSec / 86400;
      costTotal = costCycle * cycles;
      const det = stockBase ? computeRestockCost24hDetailedIndividual(stockBase, "seed", nodes, cycles, 1, void 0, name) : null;
      restockQty = det ? Math.ceil(det.restocksPerDay - 1e-9) : 0;
      restockGems = restockQty * gemPerRestock;
      restockCost = gemsToFlower(restockGems);
      out.totalTimeSec = spanSec;
    }
  }
  const gross = totalYield * sell;
  const fee = gross * feeRate;
  out.cycles = cycles;
  out.cyclesCustom = mode === "24h" && customCycles > 0;
  out.totalYield = totalYield;
  out.gross = gross;
  out.fee = fee;
  out.cost = costTotal;
  out.shrine = shrineTotal;
  out.restock = restockCost;
  out.restockQty = restockQty;
  out.restockGems = restockGems;
  out.net = gross - fee - costTotal - shrineTotal - restockCost;
  out.restockCycle = cycles > 0 ? restockCost / cycles : 0;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - shrineCycle - out.restockCycle;
  return out;
}
function defaultCycles(name) {
  const d = BASE_CROPS[name];
  if (!d) return 0;
  const boosted = computeBoostedCropStats(name, d.baseYield, d.timeSec);
  return boosted.timeVal > 0 ? Math.round(86400 / boosted.timeVal) : 0;
}
function syncGemRatio() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function computeAll() {
  syncGemRatio();
  const share = restockShareCount(state.season);
  return state.selected.filter((n) => BASE_CROPS[n]).map((n) => compute(n, state.mode, share));
}
function totalsOf(rows) {
  const t = {
    gross: 0,
    fee: 0,
    cost: 0,
    shrine: 0,
    restock: 0,
    net: 0
  };
  rows.forEach((r) => {
    t.gross += r.gross;
    t.fee += r.fee;
    t.cost += r.cost;
    t.shrine += r.shrine;
    t.restock += r.restock;
    t.net += r.net;
  });
  return t;
}
function seasonCardsHtml2() {
  return SEASON_ORDER.map((s) => {
    const on = state.season === s;
    const icon = SEASON_EMOJI[s];
    return `<button type="button" class="rc-season guro-frame${on ? " is-on" : ""}" data-rc-season="${s}" aria-pressed="${on ? "true" : "false"}">${icon}<span class="rc-season-name">${s}</span></button>`;
  }).join("");
}
function cropCellsHtml() {
  return visibleCrops().map((n) => {
    const on = state.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon(n)}</span><span class="rc-crop-name">${esc2(n)}</span><input type="checkbox" data-rc-crop="${esc2(n)}"${on ? " checked" : ""} aria-label="${esc2(n)}"></label>`;
  }).join("");
}
function tilesHtml(rows) {
  if (!rows.length) return `<div class="rc-empty">No crops selected yet. Tick a crop above to include it in the calculation.</div>`;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${rows.map((r) => {
    const good = r.net >= 0;
    return `<div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-tile="${esc2(r.name)}"><span class="rc-tile-icon">${getIcon(r.name)}</span><span class="rc-tile-yield">${signed2(r.totalYield, n22)}</span><span class="rc-tile-net">${fl(r.gross)}${FLOWER_ICON}</span></div>`;
  }).join("")}</div></div>`;
}
function valueBoxHtml(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml(rows) {
  const t = totalsOf(rows);
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml("Market Fee", flowerHtml(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml("Gross", flowerHtml(t.gross))}
    ${valueBoxHtml("Cost", flowerHtml(t.cost))}
    ${valueBoxHtml("Shrine Cost", flowerHtml(t.shrine))}
    ${valueBoxHtml("Restock Cost", flowerHtml(t.restock))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed2(t.net, fl)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function modeNoteHtml(rows) {
  const plots = getPlotCount() || 0;
  const warn = plots > 0 ? "" : `<div class="rc-note is-warn">Crop Plot is 0, so every result is 0. Open Nodes above and enter your crop plots.</div>`;
  const text = state.mode === "restock" ? `Per Restock Mode: 1 restock is shared by ${restockShareCount(state.season)} seeds in ${state.season} ${restockSeedIconsHtml(state.season)}, selected or not.` : "24Hrs Mode: the crop keeps restocking all day and pays for every restock alone.";
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen ? "true" : "false"}">Details</button></div>${detailsOpen ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function pickerHtml() {
  return `<section class="rc-block guro-frame" aria-label="Crops Calculator">
    <div class="rc-block-title">Crops Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml2()}</div>
    <div class="rc-crops" id="rcCrops">${cropCellsHtml()}</div>
  </section>`;
}
function resultsHtml() {
  const rows = computeAll();
  return `<section class="rc-block guro-frame" aria-label="Crops results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES.map((m) => `<button type="button" class="rc-mode guro-frame${state.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    ${modeNoteHtml(rows)}
    <div id="rcResults">${tilesHtml(rows)}${valuesHtml(rows)}</div>
  </section>`;
}
function render() {
  if (!host) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host.innerHTML = pickerHtml() + resultsHtml();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults() {
  if (!host) return;
  const picker = host.querySelector("#rcCrops");
  if (!picker) {
    render();
    return;
  }
  const blocks = host.querySelectorAll(".rc-block");
  if (blocks[1]) {
    const tmp = document.createElement("div");
    tmp.innerHTML = resultsHtml();
    blocks[1].replaceWith(tmp.firstElementChild);
  }
  if (popup === "computation") renderOverlayBody();
}
function effectParts2(b, name) {
  const tier = (BASE_CROPS[name] || {}).tier;
  const y = [];
  const t = [];
  const c = [];
  const add = getEffectiveYieldAdd(b, tier, name);
  if (add) y.push(`${add > 0 ? "+" : ""}${n22(add)} yield`);
  if (b.yieldAddAll) y.push(`+${n22(b.yieldAddAll)} yield`);
  if (b.yieldMult) y.push(`\xD7${b.yieldMult} yield`);
  if (b.yieldMultAll) y.push(`\xD7${b.yieldMultAll} yield`);
  if (b.harvestAdd) y.push(`+${n22(b.harvestAdd)} harvest`);
  if (b.timeMult) t.push(`\xD7${b.timeMult} time`);
  if (b.timeMultAll) t.push(`\xD7${b.timeMultAll} time`);
  if (b.freeCost) c.push("free seeds");
  if (b.coinCostMult) c.push(`\xD7${b.coinCostMult} cost`);
  if (b.coinCostMultAll) c.push(`\xD7${b.coinCostMultAll} cost`);
  return {
    yield: y,
    time: t,
    cost: c
  };
}
function appliedBoostHtml(row) {
  const groups = {
    yield: [],
    time: [],
    cost: []
  };
  const list = row.activeBoosts.slice();
  const artist = BOOSTS.find((b) => b.id === "artist_discount");
  if (artist && isBoostActive(artist.id) && !list.includes(artist)) list.push(artist);
  list.forEach((b) => {
    const p = effectParts2(b, row.name);
    ["yield", "time", "cost"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconSkillFallback(b.name)}<span class="rc-boost-name">${esc2(b.name)}</span><span class="rc-boost-eff">${esc2(p[k].join(", "))}</span></div>`);
    });
  });
  getGuardianCropNotes(row.activeBoosts).forEach((n) => {
    const cap = (v) => v.charAt(0).toUpperCase() + v.slice(1);
    const covered = n.share > 0;
    const names = covered ? n.guardians : n.selected;
    const pct = n.share >= 0.9995 ? "all" : `${n22(n.share * 100)}%`;
    const text = covered ? `boosts ${n.event} (${pct} of the event)` : `not covering ${n.event} (it only happens in ${n.seasons.map(cap).join(", ")})`;
    names.forEach((name) => {
      groups[n.kind].push(`<div class="rc-boost-row">${getBoostIconSkillFallback(name)}<span class="rc-boost-name">${esc2(name)}</span><span class="rc-boost-eff">${esc2(text)}</span></div>`);
    });
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Time Boost", groups.time) + section("Cost Boost", groups.cost);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function totalCycleHtml(r) {
  const val = n22(r.cycles);
  if (r.mode !== "24h") return val;
  return `<span class="rc-cycle-val"><span>${val}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc2(r.name)}">Edit</button></span>`;
}
function computationCardHtml(r) {
  const ratio = ratioInfo();
  const modeLabel = r.mode === "restock" ? "Per Restock Mode" : "24Hrs Mode";
  const qtyLabel = r.mode === "restock" ? `\xD7${r.restockQty} Restock` : `\xD7${n22(r.restockQty)} Restock${r.restockQty === 1 ? "" : "s"}`;
  const gemLine = `${gemHtml(r.gemPerRestock)}`;
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n22(ratio.gemsPerFlower)}${GEM_ICON}`;
  const shareLine = r.mode === "restock" && r.shareCount > 1 ? `<div class="rc-kv rc-kv-wide">${`<span class="rc-kv-label">Your share of 1 restock</span><span class="rc-kv-val">1/${r.shareCount} = ${flowerHtml(r.restock)}</span>`}</div>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(r.name)}</span><span class="rc-comp-name">${esc2(r.name)}</span><span class="rc-comp-nodes">${getIcon("Crop Plot")} ${n22(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv("Growth Time", esc2(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${kv("Yield / Plot", `${signed2(r.yieldPlot, n22)}${getIcon(r.name)}`)}
      ${kv("Yield / Harvest", `${signed2(r.yieldAll, n22)}${getIcon(r.name)}`)}
      ${kv("Market Price / Unit", flowerSigned(r.sell))}
      ${kv("Gross / Harvest", flowerSigned(r.grossCycle))}
      ${kv("Cost / Cycle", flowerHtml(r.costCycle))}
      ${kv("Shrine / Cycle", flowerHtml(r.shrineCycle))}
      ${kv("Restock / Cycle", flowerHtml(r.restockCycle))}
      ${kv("Net / Cycle", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed2(r.netCycle, fl)}${FLOWER_ICON}</span>`)}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv("Total Cycle", totalCycleHtml(r))}
      ${kv("Total Yield", `${signed2(r.totalYield, n22)}${getIcon(r.name)}`)}
      ${kv("Total Gross", flowerSigned(r.gross))}
      ${kv("Total Cost", flowerHtml(r.cost))}
      ${kv("Total Shrine Cost", flowerHtml(r.shrine))}
      ${kv("Total Restock Cost", flowerHtml(r.restock))}
      ${kv("Restock Quantity", qtyLabel)}
      ${kv("Cost / Restock", `${gemLine}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv("Gems Used", `${gemHtml(r.restockGems)} = ${flowerHtml(r.restock)}`, "rc-kv-wide")}
      ${shareLine}
      ${r.feeRate > 0 ? kv("Market Fee", flowerHtml(r.fee)) : ""}
      ${kv("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed2(r.net, fl)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml(r)}
  </article>`;
}
function computationBodyHtml() {
  const rows = computeAll();
  if (!rows.length) return `<div class="rc-empty">No crops selected.</div>`;
  return rows.map(computationCardHtml).join("");
}
function boostBodyHtml() {
  if (!state.selected.length) return `<div class="rc-empty">Select at least one crop to see the boosts that affect it.</div>`;
  const subjects = state.selected.map((n) => ({
    name: n,
    icon: getIcon(n),
    tier: (BASE_CROPS[n] || {}).tier
  }));
  const boosts = BOOSTS.filter((b) => (b.category || "crops") === "crops" && b.source !== "skill" && !b.hiddenFromOwnPanel);
  const appliesTo = (b, s) => {
    if (b.scope === "global") return true;
    if (b.scope === "tier") return b.target === s.tier;
    if (b.scope === "crop") return (b.target || "").toLowerCase() === s.name.toLowerCase();
    if (b.scope === "tierEffects") return b.tierEffects ? Object.keys(b.tierEffects).includes(s.tier) : false;
    return false;
  };
  const html = boostsBySubjectHtml({
    goldenCats: ["crops"],
    subjects,
    boosts,
    appliesTo,
    unit: "plots",
    allLabel: "Boost for All Selected Crops"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${state.selected.length > 1 ? "your selected crops" : esc2(state.selected[0])}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function nodesBodyHtml() {
  const crops = state.selected;
  const value = nodesDraft == null ? getPlotCount() : nodesDraft;
  const used = crops.length ? crops.map(esc2).join(", ") : "No crops selected";
  return `<div class="rc-pop-hint">Every crop uses the same Crop Plot count. Change it here, then press Save.</div>
  <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon("Crop Plot")}</span><span class="rc-node-text"><span class="rc-node-name">Crop Plot</span><span class="rc-node-used">Used by: ${used}</span></span><input type="number" min="0" step="1" inputmode="numeric" id="rcNodesInput" value="${value ? value : ""}" placeholder="0"></label>`;
}
function popupTitle() {
  if (popup === "skills") return "Crop Skills";
  if (popup === "boost") return "Crop Boosts";
  if (popup === "nodes") return "Crop Nodes";
  return "Computation";
}
function popupBodyHtml() {
  if (popup === "boost") return boostBodyHtml();
  if (popup === "nodes") return nodesBodyHtml();
  if (popup === "computation") return computationBodyHtml();
  return `<div class="rc-pop-hint">All crop skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed() {
  while (restoreFns.length) restoreFns.pop()();
}
var savedSkillCategory = null;
function setupBorrowed() {
  if (popup === "skills") {
    savedSkillCategory = skillCategory;
    setSkillCategory("crops");
    borrow("ascensionBar", "rcAscSlot");
    borrow("skillListWrap", "rcSkillSlot");
    borrow("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup === "boost") {
    borrow("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed() {
  releaseBorrowed();
  if (savedSkillCategory != null) {
    setSkillCategory(savedSkillCategory);
    savedSkillCategory = null;
    renderSkillPanel();
  }
}
function footerHtml() {
  if (popup === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup === "skills" || popup === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml() {
  return `<div class="rc-pop guro-frame${popup === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml()}</div>
    <div class="rc-pop-foot">${footerHtml()}</div>
  </div>`;
}
function renderOverlayBody() {
  if (!overlayEl) return;
  const body = overlayEl.querySelector("#rcPopBody");
  if (!body) return;
  if (popup === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty() {
  if (popup === "skills" || popup === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup === "nodes") return nodesDraft != null && Number(nodesDraft) !== (getPlotCount() || 0);
  return false;
}
function openPopup(kind) {
  if (popup) return;
  popup = kind;
  nodesDraft = null;
  overlayEl = document.createElement("div");
  overlayEl.className = "rc-overlay";
  overlayEl.innerHTML = overlayHtml();
  document.body.appendChild(overlayEl);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed();
}
function destroyPopup() {
  teardownBorrowed();
  if (overlayEl) overlayEl.remove();
  overlayEl = null;
  popup = null;
  nodesDraft = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup(force) {
  if (!popup) return;
  if (!force && isPopupDirty()) {
    showPrompt("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup();
        refreshResults();
      }
    }]);
    return;
  }
  const wasComputation = popup === "computation";
  destroyPopup();
  if (!wasComputation) refreshResults();
}
function showPrompt(message, buttons) {
  if (promptEl) promptEl.remove();
  promptEl = document.createElement("div");
  promptEl.className = "rc-overlay rc-overlay-top";
  promptEl.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc2(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc2(b.label)}</button>`).join("")}</div></div>`;
  promptEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl.remove();
    promptEl = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl);
  const first = promptEl.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor() {
  if (promptEl) promptEl.remove();
  promptEl = null;
}
function openCycleEditor(name) {
  if (promptEl) promptEl.remove();
  const current = state.cycles[name] > 0 ? state.cycles[name] : "";
  const fallback = defaultCycles(name);
  promptEl = document.createElement("div");
  promptEl.className = "rc-overlay rc-overlay-top";
  promptEl.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl.addEventListener("click", (e) => {
    if (e.target === promptEl) {
      closeCycleEditor();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit(name);
  });
  promptEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit(name);
    }
  });
  document.body.appendChild(promptEl);
  const input = promptEl.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit(name) {
  if (!promptEl) return;
  const input = promptEl.querySelector("[data-rc-cycle-input]");
  const btn = promptEl.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state.cycles[name] = Math.min(value, MAX_CUSTOM_CYCLES);
    else delete state.cycles[name];
    saveState();
    closeCycleEditor();
    refreshResults();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes() {
  const v = Math.max(0, Math.floor(Number(nodesDraft == null ? getPlotCount() : nodesDraft) || 0));
  setPlotCount(v);
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft = null;
  toast("\u2705 Crop plots saved");
  renderOverlayBody();
  refreshResults();
}
function toggleCrop(name, input) {
  const idx = state.selected.indexOf(name);
  if (idx >= 0) {
    state.selected.splice(idx, 1);
  } else {
    if (state.mode === "24h" && state.selected.length >= 1) {
      if (input) input.checked = false;
      showPrompt("Only one crop can be calculated in 24Hrs Mode. Uncheck the selected crop first, or switch to Per Restock Mode to calculate several crops.", [{
        label: "OK"
      }]);
      return;
    }
    state.selected.push(name);
  }
  saveState();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state.selected.includes(name));
  refreshResults();
}
function setMode(id) {
  if (id === state.mode) return;
  if (id === "24h" && state.selected.length > 1) {
    showPrompt("Only one crop can be calculated in 24Hrs Mode. Uncheck the other crops first, then switch.", [{
      label: "OK"
    }]);
    return;
  }
  state.mode = id;
  saveState();
  refreshResults();
}
function onClick(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen = !detailsOpen;
    refreshResults();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state.season);
    invalidateCostCache();
    saveState();
    const seasons = host.querySelector("#rcSeasons");
    const crops = host.querySelector("#rcCrops");
    if (seasons) seasons.innerHTML = seasonCardsHtml2();
    if (crops) crops.innerHTML = cropCellsHtml();
    refreshResults();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup(open.getAttribute("data-rc-open"));
}
function onChange(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcCrop != null) toggleCrop(t.dataset.rcCrop, t);
}
function onDocClick(e) {
  if (!overlayEl) return;
  if (promptEl && promptEl.contains(e.target)) return;
  if (e.target === overlayEl || e.target.closest("[data-rc-close]")) {
    closePopup(false);
    return;
  }
  if (!overlayEl.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup === "computation") {
    openCycleEditor(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup === "boost" && overlayEl.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody();
  }
}
function onDocInput(e) {
  if (e.target && e.target.id === "rcNodesInput") nodesDraft = e.target.value === "" ? 0 : Number(e.target.value);
}
function onKey(e) {
  if (e.key !== "Escape") return;
  if (promptEl) {
    promptEl.remove();
    promptEl = null;
    return;
  }
  if (popup) closePopup(false);
}
function onBoostsChanged() {
  if (!host) return;
  invalidateCostCache();
  if (popup === "boost") renderOverlayBody();
  refreshResults();
}
function onExternalChange() {
  if (!host) return;
  refreshResults();
}
function mountCropsCalculator(root, appApi) {
  host = root;
  api = appApi;
  loadBaseCropsIfNeeded();
  invalidateCostCache();
  state = loadState();
  setSeasonOverride(state.season);
  invalidateCostCache();
  detailsOpen = false;
  syncGemRatio();
  host.addEventListener("click", onClick);
  host.addEventListener("change", onChange);
  document.addEventListener("click", onDocClick);
  document.addEventListener("input", onDocInput);
  document.addEventListener("keydown", onKey);
  window.addEventListener("guroBoostsChanged", onBoostsChanged);
  window.addEventListener("guroGemPackChanged", onExternalChange);
  window.addEventListener("guroPricesUpdated", onExternalChange);
  listening = true;
  render();
}
function unmountCropsCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup) destroyPopup();
  if (promptEl) {
    promptEl.remove();
    promptEl = null;
  }
  if (host) {
    host.removeEventListener("click", onClick);
    host.removeEventListener("change", onChange);
    host.innerHTML = "";
  }
  if (listening) {
    document.removeEventListener("click", onDocClick);
    document.removeEventListener("input", onDocInput);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged);
    window.removeEventListener("guroGemPackChanged", onExternalChange);
    window.removeEventListener("guroPricesUpdated", onExternalChange);
    listening = false;
  }
  host = null;
  api = null;
}
function cropsCalculatorCanLeave() {
  if (!popup) return true;
  if (isPopupDirty()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup();
  return true;
}

// src/rescalc_fruits.js
var STORE_KEY2 = "guro_rc_fruits_v1";
var MAX_CUSTOM_CYCLES2 = 1e5;
var MODES2 = [{
  id: "restock",
  label: "Per Restock Mode",
  short: "Per Restock Mode"
}, {
  id: "24h",
  label: "24Hrs Mode",
  short: "24Hrs Mode"
}];
var host2 = null;
var api2 = null;
var state2 = null;
var popup2 = null;
var overlayEl2 = null;
var promptEl2 = null;
var restoreFns2 = [];
var nodesDraft2 = null;
var listening2 = false;
var detailsOpen2 = false;
function esc3(s) {
  return escapeHtml(String(s));
}
function loadState2() {
  const base = {
    mode: "restock",
    season: normalizeSeason(previewSeason),
    selected: [],
    cycles: {}
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY2) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "restock") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter((n) => BASE_FRUITS[n]);
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (BASE_FRUITS[k] && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES2);
      });
    }
  } catch (e) {
  }
  if (base.mode === "24h" && base.selected.length > 1) base.selected = base.selected.slice(0, 1);
  return base;
}
function saveState2() {
  try {
    localStorage.setItem(STORE_KEY2, JSON.stringify(state2));
  } catch (e) {
  }
}
function n23(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl2(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed3(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned2(n) {
  return `${signed3(n, fl2)}${FLOWER_ICON}`;
}
function flowerHtml2(n) {
  return `${fl2(n)}${FLOWER_ICON}`;
}
function gemHtml2(n) {
  return `${n23(n)}${GEM_ICON}`;
}
function fruitNames() {
  return Object.keys(BASE_FRUITS);
}
function visibleFruits() {
  const all = fruitNames();
  return all.filter((n) => getFruitSeasons(n).includes(state2.season));
}
function averageHarvests(d, boosted) {
  return boosted.minHarvestVal + (d.moonOnly ? 0 : 1);
}
function woodPriceFlower() {
  const market = farmPanelGetMarketPriceFlower("Wood");
  if (market > 0) return market;
  return coinsToFlower(getMaterialUnitCostCoins("Wood", "collect"));
}
function ratioInfo2() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function compute2(name, mode, share) {
  const d = BASE_FRUITS[name];
  const boosted = computeBoostedFruitStats(name, d.yieldPerHarvest || 1, d.timeSec, d.minHarvest || 1);
  const nodes = getFruitCount(name) || 0;
  const moon = !!d.moonOnly;
  const avgH = averageHarvests(d, boosted);
  const minH = boosted.minHarvestVal;
  const maxH = minH + (moon ? 0 : 2);
  const sell = farmPanelGetMarketPriceFlower(name) || 0;
  const woodPrice = woodPriceFlower();
  const feeRate = (feePercent || 0) / 100;
  const seedCost = coinsToFlower(getFruitSeedFertCoins(name));
  const axeCoins = boosted.noWoodCost ? 0 : (d.axeQty || 0) * ((RESOURCE_DATA.Wood || {}).toolCoinCost || 0);
  const axeCost = coinsToFlower(axeCoins);
  const woodQty = Math.max(0, (d.woodReturnQty || 0) - (boosted.woodReturnPenalty || 0) + (boosted.woodReturnAdd || 0));
  const shrine = getActiveShrineDailyCost(boosted.activeBoosts);
  const stockBase = BASE_STOCK_FRUITS[name] || 0;
  const stockQty = stockBase ? computeBoostedStock(stockBase, "seed", name) : 0;
  const gemPerRestock = moon ? 0 : getRestockGemCostIndividual("seed");
  const fullRestockFlower = gemsToFlower(gemPerRestock);
  const yieldPlot = boosted.yieldVal;
  const lifeSec = avgH * boosted.timeVal;
  const yieldTree = avgH * yieldPlot;
  const yieldAll = nodes * yieldTree;
  const fruitGrossTree = yieldTree * sell;
  const woodGrossTree = woodQty * woodPrice;
  const grossCycle = nodes * (fruitGrossTree + woodGrossTree);
  const costCycle = nodes * seedCost;
  const axeCycle = nodes * axeCost;
  const shrineCycle = shrine.total * lifeSec / 86400;
  const out = {
    name,
    nodes,
    moon,
    timeSec: boosted.timeVal,
    lifeSec,
    minH,
    maxH,
    avgH,
    yieldPlot,
    yieldTree,
    yieldAll,
    sell,
    woodQty,
    woodPrice,
    seedCost,
    axeCostTree: axeCost,
    grossCycle,
    costCycle,
    axeCycle,
    shrineCycle,
    feeRate,
    gemPerRestock,
    fullRestockFlower,
    stockQty,
    activeBoosts: boosted.activeBoosts,
    freeAxeBy: boosted.activeBoosts.filter((b) => b.noWood).map((b) => b.name),
    shareCount: share,
    mode
  };
  const customCycles = state2.cycles[name] > 0 ? state2.cycles[name] : 0;
  let cycles = 0;
  let trees = 0;
  let totalYield = 0;
  let shrineTotal = 0;
  let restockCost = 0;
  let restockQty = 0;
  let restockGems = 0;
  let totalTimeSec = 0;
  if (nodes > 0) {
    if (mode === "restock") {
      const sim = stockQty > 0 ? simulateStockCycles((pc) => {
        const s = computeBoostedFruitStats(name, d.yieldPerHarvest || 1, d.timeSec, d.minHarvest || 1, pc);
        return {
          yieldVal: avgH * s.yieldVal,
          timeVal: avgH * s.timeVal
        };
      }, nodes, stockQty) : {
        cycles: 0,
        totalUnits: 0,
        totalTimeSec: 0
      };
      cycles = sim.cycles * avgH;
      out.waves = sim.cycles;
      trees = stockQty;
      totalYield = sim.totalUnits;
      totalTimeSec = sim.totalTimeSec;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockQty = stockQty > 0 && !moon ? 1 : 0;
      restockCost = restockQty ? fullRestockFlower / Math.max(1, share) : 0;
      restockGems = restockQty ? gemPerRestock / Math.max(1, share) : 0;
    } else {
      cycles = customCycles > 0 ? customCycles : Math.round(86400 / boosted.timeVal);
      trees = nodes * cycles / avgH;
      totalYield = nodes * yieldPlot * cycles;
      totalTimeSec = customCycles > 0 ? cycles * boosted.timeVal : 86400;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      const det = stockBase ? computeRestockCost24hDetailedIndividual(stockBase, "seed", nodes, cycles, avgH, void 0, name) : null;
      restockQty = det ? Math.ceil(det.restocksPerDay - 1e-9) : 0;
      restockGems = restockQty * gemPerRestock;
      restockCost = gemsToFlower(restockGems);
    }
  }
  const woodTotalYield = trees * woodQty;
  const grossFruit = totalYield * sell;
  const grossWood = woodTotalYield * woodPrice;
  const gross = grossFruit + grossWood;
  const fee = gross * feeRate;
  const costTotal = trees * seedCost;
  const axeTotal = trees * axeCost;
  out.cycles = cycles;
  out.cyclesCustom = mode === "24h" && customCycles > 0;
  out.treeHarvests = trees * avgH;
  out.trees = trees;
  out.totalTimeSec = totalTimeSec;
  out.totalYield = totalYield;
  out.woodTotalYield = woodTotalYield;
  out.grossFruit = grossFruit;
  out.grossWood = grossWood;
  out.gross = gross;
  out.fee = fee;
  out.cost = costTotal;
  out.axe = axeTotal;
  out.shrine = shrineTotal;
  out.restock = restockCost;
  out.restockQty = restockQty;
  out.restockGems = restockGems;
  out.net = gross - fee - costTotal - axeTotal - shrineTotal - restockCost;
  const treeCycles = nodes > 0 && trees > 0 ? trees / nodes : 0;
  out.restockCycle = treeCycles > 0 ? restockCost / treeCycles : 0;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - axeCycle - shrineCycle - out.restockCycle;
  return out;
}
function defaultCycles2(name) {
  const d = BASE_FRUITS[name];
  if (!d) return 0;
  const boosted = computeBoostedFruitStats(name, d.yieldPerHarvest || 1, d.timeSec, d.minHarvest || 1);
  return boosted.timeVal > 0 ? Math.round(86400 / boosted.timeVal) : 0;
}
function syncGemRatio2() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function computeAll2() {
  syncGemRatio2();
  const share = restockShareCount(state2.season);
  return state2.selected.filter((n) => BASE_FRUITS[n]).map((n) => compute2(n, state2.mode, share));
}
function totalsOf2(rows) {
  const t = {
    gross: 0,
    fee: 0,
    cost: 0,
    axe: 0,
    shrine: 0,
    restock: 0,
    net: 0
  };
  rows.forEach((r) => {
    t.gross += r.gross;
    t.fee += r.fee;
    t.cost += r.cost;
    t.axe += r.axe;
    t.shrine += r.shrine;
    t.restock += r.restock;
    t.net += r.net;
  });
  return t;
}
function seasonCardsHtml3() {
  return SEASON_ORDER.map((s) => {
    const on = state2.season === s;
    const icon = SEASON_EMOJI[s];
    return `<button type="button" class="rc-season guro-frame${on ? " is-on" : ""}" data-rc-season="${s}" aria-pressed="${on ? "true" : "false"}">${icon}<span class="rc-season-name">${s}</span></button>`;
  }).join("");
}
function cropCellsHtml2() {
  return visibleFruits().map((n) => {
    const on = state2.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon(n)}</span><span class="rc-crop-name">${esc3(n)}</span><input type="checkbox" data-rc-crop="${esc3(n)}"${on ? " checked" : ""} aria-label="${esc3(n)}"></label>`;
  }).join("");
}
function tilesHtml2(rows) {
  if (!rows.length) return `<div class="rc-empty">No fruits selected yet. Tick a fruit above to include it in the calculation.</div>`;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${rows.map((r) => {
    const good = r.net >= 0;
    return `<div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-tile="${esc3(r.name)}"><span class="rc-tile-icon">${getIcon(r.name)}</span><span class="rc-tile-yield">${signed3(r.totalYield, n23)}</span><span class="rc-tile-net">${fl2(r.gross)}${FLOWER_ICON}</span></div>`;
  }).join("")}</div></div>`;
}
function valueBoxHtml2(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml2(rows) {
  const t = totalsOf2(rows);
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml2("Market Fee", flowerHtml2(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml2("Gross", flowerHtml2(t.gross))}
    ${valueBoxHtml2("Cost", flowerHtml2(t.cost))}
    ${valueBoxHtml2("Axe Cost", flowerHtml2(t.axe))}
    ${valueBoxHtml2("Shrine Cost", flowerHtml2(t.shrine))}
    ${valueBoxHtml2("Restock Cost", flowerHtml2(t.restock))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml2("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed3(t.net, fl2)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function modeNoteHtml2(rows) {
  const missing = rows.filter((r) => !(r.nodes > 0));
  const warn = missing.length ? `<div class="rc-note is-warn">${missing.map((r) => esc3(r.name)).join(", ")} ${missing.length === 1 ? "has" : "have"} 0 Fruit Patches, so ${missing.length === 1 ? "its result is" : "their results are"} 0. Open Nodes above and enter your fruit patches.</div>` : "";
  const moon = rows.some((r) => r.moon) ? `<div class="rc-note">Moon fruits are only sold on a real Full Moon day, so their restock cost is 0.</div>` : "";
  const text = state2.mode === "restock" ? `Per Restock Mode: 1 restock is shared by ${restockShareCount(state2.season)} seeds in ${state2.season} ${restockSeedIconsHtml(state2.season)}, moon seeds excluded, selected or not. Every seed grows 1 tree that is harvested an average number of times, then chopped for Wood.` : "24Hrs Mode: the fruit keeps restocking all day and pays for every restock alone. Trees are replanted as they die, using the average harvests per tree.";
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen2 ? "true" : "false"}">Details</button></div>${detailsOpen2 ? `<div class="rc-note">${text}</div>${moon}` : ""}${warn}`;
}
function pickerHtml2() {
  return `<section class="rc-block guro-frame" aria-label="Fruit Calculator">
    <div class="rc-block-title">Fruit Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml3()}</div>
    <div class="rc-crops" id="rcCrops">${cropCellsHtml2()}</div>
  </section>`;
}
function resultsHtml2() {
  const rows = computeAll2();
  return `<section class="rc-block guro-frame" aria-label="Fruit results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES2.map((m) => `<button type="button" class="rc-mode guro-frame${state2.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state2.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    ${modeNoteHtml2(rows)}
    <div id="rcResults">${tilesHtml2(rows)}${valuesHtml2(rows)}</div>
  </section>`;
}
function render2() {
  if (!host2) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host2.innerHTML = pickerHtml2() + resultsHtml2();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults2() {
  if (!host2) return;
  const picker = host2.querySelector("#rcCrops");
  if (!picker) {
    render2();
    return;
  }
  const blocks = host2.querySelectorAll(".rc-block");
  if (blocks[1]) {
    const tmp = document.createElement("div");
    tmp.innerHTML = resultsHtml2();
    blocks[1].replaceWith(tmp.firstElementChild);
  }
  if (popup2 === "computation") renderOverlayBody2();
}
function effectParts3(b, name) {
  const y = [];
  const t = [];
  const c = [];
  const h = [];
  const add = getEffectiveYieldAdd(b, void 0, name, {
    name,
    kind: "fruit"
  });
  if (add) y.push(`${add > 0 ? "+" : ""}${n23(add)} yield`);
  if (b.yieldAddAll) y.push(`+${n23(b.yieldAddAll)} yield`);
  if (b.yieldMult) y.push(`\xD7${b.yieldMult} yield`);
  if (b.yieldMultAll) y.push(`\xD7${b.yieldMultAll} yield`);
  if (b.harvestAdd) h.push(`+${n23(b.harvestAdd)} harvest`);
  if (b.noWood) h.push("free axe");
  if (b.woodReturnPenalty) h.push(`-${n23(b.woodReturnPenalty)} wood`);
  if (b.woodReturnAdd) h.push(`+${n23(b.woodReturnAdd)} wood`);
  if (b.timeMult) t.push(`\xD7${b.timeMult} time`);
  if (b.timeMultAll) t.push(`\xD7${b.timeMultAll} time`);
  if (b.freeCost) c.push("free seeds");
  if (b.coinCostMult) c.push(`\xD7${b.coinCostMult} cost`);
  if (b.coinCostMultAll) c.push(`\xD7${b.coinCostMultAll} cost`);
  return {
    yield: y,
    harvest: h,
    time: t,
    cost: c
  };
}
function appliedBoostHtml2(row) {
  const groups = {
    yield: [],
    harvest: [],
    time: [],
    cost: []
  };
  const list = row.activeBoosts.slice();
  const artist = BOOSTS.find((b) => b.id === "artist_discount");
  if (artist && isBoostActive(artist.id) && !list.includes(artist)) list.push(artist);
  list.forEach((b) => {
    const p = effectParts3(b, row.name);
    ["yield", "harvest", "time", "cost"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconSkillFallback(b.name)}<span class="rc-boost-name">${esc3(b.name)}</span><span class="rc-boost-eff">${esc3(p[k].join(", "))}</span></div>`);
    });
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Harvest and Wood Boost", groups.harvest) + section("Time Boost", groups.time) + section("Cost Boost", groups.cost);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv2(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function totalCycleHtml2(r) {
  const val = "\xD7" + n23(r.cycles);
  if (r.mode !== "24h") return val;
  return `<span class="rc-cycle-val"><span>${val}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc3(r.name)}">Edit</button></span>`;
}
function computationCardHtml2(r) {
  const ratio = ratioInfo2();
  const modeLabel = r.mode === "restock" ? "Per Restock Mode" : "24Hrs Mode";
  const qtyLabel = r.mode === "restock" ? `\xD7${r.restockQty} Restock` : `\xD7${n23(r.restockQty)} Restock${r.restockQty === 1 ? "" : "s"}`;
  const gemLine = `${gemHtml2(r.gemPerRestock)}`;
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n23(ratio.gemsPerFlower)}${GEM_ICON}`;
  const shareLine = r.mode === "restock" && !r.moon && r.shareCount > 1 ? `<div class="rc-kv rc-kv-wide"><span class="rc-kv-label">Your share of 1 restock</span><span class="rc-kv-val">1/${r.shareCount} = ${flowerHtml2(r.restock)}</span></div>` : "";
  const rangeLabel = r.minH === r.maxH ? `${n23(r.avgH)} (fixed)` : `${n23(r.avgH)} (${n23(r.minH)} to ${n23(r.maxH)})`;
  const freeAxe = r.freeAxeBy.length > 0;
  const axeTree = freeAxe ? `Free<span class="rc-kv-sub">${esc3(r.freeAxeBy.join(", "))}</span>` : flowerHtml2(r.axeCostTree);
  const wavesRow = r.mode === "restock" ? kv2("Planting Waves", n23(r.waves || 0)) : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(r.name)}</span><span class="rc-comp-name">${esc3(r.name)}</span><span class="rc-comp-nodes">${getIcon("Fruit Patch")} ${n23(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-comp-sub">Each Harvest (all ${n23(r.nodes)} patches)</div>
    <div class="rc-kv-grid">
      ${kv2("Growth Time / Harvest", esc3(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${kv2("Yield / Patch", `${signed3(r.yieldPlot, n23)}${getIcon(r.name)}`)}
      ${kv2("Yield / Harvest", `${signed3(r.nodes * r.yieldPlot, n23)}${getIcon(r.name)}`)}
      ${kv2("Market Price / Unit", flowerSigned2(r.sell))}
      ${kv2("Gross / Harvest", flowerSigned2(r.nodes * r.yieldPlot * r.sell))}
    </div>
    <div class="rc-comp-sub">One Tree, Whole Life</div>
    <div class="rc-kv-grid">
      ${kv2("Average Harvests / Tree", rangeLabel, "rc-kv-wide")}
      ${kv2("Tree Lifespan", esc3(formatDuration(r.lifeSec)), "rc-kv-wide")}
      ${kv2("Yield / Tree", `${signed3(r.yieldTree, n23)}${getIcon(r.name)}`)}
      ${kv2("Gross / Tree", flowerSigned2(r.yieldTree * r.sell))}
      ${kv2("Wood / Tree", `${signed3(r.woodQty, n23)}${getIcon("Wood")}`)}
      ${kv2("Wood Price / Unit", flowerSigned2(r.woodPrice))}
      ${kv2("Seed Cost / Tree", flowerHtml2(r.seedCost))}
      ${kv2("Axe Cost / Tree", axeTree)}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">Tree Cycle (${n23(r.nodes)} trees, planting until chopped)</div>
    <div class="rc-kv-grid">
      ${kv2("Yield / Tree Cycle", `${signed3(r.yieldAll, n23)}${getIcon(r.name)}`)}
      ${kv2("Gross / Tree Cycle", flowerSigned2(r.grossCycle))}
      ${kv2("Seed Cost / Cycle", flowerHtml2(r.costCycle))}
      ${kv2("Axe Cost / Cycle", flowerHtml2(r.axeCycle))}
      ${kv2("Shrine / Cycle", flowerHtml2(r.shrineCycle))}
      ${kv2("Restock / Cycle", flowerHtml2(r.restockCycle))}
      ${kv2("Net / Cycle", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed3(r.netCycle, fl2)}${FLOWER_ICON}</span>`, "rc-kv-wide")}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv2("Tree Lifetimes Used", n23(r.trees))}
      ${wavesRow}
      ${kv2("Harvest Rounds", totalCycleHtml2(r))}
      ${kv2("Total Harvests (all trees)", n23(r.treeHarvests))}
      ${kv2("Total Yield", `${signed3(r.totalYield, n23)}${getIcon(r.name)}`)}
      ${kv2("Total Wood", `${signed3(r.woodTotalYield, n23)}${getIcon("Wood")}`)}
      ${kv2("Fruit Gross", flowerSigned2(r.grossFruit))}
      ${kv2("Wood Gross", flowerSigned2(r.grossWood))}
      ${kv2("Total Gross", flowerSigned2(r.gross))}
      ${kv2("Total Seed Cost", flowerHtml2(r.cost))}
      ${kv2("Total Axe Cost", flowerHtml2(r.axe))}
      ${kv2("Total Shrine Cost", flowerHtml2(r.shrine))}
      ${kv2("Total Restock Cost", flowerHtml2(r.restock))}
      ${kv2("Restock Quantity", qtyLabel)}
      ${kv2("Cost / Restock", `${gemLine}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv2("Gems Used", `${gemHtml2(r.restockGems)} = ${flowerHtml2(r.restock)}`, "rc-kv-wide")}
      ${shareLine}
      ${r.feeRate > 0 ? kv2("Market Fee", flowerHtml2(r.fee)) : ""}
      ${kv2("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed3(r.net, fl2)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml2(r)}
  </article>`;
}
function computationBodyHtml2() {
  const rows = computeAll2();
  if (!rows.length) return `<div class="rc-empty">No fruits selected.</div>`;
  return rows.map(computationCardHtml2).join("");
}
function boostBodyHtml2() {
  if (!state2.selected.length) return `<div class="rc-empty">Select at least one fruit to see the boosts that affect it.</div>`;
  const subjects = state2.selected.map((n) => ({
    name: n,
    icon: getIcon(n)
  }));
  const boosts = BOOSTS.filter((b) => b.category === "fruits" && b.source !== "skill" && !b.hiddenFromOwnPanel);
  const appliesTo = (b, s) => {
    if (b.scope === "global") return true;
    if (b.scope === "fruit") return (b.target || "").toLowerCase() === s.name.toLowerCase();
    if (b.scope === "fruitList") return Array.isArray(b.fruits) && b.fruits.some((f) => f.toLowerCase() === s.name.toLowerCase());
    return false;
  };
  const html = boostsBySubjectHtml({
    goldenCats: ["fruits"],
    subjects,
    boosts,
    appliesTo,
    unit: "patches",
    allLabel: "Boost for All Selected Fruits"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${state2.selected.length > 1 ? "your selected fruits" : esc3(state2.selected[0])}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function nodesBodyHtml2() {
  if (!state2.selected.length) return `<div class="rc-empty">Select at least one fruit to set its Fruit Patches.</div>`;
  const rows = state2.selected.map((n) => {
    const value = nodesDraft2 && nodesDraft2[n] != null ? nodesDraft2[n] : getFruitCount(n);
    return `<label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon(n)}</span><span class="rc-node-text"><span class="rc-node-name">${esc3(n)}</span><span class="rc-node-used">Fruit Patches planted with ${esc3(n)}</span></span><input type="number" min="0" step="1" inputmode="numeric" data-rc-node="${esc3(n)}" value="${value ? value : ""}" placeholder="0"></label>`;
  }).join("");
  return `<div class="rc-pop-hint">Enter how many Fruit Patches grow each selected fruit, then press Save.</div>${rows}`;
}
function popupTitle2() {
  if (popup2 === "skills") return "Fruit Skills";
  if (popup2 === "boost") return "Fruit Boosts";
  if (popup2 === "nodes") return "Fruit Nodes";
  return "Computation";
}
function popupBodyHtml2() {
  if (popup2 === "boost") return boostBodyHtml2();
  if (popup2 === "nodes") return nodesBodyHtml2();
  if (popup2 === "computation") return computationBodyHtml2();
  return `<div class="rc-pop-hint">All fruit patch skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow2(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns2.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed2() {
  while (restoreFns2.length) restoreFns2.pop()();
}
var savedSkillCategory2 = null;
function setupBorrowed2() {
  if (popup2 === "skills") {
    savedSkillCategory2 = skillCategory;
    setSkillCategory("fruitpatch");
    borrow2("ascensionBar", "rcAscSlot");
    borrow2("skillListWrap", "rcSkillSlot");
    borrow2("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup2 === "boost") {
    borrow2("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed2() {
  releaseBorrowed2();
  if (savedSkillCategory2 != null) {
    setSkillCategory(savedSkillCategory2);
    savedSkillCategory2 = null;
    renderSkillPanel();
  }
}
function footerHtml2() {
  if (popup2 === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup2 === "skills" || popup2 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml2() {
  return `<div class="rc-pop guro-frame${popup2 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle2()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle2()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml2()}</div>
    <div class="rc-pop-foot">${footerHtml2()}</div>
  </div>`;
}
function renderOverlayBody2() {
  if (!overlayEl2) return;
  const body = overlayEl2.querySelector("#rcPopBody");
  if (!body) return;
  if (popup2 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml2();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty2() {
  if (popup2 === "skills" || popup2 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup2 === "nodes") return !!nodesDraft2 && Object.keys(nodesDraft2).some((n) => Number(nodesDraft2[n]) !== (getFruitCount(n) || 0));
  return false;
}
function openPopup2(kind) {
  if (popup2) return;
  popup2 = kind;
  nodesDraft2 = null;
  overlayEl2 = document.createElement("div");
  overlayEl2.className = "rc-overlay";
  overlayEl2.innerHTML = overlayHtml2();
  document.body.appendChild(overlayEl2);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl2.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed2();
}
function destroyPopup2() {
  teardownBorrowed2();
  if (overlayEl2) overlayEl2.remove();
  overlayEl2 = null;
  popup2 = null;
  nodesDraft2 = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup2(force) {
  if (!popup2) return;
  if (!force && isPopupDirty2()) {
    showPrompt2("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup2();
        refreshResults2();
      }
    }]);
    return;
  }
  const wasComputation = popup2 === "computation";
  destroyPopup2();
  if (!wasComputation) refreshResults2();
}
function showPrompt2(message, buttons) {
  if (promptEl2) promptEl2.remove();
  promptEl2 = document.createElement("div");
  promptEl2.className = "rc-overlay rc-overlay-top";
  promptEl2.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc3(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc3(b.label)}</button>`).join("")}</div></div>`;
  promptEl2.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl2.remove();
    promptEl2 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl2);
  const first = promptEl2.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor2() {
  if (promptEl2) promptEl2.remove();
  promptEl2 = null;
}
function openCycleEditor2(name) {
  if (promptEl2) promptEl2.remove();
  const current = state2.cycles[name] > 0 ? state2.cycles[name] : "";
  const fallback = defaultCycles2(name);
  promptEl2 = document.createElement("div");
  promptEl2.className = "rc-overlay rc-overlay-top";
  promptEl2.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES2}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl2.addEventListener("click", (e) => {
    if (e.target === promptEl2) {
      closeCycleEditor2();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit2(name);
  });
  promptEl2.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit2(name);
    }
  });
  document.body.appendChild(promptEl2);
  const input = promptEl2.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit2(name) {
  if (!promptEl2) return;
  const input = promptEl2.querySelector("[data-rc-cycle-input]");
  const btn = promptEl2.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state2.cycles[name] = Math.min(value, MAX_CUSTOM_CYCLES2);
    else delete state2.cycles[name];
    saveState2();
    closeCycleEditor2();
    refreshResults2();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes2() {
  const draft = nodesDraft2 || {};
  Object.keys(draft).forEach((n) => {
    setFruitCount(n, Math.max(0, Math.floor(Number(draft[n]) || 0)));
  });
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft2 = null;
  toast("\u2705 Fruit patches saved");
  renderOverlayBody2();
  refreshResults2();
}
function toggleCrop2(name, input) {
  const idx = state2.selected.indexOf(name);
  if (idx >= 0) {
    state2.selected.splice(idx, 1);
  } else {
    if (state2.mode === "24h" && state2.selected.length >= 1) {
      if (input) input.checked = false;
      showPrompt2("Only one fruit can be calculated in 24Hrs Mode. Uncheck the selected fruit first, or switch to Per Restock Mode to calculate several fruits.", [{
        label: "OK"
      }]);
      return;
    }
    state2.selected.push(name);
  }
  saveState2();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state2.selected.includes(name));
  refreshResults2();
}
function setMode2(id) {
  if (id === state2.mode) return;
  if (id === "24h" && state2.selected.length > 1) {
    showPrompt2("Only one fruit can be calculated in 24Hrs Mode. Uncheck the other fruits first, then switch.", [{
      label: "OK"
    }]);
    return;
  }
  state2.mode = id;
  saveState2();
  refreshResults2();
}
function onClick2(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen2 = !detailsOpen2;
    refreshResults2();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state2.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state2.season);
    invalidateCostCache();
    saveState2();
    const seasons = host2.querySelector("#rcSeasons");
    const crops = host2.querySelector("#rcCrops");
    if (seasons) seasons.innerHTML = seasonCardsHtml3();
    if (crops) crops.innerHTML = cropCellsHtml2();
    refreshResults2();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode2(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup2(open.getAttribute("data-rc-open"));
}
function onChange2(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcCrop != null) toggleCrop2(t.dataset.rcCrop, t);
}
function onDocClick2(e) {
  if (!overlayEl2) return;
  if (promptEl2 && promptEl2.contains(e.target)) return;
  if (e.target === overlayEl2 || e.target.closest("[data-rc-close]")) {
    closePopup2(false);
    return;
  }
  if (!overlayEl2.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes2();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup2 === "computation") {
    openCycleEditor2(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup2 === "boost" && overlayEl2.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody2();
  }
}
function onDocInput2(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcNode != null) {
    nodesDraft2 = nodesDraft2 || {};
    nodesDraft2[t.dataset.rcNode] = t.value === "" ? 0 : Number(t.value);
  }
}
function onKey2(e) {
  if (e.key !== "Escape") return;
  if (promptEl2) {
    promptEl2.remove();
    promptEl2 = null;
    return;
  }
  if (popup2) closePopup2(false);
}
function onBoostsChanged2() {
  if (!host2) return;
  invalidateCostCache();
  if (popup2 === "boost") renderOverlayBody2();
  refreshResults2();
}
function onExternalChange2() {
  if (!host2) return;
  refreshResults2();
}
function mountFruitsCalculator(root, appApi) {
  host2 = root;
  api2 = appApi;
  invalidateCostCache();
  state2 = loadState2();
  setSeasonOverride(state2.season);
  invalidateCostCache();
  detailsOpen2 = false;
  syncGemRatio2();
  host2.addEventListener("click", onClick2);
  host2.addEventListener("change", onChange2);
  document.addEventListener("click", onDocClick2);
  document.addEventListener("input", onDocInput2);
  document.addEventListener("keydown", onKey2);
  window.addEventListener("guroBoostsChanged", onBoostsChanged2);
  window.addEventListener("guroGemPackChanged", onExternalChange2);
  window.addEventListener("guroPricesUpdated", onExternalChange2);
  listening2 = true;
  render2();
}
function unmountFruitsCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup2) destroyPopup2();
  if (promptEl2) {
    promptEl2.remove();
    promptEl2 = null;
  }
  if (host2) {
    host2.removeEventListener("click", onClick2);
    host2.removeEventListener("change", onChange2);
    host2.innerHTML = "";
  }
  if (listening2) {
    document.removeEventListener("click", onDocClick2);
    document.removeEventListener("input", onDocInput2);
    document.removeEventListener("keydown", onKey2);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged2);
    window.removeEventListener("guroGemPackChanged", onExternalChange2);
    window.removeEventListener("guroPricesUpdated", onExternalChange2);
    listening2 = false;
  }
  host2 = null;
  api2 = null;
}
function fruitsCalculatorCanLeave() {
  if (!popup2) return true;
  if (isPopupDirty2()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup2();
  return true;
}

// src/rescalc_greenhouse.js
var STORE_KEY3 = "guro_rc_greenhouse_v1";
var MAX_CUSTOM_CYCLES3 = 1e5;
var MODES3 = [{
  id: "restock",
  label: "Per Restock Mode",
  short: "Per Restock Mode"
}, {
  id: "24h",
  label: "24Hrs Mode",
  short: "24Hrs Mode"
}];
var host3 = null;
var api3 = null;
var state3 = null;
var popup3 = null;
var overlayEl3 = null;
var promptEl3 = null;
var restoreFns3 = [];
var nodesDraft3 = null;
var listening3 = false;
var detailsOpen3 = false;
function esc4(s) {
  return escapeHtml(String(s));
}
function loadState3() {
  const base = {
    mode: "restock",
    season: normalizeSeason(previewSeason),
    selected: [],
    cycles: {}
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY3) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "restock") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter((n) => BASE_GREENHOUSE[n]);
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (BASE_GREENHOUSE[k] && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES3);
      });
    }
  } catch (e) {
  }
  if (base.mode === "24h" && base.selected.length > 1) base.selected = base.selected.slice(0, 1);
  return base;
}
function saveState3() {
  try {
    localStorage.setItem(STORE_KEY3, JSON.stringify(state3));
  } catch (e) {
  }
}
function n24(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl3(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed4(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned3(n) {
  return `${signed4(n, fl3)}${FLOWER_ICON}`;
}
function flowerHtml3(n) {
  return `${fl3(n)}${FLOWER_ICON}`;
}
function gemHtml3(n) {
  return `${n24(n)}${GEM_ICON}`;
}
function plantNames() {
  return Object.keys(BASE_GREENHOUSE);
}
function visiblePlants() {
  return plantNames();
}
function oilUnitFlower() {
  return coinsToFlower(getItemCostByName("Oil"));
}
function oilIconHtml() {
  return getIcon("Oil");
}
function ratioInfo3() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function compute3(name, mode, share) {
  const d = BASE_GREENHOUSE[name];
  const boosted = computeBoostedGreenhouseStats(name, d.baseYield || 1, d.timeSec);
  const nodes = getGreenhouseCount(name) || 0;
  const sell = farmPanelGetMarketPriceFlower(name) || 0;
  const feeRate = (feePercent || 0) / 100;
  const seedCost = coinsToFlower(getGreenhouseSeedCoins(name));
  const oilPerPlant = Math.max(0, ((d.oilQty || 0) * (boosted.oilQtyMult || 1) - (boosted.oilFlatReduce || 0)) * (boosted.oilPostMult || 1));
  const oilUnit = oilUnitFlower();
  const shrine = getActiveShrineDailyCost(boosted.activeBoosts);
  const stockBase = BASE_STOCK_GREENHOUSE[name] || 0;
  const stockQty = stockBase ? computeBoostedStock(stockBase, "seed", name) : 0;
  const gemPerRestock = getRestockGemCostIndividual("seed");
  const fullRestockFlower = gemsToFlower(gemPerRestock);
  const yieldPlot = boosted.yieldVal;
  const yieldAll = nodes * yieldPlot;
  const grossCycle = yieldAll * sell;
  const costCycle = nodes * seedCost;
  const oilQtyCycle = nodes * oilPerPlant;
  const oilCycle = oilQtyCycle * oilUnit;
  const shrineCycle = shrine.total * boosted.timeVal / 86400;
  const out = {
    name,
    nodes,
    timeSec: boosted.timeVal,
    yieldPlot,
    yieldAll,
    sell,
    seedCost,
    oilPerPlant,
    oilUnit,
    grossCycle,
    costCycle,
    oilQtyCycle,
    oilCycle,
    shrineCycle,
    feeRate,
    gemPerRestock,
    fullRestockFlower,
    stockQty,
    activeBoosts: boosted.activeBoosts,
    shareCount: share,
    mode
  };
  const customCycles = state3.cycles[name] > 0 ? state3.cycles[name] : 0;
  let cycles = 0;
  let plants = 0;
  let totalYield = 0;
  let shrineTotal = 0;
  let restockCost = 0;
  let restockQty = 0;
  let restockGems = 0;
  let totalTimeSec = 0;
  if (nodes > 0) {
    if (mode === "restock") {
      const sim = stockQty > 0 ? simulateStockCycles((pc) => computeBoostedGreenhouseStats(name, d.baseYield || 1, d.timeSec, pc), nodes, stockQty) : {
        cycles: 0,
        totalUnits: 0,
        totalTimeSec: 0
      };
      cycles = sim.cycles;
      plants = stockQty;
      totalYield = sim.totalUnits;
      totalTimeSec = sim.totalTimeSec;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockQty = stockQty > 0 ? 1 : 0;
      restockCost = restockQty ? fullRestockFlower / Math.max(1, share) : 0;
      restockGems = restockQty ? gemPerRestock / Math.max(1, share) : 0;
    } else {
      cycles = customCycles > 0 ? customCycles : Math.round(86400 / boosted.timeVal);
      plants = nodes * cycles;
      totalYield = yieldAll * cycles;
      totalTimeSec = customCycles > 0 ? cycles * boosted.timeVal : 86400;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      const det = stockBase ? computeRestockCost24hDetailedIndividual(stockBase, "seed", nodes, cycles, 1, void 0, name) : null;
      restockQty = det ? Math.ceil(det.restocksPerDay - 1e-9) : 0;
      restockGems = restockQty * gemPerRestock;
      restockCost = gemsToFlower(restockGems);
    }
  }
  const gross = totalYield * sell;
  const fee = gross * feeRate;
  const costTotal = plants * seedCost;
  const oilQtyTotal = plants * oilPerPlant;
  const oilTotal = oilQtyTotal * oilUnit;
  out.cycles = cycles;
  out.cyclesCustom = mode === "24h" && customCycles > 0;
  out.plants = plants;
  out.totalTimeSec = totalTimeSec;
  out.totalYield = totalYield;
  out.gross = gross;
  out.fee = fee;
  out.cost = costTotal;
  out.oilQty = oilQtyTotal;
  out.oil = oilTotal;
  out.shrine = shrineTotal;
  out.restock = restockCost;
  out.restockQty = restockQty;
  out.restockGems = restockGems;
  out.net = gross - fee - costTotal - oilTotal - shrineTotal - restockCost;
  out.restockCycle = cycles > 0 ? restockCost / cycles : 0;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - oilCycle - shrineCycle - out.restockCycle;
  return out;
}
function defaultCycles3(name) {
  const d = BASE_GREENHOUSE[name];
  if (!d) return 0;
  const boosted = computeBoostedGreenhouseStats(name, d.baseYield || 1, d.timeSec);
  return boosted.timeVal > 0 ? Math.round(86400 / boosted.timeVal) : 0;
}
function syncGemRatio3() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function computeAll3() {
  syncGemRatio3();
  const share = restockShareCount(state3.season);
  return state3.selected.filter((n) => BASE_GREENHOUSE[n]).map((n) => compute3(n, state3.mode, share));
}
function totalsOf3(rows) {
  const t = {
    gross: 0,
    fee: 0,
    cost: 0,
    oilQty: 0,
    oil: 0,
    shrine: 0,
    restock: 0,
    net: 0
  };
  rows.forEach((r) => {
    t.gross += r.gross;
    t.fee += r.fee;
    t.cost += r.cost;
    t.oilQty += r.oilQty;
    t.oil += r.oil;
    t.shrine += r.shrine;
    t.restock += r.restock;
    t.net += r.net;
  });
  return t;
}
function seasonCardsHtml4() {
  return SEASON_ORDER.map((s) => {
    const on = state3.season === s;
    const icon = SEASON_EMOJI[s];
    return `<button type="button" class="rc-season guro-frame${on ? " is-on" : ""}" data-rc-season="${s}" aria-pressed="${on ? "true" : "false"}">${icon}<span class="rc-season-name">${s}</span></button>`;
  }).join("");
}
function cropCellsHtml3() {
  return visiblePlants().map((n) => {
    const on = state3.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon(n)}</span><span class="rc-crop-name">${esc4(n)}</span><input type="checkbox" data-rc-crop="${esc4(n)}"${on ? " checked" : ""} aria-label="${esc4(n)}"></label>`;
  }).join("");
}
function tilesHtml3(rows) {
  if (!rows.length) return `<div class="rc-empty">No greenhouse plants selected yet. Tick a plant above to include it in the calculation.</div>`;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${rows.map((r) => {
    const good = r.net >= 0;
    return `<div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-tile="${esc4(r.name)}"><span class="rc-tile-icon">${getIcon(r.name)}</span><span class="rc-tile-yield">${signed4(r.totalYield, n24)}</span><span class="rc-tile-net">${fl3(r.gross)}${FLOWER_ICON}</span></div>`;
  }).join("")}</div></div>`;
}
function valueBoxHtml3(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function oilValueHtml(qty, flower) {
  return `${n24(qty)}${oilIconHtml()}(${fl3(flower)}${FLOWER_ICON})`;
}
function valuesHtml3(rows) {
  const t = totalsOf3(rows);
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml3("Market Fee", flowerHtml3(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml3("Gross", flowerHtml3(t.gross))}
    ${valueBoxHtml3("Cost", flowerHtml3(t.cost))}
    ${valueBoxHtml3("Oil Cost", oilValueHtml(t.oilQty, t.oil))}
    ${valueBoxHtml3("Shrine Cost", flowerHtml3(t.shrine))}
    ${valueBoxHtml3("Restock Cost", flowerHtml3(t.restock))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml3("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed4(t.net, fl3)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function modeNoteHtml3(rows) {
  const missing = rows.filter((r) => !(r.nodes > 0));
  const warn = missing.length ? `<div class="rc-note is-warn">${missing.map((r) => esc4(r.name)).join(", ")} ${missing.length === 1 ? "has" : "have"} 0 Greenhouse Plots, so ${missing.length === 1 ? "its result is" : "their results are"} 0. Open Nodes above and enter your greenhouse plots.</div>` : "";
  const text = state3.mode === "restock" ? `Per Restock Mode: 1 restock is shared by ${restockShareCount(state3.season)} seeds in ${state3.season} ${restockSeedIconsHtml(state3.season)}, moon seeds excluded, selected or not. Every planted seed also uses oil.` : "24Hrs Mode: the plant keeps restocking all day and pays for every restock alone. Every planted seed also uses oil.";
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen3 ? "true" : "false"}">Details</button></div>${detailsOpen3 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function pickerHtml3() {
  return `<section class="rc-block guro-frame" aria-label="Greenhouse Calculator">
    <div class="rc-block-title">Greenhouse Calculator</div>
    <div class="rc-crops" id="rcCrops">${cropCellsHtml3()}</div>
  </section>`;
}
function resultsHtml3() {
  const rows = computeAll3();
  return `<section class="rc-block guro-frame" aria-label="Greenhouse results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES3.map((m) => `<button type="button" class="rc-mode guro-frame${state3.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state3.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    ${modeNoteHtml3(rows)}
    <div id="rcResults">${tilesHtml3(rows)}${valuesHtml3(rows)}</div>
  </section>`;
}
function render3() {
  if (!host3) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host3.innerHTML = pickerHtml3() + resultsHtml3();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults3() {
  if (!host3) return;
  const picker = host3.querySelector("#rcCrops");
  if (!picker) {
    render3();
    return;
  }
  const blocks = host3.querySelectorAll(".rc-block");
  if (blocks[1]) {
    const tmp = document.createElement("div");
    tmp.innerHTML = resultsHtml3();
    blocks[1].replaceWith(tmp.firstElementChild);
  }
  if (popup3 === "computation") renderOverlayBody3();
}
function effectParts4(b, name) {
  const y = [];
  const t = [];
  const c = [];
  const add = b.yieldAdd;
  if (add) y.push(`${add > 0 ? "+" : ""}${n24(add)} yield`);
  if (b.yieldMult) y.push(`\xD7${b.yieldMult} yield`);
  if (b.timeMult) t.push(`\xD7${b.timeMult} time`);
  if (b.freeCost) c.push("free seeds");
  if (b.seedQtyMult) c.push(`\xD7${b.seedQtyMult} seeds`);
  if (b.oilQtyMult) c.push(`\xD7${b.oilQtyMult} oil`);
  if (b.oilFlatReduce) c.push(`-${n24(b.oilFlatReduce)} oil`);
  if (b.oilPostMult) c.push(`\xD7${b.oilPostMult} oil`);
  if (b.coinCostMult) c.push(`\xD7${b.coinCostMult} cost`);
  if (b.coinCostMultAll) c.push(`\xD7${b.coinCostMultAll} cost`);
  return {
    yield: y,
    time: t,
    cost: c
  };
}
function appliedBoostHtml3(row) {
  const groups = {
    yield: [],
    time: [],
    cost: []
  };
  const list = row.activeBoosts.slice();
  const artist = BOOSTS.find((b) => b.id === "artist_discount");
  if (artist && isBoostActive(artist.id) && !list.includes(artist)) list.push(artist);
  list.forEach((b) => {
    const p = effectParts4(b, row.name);
    ["yield", "time", "cost"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconSkillFallback(b.name)}<span class="rc-boost-name">${esc4(b.name)}</span><span class="rc-boost-eff">${esc4(p[k].join(", "))}</span></div>`);
    });
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Time Boost", groups.time) + section("Cost and Oil Boost", groups.cost);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function toolCostConfigHtml() {
  const fig = computeResourceFigures("Oil");
  if (!fig || !fig.breakdown) return "";
  const matsCost = fig.breakdown.reduce((sum, m) => sum + m.lineCost, 0);
  const coins = Math.max(0, fig.totalToolCost - matsCost);
  const free = fig.totalToolCost <= 0 && fig.breakdown.every((m) => m.unitCost === 0);
  const rows = free ? `<div class="rc-boost-none">Free tool</div>` : fig.breakdown.map((m) => {
    const btn = (mode, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${m.mode === mode ? " active" : ""}" data-rc-mat="${esc4(m.name)}" data-rc-mode="${mode}">${label}</button>`;
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n24(m.qty)}</span>${getIcon(m.name)}</span><span class="es-toolcfg-tog">${btn("collect", "Collect")}${btn("buy", "Buy")}</span></div>`;
  }).join("");
  const coinRow = !free && coins > 0 ? `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n24(coins)}</span>${COIN_ICON}</span></div>` : "";
  return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div>
    <div class="rc-tool-cfg"><div class="rc-tool-name">${getIcon("Oil Drill")}<span>Oil Drill</span></div>${coinRow}${rows}</div></div>`;
}
function kv3(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function totalCycleHtml3(r) {
  const val = n24(r.cycles);
  if (r.mode !== "24h") return val;
  return `<span class="rc-cycle-val"><span>${val}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc4(r.name)}">Edit</button></span>`;
}
function computationCardHtml3(r) {
  const ratio = ratioInfo3();
  const modeLabel = r.mode === "restock" ? "Per Restock Mode" : "24Hrs Mode";
  const qtyLabel = r.mode === "restock" ? `\xD7${r.restockQty} Restock` : `\xD7${n24(r.restockQty)} Restock${r.restockQty === 1 ? "" : "s"}`;
  const gemLine = `${gemHtml3(r.gemPerRestock)}`;
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n24(ratio.gemsPerFlower)}${GEM_ICON}`;
  const shareLine = r.mode === "restock" && r.shareCount > 1 ? `<div class="rc-kv rc-kv-wide"><span class="rc-kv-label">Your share of 1 restock</span><span class="rc-kv-val">1/${r.shareCount} = ${flowerHtml3(r.restock)}</span></div>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(r.name)}</span><span class="rc-comp-name">${esc4(r.name)}</span><span class="rc-comp-nodes">${getIcon("Greenhouse")} ${n24(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv3("Growth Time", esc4(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${kv3("Yield / Plot", `${signed4(r.yieldPlot, n24)}${getIcon(r.name)}`)}
      ${kv3("Yield / Harvest", `${signed4(r.yieldAll, n24)}${getIcon(r.name)}`)}
      ${kv3("Market Price / Unit", flowerSigned3(r.sell))}
      ${kv3("Gross / Harvest", flowerSigned3(r.grossCycle))}
      ${kv3("Seed Cost / Cycle", flowerHtml3(r.costCycle))}
      ${kv3("Oil / Plot", `${n24(r.oilPerPlant)}${oilIconHtml()}`)}
      ${kv3("Oil Cost / Cycle", oilValueHtml(r.oilQtyCycle, r.oilCycle))}
      ${kv3("Oil Price / Unit", flowerHtml3(r.oilUnit))}
      ${kv3("Shrine / Cycle", flowerHtml3(r.shrineCycle))}
      ${kv3("Restock / Cycle", flowerHtml3(r.restockCycle))}
      ${kv3("Net / Cycle", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed4(r.netCycle, fl3)}${FLOWER_ICON}</span>`)}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv3("Total Cycle", totalCycleHtml3(r))}
      ${kv3("Seeds Planted", n24(r.plants))}
      ${kv3("Total Yield", `${signed4(r.totalYield, n24)}${getIcon(r.name)}`)}
      ${kv3("Total Gross", flowerSigned3(r.gross))}
      ${kv3("Total Seed Cost", flowerHtml3(r.cost))}
      ${kv3("Total Oil Cost", oilValueHtml(r.oilQty, r.oil), "rc-kv-wide")}
      ${kv3("Total Shrine Cost", flowerHtml3(r.shrine))}
      ${kv3("Total Restock Cost", flowerHtml3(r.restock))}
      ${kv3("Restock Quantity", qtyLabel)}
      ${kv3("Cost / Restock", `${gemLine}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv3("Gems Used", `${gemHtml3(r.restockGems)} = ${flowerHtml3(r.restock)}`, "rc-kv-wide")}
      ${shareLine}
      ${r.feeRate > 0 ? kv3("Market Fee", flowerHtml3(r.fee)) : ""}
      ${kv3("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed4(r.net, fl3)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml3(r)}
    ${toolCostConfigHtml()}
  </article>`;
}
function computationBodyHtml3() {
  const rows = computeAll3();
  if (!rows.length) return `<div class="rc-empty">No plants selected.</div>`;
  return rows.map(computationCardHtml3).join("");
}
function boostBodyHtml3() {
  if (!state3.selected.length) return `<div class="rc-empty">Select at least one plant to see the boosts that affect it.</div>`;
  const subjects = state3.selected.map((n) => ({
    name: n,
    icon: getIcon(n)
  }));
  const grapeOnly = /* @__PURE__ */ new Set(["time_warp_totem", "super_totem", "bountiful_harvest"]);
  const boosts = BOOSTS.filter((b) => b.source !== "skill" && !b.hiddenFromOwnPanel && (b.category === "greenhouse" || b.category === "crops" || b.category === "fruits" && GRAPE_FRUIT_GLOBAL_BOOSTS.has(b.id)));
  const appliesTo = (b, s) => {
    const lower = s.name.toLowerCase();
    if (b.category === "greenhouse") {
      if (b.scope === "global") return true;
      if (b.scope === "greenhouse") return (b.target || "").toLowerCase() === lower;
      return false;
    }
    if (b.category === "fruits") return s.name === "Grape" && GRAPE_FRUIT_GLOBAL_BOOSTS.has(b.id);
    if (b.category === "crops" && b.scope === "global" && !b.composterFertilizer) {
      if (s.name === "Grape") return grapeOnly.has(b.id);
      return !CROPS_GLOBAL_EXCLUDED_FROM_GREENHOUSE.has(b.id) && (b.id !== "hoot" || lower === "rice");
    }
    return false;
  };
  const html = boostsBySubjectHtml({
    goldenCats: ["greenhouse"],
    subjects,
    boosts,
    appliesTo,
    unit: "plots",
    allLabel: "Boost for All Selected Plants"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${state3.selected.length > 1 ? "your selected plants" : esc4(state3.selected[0])}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function nodesBodyHtml3() {
  if (!state3.selected.length) return `<div class="rc-empty">Select at least one plant to set its Greenhouse Plots.</div>`;
  const rows = state3.selected.map((n) => {
    const value = nodesDraft3 && nodesDraft3[n] != null ? nodesDraft3[n] : getGreenhouseCount(n);
    return `<label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon(n)}</span><span class="rc-node-text"><span class="rc-node-name">${esc4(n)}</span><span class="rc-node-used">Greenhouse Plots planted with ${esc4(n)}</span></span><input type="number" min="0" step="1" inputmode="numeric" data-rc-node="${esc4(n)}" value="${value ? value : ""}" placeholder="0"></label>`;
  }).join("");
  return `<div class="rc-pop-hint">Enter how many Greenhouse Plots grow each selected plant, then press Save.</div>${rows}`;
}
function popupTitle3() {
  if (popup3 === "skills") return "Greenhouse Skills";
  if (popup3 === "boost") return "Greenhouse Boosts";
  if (popup3 === "nodes") return "Greenhouse Nodes";
  return "Computation";
}
function popupBodyHtml3() {
  if (popup3 === "boost") return boostBodyHtml3();
  if (popup3 === "nodes") return nodesBodyHtml3();
  if (popup3 === "computation") return computationBodyHtml3();
  return `<div class="rc-pop-hint">All greenhouse skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow3(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns3.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed3() {
  while (restoreFns3.length) restoreFns3.pop()();
}
var savedSkillCategory3 = null;
function setupBorrowed3() {
  if (popup3 === "skills") {
    savedSkillCategory3 = skillCategory;
    setSkillCategory("greenhouse");
    borrow3("ascensionBar", "rcAscSlot");
    borrow3("skillListWrap", "rcSkillSlot");
    borrow3("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup3 === "boost") {
    borrow3("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed3() {
  releaseBorrowed3();
  if (savedSkillCategory3 != null) {
    setSkillCategory(savedSkillCategory3);
    savedSkillCategory3 = null;
    renderSkillPanel();
  }
}
function footerHtml3() {
  if (popup3 === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup3 === "skills" || popup3 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml3() {
  return `<div class="rc-pop guro-frame${popup3 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle3()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle3()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml3()}</div>
    <div class="rc-pop-foot">${footerHtml3()}</div>
  </div>`;
}
function renderOverlayBody3() {
  if (!overlayEl3) return;
  const body = overlayEl3.querySelector("#rcPopBody");
  if (!body) return;
  if (popup3 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml3();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty3() {
  if (popup3 === "skills" || popup3 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup3 === "nodes") return !!nodesDraft3 && Object.keys(nodesDraft3).some((n) => Number(nodesDraft3[n]) !== (getGreenhouseCount(n) || 0));
  return false;
}
function openPopup3(kind) {
  if (popup3) return;
  popup3 = kind;
  nodesDraft3 = null;
  overlayEl3 = document.createElement("div");
  overlayEl3.className = "rc-overlay";
  overlayEl3.innerHTML = overlayHtml3();
  document.body.appendChild(overlayEl3);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl3.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed3();
}
function destroyPopup3() {
  teardownBorrowed3();
  if (overlayEl3) overlayEl3.remove();
  overlayEl3 = null;
  popup3 = null;
  nodesDraft3 = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup3(force) {
  if (!popup3) return;
  if (!force && isPopupDirty3()) {
    showPrompt3("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup3();
        refreshResults3();
      }
    }]);
    return;
  }
  const wasComputation = popup3 === "computation";
  destroyPopup3();
  if (!wasComputation) refreshResults3();
}
function showPrompt3(message, buttons) {
  if (promptEl3) promptEl3.remove();
  promptEl3 = document.createElement("div");
  promptEl3.className = "rc-overlay rc-overlay-top";
  promptEl3.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc4(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc4(b.label)}</button>`).join("")}</div></div>`;
  promptEl3.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl3.remove();
    promptEl3 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl3);
  const first = promptEl3.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor3() {
  if (promptEl3) promptEl3.remove();
  promptEl3 = null;
}
function openCycleEditor3(name) {
  if (promptEl3) promptEl3.remove();
  const current = state3.cycles[name] > 0 ? state3.cycles[name] : "";
  const fallback = defaultCycles3(name);
  promptEl3 = document.createElement("div");
  promptEl3.className = "rc-overlay rc-overlay-top";
  promptEl3.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES3}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl3.addEventListener("click", (e) => {
    if (e.target === promptEl3) {
      closeCycleEditor3();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit3(name);
  });
  promptEl3.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit3(name);
    }
  });
  document.body.appendChild(promptEl3);
  const input = promptEl3.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit3(name) {
  if (!promptEl3) return;
  const input = promptEl3.querySelector("[data-rc-cycle-input]");
  const btn = promptEl3.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state3.cycles[name] = Math.min(value, MAX_CUSTOM_CYCLES3);
    else delete state3.cycles[name];
    saveState3();
    closeCycleEditor3();
    refreshResults3();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes3() {
  const draft = nodesDraft3 || {};
  Object.keys(draft).forEach((n) => {
    setGreenhouseCount(n, Math.max(0, Math.floor(Number(draft[n]) || 0)));
  });
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft3 = null;
  toast("\u2705 Greenhouse plots saved");
  renderOverlayBody3();
  refreshResults3();
}
function toggleCrop3(name, input) {
  const idx = state3.selected.indexOf(name);
  if (idx >= 0) {
    state3.selected.splice(idx, 1);
  } else {
    if (state3.mode === "24h" && state3.selected.length >= 1) {
      if (input) input.checked = false;
      showPrompt3("Only one plant can be calculated in 24Hrs Mode. Uncheck the selected plant first, or switch to Per Restock Mode to calculate several plants.", [{
        label: "OK"
      }]);
      return;
    }
    state3.selected.push(name);
  }
  saveState3();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state3.selected.includes(name));
  refreshResults3();
}
function setMode3(id) {
  if (id === state3.mode) return;
  if (id === "24h" && state3.selected.length > 1) {
    showPrompt3("Only one plant can be calculated in 24Hrs Mode. Uncheck the other plants first, then switch.", [{
      label: "OK"
    }]);
    return;
  }
  state3.mode = id;
  saveState3();
  refreshResults3();
}
function onClick3(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen3 = !detailsOpen3;
    refreshResults3();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state3.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state3.season);
    invalidateCostCache();
    saveState3();
    const seasons = host3.querySelector("#rcSeasons");
    const crops = host3.querySelector("#rcCrops");
    if (seasons) seasons.innerHTML = seasonCardsHtml4();
    if (crops) crops.innerHTML = cropCellsHtml3();
    refreshResults3();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode3(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup3(open.getAttribute("data-rc-open"));
}
function onChange3(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcCrop != null) toggleCrop3(t.dataset.rcCrop, t);
}
function onDocClick3(e) {
  if (!overlayEl3) return;
  if (promptEl3 && promptEl3.contains(e.target)) return;
  if (e.target === overlayEl3 || e.target.closest("[data-rc-close]")) {
    closePopup3(false);
    return;
  }
  if (!overlayEl3.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes3();
    return;
  }
  const matBtn = e.target.closest("[data-rc-mat]");
  if (matBtn && popup3 === "computation") {
    setMaterialMode("Oil", matBtn.getAttribute("data-rc-mat"), matBtn.getAttribute("data-rc-mode"));
    invalidateCostCache();
    renderOverlayBody3();
    refreshResults3();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup3 === "computation") {
    openCycleEditor3(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup3 === "boost" && overlayEl3.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody3();
  }
}
function onDocInput3(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcNode != null) {
    nodesDraft3 = nodesDraft3 || {};
    nodesDraft3[t.dataset.rcNode] = t.value === "" ? 0 : Number(t.value);
  }
}
function onKey3(e) {
  if (e.key !== "Escape") return;
  if (promptEl3) {
    promptEl3.remove();
    promptEl3 = null;
    return;
  }
  if (popup3) closePopup3(false);
}
function onBoostsChanged3() {
  if (!host3) return;
  invalidateCostCache();
  if (popup3 === "boost") renderOverlayBody3();
  refreshResults3();
}
function onExternalChange3() {
  if (!host3) return;
  refreshResults3();
}
function mountGreenhouseCalculator(root, appApi) {
  host3 = root;
  api3 = appApi;
  invalidateCostCache();
  state3 = loadState3();
  setSeasonOverride(state3.season);
  invalidateCostCache();
  detailsOpen3 = false;
  syncGemRatio3();
  host3.addEventListener("click", onClick3);
  host3.addEventListener("change", onChange3);
  document.addEventListener("click", onDocClick3);
  document.addEventListener("input", onDocInput3);
  document.addEventListener("keydown", onKey3);
  window.addEventListener("guroBoostsChanged", onBoostsChanged3);
  window.addEventListener("guroGemPackChanged", onExternalChange3);
  window.addEventListener("guroPricesUpdated", onExternalChange3);
  listening3 = true;
  render3();
}
function unmountGreenhouseCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup3) destroyPopup3();
  if (promptEl3) {
    promptEl3.remove();
    promptEl3 = null;
  }
  if (host3) {
    host3.removeEventListener("click", onClick3);
    host3.removeEventListener("change", onChange3);
    host3.innerHTML = "";
  }
  if (listening3) {
    document.removeEventListener("click", onDocClick3);
    document.removeEventListener("input", onDocInput3);
    document.removeEventListener("keydown", onKey3);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged3);
    window.removeEventListener("guroGemPackChanged", onExternalChange3);
    window.removeEventListener("guroPricesUpdated", onExternalChange3);
    listening3 = false;
  }
  host3 = null;
  api3 = null;
}
function greenhouseCalculatorCanLeave() {
  if (!popup3) return true;
  if (isPopupDirty3()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup3();
  return true;
}

// src/rescalc_resources.js
var STORE_KEY4 = "guro_rc_resources_v1";
var AUTO_COLLECT_MIN_PROFIT = 0.2;
var MAX_CUSTOM_CYCLES4 = 1e5;
var MODES4 = [{
  id: "restock",
  label: "Per Restock Mode",
  short: "Per Restock Mode"
}, {
  id: "24h",
  label: "24Hrs Mode",
  short: "24Hrs Mode"
}];
var host4 = null;
var api4 = null;
var state4 = null;
var popup4 = null;
var overlayEl4 = null;
var promptEl4 = null;
var restoreFns4 = [];
var nodesDraft4 = null;
var listening4 = false;
var detailsOpen4 = false;
var skillTab = "mining";
function esc5(s) {
  return escapeHtml(String(s));
}
function resourceNames() {
  return Object.keys(RESOURCE_DATA);
}
function isResource(n) {
  return !!RESOURCE_DATA[n];
}
function resTool(n) {
  return (RESOURCE_DATA[n] || {}).tool;
}
function figOf(n) {
  return computeResourceFigures(n);
}
function nodeCountOf(n) {
  return getNodeCount(n) || 0;
}
function iconNameOf(n) {
  return n;
}
function loadState4() {
  const base = {
    mode: "restock",
    season: normalizeSeason(previewSeason),
    selected: [],
    cycles: {}
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY4) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "restock") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter(isResource);
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (isResource(k) && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES4);
      });
    }
  } catch (e) {
  }
  return base;
}
function saveState4() {
  try {
    localStorage.setItem(STORE_KEY4, JSON.stringify(state4));
  } catch (e) {
  }
}
function n25(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl4(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed5(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned4(n) {
  return `${signed5(n, fl4)}${FLOWER_ICON}`;
}
function flowerHtml4(n) {
  return `${fl4(n)}${FLOWER_ICON}`;
}
function gemHtml4(n) {
  return `${n25(n)}${GEM_ICON}`;
}
function ratioInfo4() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function toolBoosts(tool) {
  return BOOSTS.filter((b) => b.category === "tools" && b.scope === "tool" && b.target === tool && isBoostActive(b.id));
}
function compute4(name, mode, share) {
  const fig = figOf(name);
  const nodes = nodeCountOf(name);
  const sell = farmPanelGetMarketPriceFlower(name) || 0;
  const feeRate = (feePercent || 0) / 100;
  const tool = fig.tool;
  const regrowSources = getInstantRegrowSources(name);
  const regrowChance = getInstantRegrowChance(name);
  const avgHarvests = 1 / (1 - regrowChance);
  const toolUse = (fig.toolUsageTotal || 0) * avgHarvests;
  const baseYieldCycle = nodes > 0 ? fig.totalYieldPerCycle || 0 : 0;
  const yieldCycle = baseYieldCycle * avgHarvests;
  const toolUnit = coinsToFlower(fig.totalToolCost || 0);
  const shrine = getActiveShrineDailyCost(fig.activeBoosts);
  const stockBase = BASE_STOCK_TOOLS[tool] || 0;
  const stockQty = stockBase ? computeBoostedStock(stockBase, "tool", tool) : 0;
  const gemPerRestock = getRestockGemCostIndividual("tool");
  const fullRestockFlower = gemsToFlower(gemPerRestock);
  const matsCoins = fig.breakdown.reduce((sum, m) => sum + m.lineCost, 0);
  const tierCounts = isTieredResource(name) ? getNodeTierCounts(name) : null;
  const tiers = tierCounts ? RESOURCE_NODE_TIERS[name].map((t) => {
    const perNode = fig.perTierYield && fig.perTierYield[t.key] != null ? fig.perTierYield[t.key] : fig.yieldPer;
    const nodeYield = t.mult * perNode + t.yieldAdd;
    const count = parseFloat(tierCounts[t.key]) || 0;
    return {
      key: t.key,
      label: t.label,
      icon: t.displayLabel || t.label,
      bonus: t.yieldAdd,
      count,
      nodeYield,
      total: count * nodeYield * avgHarvests
    };
  }) : null;
  const yieldNode = tiers ? tiers[0].nodeYield : fig.yieldPer;
  const grossCycle = yieldCycle * sell;
  const costCycle = toolUnit * toolUse;
  const shrineCycle = shrine.total * fig.timeSec / 86400;
  const out = {
    name,
    tool,
    nodes,
    timeSec: fig.timeSec,
    yieldNode,
    regrowChance,
    regrowSources,
    avgHarvests,
    extraNodesCycle: nodes * (avgHarvests - 1),
    extraYieldCycle: yieldCycle - baseYieldCycle,
    tiers,
    toolUse,
    yieldCycle,
    sell,
    toolUnit,
    grossCycle,
    costCycle,
    shrineCycle,
    feeRate,
    gemPerRestock,
    fullRestockFlower,
    stockQty,
    breakdown: fig.breakdown,
    toolCoins: Math.max(0, (fig.totalToolCost || 0) - matsCoins),
    freeTool: (fig.totalToolCost || 0) <= 0 && toolUse <= 0,
    activeBoosts: fig.activeBoosts.concat(toolBoosts(tool)),
    shareCount: share,
    mode
  };
  const customCycles = state4.cycles[name] > 0 ? state4.cycles[name] : 0;
  let cycles = 0;
  let toolUses = 0;
  let totalTimeSec = 0;
  let restockQty = 0;
  let restockGems = 0;
  let restockCost = 0;
  let shrineTotal = 0;
  if (nodes > 0 && yieldCycle > 0) {
    if (mode === "restock") {
      if (toolUse > 0) {
        toolUses = stockQty;
        cycles = stockQty / toolUse;
        restockQty = stockQty > 0 ? 1 : 0;
      } else {
        cycles = 1;
      }
      totalTimeSec = cycles * fig.timeSec;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockGems = restockQty ? gemPerRestock / Math.max(1, share) : 0;
      restockCost = restockQty ? fullRestockFlower / Math.max(1, share) : 0;
    } else {
      cycles = customCycles > 0 ? customCycles : Math.round(86400 / fig.timeSec);
      toolUses = toolUse * cycles;
      totalTimeSec = customCycles > 0 ? cycles * fig.timeSec : 86400;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockQty = stockQty > 0 && toolUses > 0 ? Math.ceil(toolUses / stockQty - 1e-9) : 0;
      restockGems = restockQty * gemPerRestock / Math.max(1, share);
      restockCost = gemsToFlower(restockGems);
    }
  }
  const totalYield = yieldCycle * cycles;
  const gross = totalYield * sell;
  const fee = gross * feeRate;
  const costTotal = toolUnit * toolUses;
  out.cycles = cycles;
  out.cyclesCustom = mode === "24h" && customCycles > 0;
  out.extraNodes = out.extraNodesCycle * cycles;
  out.extraYield = out.extraYieldCycle * cycles;
  out.toolUses = toolUses;
  out.totalTimeSec = totalTimeSec;
  out.totalYield = totalYield;
  out.gross = gross;
  out.fee = fee;
  out.cost = costTotal;
  out.shrine = shrineTotal;
  out.restock = restockCost;
  out.restockQty = restockQty;
  out.restockGems = restockGems;
  out.net = gross - fee - costTotal - shrineTotal - restockCost;
  out.restockCycle = cycles > 0 ? restockCost / cycles : 0;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - shrineCycle - out.restockCycle;
  return out;
}
function syncGemRatio4() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function autoModeFor(material) {
  const sell = farmPanelGetMarketPriceFlower(material) || 0;
  if (!(sell > 0)) return null;
  const cost = coinsToFlower(getItemCostByName(material));
  if (!isFinite(cost)) return null;
  if (cost <= 0) return "collect";
  const net = sell * (1 - (feePercent || 0) / 100);
  return (net - cost) / cost >= AUTO_COLLECT_MIN_PROFIT ? "collect" : "buy";
}
function refreshAutoModes() {
  const map = {};
  setAutoMaterialModes(map);
  invalidateCostCache();
  resourceNames().forEach((res) => {
    RESOURCE_DATA[res].materials.forEach((m) => {
      if (!isResource(m.name) || hasManualMaterialMode(res, m.name)) return;
      const mode = autoModeFor(m.name);
      if (!mode) return;
      map[res + ":" + m.name] = mode;
      invalidateCostCache();
    });
  });
}
function computeAll4() {
  syncGemRatio4();
  refreshAutoModes();
  const share = toolRestockShareCount();
  return state4.selected.filter(isResource).map((n) => compute4(n, state4.mode, share));
}
function totalsOf4(rows) {
  const t = {
    gross: 0,
    fee: 0,
    cost: 0,
    shrine: 0,
    restock: 0,
    net: 0
  };
  rows.forEach((r) => {
    t.gross += r.gross;
    t.fee += r.fee;
    t.cost += r.cost;
    t.shrine += r.shrine;
    t.restock += r.restock;
    t.net += r.net;
  });
  return t;
}
function cropCellsHtml4() {
  return resourceNames().map((n) => {
    const on = state4.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon(iconNameOf(n))}</span><span class="rc-crop-name">${esc5(n)}</span><input type="checkbox" data-rc-crop="${esc5(n)}"${on ? " checked" : ""} aria-label="${esc5(n)}"></label>`;
  }).join("");
}
function consumedByOthers(rows) {
  const used = {};
  rows.forEach((r) => {
    if (!(r.toolUses > 0)) return;
    r.breakdown.forEach((m) => {
      if (m.mode !== "collect" || !(m.qty > 0) || !isResource(m.name)) return;
      used[m.name] = (used[m.name] || 0) + m.qty * r.toolUses;
    });
  });
  return used;
}
function tilesHtml4(rows) {
  if (!rows.length) return `<div class="rc-empty">No resources selected yet. Tick a resource above to include it in the calculation.</div>`;
  const consumed = consumedByOthers(rows);
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${rows.map((r) => {
    const good = r.net >= 0;
    const used = consumed[r.name] || 0;
    const usedHtml = used > 0 ? `<span class="rc-tile-used">-${n25(used)}${getIcon(iconNameOf(r.name))}</span>` : "";
    return `<div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}${used > 0 ? " has-used" : ""}" data-rc-tile="${esc5(r.name)}"><span class="rc-tile-icon">${getIcon(iconNameOf(r.name))}</span><span class="rc-tile-yield">${signed5(r.totalYield - used, n25)}</span>${usedHtml}<span class="rc-tile-net">${fl4(r.gross)}${FLOWER_ICON}</span></div>`;
  }).join("")}</div></div>`;
}
function valueBoxHtml4(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml4(rows) {
  const t = totalsOf4(rows);
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml4("Market Fee", flowerHtml4(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml4("Gross", flowerHtml4(t.gross))}
    ${valueBoxHtml4("Tool Cost", flowerHtml4(t.cost))}
    ${valueBoxHtml4("Shrine Cost", flowerHtml4(t.shrine))}
    ${valueBoxHtml4("Restock Cost", flowerHtml4(t.restock))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml4("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed5(t.net, fl4)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function modeNoteHtml4(rows) {
  const total = state4.selected.reduce((s, n) => s + nodeCountOf(n), 0);
  const warn = state4.selected.length && total <= 0 ? `<div class="rc-note is-warn">The selected resources have 0 nodes, so every result is 0. Open Nodes above and enter your nodes.</div>` : "";
  const text = state4.mode === "restock" ? `Per Restock Mode: the tool stock is used up and 1 restock is shared by all ${toolRestockShareCount()} tools ${toolRestockIconsHtml()}, selected or not.` : `24Hrs Mode: the nodes are harvested all day and every restock needed is shared by all ${toolRestockShareCount()} tools ${toolRestockIconsHtml()}, selected or not.`;
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen4 ? "true" : "false"}">Details</button></div>${detailsOpen4 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function pickerHtml4() {
  return `<section class="rc-block guro-frame" aria-label="Mining Calculator">
    <div class="rc-block-title">Mining Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml(state4.season)}</div>
    <div class="rc-crops" id="rcCrops">${cropCellsHtml4()}</div>
  </section>`;
}
function resultsHtml4() {
  const rows = computeAll4();
  return `<section class="rc-block guro-frame" aria-label="Resources results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES4.map((m) => `<button type="button" class="rc-mode guro-frame${state4.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state4.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    ${modeNoteHtml4(rows)}
    <div id="rcResults">${tilesHtml4(rows)}${valuesHtml4(rows)}</div>
  </section>`;
}
function render4() {
  if (!host4) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host4.innerHTML = pickerHtml4() + resultsHtml4();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults4() {
  if (!host4) return;
  const picker = host4.querySelector("#rcCrops");
  if (!picker) {
    render4();
    return;
  }
  const blocks = host4.querySelectorAll(".rc-block");
  if (blocks[1]) {
    const tmp = document.createElement("div");
    tmp.innerHTML = resultsHtml4();
    blocks[1].replaceWith(tmp.firstElementChild);
  }
  if (popup4 === "computation") renderOverlayBody4();
}
function effectParts5(b, name) {
  const y = [];
  const t = [];
  const c = [];
  const add = b.resourceEffects ? b.resourceEffects[name] || 0 : b.yieldAdd || 0;
  if (add) y.push(`${add > 0 ? "+" : ""}${n25(add)} yield`);
  if (b.yieldMult) y.push(`\xD7${b.yieldMult} yield`);
  if (b.timeMult) t.push(`\xD7${b.timeMult} time`);
  if (b.toolCostMult) c.push(`\xD7${b.toolCostMult} tool cost`);
  if (b.coinCostMult) c.push(`\xD7${b.coinCostMult} tool cost`);
  if (b.noTool) c.push("free tool");
  if (b.materialSwap) c.push(`${b.materialSwap.from} \u2192 ${b.materialSwap.to}`);
  if (b.stockAdd) c.push(`+${n25(b.stockAdd)} stock`);
  return {
    yield: y,
    time: t,
    cost: c
  };
}
function appliedBoostHtml4(row) {
  const groups = {
    yield: [],
    time: [],
    cost: [],
    regrow: []
  };
  const list = row.activeBoosts.slice();
  const artist = BOOSTS.find((b) => b.id === "artist_discount");
  if (artist && isBoostActive(artist.id) && !list.includes(artist)) list.push(artist);
  list.forEach((b) => {
    const p = effectParts5(b, row.name);
    ["yield", "time", "cost"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc5(b.name)}</span><span class="rc-boost-eff">${esc5(p[k].join(", "))}</span></div>`);
    });
  });
  row.regrowSources.forEach((src) => {
    groups.regrow.push(`<div class="rc-boost-row">${getBoostIconAnyFallback(src.name)}<span class="rc-boost-name">${esc5(src.name)}</span><span class="rc-boost-eff">${n25(src.chance * 100)}% instant regrow</span></div>`);
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Time Boost", groups.time) + section("Tool Boost", groups.cost) + section("Instant Regrow", groups.regrow);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv4(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function matRowHtml(name, qty, price, badge) {
  return `<div class="rc-mat-row"><span class="rc-mat-main">${getIcon(name)}<span class="rc-mat-name">${esc5(name)}</span><span class="rc-mat-qty">\xD7${n25(qty)}</span><span class="rc-mat-val">(${flowerHtml4(qty * price)})</span></span><span class="rc-badge">${badge}</span></div>`;
}
function nodeTiersHtml(r) {
  if (!r.tiers) return "";
  const rows = r.tiers.map((t) => `<div class="rc-tier-row"><span class="rc-tier-name">${getIcon(t.icon)}<span>${esc5(t.label)}</span>${t.bonus ? `<span class="rc-tier-bonus">+${n25(t.bonus)}</span>` : ""}</span><span class="rc-tier-nums"><span class="rc-tier-count">\xD7${n25(t.count)}</span><span class="rc-tier-yield">${signed5(t.total, n25)}${getIcon(r.name)}</span></span></div>`).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Nodes Tier</div>${rows}</div>`;
}
function toolCostConfigHtml2(r) {
  if (r.freeTool) return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div><div class="rc-boost-none">Free tool</div></div>`;
  const btn = (m, mode, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${m.mode === mode ? " active" : ""}" data-rc-res="${esc5(r.name)}" data-rc-mat="${esc5(m.name)}" data-rc-mode="${mode}">${label}</button>`;
  const rows = r.breakdown.map((m) => {
    const tog = m.name.toLowerCase() === "oil" ? `<span class="es-toolcfg-free">Always Collect</span>` : `<span class="es-toolcfg-tog">${btn(m, "collect", "Collect")}${btn(m, "buy", "Buy")}</span>`;
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n25(m.qty)}</span>${getIcon(m.name)}</span>${tog}</div>`;
  }).join("");
  const coinRow = r.toolCoins > 0 ? `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n25(r.toolCoins)}</span>${COIN_ICON}</span></div>` : "";
  return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div>
    <div class="rc-tool-cfg"><div class="rc-tool-name">${getIcon(r.tool)}<span>${esc5(r.tool)}</span></div>${coinRow}${rows}</div></div>`;
}
function materialsHtml(r) {
  const modeBadge = r.mode === "restock" ? "Per Restock" : "24hr";
  const mats = r.breakdown.filter((m) => m.qty > 0);
  const matRows = !mats.length || r.toolUse <= 0 ? `<div class="rc-boost-none">No material used</div>` : mats.map((m) => {
    const p = coinsToFlower(m.unitCost || 0);
    return matRowHtml(m.name, m.qty * r.toolUse, p, "1 cycle") + matRowHtml(m.name, m.qty * r.toolUses, p, modeBadge);
  }).join("");
  const yieldRows = matRowHtml(r.name, r.yieldCycle, r.sell, "1 cycle") + matRowHtml(r.name, r.totalYield, r.sell, modeBadge);
  return `<div class="rc-mat-section rc-group"><div class="rc-boost-label">Material Used</div>${matRows}</div>
    <div class="rc-mat-section rc-group"><div class="rc-boost-label">${esc5(r.name)} Yield</div>${yieldRows}</div>`;
}
function totalCycleHtml4(r) {
  if (r.mode !== "24h") return n25(r.cycles);
  return `<span class="rc-cycle-val"><span>${n25(r.cycles)}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc5(r.name)}">Edit</button></span>`;
}
function computationCardHtml4(r) {
  const ratio = ratioInfo4();
  const modeLabel = r.mode === "restock" ? "Per Restock Mode" : "24Hrs Mode";
  const qtyLabel = r.mode === "restock" ? `\xD7${r.restockQty} Restock` : `\xD7${n25(r.restockQty)} Restock${r.restockQty === 1 ? "" : "s"}`;
  const gemLine = `${gemHtml4(r.gemPerRestock)}`;
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n25(ratio.gemsPerFlower)}${GEM_ICON}`;
  const shareLine = r.shareCount > 1 ? `<div class="rc-kv rc-kv-wide"><span class="rc-kv-label">Your share of ${r.mode === "restock" ? "1 restock" : "each restock"}</span><span class="rc-kv-val">1/${r.shareCount} = ${flowerHtml4(r.restock)}</span></div>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(iconNameOf(r.name))}</span><span class="rc-comp-name">${esc5(r.name)}</span><span class="rc-comp-nodes">${getIcon(iconNameOf(r.name))} ${n25(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv4("Yield / Node", `${signed5(r.yieldNode, n25)}${getIcon(r.name)}`, "rc-kv-wide")}
      ${kv4("Recovery Time", esc5(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${r.regrowChance > 0 ? kv4("Instant Regrow Chance", `${n25(r.regrowChance * 100)}%`) : ""}
      ${r.regrowChance > 0 ? kv4("Avg Harvests / Node", `\xD7${n25(r.avgHarvests)}`) : ""}
      ${r.regrowChance > 0 ? kv4("Extra Nodes / Cycle", `${signed5(r.extraNodesCycle, n25)}${getIcon(iconNameOf(r.name))}`) : ""}
      ${r.regrowChance > 0 ? kv4("Extra Yield / Cycle", `${signed5(r.extraYieldCycle, n25)}${getIcon(r.name)}`) : ""}
      ${kv4("Tools / Cycle", `${n25(r.toolUse)}${getIcon(r.tool)}`)}
      ${kv4("Yield / Cycle", `${signed5(r.yieldCycle, n25)}${getIcon(r.name)}`)}
      ${kv4("Market Price / Unit", flowerSigned4(r.sell))}
      ${kv4("Gross / Cycle", flowerSigned4(r.grossCycle))}
      ${kv4("Tool Cost / Tool", flowerHtml4(r.toolUnit))}
      ${kv4("Tool Cost / Cycle", flowerHtml4(r.costCycle))}
      ${kv4("Shrine / Cycle", flowerHtml4(r.shrineCycle))}
      ${kv4("Restock / Cycle", flowerHtml4(r.restockCycle))}
      ${kv4("Net / Cycle", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed5(r.netCycle, fl4)}${FLOWER_ICON}</span>`, "rc-kv-wide")}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv4("Total Cycle", totalCycleHtml4(r))}
      ${kv4("Tools Used", `${n25(r.toolUses)}${getIcon(r.tool)}`)}
      ${kv4("Total Yield", `${signed5(r.totalYield, n25)}${getIcon(r.name)}`)}
      ${r.regrowChance > 0 ? kv4("Extra Nodes", `${signed5(r.extraNodes, n25)}${getIcon(iconNameOf(r.name))}`) : ""}
      ${r.regrowChance > 0 ? kv4("Extra Yield", `${signed5(r.extraYield, n25)}${getIcon(r.name)}`) : ""}
      ${kv4("Total Gross", flowerSigned4(r.gross))}
      ${kv4("Total Tool Cost", flowerHtml4(r.cost))}
      ${kv4("Total Shrine Cost", flowerHtml4(r.shrine))}
      ${kv4("Total Restock Cost", flowerHtml4(r.restock))}
      ${kv4("Restock Quantity", qtyLabel)}
      ${kv4("Cost / Restock", `${gemLine}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv4("Gems Used", `${gemHtml4(r.restockGems)} = ${flowerHtml4(r.restock)}`, "rc-kv-wide")}
      ${shareLine}
      ${r.feeRate > 0 ? kv4("Market Fee", flowerHtml4(r.fee)) : ""}
      ${kv4("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed5(r.net, fl4)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml4(r)}
    ${nodeTiersHtml(r)}
    ${toolCostConfigHtml2(r)}
    ${materialsHtml(r)}
  </article>`;
}
function computationBodyHtml4() {
  const rows = computeAll4();
  if (!rows.length) return `<div class="rc-empty">No resources selected.</div>`;
  return rows.map(computationCardHtml4).join("");
}
function boostBodyHtml4() {
  if (!state4.selected.length) return `<div class="rc-empty">Select at least one resource to see the boosts that affect it.</div>`;
  const subjects = state4.selected.map((n) => ({
    name: n,
    icon: getIcon(n)
  }));
  const boosts = BOOSTS.filter((b) => b.source !== "skill" && !b.hiddenFromOwnPanel && (b.category === "resources" || b.category === "tools"));
  const appliesTo = (b, s) => {
    if (b.category === "resources") {
      if (b.scope === "resource") return b.target === s.name;
      if (b.scope === "resourceList") return (b.resources || []).includes(s.name);
      if (b.scope === "resourceEffects") return b.resourceEffects ? !!b.resourceEffects[s.name] : false;
      return false;
    }
    return b.category === "tools" && b.scope === "tool" && b.target === resTool(s.name);
  };
  const html = boostsBySubjectHtml({
    subjects,
    boosts,
    appliesTo,
    unit: "nodes",
    noteSkip: /AOE|expected/i,
    allLabel: "Boost for All Selected Resources"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${state4.selected.length > 1 ? "your selected resources" : esc5(state4.selected[0])}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function nodeKeys() {
  const keys = [];
  state4.selected.forEach((n) => {
    if (isTieredResource(n)) RESOURCE_NODE_TIERS[n].forEach((t) => keys.push({
      key: n + ":" + t.key,
      res: n,
      tier: t.key,
      label: t.label,
      icon: t.displayLabel || t.label
    }));
    else keys.push({
      key: n + ":total",
      res: n,
      tier: null,
      label: n + " Node",
      icon: n
    });
  });
  return keys;
}
function currentNodeValue(k) {
  if (k.tier) {
    const t = getNodeTierCounts(k.res);
    return parseFloat(t && t[k.tier]) || 0;
  }
  return nodeCountOf(k.res);
}
function nodeValue(k) {
  if (nodesDraft4 && Object.prototype.hasOwnProperty.call(nodesDraft4, k.key)) return nodesDraft4[k.key];
  return currentNodeValue(k);
}
function nodesBodyHtml4() {
  const keys = nodeKeys();
  if (!keys.length) return `<div class="rc-empty">Select at least one resource to edit its nodes.</div>`;
  const rows = keys.map((k) => {
    const v = nodeValue(k);
    return `<label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon(k.icon)}</span><span class="rc-node-text"><span class="rc-node-name">${esc5(k.label)}</span><span class="rc-node-used">Used by: ${esc5(k.res)}</span></span><input type="number" min="0" step="1" inputmode="numeric" data-rc-node="${esc5(k.key)}" value="${v ? v : ""}" placeholder="0"></label>`;
  }).join("");
  return `<div class="rc-pop-hint">Enter how many nodes of each type you have, then press Save.</div>${rows}`;
}
function popupTitle4() {
  if (popup4 === "skills") return "Resource Skills";
  if (popup4 === "boost") return "Resource Boosts";
  if (popup4 === "nodes") return "Resource Nodes";
  return "Computation";
}
function skillTabsHtml() {
  return `<div class="rc-modes" role="group" aria-label="Skill tree">${[["trees", "Trees"], ["mining", "Mining"]].map((t) => `<button type="button" class="rc-mode guro-frame${skillTab === t[0] ? " is-on" : ""}" data-rc-skilltab="${t[0]}" aria-pressed="${skillTab === t[0] ? "true" : "false"}">${t[1]}</button>`).join("")}</div>`;
}
function popupBodyHtml4() {
  if (popup4 === "boost") return boostBodyHtml4();
  if (popup4 === "nodes") return nodesBodyHtml4();
  if (popup4 === "computation") return computationBodyHtml4();
  return `${skillTabsHtml()}<div class="rc-pop-hint">Trees and Mining skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow4(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns4.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed4() {
  while (restoreFns4.length) restoreFns4.pop()();
}
var savedSkillCategory4 = null;
function setupBorrowed4() {
  if (popup4 === "skills") {
    savedSkillCategory4 = skillCategory;
    skillTab = state4.selected.length && state4.selected.every((n) => n === "Wood") ? "trees" : "mining";
    setSkillCategory(skillTab);
    borrow4("ascensionBar", "rcAscSlot");
    borrow4("skillListWrap", "rcSkillSlot");
    borrow4("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
    refreshSkillTabs();
  } else if (popup4 === "boost") {
    borrow4("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function refreshSkillTabs() {
  if (!overlayEl4) return;
  overlayEl4.querySelectorAll("[data-rc-skilltab]").forEach((b) => {
    const on = b.getAttribute("data-rc-skilltab") === skillTab;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function switchSkillTab(id) {
  if (id === skillTab) return;
  skillTab = id;
  setSkillCategory(id);
  renderSkillPanel();
  refreshSkillTabs();
}
function teardownBorrowed4() {
  releaseBorrowed4();
  if (savedSkillCategory4 != null) {
    setSkillCategory(savedSkillCategory4);
    savedSkillCategory4 = null;
    renderSkillPanel();
  }
}
function footerHtml4() {
  if (popup4 === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup4 === "skills" || popup4 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml4() {
  return `<div class="rc-pop guro-frame${popup4 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle4()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle4()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml4()}</div>
    <div class="rc-pop-foot">${footerHtml4()}</div>
  </div>`;
}
function renderOverlayBody4() {
  if (!overlayEl4) return;
  const body = overlayEl4.querySelector("#rcPopBody");
  if (!body) return;
  if (popup4 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml4();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty4() {
  if (popup4 === "skills" || popup4 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup4 === "nodes") return !!nodesDraft4 && nodeKeys().some((k) => Object.prototype.hasOwnProperty.call(nodesDraft4, k.key) && Number(nodesDraft4[k.key]) !== currentNodeValue(k));
  return false;
}
function openPopup4(kind) {
  if (popup4) return;
  popup4 = kind;
  nodesDraft4 = null;
  overlayEl4 = document.createElement("div");
  overlayEl4.className = "rc-overlay";
  overlayEl4.innerHTML = overlayHtml4();
  document.body.appendChild(overlayEl4);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl4.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed4();
}
function destroyPopup4() {
  teardownBorrowed4();
  if (overlayEl4) overlayEl4.remove();
  overlayEl4 = null;
  popup4 = null;
  nodesDraft4 = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup4(force) {
  if (!popup4) return;
  if (!force && isPopupDirty4()) {
    showPrompt4("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup4();
        refreshResults4();
      }
    }]);
    return;
  }
  const wasComputation = popup4 === "computation";
  destroyPopup4();
  if (!wasComputation) refreshResults4();
}
function showPrompt4(message, buttons) {
  if (promptEl4) promptEl4.remove();
  promptEl4 = document.createElement("div");
  promptEl4.className = "rc-overlay rc-overlay-top";
  promptEl4.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc5(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc5(b.label)}</button>`).join("")}</div></div>`;
  promptEl4.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl4.remove();
    promptEl4 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl4);
  const first = promptEl4.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor4() {
  if (promptEl4) promptEl4.remove();
  promptEl4 = null;
}
function openCycleEditor4(name) {
  if (promptEl4) promptEl4.remove();
  const fig = figOf(name);
  const current = state4.cycles[name] > 0 ? state4.cycles[name] : "";
  const fallback = fig && fig.timeSec > 0 ? Math.round(86400 / fig.timeSec) : 0;
  promptEl4 = document.createElement("div");
  promptEl4.className = "rc-overlay rc-overlay-top";
  promptEl4.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES4}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl4.addEventListener("click", (e) => {
    if (e.target === promptEl4) {
      closeCycleEditor4();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit4(name);
  });
  promptEl4.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit4(name);
    }
  });
  document.body.appendChild(promptEl4);
  const input = promptEl4.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit4(name) {
  if (!promptEl4) return;
  const input = promptEl4.querySelector("[data-rc-cycle-input]");
  const btn = promptEl4.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state4.cycles[name] = Math.min(value, MAX_CUSTOM_CYCLES4);
    else delete state4.cycles[name];
    saveState4();
    closeCycleEditor4();
    refreshResults4();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes4() {
  const draft = nodesDraft4 || {};
  nodeKeys().forEach((k) => {
    if (!Object.prototype.hasOwnProperty.call(draft, k.key)) return;
    const v = Math.max(0, Math.floor(Number(draft[k.key]) || 0));
    if (k.tier) setNodeTierQty(k.res, k.tier, v);
    else setNodeCount(k.res, v);
  });
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft4 = null;
  toast("\u2705 Resource nodes saved");
  renderOverlayBody4();
  refreshResults4();
}
function toggleCrop4(name, input) {
  const idx = state4.selected.indexOf(name);
  if (idx >= 0) state4.selected.splice(idx, 1);
  else state4.selected.push(name);
  saveState4();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state4.selected.includes(name));
  refreshResults4();
}
function setMode4(id) {
  if (id === state4.mode) return;
  state4.mode = id;
  saveState4();
  refreshResults4();
}
function onClick4(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen4 = !detailsOpen4;
    refreshResults4();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state4.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state4.season);
    invalidateCostCache();
    saveState4();
    const seasons = host4.querySelector("#rcSeasons");
    if (seasons) seasons.innerHTML = seasonCardsHtml(state4.season);
    refreshResults4();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode4(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup4(open.getAttribute("data-rc-open"));
}
function onChange4(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcCrop != null) toggleCrop4(t.dataset.rcCrop, t);
}
function onDocClick4(e) {
  if (!overlayEl4) return;
  if (promptEl4 && promptEl4.contains(e.target)) return;
  if (e.target === overlayEl4 || e.target.closest("[data-rc-close]")) {
    closePopup4(false);
    return;
  }
  if (!overlayEl4.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes4();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup4 === "computation") {
    openCycleEditor4(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const tab = e.target.closest("[data-rc-skilltab]");
  if (tab && popup4 === "skills") {
    switchSkillTab(tab.getAttribute("data-rc-skilltab"));
    return;
  }
  const matBtn = e.target.closest("[data-rc-mat]");
  if (matBtn && popup4 === "computation") {
    setMaterialMode(matBtn.getAttribute("data-rc-res"), matBtn.getAttribute("data-rc-mat"), matBtn.getAttribute("data-rc-mode"));
    invalidateCostCache();
    renderOverlayBody4();
    refreshResults4();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup4 === "boost" && overlayEl4.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody4();
  }
}
function onDocInput4(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcNode != null) {
    nodesDraft4 = nodesDraft4 || {};
    nodesDraft4[t.dataset.rcNode] = t.value === "" ? 0 : Number(t.value);
  }
}
function onKey4(e) {
  if (e.key !== "Escape") return;
  if (promptEl4) {
    promptEl4.remove();
    promptEl4 = null;
    return;
  }
  if (popup4) closePopup4(false);
}
function onBoostsChanged4() {
  if (!host4) return;
  invalidateCostCache();
  if (popup4 === "boost") renderOverlayBody4();
  refreshResults4();
}
function onExternalChange4() {
  if (!host4) return;
  refreshResults4();
}
function mountResourcesCalculator(root, appApi) {
  host4 = root;
  api4 = appApi;
  invalidateCostCache();
  state4 = loadState4();
  setSeasonOverride(state4.season);
  invalidateCostCache();
  detailsOpen4 = false;
  syncGemRatio4();
  host4.addEventListener("click", onClick4);
  host4.addEventListener("change", onChange4);
  document.addEventListener("click", onDocClick4);
  document.addEventListener("input", onDocInput4);
  document.addEventListener("keydown", onKey4);
  window.addEventListener("guroBoostsChanged", onBoostsChanged4);
  window.addEventListener("guroGemPackChanged", onExternalChange4);
  window.addEventListener("guroPricesUpdated", onExternalChange4);
  listening4 = true;
  render4();
}
function unmountResourcesCalculator() {
  setSeasonOverride(null);
  setAutoMaterialModes({});
  invalidateCostCache();
  if (popup4) destroyPopup4();
  if (promptEl4) {
    promptEl4.remove();
    promptEl4 = null;
  }
  if (host4) {
    host4.removeEventListener("click", onClick4);
    host4.removeEventListener("change", onChange4);
    host4.innerHTML = "";
  }
  if (listening4) {
    document.removeEventListener("click", onDocClick4);
    document.removeEventListener("input", onDocInput4);
    document.removeEventListener("keydown", onKey4);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged4);
    window.removeEventListener("guroGemPackChanged", onExternalChange4);
    window.removeEventListener("guroPricesUpdated", onExternalChange4);
    listening4 = false;
  }
  host4 = null;
  api4 = null;
}
function resourcesCalculatorCanLeave() {
  if (!popup4) return true;
  if (isPopupDirty4()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup4();
  return true;
}

// src/rescalc_salt.js
var STORE_KEY5 = "guro_rc_salt_v1";
var MAX_CUSTOM_CYCLES5 = 1e5;
var RAKE_TOOL_ID = "default_salt_rake";
var RAKE_MODE_KEY = "ToolLib_" + RAKE_TOOL_ID;
var MODES5 = [{
  id: "restock",
  label: "Per Restock Mode"
}, {
  id: "24h",
  label: "24Hrs Mode"
}];
var host5 = null;
var api5 = null;
var state5 = null;
var popup5 = null;
var overlayEl5 = null;
var promptEl5 = null;
var restoreFns5 = [];
var nodesDraft5 = null;
var listening5 = false;
var detailsOpen5 = false;
function esc6(s) {
  return escapeHtml(String(s));
}
function loadState5() {
  const base = {
    mode: "restock",
    cycles: 0
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY5) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "restock") base.mode = raw.mode;
      const v = Math.floor(Number(raw.cycles));
      if (isFinite(v) && v > 0) base.cycles = Math.min(v, MAX_CUSTOM_CYCLES5);
    }
  } catch (e) {
  }
  return base;
}
function saveState5() {
  try {
    localStorage.setItem(STORE_KEY5, JSON.stringify(state5));
  } catch (e) {
  }
}
function n26(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl5(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed6(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned5(n) {
  return `${signed6(n, fl5)}${FLOWER_ICON}`;
}
function flowerHtml5(n) {
  return `${fl5(n)}${FLOWER_ICON}`;
}
function gemHtml5(n) {
  return `${n26(n)}${GEM_ICON}`;
}
function ratioInfo5() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function syncGemRatio5() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function rakeBoosts() {
  return BOOSTS.filter((b) => b.category === "tools" && b.scope === "tool" && b.target === "Salt Rake" && isBoostActive(b.id));
}
function rakeRecipe() {
  const item = findTool(RAKE_TOOL_ID);
  if (!item) return null;
  const boosted = getBoostedToolRecipe(item);
  return {
    item,
    coinCost: boosted.coinCost,
    materials: boosted.materials.map((m) => ({
      name: m.name,
      qty: m.qty,
      mode: getMaterialMode(RAKE_MODE_KEY, m.name)
    }))
  };
}
function compute5(mode, share) {
  const fig = computeSaltFarmFigures();
  const eff = fig.eff;
  const sb = fig.seaBlessed;
  const nodes = fig.nodeCount;
  const sell = farmPanelGetMarketPriceFlower("Salt") || fig.sellFlower || 0;
  const feeRate = (feePercent || 0) / 100;
  const regrowChance = sb.active ? sb.offspring : 0;
  const avgHarvests = sb.harvestMult;
  const freeRake = hasFreeSaltRakeCost();
  const toolUse = freeRake ? 0 : nodes * avgHarvests;
  const baseYieldCycle = nodes * fig.yieldPerCharge;
  const yieldCycle = baseYieldCycle * avgHarvests;
  const toolUnit = coinsToFlower(fig.rakeCoinCost);
  const shrine = getActiveShrineDailyCost(fig.activeBoosts);
  const stockBase = BASE_STOCK_TOOLS["Salt Rake"] || 0;
  const stockQty = stockBase ? computeBoostedStock(stockBase, "tool", "Salt Rake") : 0;
  const gemPerRestock = getRestockGemCostIndividual("tool");
  const fullRestockFlower = gemsToFlower(gemPerRestock);
  const recipe = rakeRecipe();
  const grossCycle = yieldCycle * sell;
  const costCycle = toolUnit * toolUse;
  const shrineCycle = shrine.total * fig.timeSec / 86400;
  const out = {
    nodes,
    timeSec: fig.timeSec,
    yieldCharge: fig.yieldPerCharge,
    yieldBonus: fig.saltYieldBonus,
    storedChargeCap: fig.storedChargeCap,
    regrowChance,
    regrowRank: sb.rank,
    regrowMaxRank: sb.maxRank,
    regrowTargets: sb.targets,
    avgHarvests,
    extraNodesCycle: nodes * (avgHarvests - 1),
    extraYieldCycle: yieldCycle - baseYieldCycle,
    toolUse,
    yieldCycle,
    sell,
    toolUnit,
    grossCycle,
    costCycle,
    shrineCycle,
    feeRate,
    gemPerRestock,
    fullRestockFlower,
    stockQty,
    recipe,
    manualRake: !!(recipe && recipe.item.manualPrice != null && !recipe.item.locked),
    freeTool: freeRake,
    eff,
    activeBoosts: fig.activeBoosts.concat(rakeBoosts()),
    shareCount: share,
    mode
  };
  const customCycles = state5.cycles > 0 ? state5.cycles : 0;
  let cycles = 0;
  let toolUses = 0;
  let totalTimeSec = 0;
  let restockQty = 0;
  let restockGems = 0;
  let restockCost = 0;
  let shrineTotal = 0;
  if (nodes > 0 && yieldCycle > 0) {
    if (mode === "restock") {
      if (toolUse > 0) {
        toolUses = stockQty;
        cycles = stockQty / toolUse;
        restockQty = stockQty > 0 ? 1 : 0;
      } else {
        cycles = 1;
      }
      totalTimeSec = cycles * fig.timeSec;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockGems = restockQty ? gemPerRestock / Math.max(1, share) : 0;
      restockCost = restockQty ? fullRestockFlower / Math.max(1, share) : 0;
    } else {
      cycles = customCycles > 0 ? customCycles : Math.round(86400 / fig.timeSec);
      toolUses = toolUse * cycles;
      totalTimeSec = customCycles > 0 ? cycles * fig.timeSec : 86400;
      shrineTotal = shrine.total * totalTimeSec / 86400;
      restockQty = stockQty > 0 && toolUses > 0 ? Math.ceil(toolUses / stockQty - 1e-9) : 0;
      restockGems = restockQty * gemPerRestock / Math.max(1, share);
      restockCost = gemsToFlower(restockGems);
    }
  }
  const totalYield = yieldCycle * cycles;
  const gross = totalYield * sell;
  const fee = gross * feeRate;
  const costTotal = toolUnit * toolUses;
  out.cycles = cycles;
  out.cyclesCustom = mode === "24h" && customCycles > 0;
  out.extraNodes = out.extraNodesCycle * cycles;
  out.extraYield = out.extraYieldCycle * cycles;
  out.toolUses = toolUses;
  out.totalTimeSec = totalTimeSec;
  out.totalYield = totalYield;
  out.gross = gross;
  out.fee = fee;
  out.cost = costTotal;
  out.shrine = shrineTotal;
  out.restock = restockCost;
  out.restockQty = restockQty;
  out.restockGems = restockGems;
  out.net = gross - fee - costTotal - shrineTotal - restockCost;
  out.restockCycle = cycles > 0 ? restockCost / cycles : 0;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - shrineCycle - out.restockCycle;
  return out;
}
function computeRow() {
  syncGemRatio5();
  invalidateCostCache();
  return compute5(state5.mode, toolRestockShareCount());
}
function pickerHtml5() {
  return `<section class="rc-block guro-frame" aria-label="Salt Calculator">
    <div class="rc-block-title">Salt Calculator</div>
    <div class="rc-crops" id="rcCrops"><div class="rc-crop guro-frame is-on"><span class="rc-crop-icon">${getIcon("Salt")}</span><span class="rc-crop-name">Salt</span></div></div>
  </section>`;
}
function valueBoxHtml5(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function tilesHtml5(r) {
  const good = r.net >= 0;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles"><div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}"><span class="rc-tile-icon">${getIcon("Salt")}</span><span class="rc-tile-yield">${signed6(r.totalYield, n26)}</span><span class="rc-tile-net">${fl5(r.gross)}${FLOWER_ICON}</span></div></div></div>`;
}
function valuesHtml5(r) {
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml5("Market Fee", flowerHtml5(r.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml5("Gross", flowerHtml5(r.gross))}
    ${valueBoxHtml5("Tool Cost", flowerHtml5(r.cost))}
    ${valueBoxHtml5("Shrine Cost", flowerHtml5(r.shrine))}
    ${valueBoxHtml5("Restock Cost", flowerHtml5(r.restock))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml5("Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed6(r.net, fl5)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation">Computation</button>
  </div>`;
}
function modeNoteHtml5(r) {
  const warn = r.nodes <= 0 ? `<div class="rc-note is-warn">You have 0 Salt nodes, so every result is 0. Open Nodes above and enter your nodes.</div>` : "";
  const text = state5.mode === "restock" ? `Per Restock Mode: the Salt Rake stock is used up and 1 restock is shared by all ${toolRestockShareCount()} tools ${toolRestockIconsHtml()}, selected or not.` : `24Hrs Mode: the nodes are harvested all day and every restock needed is shared by all ${toolRestockShareCount()} tools ${toolRestockIconsHtml()}, selected or not.`;
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen5 ? "true" : "false"}">Details</button></div>${detailsOpen5 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function resultsHtml5() {
  const r = computeRow();
  return `<section class="rc-block guro-frame" aria-label="Salt results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES5.map((m) => `<button type="button" class="rc-mode guro-frame${state5.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state5.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
    </div>
    ${modeNoteHtml5(r)}
    <div id="rcResults">${tilesHtml5(r)}${valuesHtml5(r)}</div>
  </section>`;
}
function render5() {
  if (!host5) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host5.innerHTML = pickerHtml5() + resultsHtml5();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults5() {
  if (!host5) return;
  const blocks = host5.querySelectorAll(".rc-block");
  if (!blocks[1]) {
    render5();
    return;
  }
  const tmp = document.createElement("div");
  tmp.innerHTML = resultsHtml5();
  blocks[1].replaceWith(tmp.firstElementChild);
  if (popup5 === "computation") renderOverlayBody5();
}
function kv5(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function matRowHtml2(name, qty, price, badge) {
  return `<div class="rc-mat-row"><span class="rc-mat-main">${getIcon(name)}<span class="rc-mat-name">${esc6(name)}</span><span class="rc-mat-qty">\xD7${n26(qty)}</span><span class="rc-mat-val">(${flowerHtml5(qty * price)})</span></span><span class="rc-badge">${badge}</span></div>`;
}
function appliedBoostHtml5(r) {
  const groups = {
    yield: [],
    time: [],
    cost: [],
    regrow: []
  };
  const list = r.activeBoosts.slice();
  const artist = BOOSTS.find((b) => b.id === "artist_discount");
  if (artist && isBoostActive(artist.id) && !list.includes(artist)) list.push(artist);
  const row = (b, text) => `<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc6(b.name)}</span><span class="rc-boost-eff">${esc6(text)}</span></div>`;
  list.forEach((b) => {
    if (b.id === "skill_sea_blessed") {
      groups.regrow.push(row(b, `${n26(r.regrowChance * 100)}% instant regrow`));
      return;
    }
    if (b.saltYieldAdd) groups.yield.push(row(b, `+${n26(b.saltYieldAdd)} yield`));
    if (b.saltRechargeTimeMult) groups.time.push(row(b, `\xD7${b.saltRechargeTimeMult} time`));
    const cost = [];
    if (b.freeCost) cost.push("free tool");
    if (b.toolCostMult) cost.push(`\xD7${b.toolCostMult} tool cost`);
    if (b.coinCostMult) cost.push(`\xD7${b.coinCostMult} tool cost`);
    if (cost.length) groups.cost.push(row(b, cost.join(", ")));
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Time Boost", groups.time) + section("Tool Boost", groups.cost) + section("Instant Regrow", groups.regrow);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function sculptureHtml(r) {
  const total = SCULPTURE_LEVELS.length;
  const level = saltSculptureLevel;
  const chips = [0, 1, 2, 3, 4, 5, 6].map((n) => `<button type="button" class="rc-lvl es-mode-btn es-toolcfg-tbtn${level === n ? " active" : ""}" data-rc-sculpt-level="${n}" aria-pressed="${level === n ? "true" : "false"}">${n}</button>`).join("");
  const perks = SCULPTURE_EFFECTS_LIST.map((text, i) => {
    const lv = i + 1;
    const on = isSculpturePerkOn(lv);
    return `<div class="rc-perk-row guro-frame${on ? " is-on" : ""}"><span class="rc-perk-lv">Lv.${lv}</span><span class="rc-perk-text">${esc6(text)}</span><button type="button" class="es-mode-btn es-toolcfg-tbtn${on ? " active" : ""}" data-rc-perk="${lv}" aria-pressed="${on ? "true" : "false"}">${on ? "On" : "Off"}</button></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Sculpture</div>
    <div class="rc-sculpt-head"><span class="rc-sculpt-icon">${getIcon("Salt Sculpture")}</span><span class="rc-sculpt-name">Salt Sculpture</span><span class="rc-sculpt-level">Level ${n26(level)}/${total}</span></div>
    <div class="rc-lvl-row">${chips}</div>
    <div class="rc-perks">${perks}</div>
    <div class="rc-boost-none">Tap a level to set it, then switch each perk On or Off.</div>
  </div>`;
}
function toolCostConfigHtml3(r) {
  if (r.freeTool) return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div><div class="rc-boost-none">Free tool</div></div>`;
  if (!r.recipe || r.manualRake) return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div><div class="rc-tool-cfg"><div class="rc-tool-name">${getIcon("Salt Rake")}<span>Salt Rake</span></div><div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${fl5(r.toolUnit)}</span>${FLOWER_ICON}</span></div></div></div>`;
  const btn = (m, mode, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${m.mode === mode ? " active" : ""}" data-rc-mat="${esc6(m.name)}" data-rc-mode="${mode}">${label}</button>`;
  const rows = r.recipe.materials.map((m) => {
    const tog = m.name.toLowerCase() === "oil" ? `<span class="es-toolcfg-free">Always Collect</span>` : `<span class="es-toolcfg-tog">${btn(m, "collect", "Collect")}${btn(m, "buy", "Buy")}</span>`;
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n26(m.qty)}</span>${getIcon(m.name)}</span>${tog}</div>`;
  }).join("");
  const coinRow = r.recipe.coinCost > 0 ? `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n26(r.recipe.coinCost)}</span>${COIN_ICON}</span></div>` : "";
  const disc = r.eff.rakeCostMult < 1 ? `<div class="rc-boost-none">Sculpture Lv.4 rake discount \xD7${r.eff.rakeCostMult} applied to the total.</div>` : "";
  return `<div class="rc-group"><div class="rc-comp-sub">Tool Cost Config</div>
    <div class="rc-tool-cfg"><div class="rc-tool-name">${getIcon("Salt Rake")}<span>Salt Rake</span></div>${coinRow}${rows}</div>${disc}</div>`;
}
function materialsHtml2(r) {
  const modeBadge = r.mode === "restock" ? "Per Restock" : "24hr";
  const mats = r.recipe ? r.recipe.materials.filter((m) => m.qty > 0) : [];
  const matRows = !mats.length || r.toolUse <= 0 ? `<div class="rc-boost-none">No material used</div>` : mats.map((m) => {
    const p = coinsToFlower(getMaterialUnitCostCoins(m.name, m.mode));
    return matRowHtml2(m.name, m.qty * r.toolUse, p, "1 cycle") + matRowHtml2(m.name, m.qty * r.toolUses, p, modeBadge);
  }).join("");
  const yieldRows = matRowHtml2("Salt", r.yieldCycle, r.sell, "1 cycle") + matRowHtml2("Salt", r.totalYield, r.sell, modeBadge);
  return `<div class="rc-mat-section rc-group"><div class="rc-boost-label">Material Used</div>${matRows}</div>
    <div class="rc-mat-section rc-group"><div class="rc-boost-label">Salt Yield</div>${yieldRows}</div>`;
}
function totalCycleHtml5(r) {
  if (r.mode !== "24h") return n26(r.cycles);
  return `<span class="rc-cycle-val"><span>${n26(r.cycles)}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="Salt">Edit</button></span>`;
}
function computationCardHtml5(r) {
  const ratio = ratioInfo5();
  const modeLabel = r.mode === "restock" ? "Per Restock Mode" : "24Hrs Mode";
  const qtyLabel = r.mode === "restock" ? `\xD7${r.restockQty} Restock` : `\xD7${n26(r.restockQty)} Restock${r.restockQty === 1 ? "" : "s"}`;
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n26(ratio.gemsPerFlower)}${GEM_ICON}`;
  const shareLine = r.shareCount > 1 ? `<div class="rc-kv rc-kv-wide"><span class="rc-kv-label">Your share of ${r.mode === "restock" ? "1 restock" : "each restock"}</span><span class="rc-kv-val">1/${r.shareCount} = ${flowerHtml5(r.restock)}</span></div>` : "";
  const yieldNote = r.yieldBonus ? `<span class="rc-kv-sub">${n26(r.yieldCharge - r.yieldBonus)} + ${n26(r.yieldBonus)}</span>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon("Salt")}</span><span class="rc-comp-name">Salt</span><span class="rc-comp-nodes">${getIcon("Salt")} ${n26(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv5("Yield / Charge", `${signed6(r.yieldCharge, n26)}${getIcon("Salt")}${yieldNote}`, "rc-kv-wide")}
      ${kv5("Recovery Time", esc6(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${kv5("Max Stored Charges", `${n26(r.storedChargeCap)} / node`, "rc-kv-wide")}
      ${r.regrowChance > 0 ? kv5("Instant Regrow Chance", `${n26(r.regrowChance * 100)}%`) : ""}
      ${r.regrowChance > 0 ? kv5("Avg Harvests / Node", `\xD7${n26(r.avgHarvests)}`) : ""}
      ${r.regrowChance > 0 ? kv5("Extra Nodes / Cycle", `${signed6(r.extraNodesCycle, n26)}${getIcon("Salt")}`) : ""}
      ${r.regrowChance > 0 ? kv5("Extra Yield / Cycle", `${signed6(r.extraYieldCycle, n26)}${getIcon("Salt")}`) : ""}
      ${kv5("Rakes / Cycle", `${n26(r.toolUse)}${getIcon("Salt Rake")}`)}
      ${kv5("Yield / Cycle", `${signed6(r.yieldCycle, n26)}${getIcon("Salt")}`)}
      ${kv5("Market Price / Unit", flowerSigned5(r.sell))}
      ${kv5("Gross / Cycle", flowerSigned5(r.grossCycle))}
      ${kv5("Tool Cost / Tool", flowerHtml5(r.toolUnit))}
      ${kv5("Tool Cost / Cycle", flowerHtml5(r.costCycle))}
      ${kv5("Shrine / Cycle", flowerHtml5(r.shrineCycle))}
      ${kv5("Restock / Cycle", flowerHtml5(r.restockCycle))}
      ${kv5("Net / Cycle", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed6(r.netCycle, fl5)}${FLOWER_ICON}</span>`, "rc-kv-wide")}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv5("Total Cycle", totalCycleHtml5(r))}
      ${kv5("Rakes Used", `${n26(r.toolUses)}${getIcon("Salt Rake")}`)}
      ${kv5("Total Yield", `${signed6(r.totalYield, n26)}${getIcon("Salt")}`)}
      ${r.regrowChance > 0 ? kv5("Extra Nodes", `${signed6(r.extraNodes, n26)}${getIcon("Salt")}`) : ""}
      ${r.regrowChance > 0 ? kv5("Extra Yield", `${signed6(r.extraYield, n26)}${getIcon("Salt")}`) : ""}
      ${kv5("Total Gross", flowerSigned5(r.gross))}
      ${kv5("Total Tool Cost", flowerHtml5(r.cost))}
      ${kv5("Total Shrine Cost", flowerHtml5(r.shrine))}
      ${kv5("Total Restock Cost", flowerHtml5(r.restock))}
      ${kv5("Restock Quantity", qtyLabel)}
      ${kv5("Cost / Restock", `${gemHtml5(r.gemPerRestock)}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv5("Gems Used", `${gemHtml5(r.restockGems)} = ${flowerHtml5(r.restock)}`, "rc-kv-wide")}
      ${shareLine}
      ${r.feeRate > 0 ? kv5("Market Fee", flowerHtml5(r.fee)) : ""}
      ${kv5("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed6(r.net, fl5)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${sculptureHtml(r)}
    ${appliedBoostHtml5(r)}
    ${toolCostConfigHtml3(r)}
    ${materialsHtml2(r)}
  </article>`;
}
function computationBodyHtml5() {
  return computationCardHtml5(computeRow());
}
function boostBodyHtml5() {
  const boosts = BOOSTS.filter((b) => b.source !== "skill" && !b.hiddenFromOwnPanel && (b.category === "salt" && b.scope === "saltGlobal" || b.category === "tools" && b.scope === "tool" && b.target === "Salt Rake"));
  const html = boostsBySubjectHtml({
    golden: false,
    subjects: [{
      name: "Salt",
      icon: getIcon("Salt")
    }],
    boosts,
    appliesTo: () => true,
    unit: "nodes",
    noteSkip: /Salt|Rake|AOE|expected/i,
    allLabel: "Boost for Salt"
  });
  return `<div class="rc-pop-hint">Boosts that affect Salt. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function currentNodeValue2() {
  return getNodeCount("Salt") || 0;
}
function nodeValue2() {
  if (nodesDraft5 && Object.prototype.hasOwnProperty.call(nodesDraft5, "nodes")) return nodesDraft5.nodes;
  return currentNodeValue2();
}
function levelValue() {
  if (nodesDraft5 && Object.prototype.hasOwnProperty.call(nodesDraft5, "level")) return nodesDraft5.level;
  return saltFarmLevel;
}
function nodesBodyHtml5() {
  const maxLevel = FARM_LEVEL_NODES.length;
  const level = Math.max(1, Math.min(maxLevel, Math.floor(Number(levelValue())) || 1));
  const cap = FARM_LEVEL_NODES[level - 1];
  return `<div class="rc-pop-hint">Enter your Salt Farm level and how many Salt nodes you have, then press Save. A level ${level} farm holds up to ${cap} node${cap === 1 ? "" : "s"}.</div>
    <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon("Salt")}</span><span class="rc-node-text"><span class="rc-node-name">Salt Farm Level</span><span class="rc-node-used">1 to ${maxLevel}</span></span><input type="number" min="1" max="${maxLevel}" step="1" inputmode="numeric" data-rc-salt-level value="${level}"></label>
    <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon("Salt")}</span><span class="rc-node-text"><span class="rc-node-name">Salt Node</span><span class="rc-node-used">Used by: Salt</span></span><input type="number" min="0" max="${cap}" step="1" inputmode="numeric" data-rc-salt-nodes value="${nodeValue2()}"></label>`;
}
function popupTitle5() {
  if (popup5 === "skills") return "Salt Skills";
  if (popup5 === "boost") return "Salt Boosts";
  if (popup5 === "nodes") return "Salt Nodes";
  return "Computation";
}
function popupBodyHtml5() {
  if (popup5 === "boost") return boostBodyHtml5();
  if (popup5 === "nodes") return nodesBodyHtml5();
  if (popup5 === "computation") return computationBodyHtml5();
  return `<div class="rc-pop-hint">Aging skills from the Skill Tree that change Salt. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow5(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns5.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed5() {
  while (restoreFns5.length) restoreFns5.pop()();
}
var savedSkillCategory5 = null;
function setupBorrowed5() {
  if (popup5 === "skills") {
    savedSkillCategory5 = skillCategory;
    setSkillCategory("aging");
    borrow5("ascensionBar", "rcAscSlot");
    borrow5("skillListWrap", "rcSkillSlot");
    borrow5("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup5 === "boost") {
    borrow5("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed5() {
  releaseBorrowed5();
  if (savedSkillCategory5 != null) {
    setSkillCategory(savedSkillCategory5);
    savedSkillCategory5 = null;
    renderSkillPanel();
  }
}
function footerHtml5() {
  if (popup5 === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup5 === "skills" || popup5 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml5() {
  return `<div class="rc-pop guro-frame${popup5 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle5()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle5()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml5()}</div>
    <div class="rc-pop-foot">${footerHtml5()}</div>
  </div>`;
}
function renderOverlayBody5() {
  if (!overlayEl5) return;
  const body = overlayEl5.querySelector("#rcPopBody");
  if (!body) return;
  if (popup5 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml5();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty5() {
  if (popup5 === "skills" || popup5 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup5 === "nodes") {
    if (!nodesDraft5) return false;
    const levelChanged = Object.prototype.hasOwnProperty.call(nodesDraft5, "level") && Number(nodesDraft5.level) !== saltFarmLevel;
    const nodesChanged = Object.prototype.hasOwnProperty.call(nodesDraft5, "nodes") && Number(nodesDraft5.nodes) !== currentNodeValue2();
    return levelChanged || nodesChanged;
  }
  return false;
}
function openPopup5(kind) {
  if (popup5) return;
  popup5 = kind;
  nodesDraft5 = null;
  overlayEl5 = document.createElement("div");
  overlayEl5.className = "rc-overlay";
  overlayEl5.innerHTML = overlayHtml5();
  document.body.appendChild(overlayEl5);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl5.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed5();
}
function destroyPopup5() {
  teardownBorrowed5();
  if (overlayEl5) overlayEl5.remove();
  overlayEl5 = null;
  popup5 = null;
  nodesDraft5 = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup5(force) {
  if (!popup5) return;
  if (!force && isPopupDirty5()) {
    showPrompt5("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup5();
        refreshResults5();
      }
    }]);
    return;
  }
  const wasComputation = popup5 === "computation";
  destroyPopup5();
  if (!wasComputation) refreshResults5();
}
function showPrompt5(message, buttons) {
  if (promptEl5) promptEl5.remove();
  promptEl5 = document.createElement("div");
  promptEl5.className = "rc-overlay rc-overlay-top";
  promptEl5.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc6(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc6(b.label)}</button>`).join("")}</div></div>`;
  promptEl5.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl5.remove();
    promptEl5 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl5);
  const first = promptEl5.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor5() {
  if (promptEl5) promptEl5.remove();
  promptEl5 = null;
}
function openCycleEditor5() {
  if (promptEl5) promptEl5.remove();
  const fig = computeSaltFarmFigures();
  const current = state5.cycles > 0 ? state5.cycles : "";
  const fallback = fig && fig.timeSec > 0 ? Math.round(86400 / fig.timeSec) : 0;
  promptEl5 = document.createElement("div");
  promptEl5.className = "rc-overlay rc-overlay-top";
  promptEl5.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES5}" step="1" inputmode="numeric" data-rc-cycle-input value="${current}" placeholder="${fallback}"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl5.addEventListener("click", (e) => {
    if (e.target === promptEl5) {
      closeCycleEditor5();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit5();
  });
  promptEl5.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit5();
    }
  });
  document.body.appendChild(promptEl5);
  const input = promptEl5.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit5() {
  if (!promptEl5) return;
  const input = promptEl5.querySelector("[data-rc-cycle-input]");
  const btn = promptEl5.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    state5.cycles = isFinite(value) && value > 0 ? Math.min(value, MAX_CUSTOM_CYCLES5) : 0;
    saveState5();
    closeCycleEditor5();
    refreshResults5();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes5() {
  const draft = nodesDraft5 || {};
  const maxLevel = FARM_LEVEL_NODES.length;
  if (Object.prototype.hasOwnProperty.call(draft, "level")) {
    setSaltFarmLevel(Math.max(1, Math.min(maxLevel, Math.floor(Number(draft.level)) || 1)));
  }
  if (Object.prototype.hasOwnProperty.call(draft, "nodes")) {
    const v = Math.max(0, Math.floor(Number(draft.nodes) || 0));
    setNodeCount("Salt", Math.min(v, farmLevelMaxNodes()));
  }
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft5 = null;
  toast("\u2705 Salt nodes saved");
  renderOverlayBody5();
  refreshResults5();
}
function setMode5(id) {
  if (id === state5.mode) return;
  state5.mode = id;
  saveState5();
  refreshResults5();
}
function sculptureChanged() {
  invalidateCostCache();
  renderOverlayBody5();
  refreshResults5();
}
function onClick5(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen5 = !detailsOpen5;
    refreshResults5();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode5(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup5(open.getAttribute("data-rc-open"));
}
function onDocClick5(e) {
  if (!overlayEl5) return;
  if (promptEl5 && promptEl5.contains(e.target)) return;
  if (e.target === overlayEl5 || e.target.closest("[data-rc-close]")) {
    closePopup5(false);
    return;
  }
  if (!overlayEl5.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes5();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup5 === "computation") {
    openCycleEditor5();
    return;
  }
  const lvl = e.target.closest("[data-rc-sculpt-level]");
  if (lvl && popup5 === "computation") {
    setSculptureLevel(Number(lvl.getAttribute("data-rc-sculpt-level")));
    sculptureChanged();
    return;
  }
  const perk = e.target.closest("[data-rc-perk]");
  if (perk && popup5 === "computation") {
    const i = Number(perk.getAttribute("data-rc-perk"));
    setSculpturePerk(i, !isSculpturePerkOn(i));
    sculptureChanged();
    return;
  }
  const matBtn = e.target.closest("[data-rc-mat]");
  if (matBtn && popup5 === "computation") {
    setMaterialMode(RAKE_MODE_KEY, matBtn.getAttribute("data-rc-mat"), matBtn.getAttribute("data-rc-mode"));
    invalidateCostCache();
    renderOverlayBody5();
    refreshResults5();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup5 === "boost" && overlayEl5.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody5();
  }
}
function onDocInput5(e) {
  const t = e.target;
  if (!t || !t.dataset) return;
  if (t.dataset.rcSaltNodes != null) {
    nodesDraft5 = nodesDraft5 || {};
    nodesDraft5.nodes = t.value === "" ? 0 : Number(t.value);
  }
  if (t.dataset.rcSaltLevel != null) {
    nodesDraft5 = nodesDraft5 || {};
    nodesDraft5.level = t.value === "" ? 1 : Number(t.value);
  }
}
function onDocChange(e) {
  const t = e.target;
  if (popup5 === "nodes" && t && t.dataset && t.dataset.rcSaltLevel != null) renderOverlayBody5();
}
function onKey5(e) {
  if (e.key !== "Escape") return;
  if (promptEl5) {
    promptEl5.remove();
    promptEl5 = null;
    return;
  }
  if (popup5) closePopup5(false);
}
function onBoostsChanged5() {
  if (!host5) return;
  invalidateCostCache();
  if (popup5 === "boost") renderOverlayBody5();
  refreshResults5();
}
function onExternalChange5() {
  if (!host5) return;
  refreshResults5();
}
function mountSaltCalculator(root, appApi) {
  host5 = root;
  api5 = appApi;
  invalidateCostCache();
  loadBaseSaltMarketIfNeeded();
  state5 = loadState5();
  detailsOpen5 = false;
  syncGemRatio5();
  host5.addEventListener("click", onClick5);
  document.addEventListener("click", onDocClick5);
  document.addEventListener("input", onDocInput5);
  document.addEventListener("change", onDocChange);
  document.addEventListener("keydown", onKey5);
  window.addEventListener("guroBoostsChanged", onBoostsChanged5);
  window.addEventListener("guroGemPackChanged", onExternalChange5);
  window.addEventListener("guroPricesUpdated", onExternalChange5);
  listening5 = true;
  render5();
}
function unmountSaltCalculator() {
  invalidateCostCache();
  if (popup5) destroyPopup5();
  if (promptEl5) {
    promptEl5.remove();
    promptEl5 = null;
  }
  if (host5) {
    host5.removeEventListener("click", onClick5);
    host5.innerHTML = "";
  }
  if (listening5) {
    document.removeEventListener("click", onDocClick5);
    document.removeEventListener("input", onDocInput5);
    document.removeEventListener("change", onDocChange);
    document.removeEventListener("keydown", onKey5);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged5);
    window.removeEventListener("guroGemPackChanged", onExternalChange5);
    window.removeEventListener("guroPricesUpdated", onExternalChange5);
    listening5 = false;
  }
  host5 = null;
  api5 = null;
}
function saltCalculatorCanLeave() {
  if (!popup5) return true;
  if (isPopupDirty5()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup5();
  return true;
}

// src/rescalc_obsidian.js
var STORE_KEY6 = "guro_rc_obsidian_v1";
var MAX_CUSTOM_CYCLES6 = 1e5;
var AUTO_COLLECT_MIN_PROFIT2 = 0.2;
var NODE_NAME = "Lava Pit";
var ITEM = "Obsidian";
var MODES6 = [{
  id: "harvest",
  label: "Per Harvest"
}, {
  id: "weekly",
  label: "Weekly"
}];
var host6 = null;
var state6 = null;
var popup6 = null;
var overlayEl6 = null;
var promptEl6 = null;
var restoreFns6 = [];
var nodesDraft6 = null;
var listening6 = false;
var detailsOpen6 = false;
var savedSkillCategory6 = null;
function esc7(s) {
  return escapeHtml(String(s));
}
function loadState6() {
  const base = {
    mode: "harvest",
    season: normalizeSeason(previewSeason),
    cycles: 0
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY6) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "weekly" || raw.mode === "harvest") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      const v = Math.floor(Number(raw.cycles));
      if (isFinite(v) && v > 0) base.cycles = Math.min(v, MAX_CUSTOM_CYCLES6);
    }
  } catch (e) {
  }
  return base;
}
function saveState6() {
  try {
    localStorage.setItem(STORE_KEY6, JSON.stringify(state6));
  } catch (e) {
  }
}
function n27(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl6(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed7(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned6(n) {
  return `${signed7(n, fl6)}${FLOWER_ICON}`;
}
function flowerHtml6(n) {
  return `${fl6(n)}${FLOWER_ICON}`;
}
function autoModeFor2(material) {
  const sell = farmPanelGetMarketPriceFlower(material) || 0;
  if (!(sell > 0)) return null;
  const cost = coinsToFlower(getItemCostByName(material));
  if (!isFinite(cost)) return null;
  if (cost <= 0) return "collect";
  const net = sell * (1 - (feePercent || 0) / 100);
  return (net - cost) / cost >= AUTO_COLLECT_MIN_PROFIT2 ? "collect" : "buy";
}
function refreshAutoModes2() {
  const map = {};
  setAutoMaterialModes(map);
  invalidateCostCache();
  SEASON_ORDER.forEach((season3) => {
    const res = "Obsidian_" + season3;
    LAVA_PIT_RECIPES[season3].materials.forEach((m) => {
      if (m.name.toLowerCase() === "oil" || hasManualMaterialMode(res, m.name)) return;
      const mode = autoModeFor2(m.name);
      if (!mode) return;
      map[res + ":" + m.name] = mode;
      invalidateCostCache();
    });
  });
}
function compute6() {
  refreshAutoModes2();
  const season3 = state6.season;
  const mode = state6.mode;
  const fig = computeLavaPitFigures(season3);
  const nodes = getNodeCount(NODE_NAME) || 0;
  const sell = farmPanelGetMarketPriceFlower(ITEM) || 0;
  const feeRate = (feePercent || 0) / 100;
  const shrine = getActiveShrineDailyCost(fig.activeBoosts);
  const costPit = coinsToFlower(fig.totalMaterialsCost);
  const yieldPit = fig.yieldVal;
  const yieldAll = nodes * yieldPit;
  const grossCycle = yieldAll * sell;
  const costCycle = nodes * costPit;
  const shrineCycle = shrine.total * fig.timeSec / 86400;
  const out = {
    season: season3,
    mode,
    fig,
    nodes,
    timeSec: fig.timeSec,
    yieldPit,
    yieldAll,
    sell,
    costPit,
    grossCycle,
    costCycle,
    shrineCycle,
    feeRate,
    activeBoosts: fig.activeBoosts
  };
  const autoCycles = fig.timeSec > 0 ? Math.round(7 * 86400 / fig.timeSec) : 0;
  out.autoCycles = autoCycles;
  if (mode === "harvest") {
    out.cycles = 1;
    out.cyclesCustom = false;
    out.totalYield = yieldAll;
    out.sellable = yieldAll;
    out.gross = grossCycle;
    out.fee = grossCycle * feeRate;
    out.cost = costCycle;
    out.shrine = shrineCycle;
  } else {
    const custom = state6.cycles > 0 ? state6.cycles : void 0;
    const w = computeObsidianWeeklyProfit(fig, sell, custom);
    out.cycles = w.cyclesPerWeek;
    out.cyclesCustom = custom != null;
    out.totalYield = w.produced;
    out.sellable = w.sellable;
    out.gross = w.sellable * sell;
    out.fee = out.gross - w.revenue;
    out.cost = w.cost;
    out.shrine = shrine.total * 7;
    out.allGross = w.produced * sell;
    out.allFee = out.allGross * feeRate;
    out.allCost = w.cyclesPerWeek * costCycle;
    out.allNet = out.allGross - out.allFee - out.allCost - out.shrine;
  }
  out.net = out.gross - out.fee - out.cost - out.shrine;
  out.netCycle = grossCycle * (1 - feeRate) - costCycle - shrineCycle;
  return out;
}
function seasonCardsHtml5() {
  return SEASON_ORDER.map((s) => {
    const on = state6.season === s;
    const icon = SEASON_EMOJI[s];
    return `<button type="button" class="rc-season guro-frame${on ? " is-on" : ""}" data-rc-season="${s}" aria-pressed="${on ? "true" : "false"}">${icon}<span class="rc-season-name">${s}</span></button>`;
  }).join("");
}
function itemCellHtml() {
  return `<div class="rc-crop guro-frame is-on"><span class="rc-crop-icon">${getIcon(ITEM)}</span><span class="rc-crop-name">${ITEM}</span></div>`;
}
function tilesHtml6(r) {
  const good = r.net >= 0;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles"><div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}"><span class="rc-tile-icon">${getIcon(ITEM)}</span><span class="rc-tile-yield">${signed7(r.totalYield, n27)}</span><span class="rc-tile-net">${fl6(r.gross)}${FLOWER_ICON}</span></div></div></div>`;
}
function valueBoxHtml6(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function netBoxHtml(label, net, extra) {
  return valueBoxHtml6(label, `<span class="${net >= 0 ? "is-profit" : "is-loss"}">${signed7(net, fl6)}${FLOWER_ICON}</span>`, extra);
}
function valuesHtml6(r) {
  const weekly = r.mode === "weekly";
  const feeBox = r.feeRate > 0 ? valueBoxHtml6("Market Fee", flowerHtml6(r.fee)) : "";
  const allFeeBox = r.feeRate > 0 ? valueBoxHtml6("Market Fee", flowerHtml6(r.allFee)) : "";
  const sellLabel = weekly ? "Sellable " : "";
  const sellable = `<div class="rc-values">
    ${weekly ? valueBoxHtml6("Sellable (max " + OBSIDIAN_WEEKLY_SELL_CAP + ")", `${signed7(r.sellable, n27)}${getIcon(ITEM)}`, "rc-val-wide") : ""}
    ${valueBoxHtml6(sellLabel + "Gross", flowerHtml6(r.gross))}
    ${valueBoxHtml6(sellLabel + "Cost", flowerHtml6(r.cost))}
    ${valueBoxHtml6("Shrine Cost", flowerHtml6(r.shrine))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${netBoxHtml(sellLabel + "Net", r.net, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation">Computation</button>
  </div>`;
  if (!weekly) return sellable;
  const all = `<div class="rc-values">
    ${valueBoxHtml6("Weekly Yield", `${signed7(r.totalYield, n27)}${getIcon(ITEM)}`, "rc-val-wide")}
    ${valueBoxHtml6("Yield Gross", flowerHtml6(r.allGross))}
    ${valueBoxHtml6("Yield Cost", flowerHtml6(r.allCost))}
    ${valueBoxHtml6("Shrine Cost", flowerHtml6(r.shrine))}
    ${allFeeBox}
  </div>
  <div class="rc-net-row">
    ${netBoxHtml("Yield Net", r.allNet, "rc-val-net")}
  </div>`;
  return all + sellable;
}
function modeNoteHtml6(r) {
  const warn = r.nodes > 0 ? "" : `<div class="rc-note is-warn">Lava Pit is 0, so every result is 0. Open Nodes above and enter your lava pits.</div>`;
  const text = state6.mode === "harvest" ? `Per Harvest: one harvest of every Lava Pit. The recipe is paid for every pit and every obsidian is valued at the market price.` : `Weekly: ${OBSIDIAN_WEEKLY_SELL_CAP} obsidian can be sold per week, so only that many are counted as gross and cost. Buying is capped at ${OBSIDIAN_WEEKLY_PURCHASE_CAP} per week.`;
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen6 ? "true" : "false"}">Details</button></div>${detailsOpen6 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function pickerHtml6() {
  return `<section class="rc-block guro-frame" aria-label="Obsidian Calculator">
    <div class="rc-block-title">Obsidian Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml5()}</div>
    <div class="rc-crops" id="rcCrops">${itemCellHtml()}</div>
  </section>`;
}
function resultsHtml6() {
  const r = compute6();
  return `<section class="rc-block guro-frame" aria-label="Obsidian results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES6.map((m) => `<button type="button" class="rc-mode guro-frame${state6.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state6.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="nodes">Nodes</button>
    </div>
    ${modeNoteHtml6(r)}
    <div id="rcResults">${tilesHtml6(r)}${valuesHtml6(r)}</div>
  </section>`;
}
function render6() {
  if (!host6) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host6.innerHTML = pickerHtml6() + resultsHtml6();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults6() {
  if (!host6) return;
  const blocks = host6.querySelectorAll(".rc-block");
  if (!blocks[1]) {
    render6();
    return;
  }
  const tmp = document.createElement("div");
  tmp.innerHTML = resultsHtml6();
  blocks[1].replaceWith(tmp.firstElementChild);
  if (popup6 === "computation") renderOverlayBody6();
}
function effectParts6(b) {
  const y = [];
  const t = [];
  const c = [];
  if (b.yieldAdd) y.push(`${b.yieldAdd > 0 ? "+" : ""}${n27(b.yieldAdd)} yield`);
  if (b.timeMult) t.push(`\xD7${b.timeMult} time`);
  if (b.materialQtyMult) c.push(`\xD7${b.materialQtyMult} materials`);
  return {
    yield: y,
    time: t,
    cost: c
  };
}
function appliedBoostHtml6(r) {
  const groups = {
    yield: [],
    time: [],
    cost: []
  };
  r.activeBoosts.forEach((b) => {
    const p = effectParts6(b);
    ["yield", "time", "cost"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc7(b.name)}</span><span class="rc-boost-eff">${esc7(p[k].join(", "))}</span></div>`);
    });
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Yield Boost", groups.yield) + section("Time Boost", groups.time) + section("Material Boost", groups.cost);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv6(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function totalCycleHtml6(r) {
  const val = n27(r.cycles);
  if (r.mode !== "weekly") return val;
  return `<span class="rc-cycle-val"><span>${val}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${ITEM}">Edit</button></span>`;
}
function recipeConfigHtml(r) {
  const res = "Obsidian_" + r.season;
  const btn = (m, mode, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${m.mode === mode ? " active" : ""}" data-rc-res="${esc7(res)}" data-rc-mat="${esc7(m.name)}" data-rc-mode="${mode}">${label}</button>`;
  const rows = r.fig.breakdown.map((m) => {
    const tog = m.name.toLowerCase() === "oil" ? `<span class="es-toolcfg-free">Always Collect</span>` : `<span class="es-toolcfg-tog">${btn(m, "collect", "Collect")}${btn(m, "buy", "Buy")}</span>`;
    const unit = m.mode === "buy" ? flowerHtml6(coinsToFlower(m.unitCost)) : `${fl6(m.unitCost)}${COIN_ICON}`;
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n27(m.qty)}</span>${getIcon(m.name)}<span class="rc-kv-sub">${m.mode === "buy" ? "market" : "collect"} @ ${unit}/u</span></span>${tog}</div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">${esc7(r.season)} Recipe (per Lava Pit)</div>
    <div class="rc-tool-cfg"><div class="rc-tool-name">${getIcon(NODE_NAME)}<span>${NODE_NAME}</span></div>${rows}</div></div>`;
}
function computationCardHtml6(r) {
  const modeLabel = r.mode === "harvest" ? "Per Harvest" : "Weekly";
  const weeklyRows = r.mode === "weekly" ? `${kv6("Total Cycle", totalCycleHtml6(r), "rc-kv-wide")}${kv6("Produced / Week", `${signed7(r.totalYield, n27)}${getIcon(ITEM)}`)}${kv6("Sellable (cap " + OBSIDIAN_WEEKLY_SELL_CAP + ")", `${signed7(r.sellable, n27)}${getIcon(ITEM)}`)}` : `${kv6("Total Yield", `${signed7(r.totalYield, n27)}${getIcon(ITEM)}`, "rc-kv-wide")}`;
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(ITEM)}</span><span class="rc-comp-name">${ITEM} \xB7 ${esc7(r.season)}</span><span class="rc-comp-nodes">${getIcon(NODE_NAME)} ${n27(r.nodes)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv6("Growth Time", esc7(formatDuration(r.timeSec)), "rc-kv-wide")}
      ${kv6("Yield / Pit", `${signed7(r.yieldPit, n27)}${getIcon(ITEM)}`)}
      ${kv6("Yield / Harvest", `${signed7(r.yieldAll, n27)}${getIcon(ITEM)}`)}
      ${kv6("Market Price / Unit", flowerSigned6(r.sell))}
      ${kv6("Gross / Harvest", flowerSigned6(r.grossCycle))}
      ${kv6("Cost / Pit", flowerHtml6(r.costPit))}
      ${kv6("Cost / Harvest", flowerHtml6(r.costCycle))}
      ${kv6("Shrine / Harvest", flowerHtml6(r.shrineCycle))}
      ${kv6("Net / Harvest", `<span class="${r.netCycle >= 0 ? "is-profit" : "is-loss"}">${signed7(r.netCycle, fl6)}${FLOWER_ICON}</span>`)}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${weeklyRows}
      ${r.mode === "weekly" ? kv6("Yield Gross", flowerSigned6(r.allGross)) + kv6("Yield Cost", flowerHtml6(r.allCost)) + kv6("Yield Net", `<span class="${r.allNet >= 0 ? "is-profit" : "is-loss"}">${signed7(r.allNet, fl6)}${FLOWER_ICON}</span>`, "rc-kv-wide") : ""}
      ${kv6(r.mode === "weekly" ? "Sellable Gross" : "Total Gross", flowerSigned6(r.gross))}
      ${kv6(r.mode === "weekly" ? "Sellable Cost" : "Total Cost", flowerHtml6(r.cost))}
      ${kv6("Total Shrine Cost", flowerHtml6(r.shrine))}
      ${r.feeRate > 0 ? kv6("Market Fee", flowerHtml6(r.fee)) : ""}
      ${kv6(r.mode === "weekly" ? "Sellable Net" : "Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed7(r.net, fl6)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml6(r)}
    ${recipeConfigHtml(r)}
  </article>`;
}
function computationBodyHtml6() {
  return computationCardHtml6(compute6());
}
function boostBodyHtml6() {
  const subjects = [{
    name: ITEM,
    icon: getIcon(ITEM)
  }];
  const boosts = BOOSTS.filter((b) => b.category === "resources" && b.scope === "lavaPit" && b.source !== "skill" && !b.hiddenFromOwnPanel);
  const html = boostsBySubjectHtml({
    subjects,
    boosts,
    appliesTo: () => true,
    unit: "pits",
    allLabel: "Boost for Obsidian"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${ITEM}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function nodesBodyHtml6() {
  const value = nodesDraft6 == null ? getNodeCount(NODE_NAME) : nodesDraft6;
  return `<div class="rc-pop-hint">Enter how many Lava Pits you have, then press Save.</div>
  <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon(NODE_NAME)}</span><span class="rc-node-text"><span class="rc-node-name">${NODE_NAME}</span><span class="rc-node-used">Used by: ${ITEM}</span></span><input type="number" min="0" step="1" inputmode="numeric" id="rcNodesInput" value="${value ? value : ""}" placeholder="0"></label>`;
}
function popupTitle6() {
  if (popup6 === "skills") return "Obsidian Skills";
  if (popup6 === "boost") return "Obsidian Boosts";
  if (popup6 === "nodes") return "Obsidian Nodes";
  return "Computation";
}
function popupBodyHtml6() {
  if (popup6 === "boost") return boostBodyHtml6();
  if (popup6 === "nodes") return nodesBodyHtml6();
  if (popup6 === "computation") return computationBodyHtml6();
  return `<div class="rc-pop-hint">Mining skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow6(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns6.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed6() {
  while (restoreFns6.length) restoreFns6.pop()();
}
function setupBorrowed6() {
  if (popup6 === "skills") {
    savedSkillCategory6 = skillCategory;
    setSkillCategory("mining");
    borrow6("ascensionBar", "rcAscSlot");
    borrow6("skillListWrap", "rcSkillSlot");
    borrow6("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup6 === "boost") {
    borrow6("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed6() {
  releaseBorrowed6();
  if (savedSkillCategory6 != null) {
    setSkillCategory(savedSkillCategory6);
    savedSkillCategory6 = null;
    renderSkillPanel();
  }
}
function footerHtml6() {
  if (popup6 === "nodes") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup6 === "skills" || popup6 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml6() {
  return `<div class="rc-pop guro-frame${popup6 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle6()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle6()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml6()}</div>
    <div class="rc-pop-foot">${footerHtml6()}</div>
  </div>`;
}
function renderOverlayBody6() {
  if (!overlayEl6) return;
  const body = overlayEl6.querySelector("#rcPopBody");
  if (!body) return;
  if (popup6 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml6();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty6() {
  if (popup6 === "skills" || popup6 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup6 === "nodes") return nodesDraft6 != null && Number(nodesDraft6) !== (getNodeCount(NODE_NAME) || 0);
  return false;
}
function openPopup6(kind) {
  if (popup6) return;
  popup6 = kind;
  nodesDraft6 = null;
  overlayEl6 = document.createElement("div");
  overlayEl6.className = "rc-overlay";
  overlayEl6.innerHTML = overlayHtml6();
  document.body.appendChild(overlayEl6);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl6.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed6();
}
function destroyPopup6() {
  teardownBorrowed6();
  if (overlayEl6) overlayEl6.remove();
  overlayEl6 = null;
  popup6 = null;
  nodesDraft6 = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup6(force) {
  if (!popup6) return;
  if (!force && isPopupDirty6()) {
    showPrompt6("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup6();
        refreshResults6();
      }
    }]);
    return;
  }
  const wasComputation = popup6 === "computation";
  destroyPopup6();
  if (!wasComputation) refreshResults6();
}
function showPrompt6(message, buttons) {
  if (promptEl6) promptEl6.remove();
  promptEl6 = document.createElement("div");
  promptEl6.className = "rc-overlay rc-overlay-top";
  promptEl6.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc7(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc7(b.label)}</button>`).join("")}</div></div>`;
  promptEl6.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl6.remove();
    promptEl6 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl6);
  const first = promptEl6.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor6() {
  if (promptEl6) promptEl6.remove();
  promptEl6 = null;
}
function openCycleEditor6() {
  if (promptEl6) promptEl6.remove();
  const current = state6.cycles > 0 ? state6.cycles : "";
  const fallback = compute6().autoCycles;
  promptEl6 = document.createElement("div");
  promptEl6.className = "rc-overlay rc-overlay-top";
  promptEl6.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES6}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl6.addEventListener("click", (e) => {
    if (e.target === promptEl6) {
      closeCycleEditor6();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit6();
  });
  promptEl6.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit6();
    }
  });
  document.body.appendChild(promptEl6);
  const input = promptEl6.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit6() {
  if (!promptEl6) return;
  const input = promptEl6.querySelector("[data-rc-cycle-input]");
  const btn = promptEl6.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    state6.cycles = isFinite(value) && value > 0 ? Math.min(value, MAX_CUSTOM_CYCLES6) : 0;
    saveState6();
    closeCycleEditor6();
    refreshResults6();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveNodes6() {
  const v = Math.max(0, Math.floor(Number(nodesDraft6 == null ? getNodeCount(NODE_NAME) : nodesDraft6) || 0));
  setNodeCount(NODE_NAME, v);
  invalidateCostCache();
  renderLibraryLists();
  renderBoostPanel();
  updateCalcSummary();
  nodesDraft6 = null;
  toast("\u2705 Lava pits saved");
  renderOverlayBody6();
  refreshResults6();
}
function setMode6(id) {
  if (id === state6.mode) return;
  state6.mode = id;
  saveState6();
  refreshResults6();
}
function onClick6(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen6 = !detailsOpen6;
    refreshResults6();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state6.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state6.season);
    invalidateCostCache();
    saveState6();
    const seasons = host6.querySelector("#rcSeasons");
    if (seasons) seasons.innerHTML = seasonCardsHtml5();
    refreshResults6();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode6(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup6(open.getAttribute("data-rc-open"));
}
function onDocClick6(e) {
  if (!overlayEl6) return;
  if (promptEl6 && promptEl6.contains(e.target)) return;
  if (e.target === overlayEl6 || e.target.closest("[data-rc-close]")) {
    closePopup6(false);
    return;
  }
  if (!overlayEl6.contains(e.target)) return;
  if (e.target.closest("#rcNodesSave")) {
    saveNodes6();
    return;
  }
  if (e.target.closest("[data-rc-edit-cycle]") && popup6 === "computation") {
    openCycleEditor6();
    return;
  }
  const matBtn = e.target.closest("[data-rc-mat]");
  if (matBtn && popup6 === "computation") {
    setMaterialMode(matBtn.getAttribute("data-rc-res"), matBtn.getAttribute("data-rc-mat"), matBtn.getAttribute("data-rc-mode"));
    invalidateCostCache();
    renderOverlayBody6();
    refreshResults6();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup6 === "boost" && overlayEl6.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody6();
  }
}
function onDocInput6(e) {
  if (e.target && e.target.id === "rcNodesInput") nodesDraft6 = e.target.value === "" ? 0 : Number(e.target.value);
}
function onKey6(e) {
  if (e.key !== "Escape") return;
  if (promptEl6) {
    promptEl6.remove();
    promptEl6 = null;
    return;
  }
  if (popup6) closePopup6(false);
}
function onBoostsChanged6() {
  if (!host6) return;
  invalidateCostCache();
  if (popup6 === "boost") renderOverlayBody6();
  refreshResults6();
}
function onExternalChange6() {
  if (!host6) return;
  refreshResults6();
}
function mountObsidianCalculator(root) {
  host6 = root;
  loadBaseCropsIfNeeded();
  invalidateCostCache();
  state6 = loadState6();
  setSeasonOverride(state6.season);
  invalidateCostCache();
  detailsOpen6 = false;
  host6.addEventListener("click", onClick6);
  document.addEventListener("click", onDocClick6);
  document.addEventListener("input", onDocInput6);
  document.addEventListener("keydown", onKey6);
  window.addEventListener("guroBoostsChanged", onBoostsChanged6);
  window.addEventListener("guroGemPackChanged", onExternalChange6);
  window.addEventListener("guroPricesUpdated", onExternalChange6);
  listening6 = true;
  render6();
}
function unmountObsidianCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  setAutoMaterialModes({});
  invalidateCostCache();
  if (popup6) destroyPopup6();
  if (promptEl6) {
    promptEl6.remove();
    promptEl6 = null;
  }
  if (host6) {
    host6.removeEventListener("click", onClick6);
    host6.innerHTML = "";
  }
  if (listening6) {
    document.removeEventListener("click", onDocClick6);
    document.removeEventListener("input", onDocInput6);
    document.removeEventListener("keydown", onKey6);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged6);
    window.removeEventListener("guroGemPackChanged", onExternalChange6);
    window.removeEventListener("guroPricesUpdated", onExternalChange6);
    listening6 = false;
  }
  host6 = null;
}
function obsidianCalculatorCanLeave() {
  if (!popup6) return true;
  if (isPopupDirty6()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup6();
  return true;
}

// src/rescalc_animals.js
var STORE_KEY7 = "guro_rc_animals_v1";
var MAX_CUSTOM_CYCLES7 = 1e5;
var BRISTLE_SPICE_KEYS = ["none", "saltLick", "honeyTreat", "truffleSeasoning"];
var SPICE_LABELS = {
  saltLick: "Salt Lick",
  honeyTreat: "Honey Treat",
  truffleSeasoning: "Truffle Seasoning"
};
var SPICE_EFFECTS = {
  saltLick: "\xD71.05 yield",
  honeyTreat: "\xD70.75 feed",
  truffleSeasoning: "\xD70.5 sleep"
};
var TOOL_LABELS = {
  pettingHand: "Petting Hand",
  brush: "Brush",
  musicBox: "Music Box"
};
var host7 = null;
var state7 = null;
var popup7 = null;
var overlayEl7 = null;
var promptEl7 = null;
var restoreFns7 = [];
var animalsDraft = null;
var listening7 = false;
var detailsOpen7 = false;
var levelsOpen = false;
var bristleInfoOpen = false;
function esc8(s) {
  return escapeHtml(String(s));
}
function typeNames() {
  return Object.keys(ANIMAL_DATA);
}
function isType(n) {
  return !!ANIMAL_DATA[n];
}
function labelOf(type) {
  return ANIMAL_DATA[type].label;
}
function iconOf(type) {
  return getIcon(labelOf(type));
}
function loadState7() {
  const base = {
    selected: [],
    cycles: {},
    bristles: false,
    bristleBasis: "net",
    bristleOpts: {
      medicine: true,
      spice: null,
      mud: null
    }
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY7) || "null");
    if (raw && typeof raw === "object") {
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter(isType);
      base.bristles = raw.bristles === true;
      base.bristleBasis = raw.bristleBasis === "gross" ? "gross" : "net";
      if (raw.bristleOpts && typeof raw.bristleOpts === "object") {
        base.bristleOpts.medicine = raw.bristleOpts.medicine !== false;
        base.bristleOpts.spice = BRISTLE_SPICE_KEYS.includes(raw.bristleOpts.spice) ? raw.bristleOpts.spice : raw.bristleOpts.spice === false ? "none" : null;
        base.bristleOpts.mud = typeof raw.bristleOpts.mud === "boolean" ? raw.bristleOpts.mud : null;
      }
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (isType(k) && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES7);
      });
    }
  } catch (e) {
  }
  return base;
}
function saveState7() {
  try {
    localStorage.setItem(STORE_KEY7, JSON.stringify(state7));
  } catch (e) {
  }
}
function n28(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl7(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed8(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned7(n) {
  return `${signed8(n, fl7)}${FLOWER_ICON}`;
}
function flowerHtml7(n) {
  return `${fl7(n)}${FLOWER_ICON}`;
}
function priceOf(name) {
  const m = marketItems.find((x) => (x.name || "").toLowerCase() === String(name).toLowerCase());
  return m ? m.flowerPrice || 0 : 0;
}
function feedCrops() {
  const set = [];
  Object.keys(FEED_RECIPE).forEach((k) => FEED_RECIPE[k].forEach((r) => {
    if (!set.includes(r.crop)) set.push(r.crop);
  }));
  if (getKaleMixKaleQty() != null && !set.includes("Kale")) set.push("Kale");
  return set;
}
function compute7(type) {
  const fig = computeAnimalTypeFigures(type);
  const qty = fig.qty;
  const autoCycles = Math.max(1, Math.round(86400 / fig.cycleTimeSec));
  const custom = state7.cycles[type] > 0 ? state7.cycles[type] : 0;
  const cycles = qty > 0 ? custom || autoCycles : 0;
  const week = qty > 0 ? computeAnimalWeeklyFigures(type, cycles) : null;
  const out = {
    type,
    label: labelOf(type),
    fig,
    qty,
    level: fig.level,
    autoCycles,
    cycles,
    cyclesCustom: custom > 0,
    week,
    products: fig.products,
    yields: week ? week.yieldsWeek : fig.products.map(() => 0),
    gross: 0,
    fee: 0,
    feed: 0,
    medicine: 0,
    spice: 0,
    shrine: 0,
    net: 0
  };
  out.totalYield = out.yields.reduce((a, b) => a + b, 0);
  if (week) {
    out.gross = week.grossRevenueWeekWithSpice;
    out.fee = week.grossRevenueWeekWithSpice - week.netRevenueWeekWithSpice;
    out.feed = week.feedCostFlowerWeek;
    out.medicine = week.medicineCostFlowerWeek;
    out.spice = week.consumablesCostFlowerWeek;
    out.shrine = (fig.shrineCostFlowerPerCyclePerAnimal || 0) * qty * cycles;
    out.net = week.profitWeekWithSpice;
  }
  const feeFrac = (feePercent || 0) / 100;
  const prodGross = out.products.map((p, i) => out.yields[i] * priceOf(p));
  const prodGrossSum = prodGross.reduce((a, b) => a + b, 0);
  const costTotal = out.gross - out.fee - out.net;
  out.productRows = out.products.map((p, i) => {
    const share = prodGrossSum > 0 ? prodGross[i] / prodGrossSum : 1 / Math.max(1, out.products.length);
    const gross = week ? prodGross[i] : 0;
    return {
      name: p,
      qty: out.yields[i],
      gross,
      net: week ? gross * (1 - feeFrac) - share * costTotal : 0
    };
  });
  const cycleGross = fig.products.reduce((s, p, i) => s + fig.yields[i] * qty * priceOf(p), 0);
  out.cycleGross = cycleGross;
  out.cycleFeed = coinsToFlower(fig.feedCostCoins) * qty;
  out.cycleMedicine = fig.medicineFlowerPerLevel * qty;
  out.cycleSpice = fig.consumablesFlowerPerLevel * qty;
  out.cycleShrine = (fig.shrineCostFlowerPerCyclePerAnimal || 0) * qty;
  out.cycleNet = cycleGross * (1 - (feePercent || 0) / 100) - out.cycleFeed - out.cycleMedicine - out.cycleSpice - out.cycleShrine;
  return out;
}
function computeAll5() {
  invalidateCostCache();
  return state7.selected.filter(isType).map(compute7);
}
function totalsOf5(rows) {
  const t = {
    gross: 0,
    fee: 0,
    feed: 0,
    medicine: 0,
    spice: 0,
    shrine: 0,
    net: 0,
    products: []
  };
  rows.forEach((r) => {
    r.productRows.forEach((pr) => {
      let e = t.products.find((x) => x.name === pr.name);
      if (!e) {
        e = {
          name: pr.name,
          gross: 0,
          net: 0
        };
        t.products.push(e);
      }
      e.gross += pr.gross;
      e.net += pr.net;
    });
    t.gross += r.gross;
    t.fee += r.fee;
    t.feed += r.feed;
    t.medicine += r.medicine;
    t.spice += r.spice;
    t.shrine += r.shrine;
    t.net += r.net;
  });
  return t;
}
function cropCellsHtml5() {
  const animals = typeNames().map((n) => {
    const on = state7.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${iconOf(n)}</span><span class="rc-crop-name">${esc8(labelOf(n))}</span><input type="checkbox" data-rc-crop="${esc8(n)}"${on ? " checked" : ""} aria-label="${esc8(labelOf(n))}"></label>`;
  }).join("");
  const bon = state7.bristles;
  const bristles = `<label class="rc-crop guro-frame${bon ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon("Pig Bristles")}</span><span class="rc-crop-name">Bristles</span><input type="checkbox" data-rc-bristles${bon ? " checked" : ""} aria-label="Bristles"></label>`;
  return animals + bristles;
}
function focusTypes() {
  const list = state7.selected.filter(isType);
  if (state7.bristles && !list.includes("pig") && isType("pig")) list.push("pig");
  return list;
}
function bristleOpts() {
  return {
    medicine: state7.bristleOpts.medicine,
    spice: state7.bristleOpts.spice,
    mud: state7.bristleOpts.mud
  };
}
function bristleMedicineHtml() {
  const r = compute7("pig");
  const view = Object.assign({}, r, {
    fig: Object.assign({}, r.fig, {
      mudActive: bristleMudOn()
    })
  });
  const html = medicineConfigHtml(view);
  return html.replace('<div class="rc-tool-cfg">', '<div class="rc-tool-cfg"><div class="rc-note">Medicine only costs something when your Pig heads and sick heads are above 0 and Mud is off.</div>');
}
function bristleSpiceConfigHtml() {
  const key = bristleSpiceKey();
  const name = key === "none" ? null : SPICE_LABELS[key];
  const rows = name ? spiceIngredientRowsHtml(name) : `<div class="rc-boost-none">No consumable selected</div>`;
  return `<div class="rc-group"><div class="rc-comp-sub">Spice Rack${name ? " (" + esc8(name) + ")" : ""}</div><div class="rc-tool-cfg">${rows}</div></div>`;
}
function bristleMudOn() {
  return state7.bristleOpts.mud == null ? isBoostActive("pig_mud") : state7.bristleOpts.mud;
}
function bristleSpiceKey() {
  if (state7.bristleOpts.spice != null) return state7.bristleOpts.spice;
  return getSpiceEffectForAnimalType("pig").activeKey || "none";
}
function bristleSpiceRowHtml() {
  const cur = bristleSpiceKey();
  const btn = (key, text) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${cur === key ? " active" : ""}" data-rc-bopt="spice:${key}">${text}</button>`;
  return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Spice Rack</span></span><span class="es-toolcfg-tog">${btn("none", "None")}${btn("saltLick", "Salt Lick")}${btn("honeyTreat", "Honey Treat")}${btn("truffleSeasoning", "Truffle Seasoning")}</span></div>`;
}
function bristleToggleHtml(key, iconName, label, on) {
  const btn = (v, text, active) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${active ? " active" : ""}" data-rc-bopt="${key}:${v}">${text}</button>`;
  return `<div class="rc-tool-mat"><span class="rc-tool-mat-item">${getIcon(iconName)}<span class="rc-tool-mat-name">${label}</span></span><span class="es-toolcfg-tog">${btn("off", "Off", !on)}${btn("on", "On", on)}</span></div>`;
}
function bristleOptionsHtml() {
  const rows = bristleToggleHtml("medicine", "Barn Delight", "Medicine", state7.bristleOpts.medicine) + bristleToggleHtml("mud", "Mud", "Mud", bristleMudOn()) + bristleSpiceRowHtml();
  return `<div class="rc-group"><div class="rc-comp-sub">Cost Options</div><div class="rc-tool-cfg">${rows}</div></div>`;
}
function listQty(map) {
  return Object.keys(map).filter((k) => map[k] > 0).map((k) => `<span>${getIcon(k)} ${esc8(k)} \xD7${n28(map[k])}</span>`).join("<br>") || "\u2014";
}
function bristleData() {
  invalidateCostCache();
  const plan = computePigBristlesPlan(state7.bristleBasis, 0, bristleOpts());
  const feeFrac = (feePercent || 0) / 100;
  const priced = plan.bristlePrice > 0;
  const seen = {};
  const rows = [];
  plan.rows.forEach((r) => {
    if (seen[r.level]) return;
    seen[r.level] = true;
    const grossValue = r.valueFlower;
    const tax = grossValue * feeFrac;
    const value = grossValue - tax;
    const profit = priced ? value - r.costFlower : 0;
    rows.push(Object.assign({}, r, {
      unitPrice: plan.bristlePrice,
      grossValue,
      tax,
      value,
      profit,
      profitPerDay: priced ? profit / Math.max(1e-9, r.days) : 0
    }));
  });
  rows.forEach((r, i) => {
    const prev = rows[i - 1];
    r.marginal = prev && r.bristles > prev.bristles ? (r.costFlower - prev.costFlower) / (r.bristles - prev.bristles) : null;
  });
  const pick = (better) => rows.reduce((b, r) => !b || better(r, b) ? r : b, null);
  return {
    rows,
    priced,
    price: plan.bristlePrice,
    buyFlower: plan.buyFlower,
    feeFrac,
    bestProfit: priced ? pick((r, b) => r.profit > b.profit) : null,
    cheapest: pick((r, b) => r.costPerBristle < b.costPerBristle),
    most: pick((r, b) => r.bristles > b.bristles || r.bristles === b.bristles && r.costFlower < b.costFlower),
    fastest: pick((r, b) => r.perDay > b.perDay)
  };
}
function bristleBoxHtml(label, row, subFn) {
  if (!row) return valueBoxHtml7(label, "\u2014");
  return valueBoxHtml7(label, `Lv${row.level} \xB7 ${n28(row.bristles)}${getIcon("Pig Bristles")}`, "", `<span class="rc-kv-sub">${subFn(row)}</span>`);
}
function bristleTileHtml(r, data) {
  const good = !data.priced || r.profit >= 0;
  const star = data.bestProfit && data.bestProfit.level === r.level ? " \u2605" : "";
  const profit = data.priced ? flowerSigned7(r.profit) : "\u2014";
  return `<div class="rc-tile rc-tile-animal guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-level="${r.level}"><span class="rc-tile-icon">${iconOf("pig")}</span><span class="rc-tile-prods"><span class="rc-tile-prod"><span class="rc-tile-pq">Lv${r.level}${star}</span><span class="rc-tile-pn">\xD7${n28(r.bristles)}${getIcon("Pig Bristles")}</span><span class="rc-tile-pv">${profit}</span></span><span class="rc-tile-prod"><span class="rc-tile-pn">Cost ${flowerHtml7(r.costFlower)}</span></span></span></div>`;
}
function bristlesBlockHtml() {
  if (!state7.bristles) return "";
  const data = bristleData();
  const tools = `<div class="rc-tools"><button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button><button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button><button type="button" class="rc-tool guro-frame" data-rc-open="animals">Animals</button></div>`;
  const note = `<div class="rc-note">Medicine uses your sick heads estimate. Spice uses the consumable you picked in the Pig computation. Mud follows your Boost setting until you change it here, and with Mud on there is no sickness and feed XP is higher. Cost is the Pig, feed, medicine and Mud or spice only. Truffle sold on the way is shown separately and is not counted in the Bristles cost or profit. Each level buys a new Pig, feeds it from Lv1 with your current skills, boosts, Mud and spice settings, then trades it in at that level. Pigs run in parallel, so more Pigs cost more but not more time.</div>`;
  const infoRow = `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-binfo aria-expanded="${bristleInfoOpen ? "true" : "false"}">Info</button></div>${bristleInfoOpen ? note : ""}${data.priced ? "" : `<div class="rc-note is-warn">Pig Bristles has no market price yet, so value and profit are not shown.</div>`}`;
  if (!data.rows.length) return `<section class="rc-block guro-frame" aria-label="Bristles results"><div class="rc-block-title">Bristles Calculator</div>${tools}${bristleOptionsHtml()}<div class="rc-empty">No tradeable Pig level found.</div></section>`;
  const boxes = `<div class="rc-values">
    ${bristleBoxHtml("Best Profit", data.bestProfit, (r) => `${flowerSigned7(r.profit)} per pig`)}
    ${bristleBoxHtml("Cheapest / Bristle", data.cheapest, (r) => `${flowerHtml7(r.costPerBristle)} each`)}
    ${bristleBoxHtml("Most Bristles", data.most, (r) => `${flowerHtml7(r.costFlower)} cost`)}
    ${bristleBoxHtml("Most / Day", data.fastest, (r) => `${n28(r.perDay)} per day`)}
  </div>`;
  const tiles = `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles rc-tiles-animals rc-tiles-bristles">${data.rows.map((r) => bristleTileHtml(r, data)).join("")}</div></div>`;
  return `<section class="rc-block guro-frame" aria-label="Bristles results">
    <div class="rc-block-title">Bristles Calculator</div>
    ${tools}
    ${bristleOptionsHtml()}
    ${infoRow}
    ${tiles}
    ${boxes}
    <div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-open="bristles">Computation</button></div>
  </section>`;
}
function bristleCardHtml(r, data) {
  const icon = getIcon("Pig Bristles");
  const profit = data.priced ? `<span class="${r.profit >= 0 ? "is-profit" : "is-loss"}">${signed8(r.profit, fl7)}${FLOWER_ICON}</span>` : "\u2014";
  const profitDay = data.priced ? `<span class="${r.profitPerDay >= 0 ? "is-profit" : "is-loss"}">${signed8(r.profitPerDay, fl7)}${FLOWER_ICON}</span>` : "\u2014";
  const marginal = r.marginal != null ? flowerHtml7(r.marginal) : "\u2014";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${iconOf("pig")}</span><span class="rc-comp-name">Pig \xB7 Lv${r.level}</span><span class="rc-comp-nodes">${icon} ${n28(r.bristles)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv7("Cycles", n28(r.cycles))}
      ${kv7("Time", esc8(formatDuration(r.days * 86400)))}
      ${kv7("Bristles / Trade-in", `${n28(r.bristles)}${icon}`)}
      ${kv7("Bristles / Day", `${n28(r.perDay)}${icon}`)}
      ${kv7("Total Feeds", n28(r.feeds))}
      ${kv7("Feed Qty", n28(r.feedQty))}
      ${kv7("Feed Used", listQty(r.slops), "rc-kv-wide")}
      ${kv7("Slop Ingredients", listQty(r.ingredients), "rc-kv-wide")}
      ${kv7("Pig Price", flowerHtml7(data.buyFlower))}
      ${kv7("Feed Cost", flowerHtml7(r.feedFlower))}
      ${kv7("Medicine Cost", flowerHtml7(r.medicineFlower))}
      ${kv7("Mud Used", r.mudOn ? `${getIcon("Mud")} \xD7${n28(r.mudUnits)}` : "Off")}
      ${kv7("Mud Cost", flowerHtml7(r.mudFlower))}
      ${kv7("Spice Used", r.spiceKey ? `${getIcon(SPICE_LABELS[r.spiceKey])} ${esc8(SPICE_LABELS[r.spiceKey])} \xD7${n28(r.spiceUnits)}` : "None")}
      ${kv7("Spice Cost", flowerHtml7(r.spiceFlower))}
      ${r.produceQty > 0 ? kv7(`${esc8(r.produceName)} Yield (${r.produceMinLv === r.produceMaxLv ? "Lv" + r.produceMinLv : "Lv" + r.produceMinLv + "-" + r.produceMaxLv})`, `+${n28(r.produceQty)}${getIcon(r.produceName)} (${flowerHtml7(r.produceFlower)})`, "rc-kv-wide") : ""}
      ${kv7("Total Cost", flowerHtml7(r.costFlower))}
      ${kv7("Cost / Bristle", flowerHtml7(r.costPerBristle))}
      ${kv7("Extra Cost / Bristle", marginal)}
      ${kv7("Market Price / Unit", data.priced ? flowerHtml7(r.unitPrice) : "\u2014")}
      ${kv7("Bristles Value", data.priced ? flowerHtml7(r.grossValue) : "\u2014")}
      ${kv7(`Tax${data.feeFrac > 0 ? " (" + n28(data.feeFrac * 100) + "%)" : ""}`, data.priced ? flowerHtml7(r.tax) : "\u2014")}
      ${kv7("Net Value", data.priced ? flowerHtml7(r.value) : "\u2014")}
      ${kv7("Profit / Day", profitDay)}
      ${kv7("Profit / Pig", profit, "rc-kv-wide rc-kv-net")}
    </div></div>
  </article>`;
}
function bristlesBodyHtml() {
  const data = bristleData();
  if (!data.rows.length) return `<div class="rc-empty">No tradeable Pig level found.</div>`;
  const hint = `<div class="rc-pop-hint">Cost per Pig for every level it can be traded in at.${(data.feeFrac || 0) > 0 ? ` The ${feePercent}% tax is taken from Bristles Value to get Net Value.` : ""} Profit / Pig is Net Value minus Total Cost, so a negative Total Cost is added to your profit. Extra Cost / Bristle is what you pay for each additional Bristle compared with the level before.</div>`;
  return hint + feedConfigHtml({
    type: "pig"
  }) + bristleMedicineHtml() + bristleSpiceConfigHtml() + data.rows.map((r) => bristleCardHtml(r, data)).join("");
}
function tileProductHtml(pr) {
  return `<span class="rc-tile-prod"><span class="rc-tile-pq">\xD7${n28(pr.qty)}</span><span class="rc-tile-pi">${getIcon(pr.name)}</span><span class="rc-tile-pn">${esc8(pr.name)}</span><span class="rc-tile-pv">${flowerHtml7(pr.gross)}</span></span>`;
}
function tilesHtml7(rows) {
  if (!rows.length) return `<div class="rc-empty">No animals selected yet. Tick an animal above to include it in the calculation.</div>`;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles rc-tiles-animals">${rows.map((r) => {
    const good = r.net >= 0;
    return `<div class="rc-tile rc-tile-animal guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-tile="${esc8(r.type)}"><span class="rc-tile-icon">${iconOf(r.type)}</span><span class="rc-tile-prods">${r.productRows.map(tileProductHtml).join("")}</span></div>`;
  }).join("")}</div></div>`;
}
function valueBoxHtml7(label, html, extra, splitHtml) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span>${splitHtml || ""}</div>`;
}
function splitRowsHtml(list, key, signedNet) {
  if (!list.length) return "";
  return `<span class="rc-val-split">${list.map((e) => `<span class="rc-val-split-row"><span class="rc-val-split-name">${getIcon(e.name)}<span>${esc8(e.name)}</span></span><span class="rc-val-split-num${signedNet ? e[key] >= 0 ? " is-profit" : " is-loss" : ""}">${signedNet ? signed8(e[key], fl7) : fl7(e[key])}${FLOWER_ICON}</span></span>`).join("")}</span>`;
}
function valuesHtml7(rows) {
  const t = totalsOf5(rows);
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml7("Market Fee", flowerHtml7(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml7("Gross", flowerHtml7(t.gross), "rc-val-wide", splitRowsHtml(t.products, "gross", false))}
    ${valueBoxHtml7("Feed Cost", flowerHtml7(t.feed))}
    ${valueBoxHtml7("Medicine Cost", flowerHtml7(t.medicine))}
    ${valueBoxHtml7(spiceLabelFor(rows) + " Cost", flowerHtml7(t.spice))}
    ${valueBoxHtml7("Shrine Cost", flowerHtml7(t.shrine))}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml7("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed8(t.net, fl7)}${FLOWER_ICON}</span>`, "rc-val-net", splitRowsHtml(t.products, "net", true))}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function feedExpRowsHtml(table, keys) {
  return keys.map((key) => {
    const ranges = [];
    for (let idx = 0; idx < 15; idx++) {
      const xp = table[idx][key];
      const last = ranges[ranges.length - 1];
      if (last && last.xp === xp) last.to = idx + 1;
      else ranges.push({ xp, from: idx + 1, to: idx + 1 });
    }
    return ranges.map((r) => `<div class="ct-trow an-lv-row an-fd-row"><span class="ct-tcell">${getIcon(FEED_LABELS[key])}<span>${esc8(FEED_LABELS[key])}</span></span><span>${n28(r.xp)}</span><span>${r.from === r.to ? r.from : r.from + "\u2013" + r.to}</span></div>`).join("");
  }).join("");
}
function feedsInfoHtml() {
  const head = `<div class="ct-trow ct-thead an-lv-row an-fd-row"><span>Feed</span><span>Exp</span><span>Level</span></div>`;
  const group = (title, rows) => `<div class="an-lv-block"><div class="an-lv-head"><span class="an-lv-name">${title}</span></div>${head}${rows}</div>`;
  const beetleRows = Object.keys(BEETLE_FEED_XP).map((key) => `<div class="ct-trow an-lv-row an-fd-row"><span class="ct-tcell">${getIcon(FEED_LABELS[key])}<span>${esc8(FEED_LABELS[key])}</span></span><span>${n28(BEETLE_FEED_XP[key])}</span><span>1\u201315</span></div>`).join("");
  return group("Chicken, Sheep, Cow Feeds", feedExpRowsHtml(getAnimalFoodXpTable("chicken"), ["kernelBlend", "hay", "nutriBarley", "mixedGrain", "omnifeed"])) + group("Pig Feeds", feedExpRowsHtml(getAnimalFoodXpTable("pig"), ["slopBasic", "slopHearty", "slopRich", "slopGourmet"])) + group("Beetle Feeds", beetleRows);
}
function levelsInfoHtml() {
  const blocks = Object.keys(ANIMAL_DATA).map((type) => {
    const data = ANIMAL_DATA[type];
    const th = ANIMAL_XP_THRESHOLDS[type];
    const rows = data.levels.map((lv, i) => {
      const level = i + 1;
      const xp = th[level] - th[level - 1];
      const yields = data.products.map((p, pi) => lv.y[pi] > 0 ? `<span class="an-yield">+${n28(lv.y[pi])}${getIcon(p)}</span>` : "");
      const bristles = type === "pig" ? PIG_BRISTLES_PER_LEVEL[level] || 0 : 0;
      if (bristles > 0) yields.push(`<span class="an-yield">+${n28(bristles)}${getIcon("Pig Bristles")}</span>`);
      return `<div class="ct-trow an-lv-row an-lv-yrow"><span>${level}</span><span>${n28(xp)}</span><span class="ct-tcell">${getIcon(FEED_LABELS[lv.feed])}<span>\xD7${n28(lv.qty)}</span></span><span class="an-yields">${yields.join("") || "\u2014"}</span></div>`;
    }).join("");
    return `<div class="an-lv-block"><div class="an-lv-head"><span class="an-lv-icon">${iconOf(type)}</span><span class="an-lv-name">${esc8(data.label)}</span></div><div class="ct-trow ct-thead an-lv-row an-lv-yrow"><span>Level</span><span>Exp</span><span>Feed / Qty</span><span>Yield</span></div>${rows}</div>`;
  }).join("");
  return `<div class="an-lv-list">${feedsInfoHtml()}${blocks}</div>`;
}
function modeNoteHtml7() {
  const heads = state7.selected.reduce((s, n) => s + (getAnimalCount(n).qty || 0), 0);
  const warn = state7.selected.length && heads <= 0 ? `<div class="rc-note is-warn">The selected animals have 0 heads, so every result is 0. Open Animals above and enter your heads.</div>` : "";
  const text = `24Hrs Mode: every selected animal is fed, loved and collected for all the cycles that fit in 24 hours. XP left over after a level up carries into the next cycle, and the feed, affection and level change as the animals level up.`;
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-levels aria-expanded="${levelsOpen ? "true" : "false"}">Base Exp</button></div>${levelsOpen ? levelsInfoHtml() : ""}<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen7 ? "true" : "false"}">Details</button></div>${detailsOpen7 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function pickerHtml7() {
  return `<section class="rc-block guro-frame" aria-label="Animals Calculator">
    <div class="rc-block-title">Animals Calculator</div>
    <div class="rc-crops" id="rcCrops">${cropCellsHtml5()}</div>
  </section>`;
}
function resultsHtml7() {
  const rows = computeAll5();
  if (state7.bristles && !state7.selected.length) return "";
  return `<section class="rc-block guro-frame" aria-label="Animals results">
    <div class="rc-modes rc-modes-one" role="group" aria-label="Calculation mode"><button type="button" class="rc-mode guro-frame is-on" aria-pressed="true">24Hrs Mode</button></div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="animals">Animals</button>
    </div>
    ${modeNoteHtml7()}
    <div id="rcResults">${tilesHtml7(rows)}${valuesHtml7(rows)}</div>
  </section>`;
}
function render7() {
  if (!host7) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host7.innerHTML = pickerHtml7() + resultsHtml7() + bristlesBlockHtml();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults7() {
  if (!host7) return;
  const picker = host7.querySelector("#rcCrops");
  if (!picker) {
    render7();
    return;
  }
  const blocks = host7.querySelectorAll(".rc-block");
  for (let i = blocks.length - 1; i >= 1; i--) blocks[i].remove();
  const tmp = document.createElement("div");
  tmp.innerHTML = resultsHtml7() + bristlesBlockHtml();
  while (tmp.firstChild) host7.appendChild(tmp.firstChild);
  if (popup7 === "computation" || popup7 === "bristles") renderOverlayBody7();
}
function boostEffectParts(b, products) {
  const p = [];
  if (b.feedMult) p.push(`\xD7${b.feedMult} feed`);
  if (b.feedMultAll) p.push(`\xD7${b.feedMultAll} feed`);
  if (b.xpMult) p.push(`\xD7${b.xpMult} feed XP`);
  if (b.mud) p.push("no sickness");
  if (b.truffleMult) p.push(`\xD7${b.truffleMult} Truffle`);
  if (b.bristleMult) p.push(`\xD7${b.bristleMult} Bristles`);
  if (b.yieldMultAll) p.push(`\xD7${b.yieldMultAll} yield`);
  if (b.yieldAddAll) p.push(`${b.yieldAddAll > 0 ? "+" : ""}${n28(b.yieldAddAll)} all produce`);
  if (b.productIndex != null && b.yieldAdd) p.push(`${b.yieldAdd > 0 ? "+" : ""}${n28(b.yieldAdd)} ${products[b.productIndex] || "produce"}`);
  if (b.timeMult) p.push(`\xD7${b.timeMult} time`);
  if (b.timeMultAll) p.push(`\xD7${b.timeMultAll} time`);
  if (b.freeFeed) p.push("free feed");
  if (b.freeCure) p.push("free medicine");
  if (b.cureCostMult) p.push(`\xD7${b.cureCostMult} medicine cost`);
  return p;
}
function appliedBoostHtml7(r) {
  const rows = r.fig.activeBoosts.map((b) => ({
    b,
    parts: boostEffectParts(b, r.products)
  })).filter((x) => x.parts.length).map((x) => `<div class="rc-boost-row">${getBoostIconAnyFallback(x.b.name)}<span class="rc-boost-name">${esc8(x.b.name)}</span><span class="rc-boost-eff">${esc8(x.parts.join(", "))}</span></div>`);
  const spiceKey = r.fig.spiceActiveKey;
  if (spiceKey) rows.push(`<div class="rc-boost-row">${getIcon(SPICE_LABELS[spiceKey])}<span class="rc-boost-name">${SPICE_LABELS[spiceKey]}</span><span class="rc-boost-eff">${SPICE_EFFECTS[spiceKey]}</span></div>`);
  const kale = getKaleMixKaleQty();
  if (kale != null && r.fig.feedKeyUsed === "mixedGrain" && !isOmnifeedEnabled()) rows.push(`<div class="rc-boost-row">${getBoostIconAnyFallback("Kale Mix")}<span class="rc-boost-name">Kale Mix</span><span class="rc-boost-eff">${n28(kale)} Kale / Mixed Grain</span></div>`);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${rows.join("") || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv7(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function matRowHtml3(icon, name, qty, value, badge) {
  return `<div class="rc-mat-row"><span class="rc-mat-main">${icon}<span class="rc-mat-name">${esc8(name)}</span><span class="rc-mat-qty">\xD7${n28(qty)}</span><span class="rc-mat-val">(${flowerHtml7(value)})</span></span><span class="rc-badge">${badge}</span></div>`;
}
function tbtn(act, a, b, label, on, type) {
  return `<button type="button" class="es-mode-btn es-toolcfg-tbtn${on ? " active" : ""}" data-an-act="${act}" data-an-a="${esc8(a)}" data-an-b="${esc8(b)}"${type ? ` data-an-type="${esc8(type)}"` : ""}>${label}</button>`;
}
function toggleRow(iconHtml, name, buttonsHtml, qty) {
  return `<div class="rc-tool-mat"><span class="rc-tool-mat-item">${qty != null ? `<span class="rc-tool-mat-qty">${n28(qty)}\xD7</span>` : ""}${iconHtml}<span class="rc-tool-mat-name">${esc8(name)}</span></span><span class="es-toolcfg-tog">${buttonsHtml}</span></div>`;
}
function collectBuy(act, name, mode) {
  return tbtn(act, name, "collect", "Collect", mode === "collect") + tbtn(act, name, "buy", "Buy", mode === "buy");
}
function slopOptionText(o) {
  return `${o.name} \xD7${o.qty} \xB7 ${o.cost > 0 ? fl7(coinsToFlower(o.cost)) + " FLOWER" : "no price"}`;
}
function slopConfigHtml() {
  const rows = PIG_FEED_KEYS.map((k) => {
    const chosen = getPigSlopIngredientChoice(k);
    const options = getPigSlopOptions(k);
    const pick = resolvePigSlopIngredient(k);
    const current = chosen ? options.find((o) => o.name === chosen) : null;
    const btnIcon = chosen ? getIcon(chosen) : pick && pick.name ? getIcon(pick.name) : "";
    const btnText = current ? slopOptionText(current) : "Auto \xB7 cheapest";
    const label = PIG_FEEDS[k].label;
    const toggles = pick && pick.name ? `<div class="rc-slop-head"><span class="rc-tool-mat-item">${getIcon(pick.name)}<span class="rc-tool-mat-name">${esc8(pick.name)} \xD7${pick.qty}${pick.auto ? " \xB7 auto" : ""}</span></span><span class="es-toolcfg-tog">${collectBuy("feedmode", pick.name, getMaterialMode("AnimalFeed", pick.name))}</span></div>` : "";
    return `<div class="rc-slop-row"><div class="rc-slop-head"><span class="rc-tool-mat-item">${getIcon(label)}<span class="rc-tool-mat-name">${esc8(label)}</span></span></div><button type="button" class="rc-dd-btn guro-frame" data-an-slop-open="${k}" aria-haspopup="listbox" aria-label="${esc8(label)} ingredient"><span class="rc-dd-icon">${btnIcon}</span><span class="rc-dd-label">${esc8(btnText)}</span><span class="rc-dd-chev">\u25BE</span></button>${toggles}</div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Slop Config</div><div class="rc-tool-cfg"><div class="rc-note">Each feeding uses 1 Slop. Pick the one ingredient you mix each Slop from, or leave Auto to use the cheapest priced one.</div>${rows}</div></div>`;
}
function closeSlopPicker() {
  if (promptEl7) {
    promptEl7.remove();
    promptEl7 = null;
  }
}
function openSlopPicker(k) {
  const feed = PIG_FEEDS[k];
  if (!feed) return;
  closeSlopPicker();
  const chosen = getPigSlopIngredientChoice(k);
  const options = getPigSlopOptions(k);
  const pick = resolvePigSlopIngredient(k);
  const autoIcon = pick && pick.name ? getIcon(pick.name) : "";
  const optRow = (value, icon, text, on2) => `<div class="rc-dd-opt${on2 ? " is-on" : ""}" role="option" tabindex="0" aria-selected="${on2 ? "true" : "false"}" data-an-slop-pick="${esc8(value)}"><span class="rc-dd-icon">${icon}</span><span class="rc-dd-label">${esc8(text)}</span><span class="rc-dd-chev">${on2 ? "\u2713" : ""}</span></div>`;
  const list = optRow("", autoIcon, "Auto \xB7 cheapest", !chosen) + options.map((o) => optRow(o.name, getIcon(o.name), slopOptionText(o), chosen === o.name)).join("");
  promptEl7 = document.createElement("div");
  promptEl7.className = "rc-overlay rc-overlay-top";
  promptEl7.innerHTML = `<div class="rc-prompt rc-slop-pop guro-frame" role="dialog" aria-modal="true" aria-label="${esc8(feed.label)} ingredient"><div class="rc-slop-pop-title">${getIcon(feed.label)}<span>${esc8(feed.label)} Ingredient</span></div><div class="rc-slop-pop-list" role="listbox">${list}</div></div>`;
  promptEl7.addEventListener("click", (e) => {
    if (e.target === promptEl7) {
      closeSlopPicker();
      return;
    }
    const opt = e.target.closest("[data-an-slop-pick]");
    if (!opt) return;
    setPigSlopIngredient(k, opt.getAttribute("data-an-slop-pick"));
    closeSlopPicker();
    invalidateCostCache();
    renderOverlayBody7();
    refreshResults7();
  });
  promptEl7.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-an-slop-pick]")) {
      e.preventDefault();
      e.target.closest("[data-an-slop-pick]").click();
    }
  });
  document.body.appendChild(promptEl7);
  const on = promptEl7.querySelector(".rc-dd-opt.is-on");
  if (on) on.scrollIntoView({
    block: "center"
  });
}
function beetleRowHtml() {
  const cur = getBeetleFeed();
  const opts = [["", "Off"], ["beetleGreen", "Green"], ["beetleBlue", "Blue"], ["beetlePink", "Pink"], ["beetleAmber", "Amber"]];
  const btns = opts.map((o) => tbtn("beetle", "beetle", o[0], o[1], cur === o[0])).join("");
  const note = cur ? `<div class="rc-boost-none">${esc8(FEED_LABELS[cur])}: ${BEETLE_FEED_XP[cur]} XP, 1 per feed. Chonky Feed and Pig Onesie do not apply.</div>` : "";
  let modeRow = "";
  if (cur) {
    const mode = getBeetleFeedMode();
    const unit = getBeetleCollectUnitFlower();
    const modeNote = mode === "collect" ? `<div class="rc-boost-none">${unit > 0 ? `Collect uses the Beetle Calculator cost per Beetle: ${fl7(unit)}${FLOWER_ICON}/u.` : "The Beetle Calculator has no cost yet, so the market price is used."}</div>` : "";
    modeRow = toggleRow(getIcon(FEED_LABELS[cur]), FEED_LABELS[cur], collectBuy("beetlemode", cur, mode)) + modeNote;
  }
  return toggleRow(getIcon("Green Beetle"), "Beetle", btns) + note + modeRow;
}
function feedConfigHtml(r) {
  if (r && r.type === "pig") {
    const base = slopConfigHtml();
    return base.replace('<div class="rc-tool-cfg">', '<div class="rc-tool-cfg">' + beetleRowHtml());
  }
  const omni = isOmnifeedEnabled();
  const omniRow = toggleRow(getIcon("Omnifeed"), "Omnifeed", tbtn("omni", "omni", "off", "Off", !omni) + tbtn("omni", "omni", "on", "On", omni));
  const crops = omni ? `<div class="rc-boost-none">Omnifeed costs 1${GEM_ICON} per feed, so the ingredients below are not used.</div>` : "";
  const rows = omni ? "" : feedCrops().map((c) => toggleRow(getIcon(c), c, collectBuy("feedmode", c, getMaterialMode("AnimalFeed", c)))).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Feed Config</div><div class="rc-tool-cfg">${beetleRowHtml()}${omniRow}${crops}${rows}</div></div>`;
}
function medicineConfigHtml(r) {
  const est = getSicknessEstimate(r.type);
  const recipe = getBoostedMedicineRecipe();
  const free = r.fig.costPerCureFlower <= 0 && r.fig.medicineFlowerPerLevel <= 0 && r.fig.activeBoosts.some((b) => b.freeCure);
  const sick = `<label class="rc-sick-row"><span class="rc-tool-mat-name">Sick heads (of ${n28(r.qty)})</span><input type="number" min="0" step="any" inputmode="decimal" class="rc-sick-input guro-frame" data-an-sick="${esc8(r.type)}" value="${est.sickHeads ? est.sickHeads : ""}" placeholder="0"></label>`;
  const rows = r.type === "pig" && r.fig.mudActive ? `<div class="rc-boost-none">Mud keeps Pigs from falling sick, so no medicine is used</div>` : free ? `<div class="rc-boost-none">Free medicine</div>` : Object.keys(recipe).filter((n) => recipe[n] > 0).map((n) => toggleRow(getIcon(n), n, collectBuy("medmode", n, getMedicineIngredientMode(n)), recipe[n])).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Medicine Config (Barn Delight)</div><div class="rc-tool-cfg">${sick}${rows}</div></div>`;
}
function affectionConfigHtml(r) {
  const s = computeAnimalAffectionSummary(r.type);
  const cols = Object.keys(ANIMAL_LOVE_ITEM_XP).map((key) => {
    const t = s.tools[key];
    const owned = !!animalAffectionTools[key];
    const shown = Math.round(t.count * 100) / 100;
    const input = owned && s.qty > 0 ? `<input type="number" min="0" step="any" inputmode="decimal" class="rc-love-input guro-frame" data-an-love="${esc8(r.type)}" data-an-tool="${key}" value="${shown}" aria-label="${esc8(TOOL_LABELS[key])} uses per cycle">` : `<span class="rc-love-off">\u2014</span>`;
    return `<div class="rc-love-row"><div class="rc-love-head"><span class="rc-tool-mat-name">${esc8(TOOL_LABELS[key])}</span><span class="rc-kv-sub">+${n28(t.xpEach)} XP each</span></div><span class="es-toolcfg-tog">${tbtn("tool", key, "off", "Not Owned", !owned)}${tbtn("tool", key, "on", "Owned", owned)}</span><div class="rc-love-use"><span class="rc-kv-sub">Uses / cycle</span>${input}</div></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Affection Tools</div><div class="rc-tool-cfg"><div class="rc-note">${n28(s.qty)} heads \xD7 ${s.opportunities} love actions = ${n28(s.capacity)} per cycle. Leave a use field empty to go back to the automatic count.</div>${cols}</div></div>`;
}
function spiceIngredientRowsHtml(activeName) {
  const parts = [];
  const f = computeSpiceFigures(activeName);
  parts.push(toggleRow(getIcon(activeName), activeName + " (batch output)", "", f.output));
  f.ingredients.forEach((ing) => {
    if (ing.hasToggle) {
      parts.push(toggleRow(getIcon(ing.name), ing.name, collectBuy("spicemode", ing.name, spiceMaterialMode(ing.name)), ing.qty));
      return;
    }
    if (ing.name === "Refined Salt") {
      const rf = computeSpiceFigures("Refined Salt");
      const salt = rf.ingredients[0];
      const saltQty = ing.qty * salt.qty / rf.output;
      parts.push(`<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n28(ing.qty)}\xD7</span>${getIcon(ing.name)}<span class="rc-tool-mat-name">${esc8(ing.name)}</span><span class="rc-mat-val">(${n28(saltQty)}\xD7 ${getIcon("Salt")})</span></span><span class="es-toolcfg-tog">${collectBuy("spicemode", "Salt", spiceMaterialMode("Salt"))}</span></div>`);
      return;
    }
    parts.push(toggleRow(getIcon(ing.name), ing.name, "", ing.qty));
  });
  return parts.join("");
}
function spiceConfigHtml(r) {
  const cur = r.fig.spiceActiveKey || "none";
  const choose = `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Consumable</span></span><span class="es-toolcfg-tog">${tbtn("spice", "spice", "none", "None", cur === "none", r.type)}${tbtn("spice", "spice", "saltLick", "Salt Lick", cur === "saltLick", r.type)}${tbtn("spice", "spice", "honeyTreat", "Honey Treat", cur === "honeyTreat", r.type)}${tbtn("spice", "spice", "truffleSeasoning", "Truffle Seasoning", cur === "truffleSeasoning", r.type)}</span></div>`;
  const activeName = cur === "none" ? null : SPICE_LABELS[cur];
  const rows = activeName ? spiceIngredientRowsHtml(activeName) : `<div class="rc-boost-none">No consumable selected</div>`;
  const dur = getSpiceLickDurationHarvests();
  const sleeps = getTruffleSeasoningSleeps();
  const note = `<div class="rc-note">One animal can use one consumable at a time. Salt Lick and Honey Treat last ${dur} harvests. Truffle Seasoning halves the sleep it is spent on and lasts ${sleeps} ${sleeps === 1 ? "sleep" : "sleeps"}, so it is counted as re-applied at every claim. Ingredient quantities are per one Spice Rack batch, as shown in the game. Refined Salt is made from Salt.</div>`;
  return `<div class="rc-group"><div class="rc-comp-sub">Spice Rack</div><div class="rc-tool-cfg">${choose}${rows}${note}</div></div>`;
}
function materialsHtml3(r) {
  const fig = r.fig;
  const week = r.week;
  const rows = [];
  if (week && week.feedQtyWeek > 0) {
    const feedName = week.feedLabel;
    rows.push(matRowHtml3(getIcon(feedName), feedName, fig.effectiveFeedQty * r.qty, r.cycleFeed, "1 cycle"));
    rows.push(matRowHtml3(getIcon(feedName), feedName, week.feedQtyWeek, r.feed, "24hr"));
    const slopBd = r.type === "pig" && fig.feedInfo && fig.feedInfo.breakdown && fig.feedInfo.breakdown[0];
    if (slopBd) rows.push(matRowHtml3(getIcon(slopBd.name), slopBd.name, fig.effectiveFeedQty * r.qty * slopBd.qty, r.cycleFeed, "1 cycle"));
    const fi = fig.feedInfo;
    if (r.type !== "pig" && fi && fi.cost > 0 && Array.isArray(fi.breakdown)) {
      fi.breakdown.filter((b) => b.name !== feedName && b.mode !== "gem" && b.qty > 0).forEach((b) => {
        const share = b.qty * b.unitCost / fi.cost;
        rows.push(matRowHtml3(getIcon(b.name), b.name, fig.effectiveFeedQty * r.qty * b.qty, r.cycleFeed * share, "1 cycle"));
        rows.push(matRowHtml3(getIcon(b.name), b.name, week.feedQtyWeek * b.qty, r.feed * share, "24hr"));
      });
    }
  }
  if (week && r.medicine > 0) {
    const recipe = getBoostedMedicineRecipe();
    const cures = week.sickHeads * r.cycles;
    Object.keys(recipe).filter((n) => recipe[n] > 0).forEach((n) => {
      rows.push(matRowHtml3(getIcon(n), n, recipe[n] * cures, r.medicine * (recipe[n] / Object.keys(recipe).reduce((s, k) => s + recipe[k], 0)), "24hr"));
    });
  }
  const mudUnits24 = fig.mudActive ? PIG_MUD_PER_APPLICATION * r.qty * r.cycles / fig.mudHarvestsPerCoat : 0;
  const mudValue24 = fig.mudActive ? mudUnits24 * fig.mudUnitFlower : 0;
  if (week && week.spiceActiveKey && r.spice - mudValue24 > 0) {
    const label = SPICE_LABELS[week.spiceActiveKey];
    const spiceUnits24 = week.boostedCycles * r.qty / getSpiceDurationHarvests(week.spiceActiveKey);
    rows.push(matRowHtml3(getIcon(label), label, spiceUnits24, r.spice - mudValue24, "24hr"));
    const sf = computeSpiceFigures(label);
    sf.ingredients.forEach((ing) => {
      const ingQty = spiceUnits24 * ing.qty / sf.output;
      const ingValue = spiceUnits24 * ing.cost / sf.output;
      rows.push(matRowHtml3(getIcon(ing.name), ing.name, ingQty, ingValue, "24hr"));
      if (ing.name === "Refined Salt") {
        const rf = computeSpiceFigures("Refined Salt");
        rows.push(matRowHtml3(getIcon("Salt"), "Salt", ingQty * rf.ingredients[0].qty / rf.output, ingValue, "24hr"));
      }
    });
  }
  if (fig.mudActive) {
    rows.push(matRowHtml3(getIcon("Mud"), "Mud", PIG_MUD_PER_APPLICATION * r.qty / fig.mudHarvestsPerCoat, fig.mudCostFlowerPerCycle * r.qty, "1 cycle"));
    rows.push(matRowHtml3(getIcon("Mud"), "Mud", mudUnits24, mudValue24, "24hr"));
    const mb = fig.mudBreakdown;
    if (mb && mb.mudPerBatch > 0) {
      const mudPerCycle = PIG_MUD_PER_APPLICATION * r.qty / fig.mudHarvestsPerCoat;
      [[mudPerCycle, "1 cycle"], [mudUnits24, "24hr"]].forEach(([mudQty, label]) => {
        const share = mudQty / mb.mudPerBatch;
        if (mb.crop) rows.push(matRowHtml3(getIcon(mb.crop.name), mb.crop.name, mb.crop.qty * share, coinsToFlower(mb.cropCoins * share), label));
        rows.push(matRowHtml3(getIcon(mb.tool.name), mb.tool.name, mb.tool.count * share, coinsToFlower(mb.tool.coins * share), label));
      });
    }
  }
  const matRows = rows.length ? rows.join("") : `<div class="rc-boost-none">No material used</div>`;
  const yieldRows = r.products.map((p, i) => matRowHtml3(getIcon(p), p, fig.yields[i] * r.qty, fig.yields[i] * r.qty * priceOf(p), "1 cycle") + matRowHtml3(getIcon(p), p, r.yields[i], r.yields[i] * priceOf(p), "24hr")).join("");
  return `<div class="rc-mat-section rc-group"><div class="rc-boost-label">Material Used</div>${matRows}</div>
    <div class="rc-mat-section rc-group"><div class="rc-boost-label">${esc8(r.label)} Yield</div>${yieldRows}</div>`;
}
function totalCycleHtml7(r) {
  return `<span class="rc-cycle-val"><span>${n28(r.cycles)}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc8(r.type)}">Edit</button></span>`;
}
function pigKvHtml(r) {
  if (r.type !== "pig") return "";
  const fig = r.fig;
  const bd = fig.feedInfo && fig.feedInfo.breakdown && fig.feedInfo.breakdown[0];
  const parts = [];
  if (bd) parts.push(kv7("Slop Ingredient", `${getIcon(bd.name)} ${esc8(bd.name)} \xD7${n28(bd.qty)} / Slop`, "rc-kv-wide"));
  if (fig.mudActive) parts.push(kv7("Mud / Cycle", flowerHtml7(fig.mudCostFlowerPerCycle * r.qty)));
  return parts.join("\n      ");
}
function spiceLabelFor(rows) {
  return rows.some((r) => r.type === "pig") ? "Spice & Mud" : "Spice";
}
function priceKvHtml(r) {
  return r.products.map((p) => {
    const price = priceOf(p);
    return kv7("Market Price / Unit", `${getIcon(p)} ${price > 0 ? flowerSigned7(price) : "\u2014"}`);
  }).join("\n      ");
}
function computationCardHtml7(r) {
  const fig = r.fig;
  const yieldHead = r.products.map((p, i) => `+${n28(fig.yields[i])}${getIcon(p)}`).join(" ");
  const yieldTotal = r.products.map((p, i) => `+${n28(r.yields[i])}${getIcon(p)}`).join(" ");
  const aff = fig.affectionFigures;
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${iconOf(r.type)}</span><span class="rc-comp-name">${esc8(r.label)} \xB7 Lv${r.level}</span><span class="rc-comp-nodes">${iconOf(r.type)} ${n28(r.qty)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv7("Cycle Time", esc8(formatDuration(fig.cycleTimeSec)), "rc-kv-wide")}
      ${kv7("Yield / Head", yieldHead, "rc-kv-wide")}
      ${priceKvHtml(r)}
      ${kv7("Feed Used", `${getIcon(fig.feedNameUsed)} ${esc8(fig.feedNameUsed)}`)}
      ${pigKvHtml(r)}
      ${kv7("Feeds / Cycle", n28(fig.feedCount))}
      ${kv7("Feed Qty / Feed", n28(fig.feedQtyPerFeed))}
      ${kv7("XP / Feed", `${n28(fig.feedXpPerFeed)} XP`)}
      ${fig.xpCycle > 0 ? kv7("XP Progress", `${n28(fig.xpProgress)}/${n28(fig.xpCycle)} EXP`) : kv7("XP Needed", `${n28(fig.expNeeded)} XP`)}
      ${kv7("Affection XP / Cycle", `${n28(fig.loveXpPerCycle)} XP`)}
      ${kv7("Cost / Cure", flowerHtml7(fig.costPerCureFlower))}
      ${kv7("Sick Heads", n28(fig.sickHeads))}
      ${kv7("Gross / Cycle", flowerSigned7(r.cycleGross))}
      ${kv7("Feed / Cycle", flowerHtml7(r.cycleFeed))}
      ${kv7("Medicine / Cycle", flowerHtml7(r.cycleMedicine))}
      ${kv7(spiceLabelFor([r]) + " / Cycle", flowerHtml7(r.cycleSpice))}
      ${kv7("Shrine / Cycle", flowerHtml7(r.cycleShrine))}
      ${kv7("Net / Cycle", `<span class="${r.cycleNet >= 0 ? "is-profit" : "is-loss"}">${signed8(r.cycleNet, fl7)}${FLOWER_ICON}</span>`, "rc-kv-wide")}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">24Hrs Mode</div>
    <div class="rc-kv-grid">
      ${kv7("Total Cycle", totalCycleHtml7(r))}
      ${kv7("Total Yield", yieldTotal)}
      ${r.week ? kv7("Level Reached", `Lv${r.week.levelReached}`) : ""}
      ${r.week ? kv7("Cycles To Level", n28(r.week.cyclesToLevel)) : ""}
      ${kv7("Total Gross", flowerSigned7(r.gross))}
      ${kv7("Total Feed Cost", flowerHtml7(r.feed))}
      ${kv7("Total Medicine Cost", flowerHtml7(r.medicine))}
      ${kv7("Total " + spiceLabelFor([r]) + " Cost", flowerHtml7(r.spice))}
      ${kv7("Total Shrine Cost", flowerHtml7(r.shrine))}
      ${(feePercent || 0) > 0 ? kv7("Market Fee", flowerHtml7(r.fee)) : ""}
      ${kv7("Total Net", `<span class="${r.net >= 0 ? "is-profit" : "is-loss"}">${signed8(r.net, fl7)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    ${appliedBoostHtml7(r)}
    ${feedConfigHtml(r)}
    ${medicineConfigHtml(r)}
    ${affectionConfigHtml(r)}
    ${spiceConfigHtml(r)}
    ${materialsHtml3(r)}
  </article>`;
}
function computationBodyHtml7() {
  const rows = computeAll5();
  if (!rows.length) return `<div class="rc-empty">No animals selected.</div>`;
  return rows.map(computationCardHtml7).join("");
}
function boostBodyHtml7() {
  const types = focusTypes();
  if (!types.length) return `<div class="rc-empty">Select at least one animal to see the boosts that affect it.</div>`;
  const subjects = types.map((n) => ({
    name: labelOf(n),
    type: n,
    icon: iconOf(n),
    products: ANIMAL_DATA[n].products
  }));
  const boosts = BOOSTS.filter((b) => b.source !== "skill" && !b.hiddenFromOwnPanel && b.category === "animals");
  const appliesTo = (b, s) => b.scope === "animalGlobal" || b.scope === "animalType" && b.target === s.type;
  const html = boostsBySubjectHtml({
    goldenCats: ["animals"],
    subjects,
    boosts,
    appliesTo,
    unit: "heads",
    noteSkip: /AOE|expected/i,
    allLabel: "Boost for All Selected Animals"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${types.length > 1 ? "your selected animals" : esc8(labelOf(types[0]))}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function draftValue(type, field) {
  const key = type + ":" + field;
  if (animalsDraft && Object.prototype.hasOwnProperty.call(animalsDraft, key)) return animalsDraft[key];
  const c = getAnimalCount(type);
  return parseFloat(c[field]) || 0;
}
function animalsBodyHtml() {
  const types = focusTypes();
  if (!types.length) return `<div class="rc-empty">Select at least one animal to edit its heads and level.</div>`;
  const rows = types.map((t) => {
    const qty = draftValue(t, "qty");
    const level = draftValue(t, "level");
    return `<label class="rc-node-row guro-frame"><span class="rc-node-icon">${iconOf(t)}</span><span class="rc-node-text"><span class="rc-node-name">${esc8(labelOf(t))} Heads</span><span class="rc-node-used">How many you own</span></span><input type="number" min="0" step="1" inputmode="numeric" data-an-draft="${esc8(t)}:qty" value="${qty ? qty : ""}" placeholder="0"></label>
    <label class="rc-node-row guro-frame"><span class="rc-node-icon">${iconOf(t)}</span><span class="rc-node-text"><span class="rc-node-name">${esc8(labelOf(t))} Level</span><span class="rc-node-used">Current level, 1 to 15</span></span><input type="number" min="1" max="15" step="1" inputmode="numeric" data-an-draft="${esc8(t)}:level" value="${level ? level : 1}" placeholder="1"></label>`;
  }).join("");
  return `<div class="rc-pop-hint">Enter your heads and the current level of each animal, then press Save.</div>${rows}`;
}
function popupTitle7() {
  if (popup7 === "skills") return "Animal Skills";
  if (popup7 === "boost") return "Animal Boosts";
  if (popup7 === "animals") return "Animals";
  if (popup7 === "bristles") return "Bristles Computation";
  return "Computation";
}
function popupBodyHtml7() {
  if (popup7 === "boost") return boostBodyHtml7();
  if (popup7 === "animals") return animalsBodyHtml();
  if (popup7 === "computation") return computationBodyHtml7();
  if (popup7 === "bristles") return bristlesBodyHtml();
  return `<div class="rc-pop-hint">Animal skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow7(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns7.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed7() {
  while (restoreFns7.length) restoreFns7.pop()();
}
var savedSkillCategory7 = null;
function setupBorrowed7() {
  if (popup7 === "skills") {
    savedSkillCategory7 = skillCategory;
    setSkillCategory("animals");
    borrow7("ascensionBar", "rcAscSlot");
    borrow7("skillListWrap", "rcSkillSlot");
    borrow7("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup7 === "boost") {
    borrow7("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed7() {
  releaseBorrowed7();
  if (savedSkillCategory7 != null) {
    setSkillCategory(savedSkillCategory7);
    savedSkillCategory7 = null;
    renderSkillPanel();
  }
}
function footerHtml7() {
  if (popup7 === "animals") return `<button type="button" class="rc-save guro-frame" id="rcAnimalsSave">Save Changes</button>`;
  if (popup7 === "skills" || popup7 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml7() {
  return `<div class="rc-pop guro-frame rc-pop-animals${popup7 === "computation" || popup7 === "bristles" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle7()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle7()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml7()}</div>
    <div class="rc-pop-foot">${footerHtml7()}</div>
  </div>`;
}
function renderOverlayBody7() {
  if (!overlayEl7) return;
  const body = overlayEl7.querySelector("#rcPopBody");
  if (!body) return;
  if (popup7 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml7();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function animalsDirty() {
  if (!animalsDraft) return false;
  return Object.keys(animalsDraft).some((k) => {
    const parts = k.split(":");
    return Number(animalsDraft[k]) !== (parseFloat(getAnimalCount(parts[0])[parts[1]]) || 0);
  });
}
function isPopupDirty7() {
  if (popup7 === "skills" || popup7 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup7 === "animals") return animalsDirty();
  return false;
}
function openPopup7(kind) {
  if (popup7) return;
  popup7 = kind;
  animalsDraft = null;
  overlayEl7 = document.createElement("div");
  overlayEl7.className = "rc-overlay";
  overlayEl7.innerHTML = overlayHtml7();
  document.body.appendChild(overlayEl7);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl7.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed7();
}
function destroyPopup7() {
  teardownBorrowed7();
  if (overlayEl7) overlayEl7.remove();
  overlayEl7 = null;
  popup7 = null;
  animalsDraft = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup7(force) {
  if (!popup7) return;
  if (!force && isPopupDirty7()) {
    showPrompt7("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup7();
        refreshResults7();
      }
    }]);
    return;
  }
  const wasComputation = popup7 === "computation" || popup7 === "bristles";
  destroyPopup7();
  if (!wasComputation) refreshResults7();
}
function showPrompt7(message, buttons) {
  if (promptEl7) promptEl7.remove();
  promptEl7 = document.createElement("div");
  promptEl7.className = "rc-overlay rc-overlay-top";
  promptEl7.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc8(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc8(b.label)}</button>`).join("")}</div></div>`;
  promptEl7.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl7.remove();
    promptEl7 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl7);
  const first = promptEl7.querySelector("button");
  if (first) first.focus();
}
function closeCycleEditor7() {
  if (promptEl7) promptEl7.remove();
  promptEl7 = null;
}
function openCycleEditor7(type) {
  if (promptEl7) promptEl7.remove();
  const fig = computeAnimalTypeFigures(type);
  const current = state7.cycles[type] > 0 ? state7.cycles[type] : "";
  const fallback = Math.max(1, Math.round(86400 / fig.cycleTimeSec));
  promptEl7 = document.createElement("div");
  promptEl7.className = "rc-overlay rc-overlay-top";
  promptEl7.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES7}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl7.addEventListener("click", (e) => {
    if (e.target === promptEl7) {
      closeCycleEditor7();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit7(type);
  });
  promptEl7.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit7(type);
    }
  });
  document.body.appendChild(promptEl7);
  const input = promptEl7.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit7(type) {
  if (!promptEl7) return;
  const input = promptEl7.querySelector("[data-rc-cycle-input]");
  const btn = promptEl7.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state7.cycles[type] = Math.min(value, MAX_CUSTOM_CYCLES7);
    else delete state7.cycles[type];
    saveState7();
    closeCycleEditor7();
    refreshResults7();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function saveAnimals() {
  const draft = animalsDraft || {};
  Object.keys(draft).forEach((k) => {
    const parts = k.split(":");
    if (!isType(parts[0])) return;
    let v = Math.floor(Number(draft[k]) || 0);
    if (parts[1] === "level") v = Math.min(15, Math.max(1, v));
    else v = Math.max(0, v);
    setAnimalCount(parts[0], parts[1], v);
  });
  invalidateCostCache();
  renderAnimalsList();
  updateCalcSummary();
  animalsDraft = null;
  toast("\u2705 Animals saved");
  renderOverlayBody7();
  refreshResults7();
}
function setSpice(type, key) {
  Object.keys(SPICE_LABELS).forEach((k) => {
    spiceUsage[k][type] = k === key;
  });
  Object.keys(SPICE_LABELS).forEach((k) => {
    spiceUsage[k].active = SPICE_ANIMAL_TYPES.some((t) => spiceUsage[k][t]);
  });
  saveSpiceUsage();
}
function applyAction(btn) {
  const act = btn.getAttribute("data-an-act");
  const a = btn.getAttribute("data-an-a");
  const b = btn.getAttribute("data-an-b");
  if (act === "feedmode") setMaterialMode("AnimalFeed", a, b);
  else if (act === "medmode") setMedicineIngredientMode(a, b);
  else if (act === "spicemode") setSpiceMaterialMode(a, b);
  else if (act === "omni") setOmnifeedEnabled(b === "on");
  else if (act === "beetle") setBeetleFeed(b);
  else if (act === "beetlemode") setBeetleFeedMode(b);
  else if (act === "tool") setAnimalAffectionTool(a, b === "on");
  else if (act === "spice") setSpice(btn.getAttribute("data-an-type"), b === "none" ? null : b);
  else return;
  invalidateCostCache();
  renderOverlayBody7();
  refreshResults7();
}
function toggleCrop5(name, input) {
  const idx = state7.selected.indexOf(name);
  if (idx >= 0) state7.selected.splice(idx, 1);
  else state7.selected.push(name);
  saveState7();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state7.selected.includes(name));
  refreshResults7();
}
function toggleBristles(input) {
  state7.bristles = !!input.checked;
  saveState7();
  const label = input.closest(".rc-crop");
  if (label) label.classList.toggle("is-on", state7.bristles);
  refreshResults7();
}
function onClick7(e) {
  const levels = e.target.closest("[data-rc-levels]");
  if (levels) {
    levelsOpen = !levelsOpen;
    refreshResults7();
    return;
  }
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen7 = !detailsOpen7;
    refreshResults7();
    return;
  }
  const binfo = e.target.closest("[data-rc-binfo]");
  if (binfo) {
    bristleInfoOpen = !bristleInfoOpen;
    refreshResults7();
    return;
  }
  const bopt = e.target.closest("[data-rc-bopt]");
  if (bopt) {
    const parts = bopt.getAttribute("data-rc-bopt").split(":");
    state7.bristleOpts[parts[0]] = parts[0] === "spice" ? parts[1] : parts[1] === "on";
    saveState7();
    refreshResults7();
    return;
  }
  const basis = e.target.closest("[data-rc-bbasis]");
  if (basis) {
    state7.bristleBasis = basis.getAttribute("data-rc-bbasis") === "gross" ? "gross" : "net";
    saveState7();
    refreshResults7();
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup7(open.getAttribute("data-rc-open"));
}
function onChange5(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcCrop != null) toggleCrop5(t.dataset.rcCrop, t);
  else if (t && t.dataset && t.dataset.rcBristles != null) toggleBristles(t);
}
function onDocChange2(e) {
  const t = e.target;
  if (!t || !t.dataset || !overlayEl7 || !overlayEl7.contains(t)) return;
  if (t.dataset.anSick != null) {
    const v = Math.max(0, parseFloat(t.value) || 0);
    animalSicknessEstimate[t.dataset.anSick] = {
      sickHeads: v
    };
    saveAnimalSicknessEstimate();
    invalidateCostCache();
    renderOverlayBody7();
    refreshResults7();
  } else if (t.dataset.anLove != null) {
    setAnimalAffectionCount(t.dataset.anLove, t.dataset.anTool, t.value === "" ? -1 : parseFloat(t.value));
    invalidateCostCache();
    renderOverlayBody7();
    refreshResults7();
  }
}
function onDocClick7(e) {
  if (!overlayEl7) return;
  if (promptEl7 && promptEl7.contains(e.target)) return;
  if (e.target === overlayEl7 || e.target.closest("[data-rc-close]")) {
    closePopup7(false);
    return;
  }
  if (!overlayEl7.contains(e.target)) return;
  if (e.target.closest("#rcAnimalsSave")) {
    saveAnimals();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup7 === "computation") {
    openCycleEditor7(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const inComp = popup7 === "computation" || popup7 === "bristles";
  const slopOpen = e.target.closest("[data-an-slop-open]");
  if (slopOpen && inComp) {
    openSlopPicker(slopOpen.getAttribute("data-an-slop-open"));
    return;
  }
  const act = e.target.closest("[data-an-act]");
  if (act && inComp) {
    applyAction(act);
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup7 === "boost" && overlayEl7.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody7();
  }
}
function onDocInput7(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.anDraft != null) {
    animalsDraft = animalsDraft || {};
    animalsDraft[t.dataset.anDraft] = t.value === "" ? 0 : Number(t.value);
  }
}
function onKey7(e) {
  if (e.key !== "Escape") return;
  if (promptEl7) {
    promptEl7.remove();
    promptEl7 = null;
    return;
  }
  if (popup7) closePopup7(false);
}
function onBoostsChanged7() {
  if (!host7) return;
  invalidateCostCache();
  if (popup7 === "boost") renderOverlayBody7();
  refreshResults7();
}
function onExternalChange7() {
  if (!host7) return;
  refreshResults7();
}
function mountAnimalsCalculator(root) {
  host7 = root;
  invalidateCostCache();
  state7 = loadState7();
  detailsOpen7 = false;
  levelsOpen = false;
  bristleInfoOpen = false;
  host7.addEventListener("click", onClick7);
  host7.addEventListener("change", onChange5);
  document.addEventListener("click", onDocClick7);
  document.addEventListener("change", onDocChange2);
  document.addEventListener("input", onDocInput7);
  document.addEventListener("keydown", onKey7);
  window.addEventListener("guroBoostsChanged", onBoostsChanged7);
  window.addEventListener("guroGemPackChanged", onExternalChange7);
  window.addEventListener("guroPricesUpdated", onExternalChange7);
  listening7 = true;
  render7();
}
function unmountAnimalsCalculator() {
  invalidateCostCache();
  if (popup7) destroyPopup7();
  if (promptEl7) {
    promptEl7.remove();
    promptEl7 = null;
  }
  if (host7) {
    host7.removeEventListener("click", onClick7);
    host7.removeEventListener("change", onChange5);
    host7.innerHTML = "";
  }
  if (listening7) {
    document.removeEventListener("click", onDocClick7);
    document.removeEventListener("change", onDocChange2);
    document.removeEventListener("input", onDocInput7);
    document.removeEventListener("keydown", onKey7);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged7);
    window.removeEventListener("guroGemPackChanged", onExternalChange7);
    window.removeEventListener("guroPricesUpdated", onExternalChange7);
    listening7 = false;
  }
  host7 = null;
}
function animalsCalculatorCanLeave() {
  if (!popup7) return true;
  if (isPopupDirty7()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup7();
  return true;
}

// src/rescalc_pets.js
var STORE_KEY8 = "guro_rc_pets_v1";
var MAX_LEVEL = PET_MAX_LEVEL;
var MAX_DAYS = 1e5;
var DIFFS = ["easy", "medium", "hard"];
var DIFF_LABELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard"
};
var QUICK_TARGETS = [10, 20, 30, 60, 100, 150, 200];
var GUIDE_LEVELS = [2, 5, 10, 20, 30, 40, 50, 60, 75, 85, 100, 150, 200, 250, 300];
var AURA_SHORT = {
  "No Aura": "None",
  "Common Aura": "Common",
  "Rare Aura": "Rare",
  "Mythic Aura": "Mythic"
};
var BIB_SHORT = {
  "No Bib": "None",
  Collar: "Collar",
  "Gold Necklace": "Gold Necklace"
};
var host8 = null;
var state8 = null;
var popup8 = null;
var overlayEl8 = null;
var promptEl8 = null;
var restoreFns8 = [];
var listening8 = false;
var guideOpen = false;
var detailsOpen8 = false;
function esc9(s) {
  return escapeHtml(String(s));
}
function n29(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl8(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed9(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerHtml8(n) {
  return `${fl8(n)}${FLOWER_ICON}`;
}
function flowerSigned8(n) {
  return `${signed9(n, fl8)}${FLOWER_ICON}`;
}
function profitHtml(n) {
  return `<span class="${n >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(n)}</span>`;
}
function clampInt(v, min, max) {
  const n = Math.floor(Number(v));
  if (!isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
function kv8(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function valueBoxHtml8(label, html, extra, subHtml) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span>${subHtml || ""}</div>`;
}
function activeMeals() {
  const list = DIFFS.filter((d) => state8.meals[d]);
  return list.length ? list : DIFFS;
}
function defaultState() {
  return {
    mode: "custom",
    meals: {
      easy: true,
      medium: true,
      hard: true
    },
    foodTab: "easy",
    custom: {
      isNFT: false,
      type: PET_COMMON_TYPES[0],
      aura: "No Aura",
      bib: "No Bib",
      from: 1,
      to: 60,
      xp: 0
    },
    targets: {}
  };
}
function loadState8() {
  const base = defaultState();
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY8) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "farm") base.mode = "farm";
      if (DIFFS.includes(raw.foodTab)) base.foodTab = raw.foodTab;
      if (raw.meals && typeof raw.meals === "object") {
        const m = {};
        DIFFS.forEach((d) => {
          m[d] = raw.meals[d] !== false;
        });
        if (DIFFS.some((d) => m[d])) base.meals = m;
      }
      const c = raw.custom;
      if (c && typeof c === "object") {
        base.custom.isNFT = c.isNFT === true;
        const list = base.custom.isNFT ? PET_NFT_TYPES : PET_COMMON_TYPES;
        base.custom.type = list.includes(c.type) ? c.type : list[0];
        base.custom.aura = PET_AURA_TRAITS.includes(c.aura) ? c.aura : "No Aura";
        base.custom.bib = PET_BIB_TRAITS.includes(c.bib) ? c.bib : "No Bib";
        base.custom.from = clampInt(c.from, 1, MAX_LEVEL - 1);
        base.custom.to = clampInt(c.to, 2, MAX_LEVEL);
        base.custom.xp = Math.max(0, Number(c.xp) || 0);
      }
      if (raw.targets && typeof raw.targets === "object") {
        Object.keys(raw.targets).forEach((k) => {
          const v = clampInt(raw.targets[k], 2, MAX_LEVEL);
          if (isFinite(v)) base.targets[k] = v;
        });
      }
    }
  } catch (e) {
  }
  return base;
}
function saveState8() {
  try {
    localStorage.setItem(STORE_KEY8, JSON.stringify(state8));
  } catch (e) {
  }
}
function petIcon(pet) {
  return getPetIcon({
    name: pet.iconName || pet.name,
    petType: pet.petType
  });
}
function typeIcon(type, isNFT) {
  return getPetIcon({
    name: isNFT ? "NFT Pet #" : (PET_NAMES_BY_TYPE[type] || [type])[0],
    petType: type
  });
}
function resIcon(name) {
  return getPetResourceIcon(name);
}
function fetchList(petType) {
  return petFetchConfig(petType).slice().sort((a, b) => a.level - b.level);
}
function petBowlsXp() {
  return isBoostActive("pet_bowls") ? 10 : 0;
}
function foodCosts() {
  const free = petBoostActiveWithField("petFreeFeed");
  const out = {
    free
  };
  DIFFS.forEach((d) => {
    out[d] = free ? 0 : coinsToFlower(petAvgFoodCostForDifficulty(d));
  });
  return out;
}
function simulate(pet, startXp, targetLevel) {
  const costs = foodCosts();
  const feeFrac = (feePercent || 0) / 100;
  const targetXp = petXpForLevel(targetLevel);
  const startLevel = petLevelFromXp(startXp);
  const fetches = fetchList(pet.petType);
  const acc = {};
  const log = {};
  const houndOn = isBoostActive("hound_shrine_pet");
  const houndSec = houndOn ? getLimitedBoostRemainingSec("Hound Shrine") : 0;
  const houndDays = houndOn ? houndSec > 0 ? houndSec / 86400 : 7 : 0;
  const houndBoost = BOOSTS.find((b) => b.id === "hound_shrine_pet");
  const shrineDaily = houndOn && houndBoost ? getActiveShrineDailyCostStable([houndBoost]).total : 0;
  const out = {
    pet,
    startXp,
    startLevel,
    targetLevel,
    targetXp,
    xpNeeded: Math.max(0, targetXp - startXp),
    reachedLevel: startLevel,
    days: 0,
    feeds: {
      easy: 0,
      medium: 0,
      hard: 0,
      total: 0
    },
    cost: 0,
    foodCost: 0,
    shrineCost: 0,
    shrineDaily,
    energy: 0,
    costs,
    capped: false,
    done: startXp >= targetXp,
    resources: [],
    milestones: []
  };
  if (out.done) return out;
  let xp = startXp;
  let level = startLevel;
  let day = 0;
  let stalled = false;
  while (xp < targetXp && day < MAX_DAYS && !stalled) {
    day++;
    let gainedToday = 0;
    const plannedToday = activeMeals().reduce((n, d) => n + petFeedCounts({
      isNFT: pet.isNFT,
      level
    })[d], 0);
    const shrineToday = shrineDaily * Math.max(0, Math.min(1, houndDays - (day - 1)));
    const shrineFeed = plannedToday > 0 ? shrineToday / plannedToday : 0;
    const meals = activeMeals();
    for (let di = 0; di < meals.length && xp < targetXp; di++) {
      const d = meals[di];
      const count = petFeedCounts({
        isNFT: pet.isNFT,
        level
      })[d];
      for (let i = 0; i < count && xp < targetXp; i++) {
        const p = {
          level,
          isNFT: pet.isNFT,
          aura: pet.aura,
          bib: pet.bib,
          petType: pet.petType
        };
        const gain = petXpPerFeed(p, d) - (houndOn && day - 1 >= houndDays ? petBoostSum("petXpAdd") - petBowlsXp() : 0);
        const energy = petEnergyPerFeed(p, d);
        const food = costs[d];
        const cost = food + shrineFeed;
        xp += gain;
        gainedToday += gain;
        out.feeds[d]++;
        out.feeds.total++;
        out.cost += cost;
        out.foodCost += food;
        out.shrineCost += shrineFeed;
        out.energy += energy;
        fetches.forEach((f) => {
          if (level < f.level) return;
          const ec = PET_RESOURCE_ENERGY[f.name] || 200;
          let a = acc[f.name];
          if (!a) {
            a = acc[f.name] = {
              name: f.name,
              unlockLevel: f.level,
              energyCost: ec,
              energy: 0,
              fetches: 0,
              yield: 0,
              cost: 0
            };
          }
          a.energy += energy;
          a.cost += cost;
          a.pool = (a.pool || 0) + energy;
          while (a.pool >= ec) {
            a.pool -= ec;
            a.fetches++;
            a.yield += petFetchYieldPerFetch(p, f.name);
          }
        });
        while (petXpForLevel(level + 1) <= xp) {
          level++;
          log[level] = {
            level,
            day,
            xp: petXpForLevel(level),
            cost: out.cost,
            feeds: out.feeds.total
          };
        }
      }
    }
    if (gainedToday <= 0) stalled = true;
  }
  out.blocked = out.feeds.total === 0;
  out.days = out.blocked ? 0 : day;
  out.reachedLevel = level;
  out.capped = xp < targetXp;
  out.resources = fetches.filter((f) => acc[f.name]).map((f) => {
    const a = acc[f.name];
    const tradable = !PET_NOT_TRADABLE.has(a.name);
    const market = tradable ? getPetResourceMarket(a.name) : 0;
    const gross = a.yield * market;
    const tax = gross * feeFrac;
    const costPerUnit = a.yield > 0 ? a.cost / a.yield : 0;
    return Object.assign({}, a, {
      tradable,
      market,
      gross,
      tax,
      costPerUnit,
      profitPerUnit: tradable ? market * (1 - feeFrac) - costPerUnit : -costPerUnit,
      net: tradable ? gross - tax - a.cost : -a.cost
    });
  });
  out.milestones = PET_LEVEL_PERKS.filter((perk) => petPerkApplies(pet, perk) && perk.level > startLevel && perk.level <= level && log[perk.level]).map((perk) => Object.assign({
    perk
  }, log[perk.level]));
  return out;
}
function bestResource(res) {
  const rows = res.resources.filter((r) => r.tradable);
  return rows.reduce((b, r) => !b || r.net > b.net ? r : b, null);
}
function customSubject() {
  const c = state8.custom;
  const from = clampInt(c.from, 1, MAX_LEVEL - 1);
  const base = petXpForLevel(from);
  const gap = petXpForLevel(from + 1) - base;
  const extra = Math.min(Math.max(0, c.xp), Math.max(0, gap - 1));
  const pet = {
    id: "custom",
    isNFT: c.isNFT,
    petType: c.type,
    name: c.isNFT ? "NFT " + c.type : c.type,
    iconName: c.isNFT ? "NFT Pet #" : (PET_NAMES_BY_TYPE[c.type] || [c.type])[0],
    level: from,
    aura: c.isNFT ? c.aura : "No Aura",
    bib: c.isNFT ? c.bib : "No Bib"
  };
  return {
    id: "custom",
    pet,
    startXp: base + extra,
    target: clampInt(c.to, 2, MAX_LEVEL)
  };
}
function nextPerkLevel(pet) {
  const next = PET_LEVEL_PERKS.filter((p) => petPerkApplies(pet, p) && p.level > pet.level).map((p) => p.level);
  return next.length ? next[0] : Math.min(MAX_LEVEL, pet.level + 10);
}
function farmPets() {
  return petsData.filter((p) => p && p.petType && isFinite(Number(p.level)));
}
function farmSubject(p) {
  const level = clampInt(p.level, 1, MAX_LEVEL);
  const exp = Number(p.experience);
  const startXp = isFinite(exp) && exp > 0 && petLevelFromXp(exp) === level ? exp : petXpForLevel(level);
  const pet = Object.assign({}, p, {
    level,
    aura: p.isNFT ? p.aura : "No Aura",
    bib: p.isNFT ? p.bib : "No Bib"
  });
  const saved = state8.targets[p.id];
  return {
    id: p.id,
    pet,
    startXp,
    target: saved ? clampInt(saved, 2, MAX_LEVEL) : nextPerkLevel(pet)
  };
}
function run(subject) {
  const res = simulate(subject.pet, subject.startXp, subject.target);
  res.id = subject.id;
  res.best = bestResource(res);
  return res;
}
function farmRuns() {
  invalidateCostCache();
  return farmPets().map((p) => run(farmSubject(p)));
}
function customRun() {
  invalidateCostCache();
  return run(customSubject());
}
function findSubjectRun(id) {
  invalidateCostCache();
  if (id === "custom") return run(customSubject());
  const p = farmPets().find((x) => x.id === id);
  return p ? run(farmSubject(p)) : null;
}
function mealsCardHtml() {
  const box = (d) => `<label class="pc-meal"><span>${DIFF_LABELS[d]}</span><input type="checkbox" data-pc-meal="${d}"${state8.meals[d] ? " checked" : ""} aria-label="Feed ${DIFF_LABELS[d]} meals"></label>`;
  return `<div class="pc-meals guro-frame" role="group" aria-label="Fed pet with"><span class="pc-meals-label">Fed Pet With</span><div class="pc-meals-row">${DIFFS.map(box).join("")}</div></div>`;
}
function modeToggleHtml() {
  const btn = (key, label) => `<button type="button" class="rc-mode guro-frame${state8.mode === key ? " is-on" : ""}" data-pc-mode="${key}" aria-pressed="${state8.mode === key ? "true" : "false"}">${label}</button>`;
  return `<div class="rc-modes" role="group" aria-label="Pet source">${btn("custom", "Custom Pet")}${btn("farm", "Farm Pets")}</div>`;
}
function tbtn2(attr, value, label, on) {
  return `<button type="button" class="es-mode-btn es-toolcfg-tbtn${on ? " active" : ""}" ${attr}="${esc9(value)}">${label}</button>`;
}
function typeCellsHtml() {
  const c = state8.custom;
  const list = c.isNFT ? PET_NFT_TYPES : PET_COMMON_TYPES;
  return list.map((t) => {
    const on = c.type === t;
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${typeIcon(t, c.isNFT)}</span><span class="rc-crop-name">${esc9(t)}</span><input type="checkbox" data-pc-type="${esc9(t)}"${on ? " checked" : ""} aria-label="${esc9(t)}"></label>`;
  }).join("");
}
function traitRowsHtml() {
  const c = state8.custom;
  if (!c.isNFT) return "";
  const aura = PET_AURA_TRAITS.map((a) => tbtn2("data-pc-aura", a, AURA_SHORT[a] || a, c.aura === a)).join("");
  const bib = PET_BIB_TRAITS.map((b) => tbtn2("data-pc-bib", b, BIB_SHORT[b] || b, c.bib === b)).join("");
  return `<div class="rc-tool-cfg"><div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Aura</span></span><span class="es-toolcfg-tog">${aura}</span></div><div class="rc-boost-none">${esc9(petAuraInfoText(c.aura))}</div><div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Bib</span></span><span class="es-toolcfg-tog">${bib}</span></div><div class="rc-boost-none">${esc9(petBibInfoText(c.bib))}</div></div>`;
}
function typeInfoHtml() {
  const c = state8.custom;
  const cat = PET_CATEGORIES[c.type] || {};
  const cats = [cat.primary, cat.secondary, cat.tertiary].filter(Boolean).map((n) => `${PET_CATEGORY_ICON[n] || ""} ${esc9(n)}`).join(" \xB7 ");
  const fetches = fetchList(c.type).map((f) => `${resIcon(f.name)} ${esc9(f.name)} <span class="rc-kv-sub">Lv${f.level}</span>`).join("<br>");
  return `<div class="rc-note">${esc9(c.type)} \xB7 ${cats}<br>${fetches}</div>`;
}
function levelFieldsHtml() {
  const c = state8.custom;
  const row = (label, hint, key, value, min, max, placeholder) => `<label class="rc-node-row guro-frame"><span class="rc-node-text"><span class="rc-node-name">${label}</span><span class="rc-node-used">${hint}</span></span><input type="number" min="${min}" max="${max}" step="1" inputmode="numeric" data-pc-in="${key}" value="${value}" placeholder="${placeholder}"></label>`;
  const chips = QUICK_TARGETS.map((l) => tbtn2("data-pc-chip", l, "Lv" + l, c.to === l)).join("");
  return `${row("Current Level", `1 to ${MAX_LEVEL - 1}`, "from", c.from, 1, MAX_LEVEL - 1, "1")}${row("Extra XP In This Level", "Optional, XP already earned", "xp", c.xp ? c.xp : "", 0, "", "0")}${row("Target Level", `2 to ${MAX_LEVEL}`, "to", c.to, 2, MAX_LEVEL, "60")}<div class="pc-chips" role="group" aria-label="Quick target level"><span class="es-toolcfg-tog">${chips}</span></div>`;
}
function customBuilderHtml() {
  const c = state8.custom;
  const kind = `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Pet Kind</span></span><span class="es-toolcfg-tog">${tbtn2("data-pc-kind", "common", "Common", !c.isNFT)}${tbtn2("data-pc-kind", "nft", "NFT", c.isNFT)}</span></div>`;
  return `<div class="rc-tool-cfg">${kind}</div><div class="rc-crops" id="pcTypes">${typeCellsHtml()}</div><div id="pcTypeInfo">${typeInfoHtml()}</div><div id="pcTraits">${traitRowsHtml()}</div><div id="pcLevels">${levelFieldsHtml()}</div>`;
}
function farmRowHtml(run2) {
  const pet = run2.pet;
  const badge = pet.isNFT ? "NFT" : "Common";
  const xpInLevel = run2.startXp - petXpForLevel(run2.startLevel);
  const gap = petXpForLevel(run2.startLevel + 1) - petXpForLevel(run2.startLevel);
  return `<article class="pc-pet guro-frame" data-pc-row="${esc9(pet.id)}">
    <div class="pc-pet-head"><span class="rc-comp-icon">${petIcon(pet)}</span><span class="pc-pet-title"><span class="rc-comp-name">${esc9(pet.name)}</span><span class="rc-kv-sub">${esc9(pet.petType)} \xB7 ${badge} \xB7 Lv${run2.startLevel} \xB7 ${n29(xpInLevel)}/${n29(gap)} XP</span></span></div>
    <label class="rc-sick-row"><span class="rc-tool-mat-name">Target Level</span><input type="number" min="${run2.startLevel + 1}" max="${MAX_LEVEL}" step="1" inputmode="numeric" class="rc-sick-input guro-frame" data-pc-target="${esc9(pet.id)}" value="${run2.targetLevel}" aria-label="Target level for ${esc9(pet.name)}"></label>
    <div class="pc-pet-sum" data-pc-sum="${esc9(pet.id)}">${farmRowSumHtml(run2)}</div>
  </article>`;
}
function energyPerDayHtml(run2) {
  const a = dailyEnergyAt(run2.pet, run2.startLevel);
  const b = dailyEnergyAt(run2.pet, Math.max(run2.reachedLevel, run2.startLevel));
  return a === b ? `${n29(a)}\u26A1` : `${n29(a)}\u26A1 \u2192 ${n29(b)}\u26A1 <span class="rc-kv-sub">at Lv${Math.max(run2.reachedLevel, run2.startLevel)}</span>`;
}
function farmPerkCountHtml(run2) {
  const list = PET_LEVEL_PERKS.filter((perk) => petPerkApplies(run2.pet, perk));
  const done = list.filter((perk) => perk.level <= run2.startLevel).length;
  return `${done} of ${list.length}`;
}
function farmNextPerkHtml(run2) {
  const next = PET_LEVEL_PERKS.find((perk) => petPerkApplies(run2.pet, perk) && perk.level > run2.startLevel);
  return next ? `Lv${next.level} \xB7 ${perkLabel(next)}` : "All perks unlocked";
}
function blockedText(res) {
  const names = activeMeals().map((d) => DIFF_LABELS[d]).join(", ");
  return `This pet can't be fed ${esc9(names)} meals at Lv${res.startLevel}. Common pets get Hard meals from level 10. Tick another meal in Fed Pet With.`;
}
function farmRowSumHtml(run2) {
  if (run2.blocked) return `<div class="rc-note is-warn">${blockedText(run2)}</div>`;
  if (run2.done) return `<div class="rc-note">This pet is already at or above the target level.</div>`;
  const best = run2.best;
  return `<div class="rc-kv-grid">
    ${kv8("XP Needed", `${n29(run2.xpNeeded)} XP`)}
    ${kv8("Days", n29(run2.days))}
    ${kv8("Energy / Day", energyPerDayHtml(run2), "rc-kv-wide")}
    ${kv8("Perks", `${farmPerkCountHtml(run2)} unlocked<br><span class="rc-kv-sub">Next: ${farmNextPerkHtml(run2)}</span>`, "rc-kv-wide")}
    ${kv8("Feeds", n29(run2.feeds.total))}
    ${kv8("Food Cost", flowerHtml8(run2.foodCost))}
    ${kv8("Shrine Cost", flowerHtml8(run2.shrineCost))}
    ${kv8("Total Cost", flowerHtml8(run2.cost))}
    ${kv8("Best Resource", best ? `${resIcon(best.name)} ${esc9(best.name)}` : "\u2014")}
    ${kv8("Best Net", best ? profitHtml(best.net) : "\u2014")}
  </div>
  <div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-open="pet:${esc9(run2.pet.id)}">Computation</button></div>`;
}
function farmListHtml() {
  const runs = farmRuns();
  if (!runs.length) return `<div class="rc-empty">No farm pets found yet. Sync your farm first and your Common and NFT pets will show up here with their real level and XP.</div>`;
  const nft = runs.filter((r) => r.pet.isNFT).length;
  const seen = {};
  const dup = [];
  runs.filter((r) => r.pet.isNFT).forEach((r) => {
    const t = r.pet.petType;
    if (seen[t] && !dup.includes(t)) dup.push(t);
    seen[t] = true;
  });
  const dupNote = dup.length ? `<div class="rc-note is-warn">You have more than one NFT ${esc9(dup.join(", "))}. The game lets only one NFT pet of the same type be fed each day, so those pets take turns and their days are longer than shown.</div>` : "";
  return `${dupNote}<div class="rc-note">${runs.length} pets on this farm (${runs.length - nft} Common, ${nft} NFT). Set a target level for each pet to see its XP, days and food cost.</div>${runs.map(farmRowHtml).join("")}`;
}
function pickerHtml8() {
  const body = state8.mode === "custom" ? customBuilderHtml() : farmListHtml();
  return `<section class="rc-block guro-frame" aria-label="Pet Calculator">
    <div class="rc-block-title">Pet Calculator</div>
    ${modeToggleHtml()}
    ${mealsCardHtml()}
    <div id="pcPickerBody">${body}</div>
  </section>`;
}
function guideHtml() {
  const perks = {};
  PET_LEVEL_PERKS.forEach((p) => {
    (perks[p.level] = perks[p.level] || []).push(p);
  });
  const levels = Array.from(new Set(GUIDE_LEVELS.concat(Object.keys(perks).map(Number)))).filter((l) => l <= MAX_LEVEL).sort((a, b) => a - b);
  const rows = levels.map((l) => {
    const list = (perks[l] || []).map((p) => `${esc9(p.label)}${p.nftOnly ? " (NFT)" : p.commonOnly ? " (Common)" : ""}`).join("<br>") || "\u2014";
    return `<div class="pc-trow" style="--pc-cols:44px 1fr 1.6fr"><span>${l}</span><span>${n29(petXpForLevel(l))}</span><span>${list}</span></div>`;
  }).join("");
  return `<div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:44px 1fr 1.6fr"><span>Level</span><span>Total XP</span><span>Perk</span></div>${rows}</div><div class="rc-note">XP to reach level N is 50 \xD7 (N \u2212 1) \xD7 N. Going from level N to N+1 costs ${n29(100)} \xD7 N XP.</div>`;
}
function infoNoteHtml() {
  return `<div class="rc-note">Every day the pet is fed its requests (Easy, Medium and Hard) and the Energy it earns is spent on fetches. Common pets get a Hard request from level 10. NFT pets get a second Medium request from level 30 and a second Hard request from level 200. XP and Energy per feed use the game formulas and the level is re-checked after every feed. Fetches are whole fetches: each one needs the full Energy cost and gives the exact yield for your level, as in the game. Leftover energy (for example 50 of 450 after two 200 fetches) stays on the pet and is used later, so nothing is wasted over time. Hound Shrine only counts for its 7 days, and while it is ticked in Boost its cost (50 Acorn, priced from your Acorn cost and Shrine cost mode) is added to the total. Cost / Unit in a level path is the food (and shrine) cost spent while the resource was unlocked divided by the units fetched, so a higher yield per fetch lowers it. In the farm table it is a pet's daily cost divided by its daily yield of that resource if all its energy went to it, averaged over your pets. Fed Pet With only changes this calculator: unticked meals are not fed, so they give no XP, Energy or cost. Food cost is the average of the foods ticked in Foods, because the game picks each day's food at random, so real cost will vary around it. A resource only counts the food spent after it unlocks. Petting and cheer XP from visitors is not counted. Feeding every day is assumed: a pet left unfed for more than 3 days (Common) or 7 days (NFT) is neglected, and a pet must be petted before it can be fed.</div>`;
}
function resourceTileHtml(r) {
  const good = r.net >= 0;
  return `<div class="rc-tile rc-tile-animal guro-frame ${good ? "is-profit" : "is-loss"}" data-pc-tile="${esc9(r.name)}"><span class="rc-tile-icon">${resIcon(r.name)}</span><span class="rc-tile-prods"><span class="rc-tile-prod"><span class="rc-tile-pq">\xD7${n29(r.yield)}</span><span class="rc-tile-pn">${esc9(r.name)}</span><span class="rc-tile-pv">${flowerSigned8(r.net)}</span></span></span></div>`;
}
function splitRowsHtml2(res) {
  if (!res.resources.length) return "";
  return `<span class="rc-val-split">${res.resources.map((r) => `<span class="rc-val-split-row"><span class="rc-val-split-name">${resIcon(r.name)}<span>${esc9(r.name)}</span></span><span class="rc-val-split-num ${r.net >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(r.net)}</span></span>`).join("")}</span>`;
}
function customResultsHtml() {
  const res = customRun();
  if (res.done) return `<div class="rc-empty">The target level must be higher than the current level.</div>`;
  if (res.blocked) return `<div class="rc-note is-warn">${blockedText(res)}</div>`;
  const tiles = res.resources.length ? `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles rc-tiles-animals">${res.resources.map(resourceTileHtml).join("")}</div></div>` : "";
  const capNote = res.capped ? `<div class="rc-note is-warn">The simulation stopped at ${n29(MAX_DAYS)} days before reaching the target.</div>` : "";
  const free = res.costs.free ? `<div class="rc-note">Paw Aura is on, so feeding is free.</div>` : "";
  const noFood = !res.costs.free && res.foodCost <= 0 ? `<div class="rc-note is-warn">Food cost is 0. Tick at least one food in Foods, or check your ingredient prices.</div>` : "";
  const costPerK = res.xpNeeded > 0 ? res.cost / res.xpNeeded * 1e3 : 0;
  return `${capNote}${free}${noFood}${tiles}${yieldTableHtml(res)}
  <div class="rc-values">
    ${valueBoxHtml8("XP Needed", `${n29(res.xpNeeded)} XP`, "", `<span class="rc-kv-sub">Lv${res.startLevel} \u2192 Lv${res.targetLevel}</span>`)}
    ${valueBoxHtml8("Days", n29(res.days), "", `<span class="rc-kv-sub">${n29(res.days / 30)} months</span>`)}
    ${valueBoxHtml8("Total Feeds", n29(res.feeds.total), "", `<span class="rc-kv-sub">E ${n29(res.feeds.easy)} \xB7 M ${n29(res.feeds.medium)} \xB7 H ${n29(res.feeds.hard)}</span>`)}
    ${valueBoxHtml8("Energy Earned", `${n29(res.energy)}\u26A1`)}
    ${valueBoxHtml8("Food Cost", flowerHtml8(res.foodCost))}
    ${valueBoxHtml8("Shrine Cost", flowerHtml8(res.shrineCost))}
    ${valueBoxHtml8("Total Cost", flowerHtml8(res.cost))}
    ${valueBoxHtml8("Cost / 1,000 XP", flowerHtml8(costPerK))}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml8("Best Resource Net", res.best ? `<span class="${res.best.net >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(res.best.net)}</span>` : "\u2014", "rc-val-net", splitRowsHtml2(res))}
    <button type="button" class="rc-linktext" data-rc-open="custom">Computation</button>
  </div>`;
}
function farmTotalsHtml() {
  const runs = farmRuns();
  if (!runs.length) return "";
  const live = runs.filter((r) => !r.done && !r.blocked);
  const sum = (key) => live.reduce((s, r) => s + r[key], 0);
  const feeds = live.reduce((s, r) => s + r.feeds.total, 0);
  const days = live.reduce((m, r) => Math.max(m, r.days), 0);
  const net = live.reduce((s, r) => s + (r.best ? r.best.net : -r.cost), 0);
  const split = live.length ? `<span class="rc-val-split">${live.map((r) => `<span class="rc-val-split-row"><span class="rc-val-split-name">${petIcon(r.pet)}<span>${esc9(r.pet.name)}</span></span><span class="rc-val-split-num ${(r.best ? r.best.net : -r.cost) >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(r.best ? r.best.net : -r.cost)}</span></span>`).join("")}</span>` : "";
  return `<div class="rc-values">
    ${valueBoxHtml8("Pets To Level", n29(live.length), "", `<span class="rc-kv-sub">of ${n29(runs.length)}</span>`)}
    ${valueBoxHtml8("XP Needed", `${n29(sum("xpNeeded"))} XP`)}
    ${valueBoxHtml8("Longest Wait", `${n29(days)} days`)}
    ${valueBoxHtml8("Total Feeds", n29(feeds))}
    ${valueBoxHtml8("Energy Earned", `${n29(sum("energy"))}\u26A1`)}
    ${valueBoxHtml8("Food Cost", flowerHtml8(sum("foodCost")))}
    ${valueBoxHtml8("Shrine Cost", flowerHtml8(sum("shrineCost")))}
    ${valueBoxHtml8("Total Cost", flowerHtml8(sum("cost")))}
  </div>
  <div class="rc-net-row">${valueBoxHtml8("Net (Best Resource Per Pet)", `<span class="${net >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(net)}</span>`, "rc-val-net", split)}</div>`;
}
function farmCostTableHtml() {
  const pets = farmPets();
  if (!pets.length) return "";
  invalidateCostCache();
  const feeFrac = (feePercent || 0) / 100;
  const counts = {};
  const daily = {};
  pets.forEach((p) => {
    const card = petComputeCardCached(p);
    card.rows.forEach((r) => {
      if (!(r.totalYield > 0)) return;
      counts[r.name] = (counts[r.name] || 0) + 1;
      daily[r.name] = (daily[r.name] || 0) + r.totalYield;
    });
  });
  const names = PET_COST_TRACK_RESOURCES.filter((n) => counts[n]);
  if (!names.length) return "";
  const allMeals = activeMeals().length === DIFFS.length;
  const mealCosts = foodCosts();
  const localCost = (name) => {
    let total = 0;
    let n = 0;
    pets.forEach((p) => {
      const pet = Object.assign({}, p, {
        aura: p.isNFT ? p.aura : "No Aura",
        bib: p.isNFT ? p.bib : "No Bib"
      });
      const level = clampInt(pet.level, 1, MAX_LEVEL);
      const f = fetchList(pet.petType).find((x) => x.name === name && x.level <= level);
      if (!f) return;
      const counts2 = petFeedCounts(petAt(pet, level));
      const food = activeMeals().reduce((sum, d) => sum + mealCosts[d] * counts2[d], 0);
      const ec = PET_RESOURCE_ENERGY[name] || 200;
      const units = dailyEnergyAt(pet, level) / ec * petFetchYieldPerFetch(petAt(pet, level), name);
      if (units > 0) {
        total += food / units;
        n++;
      }
    });
    return n ? total / n : 0;
  };
  const cols = "1.5fr .55fr 1fr 1fr 1fr";
  const rows = names.map((name) => {
    const tradable = !PET_NOT_TRADABLE.has(name);
    const market = tradable ? getPetResourceMarket(name) : 0;
    const custom = Object.prototype.hasOwnProperty.call(petResourceCostOverride, name);
    const cost = allMeals || custom ? petResourceCostPerUnit(name) : localCost(name);
    const profit = tradable ? market * (1 - feeFrac) - cost : -cost;
    return `<div class="pc-trow" style="--pc-cols:${cols}"><span class="ct-tcell">${resIcon(name)}<span>${esc9(name)}</span></span><span>${counts[name]}</span><span>${flowerHtml8(cost)}${custom ? " \u270F\uFE0F" : ""}</span><span>${tradable ? flowerHtml8(market) : "\u2014"}</span><span class="${profit >= 0 ? "is-profit" : "is-loss"}">${flowerSigned8(profit)}</span></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Pet Resource Cost (Your Farm)</div><div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:${cols}"><span>Resource</span><span>Pets</span><span>Cost / Unit</span><span>Market / Unit</span><span>Profit / Unit</span></div>${rows}</div><div class="rc-note">Cost / Unit is a pet's daily food cost divided by its daily yield of that resource if all its energy went to it, averaged over your pets that make it. Boosts and levels that raise the yield per fetch lower it. It is the same cost the rest of the app uses for pet resources (shrines in Collect mode). If you untick a meal in Fed Pet With, this table uses only the ticked meals and the rest of the app is not changed. A \u270F\uFE0F means you set a custom cost in the Pets tab. Profit / Unit is Market Price minus the market fee and Cost.</div></div>`;
}
function petAt(pet, level) {
  return {
    level,
    isNFT: pet.isNFT,
    aura: pet.aura,
    bib: pet.bib,
    petType: pet.petType
  };
}
function dailyEnergyAt(pet, level) {
  const p = petAt(pet, level);
  const counts = petFeedCounts(p);
  return activeMeals().reduce((sum, d) => sum + petEnergyPerFeed(p, d) * counts[d], 0);
}
function yieldTableHtml(res) {
  const pet = res.pet;
  const level = Math.max(res.reachedLevel, res.startLevel);
  const p = petAt(pet, level);
  const perDay = dailyEnergyAt(pet, level);
  const cols = "1.5fr 1fr 1fr 1fr";
  const rows = fetchList(pet.petType).filter((f) => f.level <= level).map((f) => {
    const ec = PET_RESOURCE_ENERGY[f.name] || 200;
    const y = petFetchYieldPerFetch(p, f.name);
    return `<div class="pc-trow" style="--pc-cols:${cols}"><span class="ct-tcell">${resIcon(f.name)}<span>${esc9(f.name)}</span></span><span>${n29(ec)}\u26A1</span><span>${n29(y)}</span><span>${n29(perDay / ec * y)}</span></div>`;
  }).join("");
  if (!rows) return "";
  return `<div class="rc-group"><div class="rc-comp-sub">Yield Per Fetch (Lv${level})</div><div class="rc-kv-grid">${kv8("Energy / Day", `${n29(perDay)}\u26A1`, "rc-kv-wide")}</div><div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:${cols}"><span>Resource</span><span>Energy / Fetch</span><span>Yield / Fetch</span><span>Yield / Day</span></div>${rows}</div><div class="rc-note">Yield / Fetch includes the level bonuses and your boosts. A higher yield means each unit costs less. Energy is never lost: what is left after a fetch stays on the pet for later fetches, so Yield / Day is the daily average.</div></div>`;
}
function farmYieldTableHtml() {
  const pets = farmPets();
  if (!pets.length) return "";
  const acc = {};
  const energyRows = [];
  pets.forEach((p) => {
    const pet = Object.assign({}, p, {
      aura: p.isNFT ? p.aura : "No Aura",
      bib: p.isNFT ? p.bib : "No Bib"
    });
    const level = clampInt(pet.level, 1, MAX_LEVEL);
    const perDay = dailyEnergyAt(pet, level);
    energyRows.push(kv8(`${petIcon(pet)} ${esc9(pet.name)}`, `${n29(perDay)}\u26A1`));
    fetchList(pet.petType).filter((f) => f.level <= level).forEach((f) => {
      const ec = PET_RESOURCE_ENERGY[f.name] || 200;
      const y = petFetchYieldPerFetch(petAt(pet, level), f.name);
      const a = acc[f.name] = acc[f.name] || {
        ec,
        pets: 0,
        yPerFetch: 0,
        perDay: 0
      };
      a.pets++;
      a.yPerFetch += y;
      a.perDay += perDay / ec * y;
    });
  });
  const names = PET_COST_TRACK_RESOURCES.filter((n) => acc[n]);
  if (!names.length) return "";
  const cols = "1.5fr 1fr .55fr 1fr 1fr";
  const rows = names.map((n) => {
    const a = acc[n];
    return `<div class="pc-trow" style="--pc-cols:${cols}"><span class="ct-tcell">${resIcon(n)}<span>${esc9(n)}</span></span><span>${n29(a.ec)}\u26A1</span><span>${a.pets}</span><span>${n29(a.yPerFetch / a.pets)}</span><span>${n29(a.perDay)}</span></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Yield Per Fetch (Your Farm)</div><div class="rc-kv-grid">${energyRows.join("")}</div><div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:${cols}"><span>Resource</span><span>Energy / Fetch</span><span>Pets</span><span>Yield / Fetch</span><span>Yield / Day</span></div>${rows}</div><div class="rc-note">Yield / Fetch is the average across your pets at their current levels and includes level bonuses and your boosts (Squirrel Onesie and Oaken add to Acorn). Yield / Day is the total of all your pets feeding every day. Energy / Day is what each pet earns from its daily feeds. Energy is never lost: what is left after a fetch stays on the pet for later fetches, so Yield / Day is the daily average.</div></div>`;
}
function toolsHtml() {
  return `<div class="rc-tools"><button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button><button type="button" class="rc-tool guro-frame" data-rc-open="foods">Foods</button></div>`;
}
function noticeHtml() {
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-guide aria-expanded="${guideOpen ? "true" : "false"}">Level Guide</button></div>${guideOpen ? guideHtml() : ""}<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen8 ? "true" : "false"}">Details</button></div>${detailsOpen8 ? infoNoteHtml() : ""}`;
}
function resultsHtml8() {
  const body = state8.mode === "custom" ? customResultsHtml() : farmTotalsHtml() + farmYieldTableHtml() + farmCostTableHtml();
  const title = state8.mode === "custom" ? "Level Up Cost" : "Farm Pets Results";
  return `<section class="rc-block guro-frame" aria-label="Pet results">
    <div class="rc-block-title">${title}</div>
    ${toolsHtml()}
    ${noticeHtml()}
    <div id="rcResults">${body}</div>
  </section>`;
}
function render8() {
  if (!host8) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host8.innerHTML = pickerHtml8() + resultsHtml8();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults8() {
  if (!host8) return;
  const blocks = host8.querySelectorAll(".rc-block");
  if (!blocks.length) {
    render8();
    return;
  }
  for (let i = blocks.length - 1; i >= 1; i--) blocks[i].remove();
  const tmp = document.createElement("div");
  tmp.innerHTML = resultsHtml8();
  while (tmp.firstChild) host8.appendChild(tmp.firstChild);
  if (popup8) renderOverlayBody8();
}
function refreshPicker() {
  if (!host8) return;
  const body = host8.querySelector("#pcPickerBody");
  if (!body) {
    render8();
    return;
  }
  const tops = host8.querySelector(".rc-modes");
  if (tops) tops.outerHTML = modeToggleHtml();
  body.innerHTML = state8.mode === "custom" ? customBuilderHtml() : farmListHtml();
}
function updateCustomParts() {
  const types = host8 && host8.querySelector("#pcTypes");
  const info = host8 && host8.querySelector("#pcTypeInfo");
  const traits = host8 && host8.querySelector("#pcTraits");
  if (types) types.innerHTML = typeCellsHtml();
  if (info) info.innerHTML = typeInfoHtml();
  if (traits) traits.innerHTML = traitRowsHtml();
}
function updateChips() {
  const wrap = host8 && host8.querySelector("#pcLevels");
  if (!wrap) return;
  wrap.querySelectorAll("[data-pc-chip]").forEach((b) => {
    b.classList.toggle("active", Number(b.getAttribute("data-pc-chip")) === state8.custom.to);
  });
}
function currentComputation() {
  if (popup8 === "custom") return findSubjectRun("custom");
  if (popup8 && popup8.indexOf("pet:") === 0) return findSubjectRun(popup8.slice(4));
  return null;
}
function yieldPerFetchKv(r, res) {
  const l1 = Math.max(res.startLevel, r.unlockLevel);
  const l2 = Math.max(res.reachedLevel, l1);
  const y1 = petFetchYieldPerFetch(petAt(res.pet, l1), r.name);
  const y2 = petFetchYieldPerFetch(petAt(res.pet, l2), r.name);
  return kv8("Yield / Fetch", y1 === y2 ? n29(y2) : `${n29(y1)} \u2192 ${n29(y2)} <span class="rc-kv-sub">Lv${l1} \u2192 Lv${l2}</span>`);
}
function resourceBlockHtml(r, res) {
  const feeFrac = (feePercent || 0) / 100;
  return `<div class="rc-group"><div class="rc-comp-sub">${resIcon(r.name)} ${esc9(r.name)}</div><div class="rc-kv-grid">
    ${kv8("Unlocks At", `Lv${r.unlockLevel}`)}
    ${kv8("Energy / Fetch", `${n29(r.energyCost)}\u26A1`)}
    ${kv8("Fetches", n29(r.fetches))}
    ${yieldPerFetchKv(r, res)}
    ${kv8("Total Yield", `${n29(r.yield)}${resIcon(r.name)}`)}
    ${kv8("Market Price / Unit", r.tradable ? flowerHtml8(r.market) : "Not tradable")}
    ${kv8("Cost / Unit", flowerHtml8(r.costPerUnit))}
    ${kv8("Profit / Unit", profitHtml(r.profitPerUnit))}
    ${kv8("Total Cost", flowerHtml8(r.cost))}
    ${kv8("Gross", r.tradable ? flowerHtml8(r.gross) : "\u2014")}
    ${kv8(`Tax${feeFrac > 0 ? " (" + n29(feeFrac * 100) + "%)" : ""}`, r.tradable ? flowerHtml8(r.tax) : "\u2014")}
    ${kv8("Net", profitHtml(r.net), "rc-kv-wide rc-kv-net")}
  </div></div>`;
}
function feedTableHtml(res) {
  const pet = res.pet;
  const atStart = {
    level: res.startLevel,
    isNFT: pet.isNFT,
    aura: pet.aura,
    bib: pet.bib,
    petType: pet.petType
  };
  const atEnd = Object.assign({}, atStart, {
    level: Math.max(res.reachedLevel, res.startLevel)
  });
  const cols = "1fr 1fr 1fr 1fr 1fr";
  const rows = activeMeals().map((d) => `<div class="pc-trow" style="--pc-cols:${cols}"><span>${DIFF_LABELS[d]}</span><span>${n29(petXpPerFeed(atStart, d))}</span><span>${n29(petXpPerFeed(atEnd, d))}</span><span>${n29(petEnergyPerFeed(atEnd, d))}\u26A1</span><span>${flowerHtml8(res.costs[d])}</span></div>`).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Per Feed</div><div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:${cols}"><span>Meal</span><span>XP Lv${atStart.level}</span><span>XP Lv${atEnd.level}</span><span>Energy</span><span>Food Cost</span></div>${rows}</div></div>`;
}
function perkLabel(perk) {
  return `${esc9(perk.label)}${perk.nftOnly ? " (NFT)" : perk.commonOnly ? " (Common)" : ""}`;
}
function perksHtml(res) {
  const pet = res.pet;
  const top = Math.max(res.reachedLevel, res.targetLevel);
  const list = PET_LEVEL_PERKS.filter((perk) => petPerkApplies(pet, perk));
  const nextAfter = list.filter((perk) => perk.level > top).slice(0, 1);
  const shown = list.filter((perk) => perk.level <= top).concat(nextAfter);
  const byLevel = {};
  res.milestones.forEach((m) => {
    byLevel[m.perk.level] = m;
  });
  const cols = "40px 1.7fr 1fr";
  const rows = shown.map((perk) => {
    let status;
    if (perk.level <= res.startLevel) status = "Unlocked";
    else if (byLevel[perk.level]) status = `Day ${n29(byLevel[perk.level].day)} \xB7 ${flowerHtml8(byLevel[perk.level].cost)}`;
    else status = perk.level <= top ? "Reached" : "Next";
    return `<div class="pc-trow" style="--pc-cols:${cols}"><span>${perk.level}</span><span>${perkLabel(perk)}</span><span>${status}</span></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Pet Perks</div><div class="pc-table"><div class="pc-trow pc-thead" style="--pc-cols:${cols}"><span>Lv</span><span>Perk</span><span>Status</span></div>${rows}</div><div class="rc-note">Perks work by level and are already counted in XP, Energy, requests and yield. They are not switches. Day and cost show when the perk is reached on the way to your target.</div></div>`;
}
function appliedBoostHtml8() {
  const rows = BOOSTS.filter((b) => b.category === "pets" && b.source !== "skill" && isBoostActive(b.id)).map((b) => `<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc9(b.name)}</span><span class="rc-boost-eff">${esc9(b.note || "")}</span></div>`);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${rows.join("") || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function computationCardHtml8(res) {
  const pet = res.pet;
  const badge = pet.isNFT ? `NFT \xB7 ${esc9(AURA_SHORT[pet.aura] || pet.aura)} Aura \xB7 ${esc9(BIB_SHORT[pet.bib] || pet.bib)}` : "Common";
  if (res.done) return `<article class="rc-comp-card guro-frame"><header class="rc-comp-head"><span class="rc-comp-icon">${petIcon(pet)}</span><span class="rc-comp-name">${esc9(pet.name)} \xB7 Lv${res.startLevel}</span><span class="rc-comp-nodes">${badge}</span></header><div class="rc-empty">The target level must be higher than the current level.</div></article>`;
  const costPerK = res.xpNeeded > 0 ? res.cost / res.xpNeeded * 1e3 : 0;
  const resources = res.resources.length ? res.resources.map((r) => resourceBlockHtml(r, res)).join("") : `<div class="rc-boost-none">No resource unlocked</div>`;
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${petIcon(pet)}</span><span class="rc-comp-name">${esc9(pet.name)} \xB7 Lv${res.startLevel} \u2192 Lv${res.targetLevel}</span><span class="rc-comp-nodes">${badge}</span></header>
    <div class="rc-group"><div class="rc-comp-sub">Level Up</div><div class="rc-kv-grid">
      ${kv8("Start Level", `Lv${res.startLevel}`)}
      ${kv8("Target Level", `Lv${res.targetLevel}`)}
      ${kv8("Start XP", `${n29(res.startXp)} XP`)}
      ${kv8("Target XP", `${n29(res.targetXp)} XP`)}
      ${kv8("XP Needed", `${n29(res.xpNeeded)} XP`, "rc-kv-wide")}
      ${kv8("Days", n29(res.days))}
      ${kv8("Months", n29(res.days / 30))}
      ${kv8("Total Feeds", n29(res.feeds.total))}
      ${kv8("Easy / Medium / Hard", `${n29(res.feeds.easy)} / ${n29(res.feeds.medium)} / ${n29(res.feeds.hard)}`)}
      ${kv8("Energy Earned", `${n29(res.energy)}\u26A1`)}
      ${kv8("Energy / Day", energyPerDayHtml(res))}
      ${kv8("XP / Day (Avg)", `${n29(res.days > 0 ? res.xpNeeded / res.days : 0)} XP`)}
      ${kv8("Food Cost", flowerHtml8(res.foodCost))}
      ${kv8("Hound Shrine Cost", res.shrineDaily > 0 ? `${flowerHtml8(res.shrineCost)} <span class="rc-kv-sub">${flowerHtml8(res.shrineDaily)}/day</span>` : "Off")}
      ${kv8("Total Cost", flowerHtml8(res.cost), "rc-kv-wide")}
      ${kv8("Cost / 1,000 XP", flowerHtml8(costPerK))}
      ${kv8("Total Cost / Day", flowerHtml8(res.days > 0 ? res.cost / res.days : 0))}
    </div></div>
    ${feedTableHtml(res)}
    ${perksHtml(res)}
    ${resources}
    ${appliedBoostHtml8()}
  </article>`;
}
function computationBodyHtml8() {
  const res = currentComputation();
  if (!res) return `<div class="rc-empty">Nothing to show.</div>`;
  if (res.blocked) return `<div class="rc-note is-warn">${blockedText(res)}</div>`;
  return computationCardHtml8(res);
}
function boostBodyHtml8() {
  const list = BOOSTS.filter((b) => b.category === "pets" && b.source !== "skill" && !b.petResetPct);
  const rows = list.map((b) => {
    if (b.id === "golden_shrine") return goldenShrineRowHtml(["pets"]);
    const locked = isSeasonLocked(b);
    const active = isBoostDraftActive(b.id);
    const mark = locked ? "\u{1F512}" : `<input type="checkbox" class="rc-boost-check" tabindex="-1" aria-hidden="true"${active ? " checked" : ""}>`;
    return `<div class="lib-item-row rc-boost-pick${active ? " boost-active" : ""}${locked ? " season-locked" : ""}" data-boost-id="${b.id}"><span class="lib-item-icon">${mark}</span><div class="lib-item-main"><div class="lib-item-name">${getBoostIcon(b.name)}${esc9(b.name)}</div><div class="lib-item-meta">${esc9(b.note || "")}</div></div></div>`;
  }).join("");
  return `<div class="rc-pop-hint">Boosts that change pet XP, Energy, fetches and feeding cost. Tap a boost to switch it on or off, then press Save.</div><div class="rc-boost-subject"><div class="rc-boost-subject-title guro-frame"><span>Boost for Pets</span></div><div class="rc-boost-section">${rows || `<div class="rc-empty">No boosts found.</div>`}</div></div>`;
}
function foodsBodyHtml() {
  const mode = cookingCostMode === "buy" ? "buy" : "collect";
  const tabs = DIFFS.map((d) => tbtn2("data-pc-foodtab", d, DIFF_LABELS[d], state8.foodTab === d)).join("");
  const modeBtns = tbtn2("data-pc-costmode", "collect", "Collect", mode === "collect") + tbtn2("data-pc-costmode", "buy", "Buy", mode === "buy");
  const foods = PET_FOOD_LISTS[state8.foodTab] || [];
  const checked = foods.filter(isPetFoodChecked);
  const avg = foodCosts()[state8.foodTab];
  const rows = foods.map((f) => {
    const on = isPetFoodChecked(f);
    const cost = coinsToFlower(petFoodCostCoins(f));
    return `<label class="rc-tool-mat"><span class="rc-tool-mat-item"><input type="checkbox" data-pc-food="${esc9(f)}"${on ? " checked" : ""} aria-label="${esc9(f)}">${cookFoodIcon(f)}<span class="rc-tool-mat-name">${esc9(f)} \xB7 +${petFoodBaseXp(f)}</span></span><span class="rc-mat-val">${flowerHtml8(cost)}</span></label>`;
  }).join("");
  const base = Math.round(petTierBase(state8.foodTab) * 100) / 100;
  return `<div class="rc-pop-hint">Pet food is priced from your ingredient settings. The average of the ticked foods is the cost of one feed. Untick foods you never cook.</div>
  <div class="rc-group"><div class="rc-comp-sub">Food Cost Mode</div><div class="rc-tool-cfg"><div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Ingredients</span></span><span class="es-toolcfg-tog">${modeBtns}</span></div></div></div>
  <div class="rc-group"><div class="rc-comp-sub">Meal Difficulty</div><div class="rc-tool-cfg"><div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-name">Meal</span></span><span class="es-toolcfg-tog">${tabs}</span></div><div class="rc-boost-none">Average base +${base} XP and +${base}\u26A1 per feed \xB7 ${checked.length} of ${foods.length} foods ticked \xB7 Average ${flowerHtml8(avg)}${petBoostActiveWithField("petFreeFeed") ? " (Paw Aura makes feeding free)" : ""}</div>${rows}</div></div>`;
}
function popupTitle8() {
  if (popup8 === "boost") return "Pet Boosts";
  if (popup8 === "foods") return "Pet Foods";
  return "Computation";
}
function popupBodyHtml8() {
  if (popup8 === "boost") return boostBodyHtml8();
  if (popup8 === "foods") return foodsBodyHtml();
  return computationBodyHtml8();
}
function borrow8(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns8.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed8() {
  while (restoreFns8.length) restoreFns8.pop()();
}
function footerHtml8() {
  if (popup8 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml8() {
  const wide = popup8 !== "boost" && popup8 !== "foods";
  return `<div class="rc-pop guro-frame rc-pop-animals${wide ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle8()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle8()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml8()}</div>
    <div class="rc-pop-foot">${footerHtml8()}</div>
  </div>`;
}
function renderOverlayBody8() {
  if (!overlayEl8) return;
  const body = overlayEl8.querySelector("#rcPopBody");
  if (!body) return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml8();
  body.scrollTop = top;
  if (popup8 === "boost") updateSkillSaveBarState();
}
function isPopupDirty8() {
  if (popup8 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  return false;
}
function openPopup8(kind) {
  if (popup8) return;
  popup8 = kind;
  overlayEl8 = document.createElement("div");
  overlayEl8.className = "rc-overlay";
  overlayEl8.innerHTML = overlayHtml8();
  document.body.appendChild(overlayEl8);
  document.body.classList.add("rc-no-scroll");
  if (kind === "boost") {
    borrow8("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function destroyPopup8() {
  releaseBorrowed8();
  if (overlayEl8) overlayEl8.remove();
  overlayEl8 = null;
  popup8 = null;
  document.body.classList.remove("rc-no-scroll");
}
function showPrompt8(message, buttons) {
  if (promptEl8) promptEl8.remove();
  promptEl8 = document.createElement("div");
  promptEl8.className = "rc-overlay rc-overlay-top";
  promptEl8.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc9(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc9(b.label)}</button>`).join("")}</div></div>`;
  promptEl8.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl8.remove();
    promptEl8 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl8);
  const first = promptEl8.querySelector("button");
  if (first) first.focus();
}
function closePopup8(force) {
  if (!popup8) return;
  if (!force && isPopupDirty8()) {
    showPrompt8("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup8();
        refreshResults8();
      }
    }]);
    return;
  }
  const keep = popup8 !== "boost" && popup8 !== "foods";
  destroyPopup8();
  if (!keep) refreshResults8();
}
function setKind(isNFT) {
  const c = state8.custom;
  if (c.isNFT === isNFT) return;
  c.isNFT = isNFT;
  const list = isNFT ? PET_NFT_TYPES : PET_COMMON_TYPES;
  c.type = list[0];
  saveState8();
  render8();
}
function setMode7(mode) {
  if (state8.mode === mode) return;
  state8.mode = mode;
  saveState8();
  render8();
}
function applyCustomInput(key, raw) {
  const c = state8.custom;
  if (key === "from") {
    if (raw === "") return;
    c.from = clampInt(raw, 1, MAX_LEVEL - 1);
  } else if (key === "to") {
    if (raw === "") return;
    c.to = clampInt(raw, 2, MAX_LEVEL);
  } else if (key === "xp") {
    c.xp = raw === "" ? 0 : Math.max(0, Number(raw) || 0);
  }
  saveState8();
}
function applyFarmTarget(id, raw) {
  if (raw === "") return;
  state8.targets[id] = clampInt(raw, 2, MAX_LEVEL);
  saveState8();
  const p = farmPets().find((x) => x.id === id);
  const row = host8 && host8.querySelector(`[data-pc-sum="${CSS.escape(id)}"]`);
  if (p && row) row.innerHTML = farmRowSumHtml(run(farmSubject(p)));
}
function onClick8(e) {
  const mode = e.target.closest("[data-pc-mode]");
  if (mode) {
    setMode7(mode.getAttribute("data-pc-mode"));
    return;
  }
  const kind = e.target.closest("[data-pc-kind]");
  if (kind) {
    setKind(kind.getAttribute("data-pc-kind") === "nft");
    return;
  }
  const aura = e.target.closest("[data-pc-aura]");
  if (aura) {
    state8.custom.aura = aura.getAttribute("data-pc-aura");
    saveState8();
    updateCustomParts();
    refreshResults8();
    return;
  }
  const bib = e.target.closest("[data-pc-bib]");
  if (bib) {
    state8.custom.bib = bib.getAttribute("data-pc-bib");
    saveState8();
    updateCustomParts();
    refreshResults8();
    return;
  }
  const chip = e.target.closest("[data-pc-chip]");
  if (chip) {
    state8.custom.to = clampInt(chip.getAttribute("data-pc-chip"), 2, MAX_LEVEL);
    saveState8();
    const input = host8.querySelector('[data-pc-in="to"]');
    if (input) input.value = state8.custom.to;
    updateChips();
    refreshResults8();
    return;
  }
  if (e.target.closest("[data-rc-guide]")) {
    guideOpen = !guideOpen;
    refreshResults8();
    return;
  }
  if (e.target.closest("[data-rc-details]")) {
    detailsOpen8 = !detailsOpen8;
    refreshResults8();
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup8(open.getAttribute("data-rc-open"));
}
function onChange6(e) {
  const t = e.target;
  if (!t || !t.dataset) return;
  if (t.dataset.pcMeal != null) {
    const d = t.dataset.pcMeal;
    const next = Object.assign({}, state8.meals, {
      [d]: !!t.checked
    });
    if (!DIFFS.some((k) => next[k])) {
      t.checked = true;
      toast("\u26A0\uFE0F Keep at least one meal ticked");
      return;
    }
    state8.meals = next;
    saveState8();
    if (state8.mode === "farm") refreshPicker();
    refreshResults8();
    return;
  }
  if (t.dataset.pcType != null) {
    state8.custom.type = t.dataset.pcType;
    saveState8();
    updateCustomParts();
    refreshResults8();
  }
}
function onInput(e) {
  const t = e.target;
  if (!t || !t.dataset || !host8 || !host8.contains(t)) return;
  if (t.dataset.pcIn != null) {
    applyCustomInput(t.dataset.pcIn, t.value);
    updateChips();
    refreshResults8();
  } else if (t.dataset.pcTarget != null) {
    applyFarmTarget(t.dataset.pcTarget, t.value);
    refreshResults8();
  }
}
function onDocChange3(e) {
  const t = e.target;
  if (!t || !t.dataset || !overlayEl8 || !overlayEl8.contains(t)) return;
  if (t.dataset.pcFood != null) {
    petFoodChecks[t.dataset.pcFood] = !!t.checked;
    savePetFoodChecks();
    invalidateCostCache();
    renderOverlayBody8();
    refreshResults8();
  }
}
function onDocClick8(e) {
  if (!overlayEl8) return;
  if (promptEl8 && promptEl8.contains(e.target)) return;
  if (e.target === overlayEl8 || e.target.closest("[data-rc-close]")) {
    closePopup8(false);
    return;
  }
  if (!overlayEl8.contains(e.target)) return;
  const tab = e.target.closest("[data-pc-foodtab]");
  if (tab) {
    state8.foodTab = tab.getAttribute("data-pc-foodtab");
    saveState8();
    renderOverlayBody8();
    return;
  }
  const cm = e.target.closest("[data-pc-costmode]");
  if (cm) {
    setCookingCostMode(cm.getAttribute("data-pc-costmode"));
    invalidateCostCache();
    renderOverlayBody8();
    refreshResults8();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup8 === "boost") {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody8();
  }
}
function onKey8(e) {
  if (e.key !== "Escape") return;
  if (promptEl8) {
    promptEl8.remove();
    promptEl8 = null;
    return;
  }
  if (popup8) closePopup8(false);
}
function onBoostsChanged8() {
  if (!host8) return;
  invalidateCostCache();
  if (popup8 === "boost") renderOverlayBody8();
  refreshResults8();
}
function onImgError(e) {
  const t = e.target;
  if (!t || t.tagName !== "IMG" || t.getAttribute("alt") !== "Fossil Shell") return;
  const span = document.createElement("span");
  span.style.fontSize = "calc(19.2px * var(--fs-desk, 1))";
  span.style.lineHeight = "1";
  span.textContent = PET_RESOURCE_ICON["Fossil Shell"];
  t.replaceWith(span);
}
function onExternalChange8() {
  if (!host8) return;
  invalidateCostCache();
  if (state8.mode === "farm") refreshPicker();
  refreshResults8();
}
function mountPetsCalculator(root) {
  host8 = root;
  loadPetResourcesIfNeeded();
  invalidateCostCache();
  state8 = loadState8();
  guideOpen = false;
  detailsOpen8 = false;
  host8.addEventListener("click", onClick8);
  host8.addEventListener("change", onChange6);
  host8.addEventListener("input", onInput);
  document.addEventListener("click", onDocClick8);
  document.addEventListener("change", onDocChange3);
  document.addEventListener("keydown", onKey8);
  document.addEventListener("error", onImgError, true);
  window.addEventListener("guroBoostsChanged", onBoostsChanged8);
  window.addEventListener("guroGemPackChanged", onExternalChange8);
  window.addEventListener("guroPricesUpdated", onExternalChange8);
  listening8 = true;
  render8();
}
function unmountPetsCalculator() {
  invalidateCostCache();
  if (popup8) destroyPopup8();
  if (promptEl8) {
    promptEl8.remove();
    promptEl8 = null;
  }
  if (host8) {
    host8.removeEventListener("click", onClick8);
    host8.removeEventListener("change", onChange6);
    host8.removeEventListener("input", onInput);
    host8.innerHTML = "";
  }
  if (listening8) {
    document.removeEventListener("click", onDocClick8);
    document.removeEventListener("change", onDocChange3);
    document.removeEventListener("keydown", onKey8);
    document.removeEventListener("error", onImgError, true);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged8);
    window.removeEventListener("guroGemPackChanged", onExternalChange8);
    window.removeEventListener("guroPricesUpdated", onExternalChange8);
    listening8 = false;
  }
  host8 = null;
}
function petsCalculatorCanLeave() {
  if (!popup8) return true;
  if (isPopupDirty8()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup8();
  return true;
}

// src/rescalc_cropmachine.js
var STORE_KEY9 = "guro_rc_cropmachine_v1";
var SEASON_KEY = "guro_rc_cropmachine_season_v1";
var MODULES = [{
  key: "I",
  label: "Module I",
  crops: "Rhubarb, Zucchini"
}, {
  key: "II",
  label: "Module II",
  crops: "Carrot, Cabbage"
}, {
  key: "III",
  label: "Module III",
  crops: "Yam, Broccoli"
}];
var host9 = null;
var state9 = null;
var season = null;
var popup9 = null;
var overlayEl9 = null;
var promptEl9 = null;
var restoreFns9 = [];
var listening9 = false;
var detailsOpen9 = false;
function esc10(s) {
  return escapeHtml(String(s));
}
function cropNames2() {
  return Object.keys(BASE_CROP_MACHINE);
}
function loadState9() {
  const base = {
    crop: "Sunflower",
    qty: 0
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY9) || "null");
    if (raw && typeof raw === "object") {
      if (BASE_CROP_MACHINE[raw.crop]) base.crop = raw.crop;
      const q = Math.floor(Number(raw.qty));
      if (isFinite(q) && q > 0) base.qty = q;
    }
  } catch (e) {
  }
  return base;
}
function saveState9() {
  try {
    localStorage.setItem(STORE_KEY9, JSON.stringify(state9));
  } catch (e) {
  }
}
function n210(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl9(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed10(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerSigned9(n) {
  return `${signed10(n, fl9)}${FLOWER_ICON}`;
}
function flowerHtml9(n) {
  return `${fl9(n)}${FLOWER_ICON}`;
}
function gemHtml6(n) {
  return `${n210(n)}${GEM_ICON}`;
}
function seedIcon(name) {
  return getIcon(name);
}
function packMax(name) {
  return getCropMachinePackMax(name);
}
function currentQty() {
  const max = packMax(state9.crop);
  return state9.qty > 0 ? Math.min(state9.qty, max) : max;
}
function oilCoinsPerUnit() {
  return getItemCostByName("Oil") || 0;
}
function ratioInfo6() {
  const fpg = flowerPerGem();
  return {
    free: !(fpg > 0),
    gemsPerFlower: fpg > 0 ? 1 / fpg : 0
  };
}
function syncGemRatio6() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function computeAll6() {
  syncGemRatio6();
  invalidateCostCache();
  const feeRate = (feePercent || 0) / 100;
  const groups = {};
  const packs = cmQueue.filter((p) => BASE_CROP_MACHINE[p.name]);
  const rows = packs.map((p) => ({
    pack: p,
    b: computeCropMachineBatch(p.name, p.qty)
  }));
  rows.forEach((r) => {
    const g = groups[r.pack.name] || (groups[r.pack.name] = {
      name: r.pack.name,
      packs: 0,
      seeds: 0,
      timeSec: 0,
      oil: 0,
      yieldQty: 0,
      seedCost: 0,
      oilCost: 0,
      net: 0,
      gross: 0,
      sell: r.b.sellFlower
    });
    g.packs += 1;
    g.seeds += r.pack.qty;
    g.timeSec += r.b.timeSec;
    g.oil += r.b.oilQty;
    g.yieldQty += r.b.yieldQty;
    g.seedCost += coinsToFlower(r.b.seedCoinCost);
    g.oilCost += coinsToFlower(r.b.oilCoinCost);
    g.gross += r.b.sellFlower * r.b.yieldQty;
    g.net += r.b.revenueFlower;
  });
  const list = Object.keys(groups).map((k) => {
    const g = groups[k];
    const ri = computeMachineRestockGems(k, g.seeds);
    g.restockCount = ri.restocksNeeded || 0;
    g.restockGems = ri.gemsTotal || 0;
    g.restock = ri.flowerCost || 0;
    g.gemPerRestock = ri.gemCostPerRestock || 0;
    g.stock = ri.boostedStock || 0;
    g.fee = g.gross * feeRate;
    g.profit = g.net - g.seedCost - g.oilCost - g.restock;
    return g;
  });
  const t = {
    seeds: 0,
    timeSec: 0,
    oil: 0,
    yieldQty: 0,
    gross: 0,
    fee: 0,
    seedCost: 0,
    oilCost: 0,
    restock: 0,
    net: 0
  };
  list.forEach((g) => {
    t.seeds += g.seeds;
    t.timeSec += g.timeSec;
    t.oil += g.oil;
    t.yieldQty += g.yieldQty;
    t.gross += g.gross;
    t.fee += g.fee;
    t.seedCost += g.seedCost;
    t.oilCost += g.oilCost;
    t.restock += g.restock;
    t.net += g.profit;
  });
  t.perDay = t.timeSec > 0 ? t.net / t.timeSec * 86400 : 0;
  return {
    rows,
    groups: list,
    totals: t
  };
}
function modulesHtml() {
  return `<div class="rcm-modules">${MODULES.map((m) => {
    const on = isSkillActive(CM_MODULE_SKILL_IDS[m.key]);
    return `<div class="rcm-module guro-frame${on ? " is-on" : ""}" title="${esc10(m.crops)}"><span>${on ? "\u2705" : "\u{1F512}"}</span><span>${m.label}</span></div>`;
  }).join("")}</div>`;
}
function seedCellsHtml() {
  return cropNames2().map((n) => {
    const locked = !isCropMachineUnlocked(n);
    const on = state9.crop === n;
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}${locked ? " is-locked" : ""}"><span class="rc-crop-icon">${locked ? "\u{1F512}" : seedIcon(n)}</span><span class="rc-crop-name">${esc10(n)}</span><input type="radio" name="rcmSeed" data-rcm-seed="${esc10(n)}"${on ? " checked" : ""}${locked ? " disabled" : ""} aria-label="${esc10(n)}"></label>`;
  }).join("");
}
function pickerHtml9() {
  return `<section class="rc-block guro-frame" aria-label="Crop Machine">
    <div class="rc-block-title">Crop Machine</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml(season)}</div>
    ${modulesHtml()}
    <div class="rc-crops" id="rcCrops">${seedCellsHtml()}</div>
  </section>`;
}
function packBuilderHtml() {
  const name = state9.crop;
  const qty = currentQty();
  const b = computeCropMachineBatch(name, qty);
  const full = cmQueue.length >= getCropMachineQueueSlots();
  return `<div class="rcm-builder">
    <label class="rc-node-row guro-frame"><span class="rc-node-icon">${seedIcon(name)}</span><span class="rc-node-text"><span class="rc-node-name">${esc10(name)} Seeds</span><span class="rc-node-used">Max ${n210(packMax(name))} per pack</span></span><input type="number" min="1" max="${packMax(name)}" step="1" inputmode="numeric" data-rcm-qty value="${qty}"></label>
    <div class="rc-kv-grid">
      ${kv9("Yield", `${n210(b.yieldQty)}${getIcon(name)}`)}
      ${kv9("Time", esc10(formatDuration(b.timeSec)))}
      ${kv9("Oil", `${n210(b.oilQty)}${getIcon("Oil")}`)}
      ${kv9("Profit", `<span class="${b.profitFlower >= 0 ? "is-profit" : "is-loss"}">${signed10(b.profitFlower, fl9)}${FLOWER_ICON}</span>`)}
    </div>
    <div class="rcm-actions">
      <button type="button" class="rc-tool guro-frame" data-rcm-act="max">Max</button>
      <button type="button" class="rc-tool guro-frame" data-rcm-act="add"${full || qty <= 0 ? " disabled" : ""}>Add Pack</button>
    </div>
  </div>`;
}
function queueHtml() {
  const slots = getCropMachineQueueSlots();
  const cells = [];
  for (let i = 0; i < slots; i++) {
    const p = cmQueue[i];
    if (p && BASE_CROP_MACHINE[p.name]) {
      const b = computeCropMachineBatch(p.name, p.qty);
      cells.push(`<div class="rcm-slot guro-frame is-filled"><button type="button" class="rcm-slot-x" data-rcm-remove="${i}" aria-label="Remove pack">\u2715</button><span class="rcm-slot-icon">${seedIcon(p.name)}</span><span class="rcm-slot-qty">${n210(p.qty)}</span><span class="rcm-slot-time">${esc10(formatDuration(b.timeSec))}</span></div>`);
    } else {
      cells.push(`<div class="rcm-slot guro-frame"><span class="rcm-slot-empty">Empty</span></div>`);
    }
  }
  return `<div class="rc-comp-sub">Queue ${cmQueue.length}/${slots}</div><div class="rcm-slots">${cells.join("")}</div>`;
}
function tankHtml(totals) {
  const cap = getCropMachineOilCap();
  const tank = Math.max(0, Math.min(cap, cmOilTank));
  const left = Math.max(0, tank - totals.oil);
  const pct = cap > 0 ? left / cap * 100 : 0;
  const covered = tank + 1e-9 >= totals.oil;
  return `<div class="rc-comp-sub">${getIcon("Oil")} Oil Tank</div>
    <div class="rcm-bar guro-frame"><div class="rcm-bar-fill" style="width:${pct}%"></div></div>
    <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon("Oil")}</span><span class="rc-node-text"><span class="rc-node-name">Oil in tank</span><span class="rc-node-used">Holds up to ${n210(cap)} (${n210(getCropMachineOilCapHours())}h of fuel)</span></span><input type="number" min="0" max="${cap}" step="any" inputmode="decimal" data-rcm-tank value="${n210(tank).replace(/,/g, "")}"></label>
    <div class="rcm-actions">
      <button type="button" class="rc-tool guro-frame" data-rcm-act="fill">Fill Tank</button>
      <button type="button" class="rc-tool guro-frame" data-rcm-act="empty">Empty</button>
    </div>
    <div class="rc-note${covered || !cmQueue.length ? "" : " is-warn"}">${cmQueue.length ? covered ? `Tank covers the queue (${n210(totals.oil)} oil needed).` : `Tank is short by ${n210(totals.oil - tank)} oil (${n210(totals.oil)} needed).` : "Queue is empty."}</div>`;
}
function valueBoxHtml9(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml8(res) {
  const t = res.totals;
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml9("Market Fee", flowerHtml9(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml9("Gross", flowerHtml9(t.gross))}
    ${valueBoxHtml9("Seed Cost", flowerHtml9(t.seedCost))}
    ${valueBoxHtml9("Oil Cost", flowerHtml9(t.oilCost))}
    ${valueBoxHtml9("Restock Cost", flowerHtml9(t.restock))}
    ${valueBoxHtml9("Runtime", esc10(formatDuration(t.timeSec)))}
    ${valueBoxHtml9("Oil Needed", `${n210(t.oil)}${getIcon("Oil")}`)}
    ${feeBox}
    ${valueBoxHtml9("Net / 24Hrs", `<span class="${t.perDay >= 0 ? "is-profit" : "is-loss"}">${signed10(t.perDay, fl9)}${FLOWER_ICON}</span>`)}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml9("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed10(t.net, fl9)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation">Computation</button>
  </div>`;
}
function noteHtml() {
  const text = `Crop Machine: packs grow one after another using the oil in the tank. The machine burns oil per hour of running, so faster packs use less oil. More plots make packs finish sooner. Yield uses the normal crop yield boosts, but not the plot-only ones (scarecrow areas, fertilisers, bee swarms).`;
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen9 ? "true" : "false"}">Details</button></div>${detailsOpen9 ? `<div class="rc-note">${text}</div>` : ""}`;
}
function resultsHtml9() {
  const res = computeAll6();
  return `<section class="rc-block guro-frame" aria-label="Crop Machine results">
    <div class="rc-tools rc-tools-three">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    <div class="rc-note">Plots ${getCropMachinePlots()} \xB7 Oil use \xD7${n210(computeCropMachineOilMult())} per hour \xB7 Queue ${getCropMachineQueueSlots()} packs</div>
    ${noteHtml()}
    <div id="rcResults">${packBuilderHtml()}${queueHtml()}${tankHtml(res.totals)}${valuesHtml8(res)}</div>
  </section>`;
}
function render9() {
  if (!host9) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host9.innerHTML = pickerHtml9() + resultsHtml9();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults9() {
  if (!host9) return;
  const picker = host9.querySelector("#rcCrops");
  if (!picker) {
    render9();
    return;
  }
  const blocks = host9.querySelectorAll(".rc-block");
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  const tmp = document.createElement("div");
  tmp.innerHTML = pickerHtml9() + resultsHtml9();
  if (blocks[0] && tmp.children[0]) blocks[0].replaceWith(tmp.children[0]);
  const second = host9.querySelectorAll(".rc-block")[1];
  if (second && tmp.children[0]) second.replaceWith(tmp.children[0]);
  if (scroller) scroller.scrollTop = y;
  if (popup9 === "computation") renderOverlayBody9();
}
function kv9(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function matRowHtml4(icon, name, qty, value, badge) {
  return `<div class="rc-mat-row"><span class="rc-mat-main">${icon}<span class="rc-mat-name">${esc10(name)}</span><span class="rc-mat-qty">\xD7${n210(qty)}</span><span class="rc-mat-val">(${flowerHtml9(value)})</span></span><span class="rc-badge">${badge}</span></div>`;
}
function machineEffectParts(b) {
  const p = [];
  if (b.timeMult) p.push(`\xD7${b.timeMult} time`);
  if (b.oilQtyMult) p.push(`${b.oilQtyMult > 1 ? "+" : "-"}${n210(Math.abs(b.oilQtyMult - 1) * 100)}% oil use`);
  if (b.oilReducePct) p.push(`-${n210(b.oilReducePct * 100)}% oil use`);
  if (b.queueAdd) p.push(`+${n210(b.queueAdd)} packs`);
  if (b.plotAdd) p.push(`+${n210(b.plotAdd)} plots`);
  if (b.oilTankMult) p.push(`\xD7${n210(b.oilTankMult)} tank`);
  return p;
}
function yieldBoostsFor(name) {
  return getActiveBoostsForCrop(name).filter((b) => !b.plotCap && b.id !== "hoot" && !b.composterFertilizer && !b.beeSwarmStack && !b.debuffStack);
}
function boostRowHtml(b, text) {
  const guardianId = b.limitedBoostName === "Bountiful Harvest" ? getActiveSeasonGuardianName() : null;
  const guardianName = guardianId ? guardianId.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") : "";
  const guardianNote = guardianName ? ` <span class="rc-boost-eff">(doubled by ${getBoostIconAnyFallback(guardianName)}${esc10(guardianName)})</span>` : "";
  return `<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc10(b.name)}</span>${guardianNote}<span class="rc-boost-eff">${esc10(text)}</span></div>`;
}
function machineCardHtml() {
  const boosts = BOOSTS.filter((b) => b.category === "cropmachine" && isBoostActive(b.id) && machineEffectParts(b).length);
  const boostRows = boosts.map((b) => boostRowHtml(b, machineEffectParts(b).join(", "))).join("") || `<div class="rc-boost-none">No boost applied</div>`;
  const oil = RESOURCE_DATA.Oil;
  const btn = (m, mode, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${getMaterialMode("Oil", m) === mode ? " active" : ""}" data-rcm-act="oilmat" data-rcm-a="${esc10(m)}" data-rcm-b="${mode}">${label}</button>`;
  const oilRows = oil.materials.map((m) => `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n210(m.qty)}</span>${getIcon(m.name)}<span class="rc-tool-mat-name">${esc10(m.name)}</span></span><span class="es-toolcfg-tog">${btn(m.name, "collect", "Collect")}${btn(m.name, "buy", "Buy")}</span></div>`).join("");
  const unit = coinsToFlower(oilCoinsPerUnit());
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon("Crop Machine")}</span><span class="rc-comp-name">Crop Machine</span><span class="rc-comp-nodes">${getCropMachinePlots()} plots</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv9("Plots", n210(getCropMachinePlots()))}
      ${kv9("Queue Slots", n210(getCropMachineQueueSlots()))}
      ${kv9("Oil Use / Hour", `\xD7${n210(computeCropMachineOilMult())}`)}
      ${kv9("Tank Capacity", `${n210(getCropMachineOilCapHours())}h`)}
      ${kv9("Tank Oil", `${n210(getCropMachineOilCap())}${getIcon("Oil")}`)}
      ${kv9("Oil Price / Unit", flowerHtml9(unit))}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${boostRows}</div>
    <div class="rc-group"><div class="rc-comp-sub">Oil Cost Config (Oil Drill)</div><div class="rc-tool-cfg">${oilRows}</div></div>
  </article>`;
}
function cropCardHtml(g) {
  const b = computeCropMachineBatch(g.name, g.seeds);
  const ratio = ratioInfo6();
  const ratioLine = ratio.free ? `Free gems` : `1${FLOWER_ICON} : ${n210(ratio.gemsPerFlower)}${GEM_ICON}`;
  const yieldBoosts = yieldBoostsFor(g.name).map((x) => {
    const add = x.limitedBoostName === "Bountiful Harvest" ? getEffectiveYieldAdd(x, null, g.name) : x.resourceEffects ? x.resourceEffects[g.name] || 0 : x.yieldAdd || 0;
    const parts = [];
    if (add) parts.push(`${add > 0 ? "+" : ""}${n210(add)} yield`);
    if (x.yieldMult) parts.push(`\xD7${x.yieldMult} yield`);
    return parts.length ? boostRowHtml(x, parts.join(", ")) : "";
  }).join("") || `<div class="rc-boost-none">No yield boost applied</div>`;
  const seedUnit = g.seeds > 0 ? g.seedCost / g.seeds : 0;
  const matRows = matRowHtml4(seedIcon(g.name), `${g.name} Seed`, g.seeds, g.seedCost, "Seeds") + matRowHtml4(getIcon("Oil"), "Oil", g.oil, g.oilCost, "Oil");
  const yieldRows = matRowHtml4(getIcon(g.name), g.name, g.yieldQty, g.gross, "Yield");
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(g.name)}</span><span class="rc-comp-name">${esc10(g.name)}</span><span class="rc-comp-nodes">${n210(g.packs)} pack${g.packs === 1 ? "" : "s"}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv9("Seeds", n210(g.seeds))}
      ${kv9("Yield / Seed", `\xD7${n210(b.yieldMult)}`)}
      ${kv9("Total Yield", `${signed10(g.yieldQty, n210)}${getIcon(g.name)}`)}
      ${kv9("Runtime", esc10(formatDuration(g.timeSec)))}
      ${kv9("Oil Needed", `${n210(g.oil)}${getIcon("Oil")}`)}
      ${kv9("Market Price / Unit", flowerSigned9(g.sell))}
      ${kv9("Total Gross", flowerSigned9(g.gross))}
      ${kv9("Seed Cost", flowerHtml9(g.seedCost))}
      ${kv9("Seed Price / Unit", flowerHtml9(seedUnit))}
      ${kv9("Oil Cost", flowerHtml9(g.oilCost))}
      ${kv9("Restocks Needed", `${n210(g.restockCount)} \xD7 ${gemHtml6(g.gemPerRestock)}`)}
      ${kv9("Cost / Restock", `${gemHtml6(g.gemPerRestock)}<span class="rc-kv-sub">${ratioLine}</span>`)}
      ${kv9("Gems Used", `${gemHtml6(g.restockGems)} = ${flowerHtml9(g.restock)}`)}
      ${kv9("Restock Cost", flowerHtml9(g.restock))}
      ${(feePercent || 0) > 0 ? kv9("Market Fee", flowerHtml9(g.fee)) : ""}
      ${kv9("Total Net", `<span class="${g.profit >= 0 ? "is-profit" : "is-loss"}">${signed10(g.profit, fl9)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${yieldBoosts}</div>
    <div class="rc-mat-section rc-group"><div class="rc-boost-label">Material Used</div>${matRows}</div>
    <div class="rc-mat-section rc-group"><div class="rc-boost-label">${esc10(g.name)} Yield</div>${yieldRows}</div>
  </article>`;
}
function computationBodyHtml9() {
  const res = computeAll6();
  const note = res.groups.length ? "" : `<div class="rc-empty">The queue is empty. Add packs to see the crop cards.</div>`;
  return machineCardHtml() + res.groups.map(cropCardHtml).join("") + note;
}
function boostBodyHtml9() {
  const machineBoosts = BOOSTS.filter((b) => b.source !== "skill" && !b.hiddenFromOwnPanel && b.category === "cropmachine");
  const machineHtml = boostsBySubjectHtml({
    subjects: [{
      name: "Crop Machine",
      icon: getIcon("Crop Machine")
    }],
    boosts: machineBoosts,
    appliesTo: () => true,
    unit: "plots",
    noteSkip: /AOE|expected/i
  });
  const crops = cropNames2().filter((n) => cmQueue.some((p) => p.name === n) || n === state9.crop);
  const yieldBoosts = BOOSTS.filter((b) => (b.category || "crops") === "crops" && b.source !== "skill" && !b.hiddenFromOwnPanel && !b.plotCap && b.id !== "hoot" && !b.composterFertilizer && !b.beeSwarmStack && !b.debuffStack && !b.timeMult && (b.yieldAdd || b.yieldMult || b.resourceEffects));
  const appliesTo = (b, s) => {
    if (b.scope === "global") return true;
    if (b.scope === "crop") return (b.target || "").toLowerCase() === s.name.toLowerCase();
    if (b.scope === "tier") return (BASE_CROPS[s.name] || {}).tier === b.target;
    return false;
  };
  const cropHtml = boostsBySubjectHtml({
    golden: false,
    subjects: crops.map((n) => ({
      name: n,
      icon: getIcon(n)
    })),
    boosts: yieldBoosts,
    appliesTo,
    unit: "plots",
    noteSkip: /AOE|expected/i,
    allLabel: "Yield Boost for All Crops"
  });
  return `<div class="rc-pop-hint">Boosts that change the machine speed and oil, and the crop yield boosts that work inside the machine. Tap a boost to switch it on or off, then press Save.</div>${machineHtml}${cropHtml}`;
}
function popupTitle9() {
  if (popup9 === "skills") return "Machine Skills";
  if (popup9 === "boost") return "Machine Boosts";
  return "Computation";
}
function popupBodyHtml9() {
  if (popup9 === "boost") return boostBodyHtml9();
  if (popup9 === "computation") return computationBodyHtml9();
  return `<div class="rc-pop-hint">Machinery skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow9(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns9.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed9() {
  while (restoreFns9.length) restoreFns9.pop()();
}
var savedSkillCategory8 = null;
function setupBorrowed8() {
  if (popup9 === "skills") {
    savedSkillCategory8 = skillCategory;
    setSkillCategory("machine");
    borrow9("ascensionBar", "rcAscSlot");
    borrow9("skillListWrap", "rcSkillSlot");
    borrow9("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup9 === "boost") {
    borrow9("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed8() {
  releaseBorrowed9();
  if (savedSkillCategory8 != null) {
    setSkillCategory(savedSkillCategory8);
    savedSkillCategory8 = null;
    renderSkillPanel();
  }
}
function footerHtml9() {
  if (popup9 === "skills" || popup9 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml9() {
  return `<div class="rc-pop guro-frame${popup9 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle9()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle9()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml9()}</div>
    <div class="rc-pop-foot">${footerHtml9()}</div>
  </div>`;
}
function renderOverlayBody9() {
  if (!overlayEl9) return;
  const body = overlayEl9.querySelector("#rcPopBody");
  if (!body) return;
  if (popup9 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml9();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty9() {
  if (popup9 === "skills" || popup9 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  return false;
}
function openPopup9(kind) {
  if (popup9) return;
  popup9 = kind;
  overlayEl9 = document.createElement("div");
  overlayEl9.className = "rc-overlay";
  overlayEl9.innerHTML = overlayHtml9();
  document.body.appendChild(overlayEl9);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl9.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed8();
}
function destroyPopup9() {
  teardownBorrowed8();
  if (overlayEl9) overlayEl9.remove();
  overlayEl9 = null;
  popup9 = null;
  document.body.classList.remove("rc-no-scroll");
}
function showPrompt9(message, buttons) {
  if (promptEl9) promptEl9.remove();
  promptEl9 = document.createElement("div");
  promptEl9.className = "rc-overlay rc-overlay-top";
  promptEl9.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc10(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc10(b.label)}</button>`).join("")}</div></div>`;
  promptEl9.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl9.remove();
    promptEl9 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl9);
  const first = promptEl9.querySelector("button");
  if (first) first.focus();
}
function closePopup9(force) {
  if (!popup9) return;
  if (!force && isPopupDirty9()) {
    showPrompt9("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup9();
        refreshResults9();
      }
    }]);
    return;
  }
  const wasComputation = popup9 === "computation";
  destroyPopup9();
  if (!wasComputation) refreshResults9();
}
function selectCrop(name) {
  if (!isCropMachineUnlocked(name)) return;
  state9.crop = name;
  state9.qty = 0;
  saveState9();
  refreshResults9();
}
function addPack() {
  const qty = Math.min(currentQty(), packMax(state9.crop));
  if (qty <= 0) return;
  if (cmQueue.length >= getCropMachineQueueSlots()) {
    toast("\u{1F69C} Queue is full");
    return;
  }
  cmQueue.push({
    name: state9.crop,
    qty
  });
  saveCmQueue();
  refreshResults9();
}
function removePack(idx) {
  cmQueue.splice(idx, 1);
  saveCmQueue();
  refreshResults9();
}
function setTank(v) {
  const cap = getCropMachineOilCap();
  __set_cmOilTank(Math.max(0, Math.min(cap, v)));
  saveCmOilTank();
  refreshResults9();
}
function onClick9(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen9 = !detailsOpen9;
    refreshResults9();
    return;
  }
  const seasonBtn = e.target.closest("[data-rc-season]");
  if (seasonBtn) {
    season = seasonBtn.getAttribute("data-rc-season");
    setSeasonOverride(season);
    invalidateCostCache();
    saveSeason(SEASON_KEY, season);
    refreshResults9();
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && open.getAttribute("data-rc-open") === "weather") return;
  if (open && !open.disabled) {
    openPopup9(open.getAttribute("data-rc-open"));
    return;
  }
  const rm = e.target.closest("[data-rcm-remove]");
  if (rm) {
    removePack(Number(rm.getAttribute("data-rcm-remove")));
    return;
  }
  const act = e.target.closest("[data-rcm-act]");
  if (act && !act.disabled) {
    const a = act.getAttribute("data-rcm-act");
    if (a === "max") {
      state9.qty = 0;
      saveState9();
      refreshResults9();
    } else if (a === "add") addPack();
    else if (a === "fill") setTank(getCropMachineOilCap());
    else if (a === "empty") setTank(0);
  }
}
function onChange7(e) {
  const t = e.target;
  if (!t || !t.dataset) return;
  if (t.dataset.rcmSeed != null) {
    selectCrop(t.dataset.rcmSeed);
  } else if (t.hasAttribute("data-rcm-qty")) {
    const v = Math.floor(Number(t.value));
    state9.qty = isFinite(v) && v > 0 ? Math.min(v, packMax(state9.crop)) : 0;
    saveState9();
    refreshResults9();
  } else if (t.hasAttribute("data-rcm-tank")) {
    setTank(Math.max(0, parseFloat(t.value) || 0));
  }
}
function onDocClick9(e) {
  if (!overlayEl9) return;
  if (promptEl9 && promptEl9.contains(e.target)) return;
  if (e.target === overlayEl9 || e.target.closest("[data-rc-close]")) {
    closePopup9(false);
    return;
  }
  if (!overlayEl9.contains(e.target)) return;
  const act = e.target.closest("[data-rcm-act=oilmat]");
  if (act && popup9 === "computation") {
    setMaterialMode("Oil", act.getAttribute("data-rcm-a"), act.getAttribute("data-rcm-b"));
    invalidateCostCache();
    renderOverlayBody9();
    refreshResults9();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup9 === "boost" && overlayEl9.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody9();
  }
}
function onKey9(e) {
  if (e.key !== "Escape") return;
  if (promptEl9) {
    promptEl9.remove();
    promptEl9 = null;
    return;
  }
  if (popup9) closePopup9(false);
}
function onBoostsChanged9() {
  if (!host9) return;
  invalidateCostCache();
  if (popup9 === "boost") renderOverlayBody9();
  refreshResults9();
}
function onExternalChange9() {
  if (!host9) return;
  refreshResults9();
}
function mountCropMachineCalculator(root) {
  host9 = root;
  season = loadSavedSeason(SEASON_KEY);
  setSeasonOverride(season);
  invalidateCostCache();
  state9 = loadState9();
  detailsOpen9 = false;
  syncGemRatio6();
  host9.addEventListener("click", onClick9);
  host9.addEventListener("change", onChange7);
  document.addEventListener("click", onDocClick9);
  document.addEventListener("keydown", onKey9);
  window.addEventListener("guroBoostsChanged", onBoostsChanged9);
  window.addEventListener("guroGemPackChanged", onExternalChange9);
  window.addEventListener("guroPricesUpdated", onExternalChange9);
  listening9 = true;
  render9();
}
function unmountCropMachineCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup9) destroyPopup9();
  if (promptEl9) {
    promptEl9.remove();
    promptEl9 = null;
  }
  if (host9) {
    host9.removeEventListener("click", onClick9);
    host9.removeEventListener("change", onChange7);
    host9.innerHTML = "";
  }
  if (listening9) {
    document.removeEventListener("click", onDocClick9);
    document.removeEventListener("keydown", onKey9);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged9);
    window.removeEventListener("guroGemPackChanged", onExternalChange9);
    window.removeEventListener("guroPricesUpdated", onExternalChange9);
    listening9 = false;
  }
  host9 = null;
}
function cropMachineCalculatorCanLeave() {
  if (!popup9) return true;
  if (isPopupDirty9()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup9();
  return true;
}

// src/rescalc_composters.js
var STORE_KEY10 = "guro_rc_composters_v1";
var MAX_CUSTOM_CYCLES8 = 1e5;
var MODES7 = [{
  id: "cycle",
  label: "Per Cycle Mode"
}, {
  id: "24h",
  label: "24Hrs Mode"
}];
var host10 = null;
var state10 = null;
var popup10 = null;
var overlayEl10 = null;
var promptEl10 = null;
var restoreFns10 = [];
var listening10 = false;
var detailsOpen10 = false;
var savedSkillCategory9 = null;
function esc11(s) {
  return escapeHtml(String(s));
}
function loadState10() {
  const base = {
    mode: "cycle",
    season: normalizeSeason(previewSeason),
    selected: [],
    cycles: {}
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY10) || "null");
    if (raw && typeof raw === "object") {
      if (raw.mode === "24h" || raw.mode === "cycle") base.mode = raw.mode;
      if (SEASON_ORDER.includes(raw.season)) base.season = raw.season;
      if (Array.isArray(raw.selected)) base.selected = raw.selected.filter((n) => BASE_COMPOSTERS[n]);
      if (raw.cycles && typeof raw.cycles === "object") Object.keys(raw.cycles).forEach((k) => {
        const v = Math.floor(Number(raw.cycles[k]));
        if (BASE_COMPOSTERS[k] && isFinite(v) && v > 0) base.cycles[k] = Math.min(v, MAX_CUSTOM_CYCLES8);
      });
    }
  } catch (e) {
  }
  return base;
}
function saveState10() {
  try {
    localStorage.setItem(STORE_KEY10, JSON.stringify(state10));
  } catch (e) {
  }
}
function n211(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl10(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function flowerHtml10(n) {
  return `${fl10(n)}${FLOWER_ICON}`;
}
function ingredientMode(item) {
  return getMaterialMode("Composter", item) === "buy" ? "buy" : "collect";
}
function ingredientFlower(item) {
  return coinsToFlower(getMaterialUnitCostCoins(item, ingredientMode(item), /* @__PURE__ */ new Set()));
}
function composterNames() {
  return Object.keys(BASE_COMPOSTERS);
}
function seasonReqs(name) {
  const bySeason = SEASON_COMPOST_REQUIREMENTS[state10.season];
  return bySeason && bySeason[name] || [];
}
function defaultCycles4(name) {
  const fig = computeComposterFigures(name);
  return fig.timeVal > 0 ? Math.round(86400 / fig.timeVal) : 0;
}
function compute8(name) {
  const fig = computeComposterFigures(name);
  const reqs = seasonReqs(name);
  const costCycle = reqs.reduce((sum, r) => sum + (r.qty || 0) * ingredientFlower(r.item), 0);
  const outputCycle = fig.outputQty;
  const custom = state10.cycles[name] > 0 ? state10.cycles[name] : 0;
  const cycles = state10.mode === "24h" ? custom > 0 ? custom : defaultCycles4(name) : 1;
  return {
    name,
    fertilizer: fig.fertilizer,
    wormName: fig.wormName,
    timeSec: fig.timeVal,
    baseTimeSec: BASE_COMPOSTERS[name].timeSec,
    outputCycle,
    wormCycle: fig.wormAvg,
    reqs,
    costCycle,
    unitCost: outputCycle > 0 ? costCycle / outputCycle : 0,
    activeBoosts: fig.activeBoosts,
    mode: state10.mode,
    cycles,
    cyclesCustom: state10.mode === "24h" && custom > 0,
    totalOutput: outputCycle * cycles,
    totalWorms: fig.wormAvg * cycles,
    totalCost: costCycle * cycles,
    totalTimeSec: fig.timeVal * cycles
  };
}
function computeAll7() {
  return state10.selected.filter((n) => BASE_COMPOSTERS[n]).map(compute8);
}
function totalsOf6(rows) {
  const t = {
    cost: 0,
    output: 0,
    worms: 0
  };
  rows.forEach((r) => {
    t.cost += r.totalCost;
    t.output += r.totalOutput;
    t.worms += r.totalWorms;
  });
  return t;
}
function seasonCardsHtml6() {
  return SEASON_ORDER.map((s) => {
    const on = state10.season === s;
    const icon = SEASON_EMOJI[s];
    return `<button type="button" class="rc-season guro-frame${on ? " is-on" : ""}" data-rc-season="${s}" aria-pressed="${on ? "true" : "false"}">${icon}<span class="rc-season-name">${s}</span></button>`;
  }).join("");
}
function composterCellsHtml() {
  return composterNames().map((n) => {
    const on = state10.selected.includes(n);
    return `<label class="rc-crop guro-frame${on ? " is-on" : ""}"><span class="rc-crop-icon">${getIcon(n)}</span><span class="rc-crop-name">${esc11(n)}</span><input type="checkbox" data-rc-composter="${esc11(n)}"${on ? " checked" : ""} aria-label="${esc11(n)}"></label>`;
  }).join("");
}
function tilesHtml8(rows) {
  if (!rows.length) return `<div class="rc-empty">No composters selected yet. Tick a composter above to include it in the calculation.</div>`;
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${rows.map((r) => `<div class="rc-tile guro-frame is-profit" data-rc-tile="${esc11(r.name)}"><span class="rc-tile-icon">${getIcon(r.name)}</span><span class="rc-tile-yield">+${n211(r.totalOutput)}${getIcon(r.fertilizer)}</span><span class="rc-tile-net">${fl10(r.totalCost)}${FLOWER_ICON}</span></div>`).join("")}</div></div>`;
}
function valueBoxHtml10(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml9(rows) {
  const t = totalsOf6(rows);
  const unit = t.output > 0 ? t.cost / t.output : 0;
  return `<div class="rc-values">
    ${valueBoxHtml10("Ingredient Cost", flowerHtml10(t.cost))}
    ${valueBoxHtml10("Fertiliser Output", n211(t.output))}
    ${valueBoxHtml10("Worms (bait)", `~${n211(t.worms)}`)}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml10("Cost / Fertiliser", flowerHtml10(unit), "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation"${rows.length ? "" : " disabled"}>Computation</button>
  </div>`;
}
function modeNoteHtml8() {
  const text = state10.mode === "cycle" ? "Per Cycle Mode: shows the cost and output of one compost cycle for each selected composter." : "24Hrs Mode: runs each composter back to back for 24 hours. Use Edit in the computation to set your own cycle count.";
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen10 ? "true" : "false"}">Details</button></div>${detailsOpen10 ? `<div class="rc-note">${text}</div>` : ""}`;
}
function pickerHtml10() {
  return `<section class="rc-block guro-frame" aria-label="Composter Calculator">
    <div class="rc-block-title">Composter Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml6()}</div>
    <div class="rc-crops" id="rcCrops">${composterCellsHtml()}</div>
  </section>`;
}
function resultsHtml10() {
  const rows = computeAll7();
  return `<section class="rc-block guro-frame" aria-label="Composter results">
    <div class="rc-modes" role="group" aria-label="Calculation mode">${MODES7.map((m) => `<button type="button" class="rc-mode guro-frame${state10.mode === m.id ? " is-on" : ""}" data-rc-mode="${m.id}" aria-pressed="${state10.mode === m.id ? "true" : "false"}">${m.label}</button>`).join("")}</div>
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
    </div>
    ${modeNoteHtml8()}
    <div id="rcResults">${tilesHtml8(rows)}${valuesHtml9(rows)}</div>
  </section>`;
}
function render10() {
  if (!host10) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host10.innerHTML = pickerHtml10() + resultsHtml10();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults10() {
  if (!host10) return;
  const picker = host10.querySelector("#rcCrops");
  if (!picker) {
    render10();
    return;
  }
  const blocks = host10.querySelectorAll(".rc-block");
  if (blocks[1]) {
    const tmp = document.createElement("div");
    tmp.innerHTML = resultsHtml10();
    blocks[1].replaceWith(tmp.firstElementChild);
  }
  if (popup10 === "computation") renderOverlayBody10();
}
function effectParts7(b) {
  const out = [];
  const time = [];
  const worm = [];
  if (b.fertMult) out.push(`\xD7${n211(b.fertMult)} base fertiliser`);
  if (b.fertAdd) out.push(`${b.fertAdd > 0 ? "+" : ""}${n211(b.fertAdd)} fertiliser`);
  if (b.timeMult) time.push(`\xD7${b.timeMult} time`);
  if (b.wormBaseMult) worm.push(`\xD7${n211(b.wormBaseMult)} base worms`);
  if (b.wormAdd) worm.push(`${b.wormAdd > 0 ? "+" : ""}${n211(b.wormAdd)} worms`);
  return {
    output: out,
    time,
    worm
  };
}
function appliedBoostHtml9(row) {
  const groups = {
    output: [],
    time: [],
    worm: []
  };
  row.activeBoosts.forEach((b) => {
    const p = effectParts7(b);
    ["output", "time", "worm"].forEach((k) => {
      if (p[k].length) groups[k].push(`<div class="rc-boost-row">${getBoostIconSkillFallback(b.name)}<span class="rc-boost-name">${esc11(b.name)}</span><span class="rc-boost-eff">${esc11(p[k].join(", "))}</span></div>`);
    });
  });
  const section = (label, items) => items.length ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${items.join("")}</div>` : "";
  const body = section("Output Boost", groups.output) + section("Time Boost", groups.time) + section("Worm Boost", groups.worm);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function kv10(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function totalCycleHtml8(r) {
  const val = n211(r.cycles);
  if (r.mode !== "24h") return val;
  return `<span class="rc-cycle-val"><span>${val}${r.cyclesCustom ? ` <span class="rc-kv-sub">Custom</span>` : ""}</span><button type="button" class="rc-edit-link" data-rc-edit-cycle="${esc11(r.name)}">Edit</button></span>`;
}
function reqLineHtml(r) {
  if (!r.reqs.length) return "\u2014";
  return r.reqs.map((q) => `<span class="rc-req-chip">${getIcon(q.item)} ${n211(q.qty)}\xD7 ${esc11(q.item)}</span>`).join(" + ");
}
function ingredientConfigHtml(r) {
  if (!r.reqs.length) return "";
  const rows = r.reqs.map((q) => {
    const mode = ingredientMode(q.item);
    const btn = (m, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${mode === m ? " active" : ""}" data-rc-cmode="${esc11(q.item)}" data-rc-cmode-val="${m}">${label}</button>`;
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n211(q.qty)}</span>${getIcon(q.item)}<span class="rc-tool-mat-name">${esc11(q.item)}</span><span class="rc-kv-sub">${flowerHtml10(q.qty * ingredientFlower(q.item))}</span></span><span class="es-toolcfg-tog">${btn("collect", "Collect")}${btn("buy", "Buy")}</span></div>`;
  }).join("");
  return `<div class="rc-group"><div class="rc-comp-sub">Ingredient Config</div><div class="rc-tool-cfg">${rows}</div></div>`;
}
function computationCardHtml9(r) {
  const fert = getIcon(r.fertilizer);
  const worm = getIcon(r.wormName);
  const timeChanged = Math.round(r.timeSec) !== Math.round(r.baseTimeSec);
  const modeLabel = r.mode === "cycle" ? "Per Cycle Mode" : "24Hrs Mode";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon(r.name)}</span><span class="rc-comp-name">${esc11(r.name)}</span><span class="rc-comp-nodes">${fert} ${esc11(r.fertilizer)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv10(`${esc11(state10.season)} Requirements`, reqLineHtml(r), "rc-kv-wide")}
      ${kv10("Time / Cycle", `${esc11(formatDuration(r.timeSec))}${timeChanged ? `<span class="rc-kv-sub">${esc11(formatDuration(r.baseTimeSec))} base</span>` : ""}`, "rc-kv-wide")}
      ${kv10("Ingredient Cost / Cycle", flowerHtml10(r.costCycle))}
      ${kv10("Output / Cycle", `${n211(r.outputCycle)}${fert}`)}
      ${kv10("Worms / Cycle", `~${n211(r.wormCycle)}${worm}`)}
      ${kv10("Cost / Fertiliser", flowerHtml10(r.unitCost))}
    </div></div>
    <div class="rc-group"><div class="rc-comp-sub">${modeLabel}</div>
    <div class="rc-kv-grid">
      ${kv10("Total Cycle", totalCycleHtml8(r))}
      ${kv10("Total Time", esc11(formatDuration(r.totalTimeSec)))}
      ${kv10("Total Output", `${n211(r.totalOutput)}${fert}`)}
      ${kv10("Total Worms", `~${n211(r.totalWorms)}${worm}`)}
      ${kv10("Total Ingredient Cost", flowerHtml10(r.totalCost), "rc-kv-wide rc-kv-net")}
    </div></div>
    ${ingredientConfigHtml(r)}
    ${appliedBoostHtml9(r)}
  </article>`;
}
function computationBodyHtml10() {
  const rows = computeAll7();
  if (!rows.length) return `<div class="rc-empty">No composters selected.</div>`;
  return rows.map(computationCardHtml9).join("");
}
function boostBodyHtml10() {
  if (!state10.selected.length) return `<div class="rc-empty">Select at least one composter to see the boosts that affect it.</div>`;
  const subjects = state10.selected.map((n) => ({
    name: n,
    icon: getIcon(n),
    tier: ""
  }));
  const boosts = BOOSTS.filter((b) => b.category === "composter" && b.source !== "skill" && !b.hiddenFromOwnPanel);
  const appliesTo = (b, s) => {
    if (b.scope === "composterGlobal") return true;
    if (b.scope === "composter") return b.target === s.name;
    return false;
  };
  const html = boostsBySubjectHtml({
    golden: false,
    subjects,
    boosts,
    appliesTo,
    unit: "composters",
    allLabel: "Boost for All Selected Composters"
  });
  return `<div class="rc-pop-hint">Boosts that affect ${state10.selected.length > 1 ? "your selected composters" : esc11(state10.selected[0])}. Tap a boost to switch it on or off, then press Save.</div>${html || `<div class="rc-empty">No boosts found.</div>`}`;
}
function popupTitle10() {
  if (popup10 === "skills") return "Composter Skills";
  if (popup10 === "boost") return "Composter Boosts";
  return "Computation";
}
function popupBodyHtml10() {
  if (popup10 === "boost") return boostBodyHtml10();
  if (popup10 === "computation") return computationBodyHtml10();
  return `<div class="rc-pop-hint">All composter skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow10(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns10.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed10() {
  while (restoreFns10.length) restoreFns10.pop()();
}
function setupBorrowed9() {
  if (popup10 === "skills") {
    savedSkillCategory9 = skillCategory;
    setSkillCategory("compost");
    borrow10("ascensionBar", "rcAscSlot");
    borrow10("skillListWrap", "rcSkillSlot");
    borrow10("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup10 === "boost") {
    borrow10("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed9() {
  releaseBorrowed10();
  if (savedSkillCategory9 != null) {
    setSkillCategory(savedSkillCategory9);
    savedSkillCategory9 = null;
    renderSkillPanel();
  }
}
function footerHtml10() {
  if (popup10 === "skills" || popup10 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml10() {
  return `<div class="rc-pop guro-frame${popup10 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle10()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle10()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml10()}</div>
    <div class="rc-pop-foot">${footerHtml10()}</div>
  </div>`;
}
function renderOverlayBody10() {
  if (!overlayEl10) return;
  const body = overlayEl10.querySelector("#rcPopBody");
  if (!body) return;
  if (popup10 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml10();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty10() {
  if (popup10 === "skills" || popup10 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  return false;
}
function openPopup10(kind) {
  if (popup10) return;
  popup10 = kind;
  overlayEl10 = document.createElement("div");
  overlayEl10.className = "rc-overlay";
  overlayEl10.innerHTML = overlayHtml10();
  document.body.appendChild(overlayEl10);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl10.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed9();
}
function destroyPopup10() {
  teardownBorrowed9();
  if (overlayEl10) overlayEl10.remove();
  overlayEl10 = null;
  popup10 = null;
  document.body.classList.remove("rc-no-scroll");
}
function showPrompt10(message, buttons) {
  if (promptEl10) promptEl10.remove();
  promptEl10 = document.createElement("div");
  promptEl10.className = "rc-overlay rc-overlay-top";
  promptEl10.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc11(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc11(b.label)}</button>`).join("")}</div></div>`;
  promptEl10.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl10.remove();
    promptEl10 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl10);
  const first = promptEl10.querySelector("button");
  if (first) first.focus();
}
function closePopup10(force) {
  if (!popup10) return;
  if (!force && isPopupDirty10()) {
    showPrompt10("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup10();
        refreshResults10();
      }
    }]);
    return;
  }
  const wasComputation = popup10 === "computation";
  destroyPopup10();
  if (!wasComputation) refreshResults10();
}
function closeCycleEditor8() {
  if (promptEl10) promptEl10.remove();
  promptEl10 = null;
}
function openCycleEditor8(name) {
  if (promptEl10) promptEl10.remove();
  const current = state10.cycles[name] > 0 ? state10.cycles[name] : "";
  const fallback = defaultCycles4(name);
  promptEl10 = document.createElement("div");
  promptEl10.className = "rc-overlay rc-overlay-top";
  promptEl10.innerHTML = `<div class="rc-prompt rc-cycle-edit guro-frame" role="dialog" aria-modal="true" aria-label="Editing Cycle"><div class="rc-cycle-edit-label">Editing Cycle</div><div class="rc-cycle-edit-row"><input type="number" min="0" max="${MAX_CUSTOM_CYCLES8}" step="1" inputmode="numeric" class="rc-cycle-input guro-frame" data-rc-cycle-input value="${current}" placeholder="${fallback}" aria-label="Cycle count"><button type="button" class="rc-prompt-btn guro-frame" data-rc-cycle-save>Save</button></div></div>`;
  promptEl10.addEventListener("click", (e) => {
    if (e.target === promptEl10) {
      closeCycleEditor8();
      return;
    }
    if (e.target.closest("[data-rc-cycle-save]")) saveCycleEdit8(name);
  });
  promptEl10.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCycleEdit8(name);
    }
  });
  document.body.appendChild(promptEl10);
  const input = promptEl10.querySelector("[data-rc-cycle-input]");
  if (input) {
    input.focus();
    input.select();
  }
}
function saveCycleEdit8(name) {
  if (!promptEl10) return;
  const input = promptEl10.querySelector("[data-rc-cycle-input]");
  const btn = promptEl10.querySelector("[data-rc-cycle-save]");
  if (!input || btn && btn.disabled) return;
  const value = input.value === "" ? 0 : Math.floor(Number(input.value));
  if (btn) btn.disabled = true;
  input.disabled = true;
  const chip = document.createElement("div");
  chip.className = "bg-sim-saving guro-frame";
  chip.innerHTML = `<span class="bg-sim-spin"></span><span class="bg-sim-saving-text">Saving...</span>`;
  document.body.appendChild(chip);
  setTimeout(() => {
    if (isFinite(value) && value > 0) state10.cycles[name] = Math.min(value, MAX_CUSTOM_CYCLES8);
    else delete state10.cycles[name];
    saveState10();
    closeCycleEditor8();
    refreshResults10();
    chip.classList.add("is-done");
    chip.innerHTML = `<span class="bg-sim-tick">\u2713</span><span class="bg-sim-saving-text">Saved</span>`;
    setTimeout(() => chip.remove(), 900);
  }, 700);
}
function toggleComposter(name, input) {
  const idx = state10.selected.indexOf(name);
  if (idx >= 0) state10.selected.splice(idx, 1);
  else state10.selected.push(name);
  saveState10();
  const label = input ? input.closest(".rc-crop") : null;
  if (label) label.classList.toggle("is-on", state10.selected.includes(name));
  refreshResults10();
}
function setMode8(id) {
  if (id === state10.mode) return;
  state10.mode = id;
  saveState10();
  refreshResults10();
}
function onClick10(e) {
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen10 = !detailsOpen10;
    refreshResults10();
    return;
  }
  const season3 = e.target.closest("[data-rc-season]");
  if (season3) {
    state10.season = season3.getAttribute("data-rc-season");
    setSeasonOverride(state10.season);
    invalidateCostCache();
    saveState10();
    const seasons = host10.querySelector("#rcSeasons");
    if (seasons) seasons.innerHTML = seasonCardsHtml6();
    refreshResults10();
    return;
  }
  const mode = e.target.closest("[data-rc-mode]");
  if (mode) {
    setMode8(mode.getAttribute("data-rc-mode"));
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup10(open.getAttribute("data-rc-open"));
}
function onChange8(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcComposter != null) toggleComposter(t.dataset.rcComposter, t);
}
function onDocClick10(e) {
  if (!overlayEl10) return;
  if (promptEl10 && promptEl10.contains(e.target)) return;
  if (e.target === overlayEl10 || e.target.closest("[data-rc-close]")) {
    closePopup10(false);
    return;
  }
  if (!overlayEl10.contains(e.target)) return;
  const cmode = e.target.closest("[data-rc-cmode]");
  if (cmode && popup10 === "computation") {
    setMaterialMode("Composter", cmode.getAttribute("data-rc-cmode"), cmode.getAttribute("data-rc-cmode-val"));
    invalidateCostCache();
    renderOverlayBody10();
    refreshResults10();
    return;
  }
  const editCycle = e.target.closest("[data-rc-edit-cycle]");
  if (editCycle && popup10 === "computation") {
    openCycleEditor8(editCycle.getAttribute("data-rc-edit-cycle"));
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup10 === "boost" && overlayEl10.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody10();
  }
}
function onKey10(e) {
  if (e.key !== "Escape") return;
  if (promptEl10) {
    promptEl10.remove();
    promptEl10 = null;
    return;
  }
  if (popup10) closePopup10(false);
}
function onBoostsChanged10() {
  if (!host10) return;
  invalidateCostCache();
  if (popup10 === "boost") renderOverlayBody10();
  refreshResults10();
}
function onExternalChange10() {
  if (!host10) return;
  refreshResults10();
}
function mountComposterCalculator(root) {
  host10 = root;
  invalidateCostCache();
  state10 = loadState10();
  setSeasonOverride(state10.season);
  invalidateCostCache();
  detailsOpen10 = false;
  host10.addEventListener("click", onClick10);
  host10.addEventListener("change", onChange8);
  document.addEventListener("click", onDocClick10);
  document.addEventListener("keydown", onKey10);
  window.addEventListener("guroBoostsChanged", onBoostsChanged10);
  window.addEventListener("guroPricesUpdated", onExternalChange10);
  listening10 = true;
  render10();
}
function unmountComposterCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup10) destroyPopup10();
  if (promptEl10) {
    promptEl10.remove();
    promptEl10 = null;
  }
  if (host10) {
    host10.removeEventListener("click", onClick10);
    host10.removeEventListener("change", onChange8);
    host10.innerHTML = "";
  }
  if (listening10) {
    document.removeEventListener("click", onDocClick10);
    document.removeEventListener("keydown", onKey10);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged10);
    window.removeEventListener("guroPricesUpdated", onExternalChange10);
    listening10 = false;
  }
  host10 = null;
}
function composterCalculatorCanLeave() {
  if (!popup10) return true;
  if (isPopupDirty10()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup10();
  return true;
}

// src/rescalc_honey.js
var MAX_ROWS = 40;
var STORE_KEY11 = "guro_rc_honey_v1";
var host11 = null;
var popup11 = null;
var overlayEl11 = null;
var promptEl11 = null;
var restoreFns11 = [];
var hivesDraft = null;
var listening11 = false;
var detailsOpen11 = false;
var openMenu = null;
var savedSkillCategory10 = null;
var season2 = null;
function esc12(s) {
  return escapeHtml(String(s));
}
function n212(n) {
  if (!isFinite(n)) return "\u2014";
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
function fl11(n) {
  if (!isFinite(n)) return "\u2014";
  const a = Math.abs(n);
  const max = a >= 1e3 ? 0 : a >= 1 ? 2 : 4;
  return n.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: max
  });
}
function signed11(n, f) {
  const r = f(Math.abs(n));
  if (n > 0 && r !== "0") return "+" + r;
  if (n < 0 && r !== "0") return "-" + r;
  return r;
}
function flowerHtml11(n) {
  return `${fl11(n)}${FLOWER_ICON}`;
}
function flowerNameIcon(name) {
  const v = FLOWER_VARIETIES[name];
  if (IMAGE_ICONS[name]) return getIcon(name);
  return `<span class="rc-dd-emoji">${v ? v.icon : ""}</span>`;
}
function swarmIcon() {
  return `<img src="${BEE_SWARM_ICON}" alt="Bee Swarm">`;
}
function syncGemRatio7() {
  try {
    const want = currentRatio();
    const fpg = flowerPerGem();
    const have = fpg > 0 ? 1 / fpg : 0;
    const same = want.free ? !(fpg > 0) : Math.abs(want.gems - have) < 1e-6;
    if (!same) applySelection();
  } catch (e) {
  }
}
function getEcon() {
  syncGemRatio7();
  loadBaseHoneyIfNeeded();
  return computeHiveEconomics();
}
function totalsOf7(e) {
  const s = getActiveShrineDailyCost(e.hiveStats.activeBoosts, e.flowerStats.activeBoosts);
  const gross = e.grossRevenuePerHiveDay * e.hives;
  const fee = gross - e.revenuePerHiveDay * e.hives;
  const restock = e.flowerRestockCost * e.hives;
  const cost = e.totalCostDay - restock;
  const lureCost = e.lureCostDay || 0;
  const net = gross - fee - cost - restock - s.total - lureCost;
  return {
    gross,
    fee,
    cost,
    restock,
    shrine: s.total,
    lure: lureCost,
    shrines: s.shrines,
    net,
    honey: e.hiveStats.honeyPerHiveDay * e.hives,
    honeyGross: e.grossRevenuePerHiveDay * e.hives,
    flowers: e.replantsPerDay * e.flowerStats.expectedYield * e.hives
  };
}
function ddButtonHtml(kind, icon, label) {
  return `<button type="button" class="rc-dd-btn guro-frame" data-rc-dd-toggle="${kind}" aria-haspopup="listbox" aria-expanded="${openMenu === kind ? "true" : "false"}"><span class="rc-dd-icon">${icon}</span><span class="rc-dd-label">${esc12(label)}</span><span class="rc-dd-chev">\u25BE</span></button>`;
}
function flowerMenuHtml(kind) {
  const options = Object.keys(FLOWER_VARIETIES).map((n) => {
    const locked = isFlowerVarietySeasonLocked(n);
    const on = n === selectedHoneyFlower;
    return `<div class="rc-dd-opt${on ? " is-on" : ""}${locked ? " is-locked" : ""}" role="option" tabindex="0" aria-selected="${on ? "true" : "false"}" data-rc-dd-pick="${kind}" data-rc-value="${esc12(n)}"><span class="rc-dd-icon">${flowerNameIcon(n)}</span><span class="rc-dd-label">${esc12(n)}</span>${locked ? `<span class="rc-dd-lock">\u{1F512}</span>` : ""}</div>`;
  }).join("");
  return `<div class="rc-dd-menu guro-frame" role="listbox">${options}</div>`;
}
function cropMenuHtml() {
  const options = Object.keys(BASE_CROPS).map((n) => {
    const on = n === selectedSwarmCrop;
    return `<div class="rc-dd-opt${on ? " is-on" : ""}" role="option" tabindex="0" aria-selected="${on ? "true" : "false"}" data-rc-dd-pick="crop" data-rc-value="${esc12(n)}"><span class="rc-dd-icon">${getIcon(n)}</span><span class="rc-dd-label">${esc12(n)}</span></div>`;
  }).join("");
  return `<div class="rc-dd-menu guro-frame" role="listbox">${options}</div>`;
}
function flowerPickerHtml(kind) {
  const name = selectedHoneyFlower;
  return `<div class="rc-dd" data-rc-dd="${kind}">${ddButtonHtml(kind, flowerNameIcon(name), name)}${openMenu === kind ? flowerMenuHtml(kind) : ""}</div>`;
}
function cropPickerHtml() {
  const name = selectedSwarmCrop;
  return `<div class="rc-dd rc-dd-inline" data-rc-dd="crop">${ddButtonHtml("crop", getIcon(name), name)}${openMenu === "crop" ? cropMenuHtml() : ""}</div>`;
}
var LURE_ITEM_NAME = "Wildflower Lure";
function lureFlowerIcon(name) {
  if (IMAGE_ICONS[name]) return getIcon(name);
  const v = FLOWER_VARIETIES[name];
  return `<span class="rc-dd-emoji">${v ? v.icon : "\u{1F338}"}</span>`;
}
function lureMenuHtml() {
  const current = getLureFlowerName();
  const choices = getLureFlowerChoices();
  const tiers = [1, 2, 3, 4];
  const body = tiers.map((t) => {
    const rows = choices.filter((c) => c.tier === t);
    if (!rows.length) return "";
    const head = `<div class="rc-dd-group">Tier ${t} \xB7 +${n212(LURE_HONEY[t])} speed</div>`;
    const opts = rows.map((c) => {
      const on = c.name === current;
      return `<div class="rc-dd-opt${on ? " is-on" : ""}" role="option" tabindex="0" aria-selected="${on ? "true" : "false"}" data-rc-dd-pick="lure" data-rc-value="${esc12(c.name)}"><span class="rc-dd-icon">${lureFlowerIcon(c.name)}</span><span class="rc-dd-label">${esc12(c.name)}</span></div>`;
    }).join("");
    return head + opts;
  }).join("");
  return `<div class="rc-dd-menu guro-frame" role="listbox">${body}</div>`;
}
function lureRecipeHtml(lure) {
  const ing = (icon, qty) => `<span class="rc-lure-ing">${icon}<span>${n212(qty)}</span></span>`;
  const parts = lure.parts.map((p, i) => ing(i < lure.parts.length - 1 ? getIcon(p.name) : lureFlowerIcon(p.name), p.qty));
  return `<div class="rc-lure-recipe guro-frame" aria-label="Wildflower Lure recipe">${parts.join(`<span class="rc-lure-plus">+</span>`)}</div>`;
}
function lureStatusHtml(lure) {
  if (!lure.on) return `<div class="rc-note">The Lure is off. Turn it on to include it whenever Bee Migration is active.</div>`;
  if (!lure.beeActive) return `<div class="rc-note">No Bee Migration is active or switched on, so the Lure adds no cost and no boost. Switch Bee Migration on in Weather to include it.</div>`;
  const pct = lure.beeFraction >= 0.9995 ? "all" : `${n212(lure.beeFraction * 100)}%`;
  const span = lure.eventDaysMin === lure.eventDaysMax ? `${lure.eventDaysMin}` : `${lure.eventDaysMin} to ${lure.eventDaysMax}`;
  const src = lure.eventDaysFromForecast ? "from your forecast" : "no forecast, Bee Migration runs 4 days";
  return `<div class="rc-note">Bee Migration covers ${pct} of your window. One Lure lasts until the event ends (${span} days, ${src}), so its cost is spread over those days.</div>`;
}
function lureBoostHtml(lure) {
  const guardian = lure.blessed ? `<span class="rc-kv-sub">Guardian \xD7${n212(lure.guardianMult)}</span>` : "";
  const total = lure.on ? lure.totalDuringEvent : lure.eventBase;
  return `<div class="rc-values rc-lure-stats">
    ${valueBoxHtml11("Lure Tier", `Tier ${lure.tier}`)}
    ${valueBoxHtml11("Lure Boost", `+${n212(lure.lureBonus)} speed${guardian}`)}
    ${valueBoxHtml11("Bee Migration", `+${n212(lure.eventBase)} speed`)}
    ${valueBoxHtml11("During Event", `+${n212(total)} speed`)}
    ${valueBoxHtml11("Guardian", `+${n212(lure.guardianGain)} speed${lure.blessed ? `<span class="rc-kv-sub">Active</span>` : ""}`)}
    ${lure.on ? valueBoxHtml11("Cost / Lure", flowerHtml11(lure.costPerLure)) : ""}
    ${lure.applies ? valueBoxHtml11("Cost / Day", flowerHtml11(lure.costPerDay)) : ""}
  </div>`;
}
function lureFieldHtml() {
  const lure = getLureInfo();
  const name = getLureFlowerName();
  const picker = `<div class="rc-dd" data-rc-dd="lure">${ddButtonHtml("lure", lureFlowerIcon(name), name)}${openMenu === "lure" ? lureMenuHtml() : ""}</div>`;
  const toggle = `<div class="rc-lure-toggle guro-frame" role="checkbox" tabindex="0" aria-checked="${lure.on ? "true" : "false"}" data-rc-lure-toggle><input type="checkbox" class="rc-boost-check" tabindex="-1"${lure.on ? " checked" : ""} aria-hidden="true"><span>Use a Wildflower Lure</span></div>`;
  return `<div class="rc-field rc-lure">
      <div class="rc-field-label">Wildflower Lure</div>
      ${lureRecipeHtml(lure)}
      ${picker}
      ${toggle}
      ${lureBoostHtml(lure)}
      ${lureStatusHtml(lure)}
    </div>`;
}
function pickerHtml11() {
  return `<section class="rc-block guro-frame" aria-label="Honey Calculator">
    <div class="rc-block-title">Honey Calculator</div>
    <div class="rc-seasons" id="rcSeasons">${seasonCardsHtml(season2)}</div>
    <div class="rc-field">
      <div class="rc-field-label">Flower</div>
      ${flowerPickerHtml("flower")}
    </div>
    <div class="rc-note">Beehives only collect honey while a flower is growing next to them, so pick the flower you plant. Its seed cost, growth time and restock cost are part of the result.</div>
    ${lureFieldHtml()}
  </section>`;
}
function tileHtml(icon, yieldText, netHtml, good, key) {
  return `<div class="rc-tile guro-frame ${good ? "is-profit" : "is-loss"}" data-rc-tile="${key}"><span class="rc-tile-icon">${icon}</span><span class="rc-tile-yield">${yieldText}</span><span class="rc-tile-net">${netHtml}</span></div>`;
}
function tilesHtml9(e, t) {
  if (!(e.hives > 0)) return `<div class="rc-empty">You have 0 hives. Open Hives above and enter your hive count.</div>`;
  const honeyTile = tileHtml(getIcon("Honey"), signed11(t.honey, n212), `${fl11(t.honeyGross)}${FLOWER_ICON}`, true, "honey");
  const flowerTile = tileHtml(flowerNameIcon(selectedHoneyFlower), signed11(t.flowers, n212), `-${fl11(t.cost + t.restock)}${FLOWER_ICON}`, false, "flower");
  return `<div class="rc-tiles-wrap guro-frame"><div class="rc-tiles">${honeyTile}${flowerTile}</div></div>`;
}
function valueBoxHtml11(label, html, extra) {
  return `<div class="rc-val guro-frame${extra ? " " + extra : ""}"><span class="rc-val-label">${label}</span><span class="rc-val-num">${html}</span></div>`;
}
function valuesHtml10(t) {
  const feeBox = (feePercent || 0) > 0 ? valueBoxHtml11("Market Fee", flowerHtml11(t.fee)) : "";
  return `<div class="rc-values">
    ${valueBoxHtml11("Gross", flowerHtml11(t.gross))}
    ${valueBoxHtml11("Flower Cost", flowerHtml11(t.cost))}
    ${valueBoxHtml11("Shrine Cost", flowerHtml11(t.shrine))}
    ${valueBoxHtml11("Restock Cost", flowerHtml11(t.restock))}
    ${t.lure > 0 ? valueBoxHtml11("Lure Cost", flowerHtml11(t.lure)) : ""}
    ${feeBox}
  </div>
  <div class="rc-net-row">
    ${valueBoxHtml11("Net", `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed11(t.net, fl11)}${FLOWER_ICON}</span>`, "rc-val-net")}
    <button type="button" class="rc-linktext" data-rc-open="computation">Computation</button>
  </div>`;
}
function modeNoteHtml9(e) {
  const warn = !(e.hives > 0) ? `<div class="rc-note is-warn">You have 0 hives, so every result is 0. Open Hives above and enter your hive count.</div>` : "";
  const text = "24Hrs: every hive is full of honey once a day (more often with speed boosts), the flower is replanted all day and every restock needed is paid for.";
  return `<div class="rc-details-row"><button type="button" class="rc-linktext" data-rc-details aria-expanded="${detailsOpen11 ? "true" : "false"}">Details</button></div>${detailsOpen11 ? `<div class="rc-note">${text}</div>` : ""}${warn}`;
}
function resultsHtml11() {
  const e = getEcon();
  const t = totalsOf7(e);
  return `<section class="rc-block guro-frame" aria-label="Honey results">
    <div class="rc-tools">
      <button type="button" class="rc-tool guro-frame" data-rc-open="skills">Skills</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="boost">Boost</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="hives">Hives</button>
      <button type="button" class="rc-tool guro-frame" data-rc-open="weather">Weather</button>
    </div>
    ${modeNoteHtml9(e)}
    <div id="rcResults">${tilesHtml9(e, t)}${valuesHtml10(t)}</div>
  </section>`;
}
function render11() {
  if (!host11) return;
  const scroller = document.scrollingElement;
  const y = scroller ? scroller.scrollTop : 0;
  host11.innerHTML = pickerHtml11() + resultsHtml11();
  if (scroller) scroller.scrollTop = y;
}
function refreshResults11() {
  if (!host11) return;
  const blocks = host11.querySelectorAll(".rc-block");
  if (blocks.length < 2) {
    render11();
    return;
  }
  const tmp = document.createElement("div");
  tmp.innerHTML = resultsHtml11();
  blocks[1].replaceWith(tmp.firstElementChild);
  if (popup11 === "computation") renderOverlayBody11();
}
function refreshAll() {
  render11();
  if (popup11 === "computation") renderOverlayBody11();
}
function kv11(label, html, cls) {
  return `<div class="rc-kv${cls ? " " + cls : ""}"><span class="rc-kv-label">${label}</span><span class="rc-kv-val">${html}</span></div>`;
}
function effectText(b) {
  const parts = [];
  if (b.speedAdd) parts.push(`${b.speedAdd > 0 ? "+" : ""}${n212(b.speedAdd)} speed`);
  if (b.honeyYieldAdd) parts.push(`${b.honeyYieldAdd > 0 ? "+" : ""}${n212(b.honeyYieldAdd)} honey`);
  if (b.swarmChanceAdd) parts.push(`+${n212(b.swarmChanceAdd * 100)}% swarm chance`);
  if (b.swarmChanceMult) parts.push(`\xD7${b.swarmChanceMult} swarm chance`);
  if (b.flowerTimeMult) parts.push(`\xD7${b.flowerTimeMult} flower time`);
  if (b.flowerExtraChance) parts.push(`+${n212(b.flowerExtraChance)} flowers`);
  if (b.flowerExtraFlat) parts.push(`+${n212(b.flowerExtraFlat)} flowers`);
  return parts.join(", ");
}
function boostRowsHtml(list) {
  return list.map((b) => `<div class="rc-boost-row">${getBoostIconAnyFallback(b.name)}<span class="rc-boost-name">${esc12(b.name)}</span><span class="rc-boost-eff">${esc12(effectText(b))}</span></div>`).join("");
}
function weatherBoostRowsHtml(e) {
  const l = e.lure;
  if (!l || !l.beeActive) return "";
  const share = l.beeFraction >= 0.9995 ? "" : ` \xB7 ${n212(l.beeFraction * 100)}% of window`;
  const row = (name, v) => `<div class="rc-boost-row">${getBoostIconAnyFallback(name)}<span class="rc-boost-name">${esc12(name)}</span><span class="rc-boost-eff">+${n212(v)} speed${share}</span></div>`;
  return row("Bee Migration", l.beeContribBase) + (l.on && l.beeContribLure > 0 ? row(LURE_ITEM_NAME, l.beeContribLure) : "");
}
function appliedBoostHtml10(e) {
  const hive = e.hiveStats.activeBoosts.filter((b) => effectText(b));
  const flower = e.flowerStats.activeBoosts.filter((b) => effectText(b));
  const section = (label, items, extra) => items.length || extra ? `<div class="rc-boost-group"><div class="rc-boost-label">${label}</div>${boostRowsHtml(items)}${extra || ""}</div>` : "";
  const body = section("Hive Boost", hive, weatherBoostRowsHtml(e)) + section("Flower Boost", flower);
  return `<div class="rc-group"><div class="rc-comp-sub">Applied Boost</div>${body || `<div class="rc-boost-none">No boost applied</div>`}</div>`;
}
function swarmTableHtml(e) {
  let rows = e.swarmDistribution;
  let note = "";
  if (rows.length > MAX_ROWS) {
    const shown = rows.filter((r) => r.chance * 100 >= 0.01);
    note = `<div class="rc-boost-none">Showing the ${shown.length} most likely outcomes out of ${rows.length}.</div>`;
    rows = shown;
  }
  const cropIcon = getIcon(selectedSwarmCrop);
  const plus = (v) => {
    const r = (Math.round(v * 100) / 100).toLocaleString(void 0, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return v > 0 ? "+" + r : r;
  };
  const body = rows.map((r) => `<tr><td class="rc-sw-k">${r.k}</td><td>${(r.chance * 100).toFixed(2)}%</td><td>${plus(r.bonusCropYield)}${cropIcon}</td><td class="rc-sw-val">${plus(r.flowerValue)}${FLOWER_ICON}</td></tr>`).join("");
  return `<div class="rc-comp-sub">\u{1F3B2} Swarm Distribution (today, ${fmt(e.swarmTrialsPerDay)} rolls across ${fmt(e.hives)} hives)</div>
    <div class="rc-sw-wrap"><table class="rc-sw-grid"><thead><tr><th>Swarms</th><th>Chance</th><th>Crop Yield</th><th>Value</th></tr></thead><tbody>${body}</tbody></table></div>${note}`;
}
function swarmBonusHtml(e) {
  const crop = esc12(selectedSwarmCrop);
  const pollen = isSkillActive("skill_pollen_power_up") ? " (0.2 base + Pollen Power Up)" : "";
  return `<div class="rc-group rc-swarm">
    <div class="rc-swarm-head"><span class="rc-swarm-icon">${swarmIcon()}</span><span class="rc-swarm-title">Bee Swarm bonus</span></div>
    <div class="rc-swarm-pick"><span class="rc-swarm-valued">valued vs</span>${cropPickerHtml()}<span class="rc-swarm-valued">, ${fmt(getPlotCount())} plots</span></div>
    <div class="rc-line">${fmt(e.expectedSwarmsPerHiveDay)} expected swarms/hive/day \xD7 +${fmt(e.swarmYieldPerSwarm)} yield${pollen} \u2192 +${fmt(e.bonusCropValuePerPlotPerHiveDay)}${FLOWER_ICON} FLOWER/plot/hive/day</div>
    <div class="rc-line">\xD7 ${fmt(e.cropPlots)} plots \u2192 <b>+${fmt(e.bonusCropYieldPerHiveDay)} ${crop}/hive/day</b> from swarms <span class="rc-kv-sub">(the extra crops themselves, before pricing)</span></div>
    <div class="rc-line">\xD7 ${fmt(e.cropSellFlower)}${FLOWER_ICON} FLOWER/${crop} \u2192 <b>+${fmt(e.bonusCropValuePerHiveDay)}${FLOWER_ICON} FLOWER/hive/day total</b></div>
    ${swarmTableHtml(e)}
  </div>`;
}
function lureModeButtons(name, mode) {
  const b = (m, label) => `<button type="button" class="es-mode-btn es-toolcfg-tbtn${mode === m ? " active" : ""}" data-rc-lure-mode="${m}" data-rc-lure-item="${esc12(name)}">${label}</button>`;
  return b("collect", "Collect") + b("buy", "Buy");
}
function lureComputationHtml(e) {
  const l = e.lure;
  if (!l || !l.on) return "";
  const rows = l.parts.map((p, i) => {
    const icon = i < l.parts.length - 1 ? getIcon(p.name) : lureFlowerIcon(p.name);
    const mode = getMaterialMode("WildflowerLure", p.name);
    return `<div class="rc-tool-mat"><span class="rc-tool-mat-item"><span class="rc-tool-mat-qty">${n212(p.qty)}\xD7</span>${icon}<span class="rc-tool-mat-name">${esc12(p.name)}</span><span class="rc-kv-sub">${flowerHtml11(p.lineFlower)}</span></span><span class="es-toolcfg-tog">${lureModeButtons(p.name, mode)}</span></div>`;
  }).join("");
  const applied = l.applies ? `${flowerHtml11(l.costPerDay)}<span class="rc-kv-sub">${n212(l.beeFraction * 100)}% \xD7 ${fl11(l.costPerEventDay)}${FLOWER_ICON}/event day</span>` : `0${FLOWER_ICON}<span class="rc-kv-sub">no Bee Migration</span>`;
  const days = l.eventDaysMin === l.eventDaysMax ? l.eventDaysMin : l.eventDaysMin + " to " + l.eventDaysMax;
  return `<div class="rc-group"><div class="rc-comp-sub rc-lure-comp-head">${getIcon(LURE_ITEM_NAME)}<span>Wildflower Lure \xB7 Tier ${l.tier}</span></div>
    <div class="rc-lure-mats">${rows}</div>
    <div class="rc-note">Collect uses the sell price minus the market fee. Buy uses the market price.</div>
    <div class="rc-kv-grid">
      ${kv11("Cost / Lure", flowerHtml11(l.costPerLure), "rc-kv-wide")}
      ${kv11("Lasts", `${days} days <span class="rc-kv-sub">until the event ends</span>`)}
      ${kv11("Cost / Event Day", flowerHtml11(l.costPerEventDay))}
      ${kv11("Honey Speed Added", `+${n212(l.appliedBonus)}`)}
      ${kv11("Applied Cost / Day", applied, "rc-kv-wide")}
    </div></div>`;
}
function calculatorCardHtml(e) {
  const feeNote = feePercent > 0 ? `<span class="rc-kv-sub">(${fmt(e.netHoneySell)}${FLOWER_ICON} after ${feePercent}% fee)</span>` : "";
  const formula = e.flowerStats.expectedYield > 1 ? `<span class="rc-kv-sub">(${fmt(e.flowerCostFlower)}${FLOWER_ICON} \xF7 ${fmt(e.flowerStats.expectedYield)} expected flowers/cycle = ${fmt(e.costPerFlower)}${FLOWER_ICON}/flower)</span>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon("Honey")}</span><span class="rc-comp-name">Honey Calculator</span><span class="rc-comp-nodes">${getIcon("Beehive")} ${n212(e.hives)}</span></header>
    <div class="rc-group"><div class="rc-kv-grid">
      ${kv11("Honey Speed", fmt(e.hiveStats.speed))}
      ${kv11("Time To Full Hive", esc12(formatDuration(e.hiveStats.timeToFullSec)))}
      ${kv11("Honey / Hive / Day", fmt(e.hiveStats.honeyPerHiveDay))}
      ${kv11("Swarm Chance / Fill", `${(e.hiveStats.swarmChance * 100).toFixed(2)}%`)}
    </div></div>
    ${appliedBoostHtml10(e)}
    <div class="rc-group"><div class="rc-comp-sub">Active Flower</div>
      ${flowerPickerHtml("popflower")}
      <div class="rc-kv-grid">
        ${kv11("Replants / Day", fmt(e.replantsPerDay))}
        ${kv11("Average Yield", `${fmt(e.flowerStats.expectedYield)} <span class="rc-kv-sub">flowers/cycle</span>`)}
        ${kv11("Cost / Hive / Day", `${fmt(e.costPerHiveDay)}${FLOWER_ICON}${formula}`, "rc-kv-wide")}
        ${kv11("Seed Restock Cost / Hive / Day", `${e.flowerRestockCost > 0 ? "+" + fmt(e.flowerRestockCost) : "0"}${FLOWER_ICON}`, "rc-kv-wide")}
      </div>
    </div>
    <div class="rc-group"><div class="rc-comp-sub">Honey Sell Price</div>
      <div class="rc-kv-grid">
        ${kv11("Honey Sell Price", `${fmt(e.honeySellFlower)}${FLOWER_ICON}${feeNote}`, "rc-kv-wide")}
        ${kv11("Revenue / Hive / Day", `${fmt(e.hiveStats.honeyPerHiveDay * e.netHoneySell)}${FLOWER_ICON}`, "rc-kv-wide")}
      </div>
    </div>
    ${lureComputationHtml(e)}
    ${swarmBonusHtml(e)}
  </article>`;
}
function profitCardHtml(e, t) {
  const perHive = e.hives > 0 ? t.net / e.hives : 0;
  const shrineNames = t.shrines.length ? `<span class="rc-kv-sub">${esc12(t.shrines.map((s) => s.name).join(", "))}</span>` : "";
  return `<article class="rc-comp-card guro-frame">
    <header class="rc-comp-head"><span class="rc-comp-icon">${getIcon("Honey")}</span><span class="rc-comp-name">Honey 24hr Profitability</span><span class="rc-comp-nodes">${getIcon("Beehive")} ${n212(e.hives)}</span></header>
    <div class="rc-group"><div class="rc-comp-sub">24Hrs Profit / Loss \u2014 ${fmt(e.hives)} hives</div>
    <div class="rc-kv-grid">
      ${kv11("Total Honey", `${signed11(t.honey, n212)}${getIcon("Honey")}`)}
      ${kv11("Total Gross", `${signed11(t.gross, fl11)}${FLOWER_ICON}`)}
      ${kv11("Flower Cost", flowerHtml11(t.cost))}
      ${kv11("Seed Restock Cost", flowerHtml11(t.restock))}
      ${kv11("Shrine Cost", `${flowerHtml11(t.shrine)}${shrineNames}`)}
      ${t.lure > 0 ? kv11("Wildflower Lure Cost", flowerHtml11(t.lure)) : ""}
      ${feePercent > 0 ? kv11("Market Fee", flowerHtml11(t.fee)) : ""}
      ${kv11("Profit / Hive / Day", `<span class="${perHive >= 0 ? "is-profit" : "is-loss"}">${signed11(perHive, fl11)}${FLOWER_ICON}</span>`, "rc-kv-wide")}
      ${kv11(`Total / ${fmt(e.hives)} Hives / Day`, `<span class="${t.net >= 0 ? "is-profit" : "is-loss"}">${signed11(t.net, fl11)}${FLOWER_ICON}</span>`, "rc-kv-wide rc-kv-net")}
    </div></div>
  </article>`;
}
function computationBodyHtml11() {
  const e = getEcon();
  const t = totalsOf7(e);
  return calculatorCardHtml(e) + profitCardHtml(e, t);
}
function boostBodyHtml11() {
  const flower = selectedHoneyFlower;
  const subjects = [{
    name: "Hives",
    icon: getIcon("Beehive"),
    yieldIcon: getIcon("Honey")
  }, {
    name: flower,
    icon: flowerNameIcon(flower)
  }];
  const boosts = BOOSTS.filter((b) => b.category === "honey" && b.source !== "skill" && !b.hiddenFromOwnPanel);
  const appliesTo = (b, s) => {
    if (s.name === "Hives") return b.scope === "hiveGlobal";
    if (b.scope === "flowerGlobal") return true;
    return b.scope === "flower" && (b.target || "").toLowerCase() === flower.toLowerCase();
  };
  const html = boostsBySubjectHtml({
    subjects,
    boosts,
    appliesTo,
    unit: "plots",
    noteSkip: /./,
    allLabel: "Boost for All"
  });
  const guardians = guardianBoostHtml();
  return `<div class="rc-pop-hint">Boosts that affect your hives and ${esc12(flower)}. Tap a boost to switch it on or off, then press Save.</div>${html + guardians || `<div class="rc-empty">No boosts found.</div>`}`;
}
var GUARDIAN_ORDER = ["Spring", "Summer", "Autumn"];
function guardianBoostHtml() {
  const list = BOOSTS.filter((b) => GUARDIAN_ORDER.includes(b.guardianSeason)).sort((a, b) => GUARDIAN_ORDER.indexOf(a.guardianSeason) - GUARDIAN_ORDER.indexOf(b.guardianSeason));
  if (!list.length) return "";
  const gain = getLureInfo().guardianGain;
  const rows = list.map((b) => rowHtml(b, esc12(`+${n212(gain)} speed during Bee Migration`), /./)).join("");
  return `<div class="rc-boost-subject"><div class="rc-boost-subject-title guro-frame"><span class="rc-boost-subject-icon">${getIcon("Beehive")}</span><span>Season Guardians</span></div><div class="rc-boost-section"><div class="rc-boost-section-title">Time</div>${rows}</div></div>`;
}
function hivesBodyHtml() {
  const value = hivesDraft == null ? getHiveCount() : hivesDraft;
  return `<div class="rc-pop-hint">Every hive uses the same flower and the same boosts. Change your hive count here, then press Save.</div>
  <label class="rc-node-row guro-frame"><span class="rc-node-icon">${getIcon("Beehive")}</span><span class="rc-node-text"><span class="rc-node-name">Beehive</span><span class="rc-node-used">Used by: Honey, Bee Swarm</span></span><input type="number" min="0" step="1" inputmode="numeric" data-rc-hives value="${value ? value : ""}" placeholder="0"></label>`;
}
function popupTitle11() {
  if (popup11 === "skills") return "Honey Skills";
  if (popup11 === "boost") return "Honey Boosts";
  if (popup11 === "hives") return "Hives";
  return "Computation";
}
function popupBodyHtml11() {
  if (popup11 === "boost") return boostBodyHtml11();
  if (popup11 === "hives") return hivesBodyHtml();
  if (popup11 === "computation") return computationBodyHtml11();
  return `<div class="rc-pop-hint">Bees and Flowers skills from the Skill Tree. Changes here also change the Skill Tree. Press Save to apply them.</div><div id="rcSkillSlot"></div>`;
}
function borrow11(id, slotId) {
  const el = document.getElementById(id);
  const slot = document.getElementById(slotId);
  if (!el || !slot) return;
  const parent = el.parentNode;
  const next = el.nextSibling;
  slot.appendChild(el);
  restoreFns11.push(() => {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(el, next);
    else parent.appendChild(el);
  });
}
function releaseBorrowed11() {
  while (restoreFns11.length) restoreFns11.pop()();
}
function setupBorrowed10() {
  if (popup11 === "skills") {
    savedSkillCategory10 = skillCategory;
    setSkillCategory("bees");
    borrow11("ascensionBar", "rcAscSlot");
    borrow11("skillListWrap", "rcSkillSlot");
    borrow11("skillSaveBar", "rcSaveSlot");
    renderSkillPanel();
    renderAscensionBar();
    updateSkillSaveBarState();
  } else if (popup11 === "boost") {
    borrow11("skillSaveBar", "rcSaveSlot");
    updateSkillSaveBarState();
  }
}
function teardownBorrowed10() {
  releaseBorrowed11();
  if (savedSkillCategory10 != null) {
    setSkillCategory(savedSkillCategory10);
    savedSkillCategory10 = null;
    renderSkillPanel();
  }
}
function footerHtml11() {
  if (popup11 === "hives") return `<button type="button" class="rc-save guro-frame" id="rcNodesSave">Save Changes</button>`;
  if (popup11 === "skills" || popup11 === "boost") return `<div id="rcSaveSlot"></div>`;
  return "";
}
function overlayHtml11() {
  return `<div class="rc-pop guro-frame${popup11 === "computation" ? " rc-pop-comp" : ""}" role="dialog" aria-modal="true" aria-label="${popupTitle11()}">
    <div class="rc-pop-head"><span class="rc-pop-title">${popupTitle11()}</span><button type="button" class="rc-pop-close" data-rc-close aria-label="Close">\u2715</button></div>
    <div class="rc-pop-body" id="rcPopBody">${popupBodyHtml11()}</div>
    <div class="rc-pop-foot">${footerHtml11()}</div>
  </div>`;
}
function renderOverlayBody11() {
  if (!overlayEl11) return;
  const body = overlayEl11.querySelector("#rcPopBody");
  if (!body) return;
  if (popup11 === "skills") return;
  const top = body.scrollTop;
  body.innerHTML = popupBodyHtml11();
  body.scrollTop = top;
  updateSkillSaveBarState();
}
function isPopupDirty11() {
  if (popup11 === "skills" || popup11 === "boost") return isSkillDraftDirty() || isBoostDraftDirty();
  if (popup11 === "hives") return hivesDraft != null && Number(hivesDraft) !== (getHiveCount() || 0);
  return false;
}
function openPopup11(kind) {
  if (popup11) return;
  popup11 = kind;
  hivesDraft = null;
  openMenu = null;
  overlayEl11 = document.createElement("div");
  overlayEl11.className = "rc-overlay";
  overlayEl11.innerHTML = overlayHtml11();
  document.body.appendChild(overlayEl11);
  document.body.classList.add("rc-no-scroll");
  const slot = overlayEl11.querySelector("#rcSkillSlot");
  if (kind === "skills" && slot) {
    const asc = document.createElement("div");
    asc.id = "rcAscSlot";
    slot.parentNode.insertBefore(asc, slot);
  }
  setupBorrowed10();
}
function destroyPopup11() {
  teardownBorrowed10();
  if (overlayEl11) overlayEl11.remove();
  overlayEl11 = null;
  popup11 = null;
  hivesDraft = null;
  openMenu = null;
  document.body.classList.remove("rc-no-scroll");
}
function closePopup11(force) {
  if (!popup11) return;
  if (!force && isPopupDirty11()) {
    showPrompt11("You have unsaved changes. Save them first, or discard them to close.", [{
      label: "Keep Editing"
    }, {
      label: "Discard",
      run: () => {
        discardSkillBoostDrafts();
        destroyPopup11();
        refreshAll();
      }
    }]);
    return;
  }
  destroyPopup11();
  refreshAll();
}
function showPrompt11(message, buttons) {
  if (promptEl11) promptEl11.remove();
  promptEl11 = document.createElement("div");
  promptEl11.className = "rc-overlay rc-overlay-top";
  promptEl11.innerHTML = `<div class="rc-prompt guro-frame" role="alertdialog" aria-modal="true"><p class="rc-prompt-text">${esc12(message)}</p><div class="rc-prompt-actions">${buttons.map((b, i) => `<button type="button" class="rc-prompt-btn guro-frame" data-rc-prompt="${i}">${esc12(b.label)}</button>`).join("")}</div></div>`;
  promptEl11.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rc-prompt]");
    if (!btn) return;
    const b = buttons[Number(btn.getAttribute("data-rc-prompt"))];
    promptEl11.remove();
    promptEl11 = null;
    if (b && b.run) b.run();
  });
  document.body.appendChild(promptEl11);
  const first = promptEl11.querySelector("button");
  if (first) first.focus();
}
function saveHives() {
  if (hivesDraft == null) return;
  const v = Math.max(0, Math.floor(Number(hivesDraft) || 0));
  setHiveCount(v);
  invalidateCostCache();
  renderHoneyList();
  updateCalcSummary();
  hivesDraft = null;
  toast("\u2705 Hive count saved");
  renderOverlayBody11();
  refreshResults11();
}
function pickFlower(name) {
  if (!FLOWER_VARIETIES[name]) return;
  if (isFlowerVarietySeasonLocked(name)) {
    toast("\u{1F512} That flower is out of season");
    return;
  }
  setSelectedHoneyFlower(name);
  invalidateCostCache();
}
function pickLure(name) {
  if (!setLureFlowerName(name)) return;
  if (!isLureOn()) toggleWeatherItem(LURE_ITEM_NAME);
  invalidateCostCache();
}
function toggleLure() {
  toggleWeatherItem(LURE_ITEM_NAME);
  invalidateCostCache();
}
function pickCrop(name) {
  if (!BASE_CROPS[name]) return;
  setSelectedSwarmCrop(name);
}
function handleDropdown(e) {
  const toggle = e.target.closest("[data-rc-dd-toggle]");
  if (toggle) {
    const kind = toggle.getAttribute("data-rc-dd-toggle");
    openMenu = openMenu === kind ? null : kind;
    refreshAll();
    return true;
  }
  const pick = e.target.closest("[data-rc-dd-pick]");
  if (pick) {
    const kind = pick.getAttribute("data-rc-dd-pick");
    const value = pick.getAttribute("data-rc-value");
    openMenu = null;
    if (kind === "crop") pickCrop(value);
    else if (kind === "lure") pickLure(value);
    else pickFlower(value);
    refreshAll();
    return true;
  }
  if (openMenu && !e.target.closest(".rc-dd")) {
    openMenu = null;
    refreshAll();
  }
  return false;
}
function ensureFlowerInSeason() {
  if (!isFlowerVarietySeasonLocked(selectedHoneyFlower)) return;
  const next = Object.keys(FLOWER_VARIETIES).find((n) => !isFlowerVarietySeasonLocked(n));
  if (!next) return;
  setSelectedHoneyFlower(next);
  toast(`\u{1F338} ${next} selected, the previous flower is out of season`);
}
function onClick11(e) {
  const lureToggle = e.target.closest("[data-rc-lure-toggle]");
  if (lureToggle) {
    toggleLure();
    refreshAll();
    return;
  }
  const details = e.target.closest("[data-rc-details]");
  if (details) {
    detailsOpen11 = !detailsOpen11;
    refreshResults11();
    return;
  }
  const seasonBtn = e.target.closest("[data-rc-season]");
  if (seasonBtn) {
    season2 = seasonBtn.getAttribute("data-rc-season");
    setSeasonOverride(season2);
    invalidateCostCache();
    saveSeason(STORE_KEY11, season2);
    openMenu = null;
    ensureFlowerInSeason();
    refreshAll();
    return;
  }
  const open = e.target.closest("[data-rc-open]");
  if (open && !open.disabled) openPopup11(open.getAttribute("data-rc-open"));
}
function onDocClick11(e) {
  if (!host11) return;
  if (promptEl11 && promptEl11.contains(e.target)) return;
  if (handleDropdown(e)) return;
  if (!overlayEl11) return;
  if (e.target === overlayEl11 || e.target.closest("[data-rc-close]")) {
    closePopup11(false);
    return;
  }
  if (!overlayEl11.contains(e.target)) return;
  const lureMode = e.target.closest("[data-rc-lure-mode]");
  if (lureMode) {
    setMaterialMode("WildflowerLure", lureMode.getAttribute("data-rc-lure-item"), lureMode.getAttribute("data-rc-lure-mode"));
    invalidateCostCache();
    renderOverlayBody11();
    refreshResults11();
    return;
  }
  if (e.target.closest("#rcNodesSave")) {
    saveHives();
    return;
  }
  const row = e.target.closest("[data-boost-id]");
  if (row && popup11 === "boost" && overlayEl11.contains(row)) {
    draftToggleBoost(row.getAttribute("data-boost-id"));
    renderOverlayBody11();
  }
}
function onDocInput8(e) {
  const t = e.target;
  if (t && t.dataset && t.dataset.rcHives != null) hivesDraft = t.value === "" ? 0 : Number(t.value);
}
function onKey11(e) {
  if ((e.key === "Enter" || e.key === " ") && e.target && e.target.closest && e.target.closest("[data-rc-lure-toggle]")) {
    e.preventDefault();
    e.target.closest("[data-rc-lure-toggle]").click();
    return;
  }
  if ((e.key === "Enter" || e.key === " ") && e.target && e.target.closest && e.target.closest("[data-rc-dd-pick]")) {
    e.preventDefault();
    e.target.closest("[data-rc-dd-pick]").click();
    return;
  }
  if (e.key !== "Escape") return;
  if (promptEl11) {
    promptEl11.remove();
    promptEl11 = null;
    return;
  }
  if (openMenu) {
    openMenu = null;
    refreshAll();
    return;
  }
  if (popup11) closePopup11(false);
}
function onBoostsChanged11() {
  if (!host11) return;
  invalidateCostCache();
  if (popup11 === "boost") renderOverlayBody11();
  refreshResults11();
}
function onExternalChange11() {
  if (!host11) return;
  refreshResults11();
}
function mountHoneyCalculator(root) {
  host11 = root;
  season2 = loadSavedSeason(STORE_KEY11);
  setSeasonOverride(season2);
  invalidateCostCache();
  detailsOpen11 = false;
  openMenu = null;
  syncGemRatio7();
  host11.addEventListener("click", onClick11);
  document.addEventListener("click", onDocClick11);
  document.addEventListener("input", onDocInput8);
  document.addEventListener("keydown", onKey11);
  window.addEventListener("guroBoostsChanged", onBoostsChanged11);
  window.addEventListener("guroGemPackChanged", onExternalChange11);
  window.addEventListener("guroPricesUpdated", onExternalChange11);
  listening11 = true;
  render11();
}
function unmountHoneyCalculator() {
  setSeasonOverride(null);
  invalidateCostCache();
  if (popup11) destroyPopup11();
  if (promptEl11) {
    promptEl11.remove();
    promptEl11 = null;
  }
  if (host11) {
    host11.removeEventListener("click", onClick11);
    host11.innerHTML = "";
  }
  if (listening11) {
    document.removeEventListener("click", onDocClick11);
    document.removeEventListener("input", onDocInput8);
    document.removeEventListener("keydown", onKey11);
    window.removeEventListener("guroBoostsChanged", onBoostsChanged11);
    window.removeEventListener("guroGemPackChanged", onExternalChange11);
    window.removeEventListener("guroPricesUpdated", onExternalChange11);
    listening11 = false;
  }
  host11 = null;
  openMenu = null;
}
function honeyCalculatorCanLeave() {
  if (!popup11) return true;
  if (isPopupDirty11()) {
    toast("\u26A0\uFE0F Save your changes first");
    return false;
  }
  destroyPopup11();
  return true;
}

// src/pages/resourcecalc.js
var CALCULATORS = [{
  id: "crops",
  label: "Crops Calculator",
  mount: mountCropsCalculator,
  unmount: unmountCropsCalculator,
  canLeave: cropsCalculatorCanLeave
}, {
  id: "fruits",
  label: "Fruit Calculator",
  mount: mountFruitsCalculator,
  unmount: unmountFruitsCalculator,
  canLeave: fruitsCalculatorCanLeave
}, {
  id: "greenhouse",
  label: "Greenhouse Calculator",
  mount: mountGreenhouseCalculator,
  unmount: unmountGreenhouseCalculator,
  canLeave: greenhouseCalculatorCanLeave
}, {
  id: "composters",
  label: "Composter Calculator",
  mount: mountComposterCalculator,
  unmount: unmountComposterCalculator,
  canLeave: composterCalculatorCanLeave
}, {
  id: "resources",
  label: "Mining Calculator",
  mount: mountResourcesCalculator,
  unmount: unmountResourcesCalculator,
  canLeave: resourcesCalculatorCanLeave
}, {
  id: "salt",
  label: "Salt Calculator",
  mount: mountSaltCalculator,
  unmount: unmountSaltCalculator,
  canLeave: saltCalculatorCanLeave
}, {
  id: "obsidian",
  label: "Obsidian Calculator",
  mount: mountObsidianCalculator,
  unmount: unmountObsidianCalculator,
  canLeave: obsidianCalculatorCanLeave
}, {
  id: "honey",
  label: "Honey Calculator",
  mount: mountHoneyCalculator,
  unmount: unmountHoneyCalculator,
  canLeave: honeyCalculatorCanLeave
}, {
  id: "beetles",
  label: "Beetle Calculator",
  mount: mountBeetlesCalculator,
  unmount: unmountBeetlesCalculator,
  canLeave: beetlesCalculatorCanLeave
}, {
  id: "animals",
  label: "Animals Calculator",
  mount: mountAnimalsCalculator,
  unmount: unmountAnimalsCalculator,
  canLeave: animalsCalculatorCanLeave
}, {
  id: "pets",
  label: "Pet Calculator",
  mount: mountPetsCalculator,
  unmount: unmountPetsCalculator,
  canLeave: petsCalculatorCanLeave
}, {
  id: "cropmachine",
  label: "Crop Machine Calculator",
  mount: mountCropMachineCalculator,
  unmount: unmountCropMachineCalculator,
  canLeave: cropMachineCalculatorCanLeave
}];
var rootEl = null;
var activeId = CALCULATORS[0].id;
var activeCalc = null;
function escapeHtml2(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function linksHtml() {
  return CALCULATORS.map((c) => `<button type="button" class="rc-link${c.id === activeId ? " is-active" : ""}" data-rc-calc="${c.id}" aria-pressed="${c.id === activeId ? "true" : "false"}">${escapeHtml2(c.label)}</button>`).join("");
}
function shellHtml() {
  return `<div class="rc-page">
    <section class="rc-intro guro-frame" aria-label="About this panel">
      <div class="rc-intro-title">Resource Calculators</div>
      <p class="rc-intro-text">Pick a calculator to see the profit or loss of your resources. Every calculator uses your own skills, boosts, nodes, market prices and the Flower/Gem ratio from Settings.</p>
    </section>
    <section class="rc-pick guro-frame" aria-label="Choose a calculator">
      <div class="rc-pick-label">Calculators</div>
      <div class="rc-links" id="rcLinks">${linksHtml()}</div>
    </section>
    <section class="rc-display guro-frame" id="rcDisplay" aria-live="polite"><div id="rcDisplayHost"></div></section>
  </div>`;
}
function showCalculator(id) {
  const next = CALCULATORS.find((c) => c.id === id);
  if (!next) return;
  if (activeCalc && activeCalc.unmount) activeCalc.unmount();
  activeId = next.id;
  activeCalc = next;
  const host12 = rootEl.querySelector("#rcDisplayHost");
  host12.innerHTML = "";
  next.mount(host12);
  rootEl.querySelectorAll(".rc-link").forEach((b) => {
    const on = b.getAttribute("data-rc-calc") === activeId;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function onClick12(e) {
  const link = e.target.closest("[data-rc-calc]");
  if (!link) return;
  const id = link.getAttribute("data-rc-calc");
  if (id === activeId && activeCalc) return;
  if (activeCalc && activeCalc.canLeave && !activeCalc.canLeave()) return;
  showCalculator(id);
}
function mount(root) {
  rootEl = root;
  root.innerHTML = shellHtml();
  root.addEventListener("click", onClick12);
  activeCalc = null;
  showCalculator(activeId);
}
function unmount() {
  if (activeCalc && activeCalc.unmount) activeCalc.unmount();
  activeCalc = null;
  if (rootEl) {
    rootEl.removeEventListener("click", onClick12);
    rootEl.innerHTML = "";
  }
  rootEl = null;
}
function canLeave() {
  if (activeCalc && activeCalc.canLeave) return activeCalc.canLeave();
  return true;
}
export {
  canLeave,
  mount,
  unmount
};
