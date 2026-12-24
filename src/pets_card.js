import { escapeHtml, farmSyncExtractGameState, PET_REQUEST_FOOD_XP } from "./calculator.js";

import { goldenShrineActiveAt } from "./weather.js";

import { getBoostIcon, getIcon, cookFoodIcon } from "./ui.js";

import { foldClock, foldStamp } from "./fold_clock.js";

import { CONFIRM_ICON } from "./confirm_icon.js";

const PET_IMG_BASE = "https://pets.sunflower-land.com";

const PET_IMG_CACHE_KEY = "hl_pet_nft_imgs_v1";

const DAY_MS = 86400000;

const NEGLECT_DAYS_COMMON = 3;

const NEGLECT_DAYS_NFT = 7;

const NEGLECT_PENALTY_EXP = 500;

const NAP_HOURS = 2;

const HOUND_MS = 7 * 24 * 60 * 60 * 1000;
const AURA_ENERGY = { "No Aura": 1, "Common Aura": 1.5, "Rare Aura": 2, "Mythic Aura": 3 };

const BIB_EXP = { "Baby Bib": 0, Collar: 5, "Gold Necklace": 10 };

const PET_CATEGORIES = {
  Dog: [ "Guardian", "Hunter" ],
  Cat: [ "Hunter", "Moonkin" ],
  Owl: [ "Moonkin", "Forager" ],
  Horse: [ "Voyager", "Beast" ],
  Bull: [ "Beast", "Snowkin" ],
  Hamster: [ "Forager", "Guardian" ],
  Penguin: [ "Snowkin", "Voyager" ],
  Dragon: [ "Snowkin", "Guardian", "Voyager" ],
  Ram: [ "Hunter", "Voyager", "Moonkin" ],
  Phoenix: [ "Moonkin", "Beast", "Guardian" ],
  Griffin: [ "Voyager", "Forager", "Beast" ],
  Warthog: [ "Beast", "Snowkin", "Hunter" ],
  Wolf: [ "Guardian", "Hunter", "Forager" ],
  Bear: [ "Forager", "Moonkin", "Snowkin" ]
};

const FETCH_BY_CATEGORY = {
  Guardian: "Chewed Bone",
  Hunter: "Ribbon",
  Voyager: "Ruffroot",
  Beast: "Wild Grass",
  Moonkin: "Heart leaf",
  Snowkin: "Frost Pebble",
  Forager: "Dewberry"
};

const COMMON_PET_TYPES = {
  Barkley: "Dog",
  Biscuit: "Dog",
  Cloudy: "Dog",
  Meowchi: "Cat",
  Butters: "Cat",
  Smokey: "Cat",
  Twizzle: "Owl",
  Flicker: "Owl",
  Pippin: "Owl",
  Burro: "Horse",
  Pinto: "Horse",
  Roan: "Horse",
  Stallion: "Horse",
  Mudhorn: "Bull",
  Bison: "Bull",
  Oxen: "Bull",
  Nibbles: "Hamster",
  Peanuts: "Hamster",
  Waddles: "Penguin",
  Pip: "Penguin",
  Skipper: "Penguin",
  Ramsey: "Ram"
};

const REQUEST_DIFFICULTY = (() => {
  const lists = {
    easy: [ "Mashed Potato", "Rhubarb Tart", "Pumpkin Soup", "Reindeer Carrot", "Bumpkin Broth", "Popcorn", "Sunflower Crunch", "Roast Veggies", "Club Sandwich", "Fruit Salad", "Cheese", "Quick Juice", "Carrot Juice", "Purple Smoothie" ],
    medium: [ "Boiled Eggs", "Cabbers n Mash", "Fried Tofu", "Kale Stew", "Cauliflower Burger", "Bumpkin Salad", "Goblin's Treat", "Pancakes", "Bumpkin ganoush", "Tofu Scramble", "Sunflower Cake", "Cornbread", "Pumpkin Cake", "Potato Cake", "Apple Pie", "Orange Cake", "Carrot Cake", "Fermented Carrots", "Blueberry Jam", "Sauerkraut", "Fancy Fries", "Orange Juice", "Apple Juice", "Power Smoothie", "Bumpkin Detox", "Sour Shake" ],
    hard: [ "Kale Omelette", "Rice Bun", "Antipasto", "Pizza Margherita", "Bumpkin Roast", "Goblin Brunch", "Steamed Red Rice", "Caprese Salad", "Spaghetti al Limone", "Cabbage Cake", "Wheat Cake", "Cauliflower Cake", "Radish Cake", "Beetroot Cake", "Parsnip Cake", "Eggplant Cake", "Honey Cake", "Lemon Cheesecake", "Blue Cheese", "Honey Cheddar", "Banana Blast", "Grape Juice", "Slow Juice", "The Lot", "Ember-Roasted Truffle Potatoes", "Truffle Cake", "Creamy Truffle Risotto" ]
  };
  const map = {};
  Object.keys(lists).forEach(d => lists[d].forEach(f => {
    map[f] = d;
  }));
  return map;
})();


function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function asObj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

function utcDayStart(ms) {
  return Math.floor(ms / DAY_MS) * DAY_MS;
}

function petLevelInfo(exp) {
  if (exp < 0) return { level: 1, currentProgress: 0, between: 100, nextXP: 100, pct: 0 };
  const n = (1 + Math.sqrt(1 + .08 * exp)) / 2;
  const level = Math.floor(n);
  const curXP = 50 * (level - 1) * level;
  const nextXP = 50 * level * (level + 1);
  const between = nextXP - curXP;
  return { level: level, currentProgress: exp - curXP, between: between, nextXP: nextXP, pct: (exp - curXP) / between * 100 };
}

function petFetchList(type, isNft) {
  const cats = PET_CATEGORIES[type];
  if (!cats) return [];
  const list = [ { name: "Acorn", level: 1 }, { name: FETCH_BY_CATEGORY[cats[0]], level: 3 }, { name: "Fossil Shell", level: 20 } ];
  if (cats[1]) list.push({ name: FETCH_BY_CATEGORY[cats[1]], level: 7 });
  if (cats[2] && isNft) list.push({ name: "Moonfur", level: 12 }, { name: FETCH_BY_CATEGORY[cats[2]], level: 25 });
  return list.sort((a, b) => a.level - b.level);
}

function petVisibleRequests(foods, level, isNft) {
  const list = Array.isArray(foods) ? foods : [];
  const out = [];
  if (isNft) {
    const caps = level < 30 ? { easy: 1, medium: 1, hard: 1 } : level < 200 ? { easy: 1, medium: 2, hard: 1 } : null;
    if (!caps) return list.slice();
    const counts = { easy: 0, medium: 0, hard: 0 };
    list.forEach(f => {
      const d = REQUEST_DIFFICULTY[f];
      if (d && counts[d] < caps[d]) {
        counts[d]++;
        out.push(f);
      }
    });
    return out;
  }
  if (level < 10) {
    list.forEach(f => {
      const d = REQUEST_DIFFICULTY[f];
      if (d && d !== "hard" && out.length < 2) out.push(f);
    });
    return out;
  }
  return list.slice();
}

function readImgCache() {
  try {
    const raw = localStorage.getItem(PET_IMG_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}

function writeImgCache(map) {
  try {
    localStorage.setItem(PET_IMG_CACHE_KEY, JSON.stringify(map));
  } catch (e) {}
}

const petImgTried = new Set;

function petBlobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader;
    fr.onload = () => resolve(String(fr.result || ""));
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
}

function petImgRemoteUrl(id) {
  return `${PET_IMG_BASE}/opensea/${id}.webp`;
}

function petImgFallbackUrl(id) {
  return `${PET_IMG_BASE}/idles/${id}_animated.webp`;
}

export function petNftImagesSync(ids) {
  const wanted = new Set(ids.map(String));
  const cache = readImgCache();
  let changed = false;
  Object.keys(cache).forEach(k => {
    if (!wanted.has(k)) {
      delete cache[k];
      changed = true;
    }
  });
  if (changed) writeImgCache(cache);
  wanted.forEach(id => {
    if (cache[id] || petImgTried.has(id)) return;
    petImgTried.add(id);
    fetch(petImgRemoteUrl(id), { mode: "cors" }).then(r => r.ok ? r.blob() : Promise.reject(new Error("bad status"))).then(petBlobToDataUrl).then(url => {
      if (!url || url.indexOf("data:image") !== 0) return;
      const cur = readImgCache();
      cur[id] = url;
      writeImgCache(cur);
      document.querySelectorAll(`img[data-pet-nft-id="${id}"]`).forEach(el => {
        el.src = url;
      });
    }).catch(() => {});
  });
}

let petImgErrorBound = false;

function bindPetImgFallback() {
  if (petImgErrorBound || typeof document === "undefined") return;
  petImgErrorBound = true;
  document.addEventListener("error", e => {
    const t = e.target;
    if (!t || t.tagName !== "IMG" || !t.dataset || !t.dataset.petFb) return;
    const fb = t.dataset.petFb;
    delete t.dataset.petFb;
    t.src = fb;
  }, true);
}

function petImgHtml(row, size) {
  const style = `width:${size}px !important;height:${size}px !important;max-width:none;object-fit:contain;margin:0;image-rendering:pixelated;vertical-align:middle;flex:0 0 auto;`;
  if (row.isNft) {
    if (!row.revealed) return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;flex:0 0 auto;">🥚</span>`;
    const cached = readImgCache()[String(row.id)];
    const src = cached || petImgRemoteUrl(row.id);
    return `<img src="${src}" alt="${escapeHtml(row.label)}" decoding="async" loading="lazy" data-pet-nft-id="${row.id}" data-pet-fb="${petImgFallbackUrl(row.id)}" style="${style}">`;
  }
  return `<span class="guro-pet-img-wrap" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;flex:0 0 auto;">${getBoostIcon(row.name).replace(/style="[^"]*"/, `style="${style}"`)}</span>`;
}

function petFindKey(obj, key, depth) {
  if (!obj || typeof obj !== "object" || depth < 0) return null;
  if (obj[key] && typeof obj[key] === "object") return obj[key];
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const v = obj[keys[i]];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const r = petFindKey(v, key, depth - 1);
      if (r) return r;
    }
  }
  return null;
}

function petHasPlacement(list) {
  return Array.isArray(list) && list.some(item => item && (item.coordinates || item.x != null && item.y != null));
}

function petPlacedCommon(g, name) {
  const house = petFindKey(g, "petHouse", 3);
  if (house && petHasPlacement(asObj(house.pets)[name])) return true;
  const spots = [ g.collectibles, g.home && g.home.collectibles, g.interior && g.interior.ground && g.interior.ground.collectibles, g.interior && g.interior.level_one && g.interior.level_one.collectibles ];
  if (spots.some(c => c && petHasPlacement(c[name]))) return true;
  return !house;
}

function petCollectiblesAll(g, name) {
  const spots = [ g.collectibles, g.home && g.home.collectibles, g.interior && g.interior.ground && g.interior.ground.collectibles, g.interior && g.interior.level_one && g.interior.level_one.collectibles ];
  const out = [];
  spots.forEach(c => {
    if (c && Array.isArray(c[name])) c[name].forEach(x => out.push(x));
  });
  return out;
}

function petWearables(g) {
  const list = [];
  const add = eq => Object.keys(asObj(eq)).forEach(k => list.push(eq[k]));
  add(asObj(g.bumpkin).equipped);
  const fh = asObj(asObj(g.farmHands).bumpkins);
  Object.keys(fh).forEach(k => add(asObj(fh[k]).equipped));
  return list;
}

function petBoostContext(g, nowMs) {
  const worn = petWearables(g);
  const hound = petCollectiblesAll(g, "Hound Shrine").some(x => num(x.createdAt) + HOUND_MS + num(x.extendedMs) > nowMs) || goldenShrineActiveAt(g, "Hound Shrine", nowMs);
  const bowls = petCollectiblesAll(g, "Pet Bowls").some(x => num(x.readyAt) <= nowMs && !!x.coordinates && !x.used);
  return {
    hound: hound,
    bowls: bowls,
    beast: worn.indexOf("Beast Shoes") !== -1,
    walrus: worn.indexOf("Walrus Onesie") !== -1,
    pawAura: worn.indexOf("Paw Aura") !== -1
  };
}

function petFoodGain(f, lvl, isNft, traits, ctx) {
  const diff = REQUEST_DIFFICULTY[f];
  const base = diff ? PET_REQUEST_FOOD_XP[diff][f] : 0;
  let mult = 1;
  if (lvl >= 27) mult += 0.1;
  if (isNft && lvl >= 40) mult += 0.15;
  if (isNft && lvl >= 85) mult += 0.25;
  let exp = base * mult;
  const parts = [];
  if (mult > 1) parts.push(`×${Math.round(mult * 100) / 100} level`);
  if (ctx.hound) { exp += 100; parts.push("+100 Hound Shrine"); }
  if (ctx.bowls) { exp += 10; parts.push("+10 Pet Bowls"); }
  if (ctx.beast && diff === "medium") { exp += 100; parts.push("+100 Beast Shoes"); }
  if (ctx.beast && diff === "hard") { exp += 250; parts.push("+250 Beast Shoes"); }
  const bib = isNft ? BIB_EXP[traits.bib] || 0 : 0;
  if (bib) { exp += bib; parts.push(`+${bib} ${traits.bib}`); }
  let en = base + (lvl >= 5 ? 5 : 0) + (lvl >= 35 ? 5 : 0) + (lvl >= 75 ? 5 : 0);
  const eparts = [];
  if (lvl >= 5) eparts.push(`+${(lvl >= 5 ? 5 : 0) + (lvl >= 35 ? 5 : 0) + (lvl >= 75 ? 5 : 0)} level`);
  const aura = isNft ? AURA_ENERGY[traits.aura] || 1 : 1;
  if (aura !== 1) { en *= aura; eparts.push(`×${aura} ${traits.aura}`); }
  if (ctx.walrus) { en += 5; eparts.push("+5 Walrus Onesie"); }
  return { base: base, exp: Math.round(exp * 100) / 100, energy: Math.round(en * 100) / 100, expParts: parts, energyParts: eparts };
}

function buildPet(g, key, raw, isNft, nowMs, nftsAll, ctx) {
  const p = asObj(raw);
  const req = asObj(p.requests);
  const exp = num(p.experience);
  const lvl = petLevelInfo(exp);
  const traits = isNft ? asObj(p.traits) : {};
  const hasTraits = isNft && !!traits.type;
  const type = isNft ? traits.type || "" : COMMON_PET_TYPES[key] || "";
  const id = isNft ? num(p.id != null ? p.id : key) : 0;
  const name = isNft ? `Pet #${id}` : String(p.name || key);
  const label = isNft ? type ? `${type} #${id}` : name : name;
  const fedAt = num(req.fedAt);
  const cheeredAt = num(p.cheeredAt);
  const pettedAt = num(p.pettedAt);
  const todayStart = utcDayStart(nowMs);
  const fedToday = fedAt > 0 && utcDayStart(fedAt) === todayStart;
  const daysSinceFed = fedAt > 0 ? Math.max(0, Math.round((todayStart - utcDayStart(fedAt)) / DAY_MS)) : null;
  const limitDays = isNft ? NEGLECT_DAYS_NFT : NEGLECT_DAYS_COMMON;
  const lastCareAt = Math.max(fedAt, cheeredAt);
  const penaltyAt = exp > 0 ? (lastCareAt > 0 ? utcDayStart(lastCareAt) : 0) + (limitDays + 1) * DAY_MS : 0;
  const neglected = exp > 0 && nowMs >= penaltyAt;
  const placed = isNft ? !!p.coordinates : petPlacedCommon(g, key);
  let sameTypeFed = false;
  if (isNft && type) {
    sameTypeFed = Object.keys(nftsAll).some(k => {
      const o = asObj(nftsAll[k]);
      if (num(o.id != null ? o.id : k) === id) return false;
      if (asObj(o.traits).type !== type || num(o.experience) <= 0) return false;
      const f = num(asObj(o.requests).fedAt);
      return f > 0 && utcDayStart(f) === todayStart;
    });
  }
  const foods = petVisibleRequests(req.food, lvl.level, isNft);
  const foodFed = Array.isArray(req.foodFed) ? req.foodFed : [];
  return {
    isNft: isNft,
    key: key,
    id: id,
    name: name,
    label: label,
    type: type,
    revealed: isNft ? hasTraits : true,
    traits: traits,
    exp: exp,
    energy: num(p.energy),
    lvl: lvl,
    fedAt: fedAt,
    cheeredAt: cheeredAt,
    pettedAt: pettedAt,
    fedToday: fedToday,
    daysSinceFed: daysSinceFed,
    limitDays: limitDays,
    penaltyAt: penaltyAt,
    neglected: neglected,
    placed: placed,
    napping: pettedAt > 0 ? (nowMs - pettedAt) / 36e5 >= NAP_HOURS : true,
    sameTypeFed: sameTypeFed,
    foods: foods,
    foodFed: foodFed,
    gains: foods.map(f => petFoodGain(f, lvl.level, isNft, traits, ctx)),
    freeFeed: ctx.pawAura,
    fetches: petFetchList(type, isNft),
    categories: PET_CATEGORIES[type] || [],
    nextFeedAt: todayStart + DAY_MS,
    hungry: placed && !fedToday && !sameTypeFed
  };
}

export function farmPanelComputePetsCard(json, now) {
  try {
    const nowMs = now || Date.now();
    const g = farmSyncExtractGameState(json);
    const pets = asObj(g && g.pets);
    const common = asObj(pets.common);
    const nfts = asObj(pets.nfts);
    const ctx = petBoostContext(g, nowMs);
    const rows = [];
    Object.keys(nfts).forEach(k => rows.push(buildPet(g, k, nfts[k], true, nowMs, nfts, ctx)));
    Object.keys(common).forEach(k => rows.push(buildPet(g, k, common[k], false, nowMs, nfts, ctx)));
    if (!rows.length) {
      petNftImagesSync([]);
      return null;
    }
    rows.sort((a, b) => (b.hungry - a.hungry) || (a.isNft - b.isNft) || b.exp - a.exp);
    petNftImagesSync(rows.filter(r => r.isNft && r.revealed).map(r => r.id));
    const hungry = rows.filter(r => r.hungry);
    return {
      isPetsCard: true,
      name: "Pets",
      profit: 0,
      isReady: hungry.length > 0,
      hungryCount: hungry.length,
      pets: rows,
      nowMs: nowMs
    };
  } catch (e) {
    return null;
  }
}

function dayWord(n) {
  return n === 1 ? "1 day" : `${n} days`;
}

function hungryStatusText(r) {
  if (r.fedAt <= 0) return "Never fed";
  return `Not fed for ${dayWord(Math.max(1, r.daysSinceFed || 0))}`;
}

function penaltyFoldHtml(r, nowMs) {
  if (r.exp <= 0) return `<div class="guro-status-fold"><span class="guro-status-label">NO PENALTY</span><span class="guro-status-stack"><span class="guro-status-value">0 EXP</span></span></div>`;
  if (r.neglected) return `<div class="guro-status-fold"><span class="guro-status-label">NEGLECTED</span><span class="guro-status-stack"><span class="guro-status-value">−${NEGLECT_PENALTY_EXP} EXP due</span></span></div>`;
  const sec = Math.max(0, Math.floor((r.penaltyAt - nowMs) / 1e3));
  return `<div class="guro-status-fold"><span class="guro-status-label">−${NEGLECT_PENALTY_EXP} EXP IN</span><span class="guro-status-stack"><span class="guro-status-value farm-countdown" data-base="${sec}">${foldClock(sec)}</span><span class="guro-status-clock">${foldStamp(r.penaltyAt, nowMs)}</span></span></div>`;
}

function nextFeedFoldHtml(r, nowMs) {
  const sec = Math.max(0, Math.floor((r.nextFeedAt - nowMs) / 1e3));
  return `<div class="guro-status-fold"><span class="guro-status-label">NEXT FEED IN</span><span class="guro-status-stack"><span class="guro-status-value farm-countdown" data-base="${sec}">${foldClock(sec)}</span><span class="guro-status-clock">${foldStamp(r.nextFeedAt, nowMs)}</span></span></div>`;
}

function foldFoodsHtml(r) {
  if (!r.placed || !r.foods.length) return "";
  const items = r.foods.map(f => {
    const done = r.foodFed.indexOf(f) !== -1;
    return `<span style="display:inline-flex;align-items:center;gap:2px;flex:0 0 auto;white-space:nowrap;"><span class="guro-pet-check guro-frame" style="display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;box-sizing:border-box;">${done ? CONFIRM_ICON : ""}</span>${cookFoodIcon(f)}</span>`;
  }).join("");
  return `<div class="guro-pet-foods" style="display:flex;flex-wrap:nowrap;gap:4px;align-items:center;flex:0 0 auto;margin-left:auto;">${items}</div>`;
}

function foldRowHtml(r, nowMs) {
  let text;
  let timers;
  if (!r.placed) {
    text = "Not placed";
    timers = "";
  } else if (r.hungry) {
    text = `Ready to feed · ${hungryStatusText(r)}`;
    timers = penaltyFoldHtml(r, nowMs);
  } else if (r.fedToday) {
    text = "";
    timers = nextFeedFoldHtml(r, nowMs);
  } else {
    text = `Another ${r.type} was fed today`;
    timers = nextFeedFoldHtml(r, nowMs);
  }
  return `
    <div style="width:100%;display:flex;flex-direction:column;gap:2px;padding-top:2px;">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:nowrap;min-width:0;">${petImgHtml(r, 36)}<strong style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(r.label)}</strong>${foldFoodsHtml(r)}</div>
      ${text ? `<div>${escapeHtml(text)}</div>` : ""}
      ${timers}
    </div>`;
}

function lineHtml(label, value) {
  return `<div class="dig-total-row"><span class="dig-total-label">${label}</span><span class="dig-total-val">${value}</span></div>`;
}

function fmtFull(ms) {
  const d = new Date(ms);
  const wd = d.toLocaleDateString("en-US", { weekday: "short" });
  const tm = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const md = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return `${wd} ${tm} ${md}`;
}

function fmtNum(n) {
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function foodRowsHtml(r) {
  if (!r.foods.length) return `<div class="fh-empty">No food requests yet. Sync after the pet is placed.</div>`;
  return r.foods.map((f, i) => {
    const done = r.foodFed.indexOf(f) !== -1;
    const gn = r.gains[i];
    const expTip = gn.expParts.length ? ` title="${escapeHtml(`${gn.base} base ${gn.expParts.join(" ")}`)}"` : "";
    const enTip = gn.energyParts.length ? ` title="${escapeHtml(`${gn.base} base ${gn.energyParts.join(" ")}`)}"` : "";
    const detail = gn.expParts.length || gn.energyParts.length ? `<div style="opacity:.75;font-size:calc(11px * var(--fs-desk,1));">EXP: ${escapeHtml(`${gn.base} ${gn.expParts.join(" ")}`.trim())} · Energy: ${escapeHtml(`${gn.base} ${gn.energyParts.join(" ")}`.trim())}</div>` : "";
    return `<div style="display:flex;flex-direction:column;gap:2px;min-width:0;padding:4px 0;">
      <div style="display:flex;align-items:center;gap:6px;min-width:0;">${cookFoodIcon(f)}<span>${escapeHtml(f)}</span>${done ? `<span style="white-space:nowrap;">${CONFIRM_ICON} Fed</span>` : ""}</div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap;white-space:nowrap;"><span${expTip}>+${fmtNum(gn.exp)} EXP</span><span${enTip}>+${fmtNum(gn.energy)} Energy</span></div>
      ${detail}
    </div>`;
  }).join("");
}

function fetchRowsHtml(r) {
  if (!r.fetches.length) return "";
  return r.fetches.map(f => {
    const open = r.lvl.level >= f.level;
    let icon = "";
    try {
      icon = getIcon(f.name) || "";
    } catch (e) {
      icon = "";
    }
    return `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;${open ? "" : "opacity:.6;"}">${icon}<span>${escapeHtml(f.name)}</span><span>Lv ${f.level}</span><span>${open ? `${CONFIRM_ICON} Unlocked` : "Locked"}</span></div>`;
  }).join("");
}

function petBlockHtml(r, nowMs) {
  const t = r.traits;
  const badge = r.isNft ? `${getBoostIcon("NFT Pet")} NFT` : "Common";
  const state = !r.placed ? "Not placed" : r.fedToday ? `${CONFIRM_ICON} Fed today` : r.sameTypeFed ? `Another ${r.type} was fed today` : `⚠ ${hungryStatusText(r)}`;
  const lines = [];
  lines.push(lineHtml("Level", `${r.lvl.level}`));
  lines.push(lineHtml("Experience", `${fmtNum(r.exp)} EXP`));
  lines.push(lineHtml("Level progress", `${fmtNum(r.lvl.currentProgress)} / ${fmtNum(r.lvl.between)} (${r.lvl.pct.toFixed(1)}%)`));
  lines.push(lineHtml("Next level at", `${fmtNum(r.lvl.nextXP)} EXP`));
  lines.push(lineHtml("Energy", `${fmtNum(r.energy)}`));
  if (r.isNft && r.revealed) lines.push(lineHtml("Energy multiplier", `×${AURA_ENERGY[t.aura] || 1}`));
  lines.push(lineHtml("Status", state));
  if (r.placed) lines.push(lineHtml("Next feeding", r.hungry ? "Ready now" : escapeHtml(foldStamp(r.nextFeedAt, nowMs))));
  lines.push(lineHtml("Last fed", r.fedAt > 0 ? escapeHtml(fmtFull(r.fedAt)) : "Never"));
  if (r.cheeredAt > 0) lines.push(lineHtml("Last penalty applied", escapeHtml(fmtFull(r.cheeredAt))));
  if (r.exp > 0 && r.placed) {
    lines.push(lineHtml(`Penalty (${r.limitDays}+ days unfed)`, r.neglected ? `−${NEGLECT_PENALTY_EXP} EXP due` : `−${NEGLECT_PENALTY_EXP} EXP on ${escapeHtml(foldStamp(r.penaltyAt, nowMs))}`));
  } else if (r.exp <= 0) {
    lines.push(lineHtml("Penalty", "None at 0 EXP"));
  }
  lines.push(lineHtml("Napping", r.napping ? "Yes, pet it to wake it" : "Awake"));
  if (r.isNft && r.sameTypeFed) lines.push(lineHtml("Same type", `Another ${escapeHtml(r.type)} was fed today, so this one can't be fed or penalised today`));
  if (r.isNft && r.revealed) {
    lines.push(lineHtml("Type", escapeHtml(t.type || "")));
    lines.push(lineHtml("Fur", escapeHtml(t.fur || "")));
    lines.push(lineHtml("Accessory", escapeHtml(t.accessory || "")));
    lines.push(lineHtml("Bib", `${escapeHtml(t.bib || "")}${BIB_EXP[t.bib] ? ` (+${BIB_EXP[t.bib]} EXP per feed)` : ""}`));
    lines.push(lineHtml("Aura", escapeHtml(t.aura || "")));
  } else if (r.isNft) {
    lines.push(lineHtml("Reveal", "Not revealed yet"));
  } else if (r.type) {
    lines.push(lineHtml("Type", escapeHtml(r.type)));
  }
  if (r.categories.length) lines.push(lineHtml("Categories", r.categories.map(escapeHtml).join(" · ")));
  return `
  <div class="guro-frame guro-pet-block" style="display:flex;flex-direction:column;gap:6px;padding:8px;margin-top:8px;min-width:0;">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;">
      ${petImgHtml(r, 80)}
      <div style="min-width:0;">
        <div class="card-name">${escapeHtml(r.label)}</div>
        <div>${badge} · Lv ${r.lvl.level}</div>
      </div>
    </div>
    <div class="dig-totals">${lines.join("")}</div>
    <div class="dig-data-label fh-label">Food requests${r.freeFeed ? " · Paw Aura: feeding costs no food" : ""}</div>
    ${foodRowsHtml(r)}
    <div class="dig-data-label fh-label">Fetches</div>
    ${fetchRowsHtml(r)}
  </div>`;
}

export function farmPanelRenderPetsCard(row, expanded) {
  bindPetImgFallback();
  const nowMs = row.nowMs || Date.now();
  const badgeHtml = row.hungryCount > 0 ? `<span class="harvest-badge" style="background:rgba(214,80,80,0.15);color:#c33;">⚠ Ready to feed (${row.hungryCount})</span>` : `<span class="harvest-badge is-ready">✅ All fed</span>`;
  const foldHtml = row.pets.map(r => foldRowHtml(r, nowMs)).join("");
  return `
  <div class="card animal-merged-card${row.isReady ? " is-profit" : ""}${expanded ? " expanded" : ""}" data-search="pets" data-fp-category="pete">
    <div class="card-toggle">
      <div class="card-name-row">
        <span class="card-icon">${getBoostIcon("NFT Pet")}</span>
        <div>
          <div class="card-name">Pets <span class="fi-count">x${row.pets.length}</span></div>
          <div class="card-type-row">${badgeHtml}</div>
        </div>
      </div>
      <div class="card-collapsed-profit">
        <span class="chev">▾</span>
      </div>
      ${foldHtml}
    </div>
    <div class="card-details">
      ${row.pets.map(r => petBlockHtml(r, nowMs)).join("")}
      <div class="boost-mult-note" style="margin-top:8px;">A pet that has not been fed for more than ${NEGLECT_DAYS_COMMON} days (common) or ${NEGLECT_DAYS_NFT} days (NFT) is neglected and loses ${NEGLECT_PENALTY_EXP} EXP. Days are counted in UTC, so the penalty lands at 00:00 UTC.</div>
    </div>
  </div>`;
}
