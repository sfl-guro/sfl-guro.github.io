let guardianSelections = {};

const DAY_MS = 24 * 60 * 60 * 1e3;

export const WEATHER_FLAG_START = Date.UTC(2026, 11, 7);

export const WEATHER_LOOKAHEAD_MS = 7 * DAY_MS;

const SEASON_ROTATION = [ "spring", "summer", "autumn", "winter" ];

const FIRST_WEEK_START_AT = Date.UTC(2024, 11, 16);

export const GUARDIAN_BY_SEASON = {
  spring: "Spring Guardian",
  summer: "Summer Guardian",
  autumn: "Autumn Guardian",
  winter: "Winter Guardian"
};

export const WEATHER_EVENT_NAMES = {
  flood: "Flood",
  tornado: "Tornado",
  insectPlague: "Insect Plague",
  greatFreeze: "Great Freeze",
  beeMigration: "Bee Migration",
  sunshower: "Sunshower",
  heavyRains: "Heavy Rains",
  bountifulHarvest: "Bountiful Harvest",
  fishFrenzy: "Fish Frenzy"
};

export const WEATHER_EVENTS = {
  flood: {
    kind: "threat",
    seasons: [ "spring" ]
  },
  insectPlague: {
    kind: "threat",
    seasons: [ "summer" ]
  },
  tornado: {
    kind: "threat",
    seasons: [ "autumn" ]
  },
  greatFreeze: {
    kind: "threat",
    seasons: [ "winter" ]
  },
  beeMigration: {
    kind: "positive",
    seasons: [ "spring", "summer", "autumn" ]
  },
  heavyRains: {
    kind: "positive",
    seasons: [ "spring", "autumn" ]
  },
  sunshower: {
    kind: "positive",
    seasons: [ "spring", "winter" ]
  },
  bountifulHarvest: {
    kind: "positive",
    seasons: [ "summer", "autumn", "winter" ]
  },
  fishFrenzy: {
    kind: "positive",
    seasons: [ "spring", "summer", "autumn", "winter" ]
  }
};

export const WEATHER_ITEM_EVENTS = {
  Sandbag: "flood",
  Balk: "tornado",
  "Pest Smoker": "insectPlague",
  "Thaw Stone": "greatFreeze",
  "Merino Wool Insulation": "heavyRains",
  "Shade Cloth": "sunshower",
  "Wildflower Lure": "beeMigration"
};

export const WEATHER_ITEM_BY_EVENT = Object.keys(WEATHER_ITEM_EVENTS).reduce((acc, item) => {
  acc[WEATHER_ITEM_EVENTS[item]] = item;
  return acc;
}, {});

export const WEATHER_ITEM_RECIPES = {
  Sandbag: {
    ingredients: {
      Sand: 10,
      Leather: 2
    }
  },
  Balk: {
    ingredients: {
      Wood: 10,
      Leather: 2
    }
  },
  "Pest Smoker": {
    ingredients: {
      Wood: 30,
      Feather: 30
    },
    choice: {
      "Green Beetle": 8,
      "Blue Beetle": 6,
      "Pink Beetle": 4,
      "Amber Beetle": 2
    }
  },
  "Thaw Stone": {
    ingredients: {
      "Pig Bristles": 15,
      Stone: 5,
      "Merino Wool": 10
    }
  },
  "Merino Wool Insulation": {
    ingredients: {
      "Pig Bristles": 15,
      "Merino Wool": 10
    }
  },
  "Shade Cloth": {
    ingredients: {
      "Pig Bristles": 8,
      "Merino Wool": 10
    }
  },
  "Wildflower Lure": {
    ingredients: {
      Honey: 2,
      "Green Beetle": 2
    },
    choice: "ANY_FLOWER"
  }
};

export const LURE_FLOWER_TIERS = { "Red Pansy": 1, "Yellow Pansy": 1, "Purple Pansy": 2, "White Pansy": 2, "Blue Pansy": 1, "Red Cosmos": 4, "Yellow Cosmos": 1, "Purple Cosmos": 1, "White Cosmos": 4, "Blue Cosmos": 1, "Prism Petal": 4, "Red Balloon Flower": 1, "Yellow Balloon Flower": 4, "Purple Balloon Flower": 4, "White Balloon Flower": 3, "Blue Balloon Flower": 1, "Red Daffodil": 2, "Yellow Daffodil": 4, "Purple Daffodil": 1, "White Daffodil": 2, "Blue Daffodil": 4, "Celestial Frostbloom": 3, "Red Carnation": 4, "Yellow Carnation": 3, "Purple Carnation": 3, "White Carnation": 3, "Blue Carnation": 4, "Red Lotus": 3, "Yellow Lotus": 3, "Purple Lotus": 4, "White Lotus": 3, "Blue Lotus": 4, "Primula Enigma": 4, "Red Edelweiss": 2, "Yellow Edelweiss": 2, "Purple Edelweiss": 2, "White Edelweiss": 3, "Blue Edelweiss": 3, "Red Gladiolus": 3, "Yellow Gladiolus": 2, "Purple Gladiolus": 2, "White Gladiolus": 3, "Blue Gladiolus": 2, "Red Lavender": 2, "Yellow Lavender": 3, "Purple Lavender": 3, "White Lavender": 2, "Blue Lavender": 3, "Red Clover": 3, "Yellow Clover": 2, "Purple Clover": 3, "White Clover": 3, "Blue Clover": 2 };

export const ONE_DAY_WEATHER_FROM = Date.UTC(2026, 11, 28);

export const BETA_ONE_DAY_WEATHER_FROM = Date.UTC(2026, 11, 21);

export function oneDayWeatherFrom(g) {
  return hasBetaPass(g) ? BETA_ONE_DAY_WEATHER_FROM : ONE_DAY_WEATHER_FROM;
}

export function isOneDayWeather(startAt, g) {
  return startAt >= oneDayWeatherFrom(g);
}

export const SUN_SHOWER_SPEED = {
  base: 2,
  boosted: 3,
  both: 4
};

export const MULTI_DAY_SUN_SHOWER_SPEED = {
  base: 1.3,
  boosted: 1.6,
  both: 2
};

export const FLOOD_SPEED = .5;

export const FLOOD_HONEY_FACTOR = .5;

export const WINDFALL_BONUS = {
  bountifulHarvest: 1,
  fishFrenzy: 1
};

export const MULTI_DAY_WINDFALL_BONUS = {
  bountifulHarvest: .4,
  fishFrenzy: .4
};

export const HEAVY_RAINS_CROP_YIELD = {
  event: -.2,
  item: .2,
  eventBlessed: 0,
  itemBlessed: .3
};

export const BEE_MIGRATION_HONEY = {
  event: .5,
  eventBlessed: 1
};

export const MULTI_DAY_BEE_MIGRATION_HONEY = {
  event: .2,
  eventBlessed: .3
};

export const LURE_HONEY = {
  1: 1.25,
  2: 1.3,
  3: 1.4,
  4: 1.5
};

export const LURE_GUARDIAN_MULTIPLIER = 2;

export const MULTI_DAY_LURE_GUARDIAN_MULTIPLIER = 1.5;

export function weatherValuesAt(g, startAt) {
  const oneDay = isOneDayWeather(startAt, g);
  return {
    oneDay: oneDay,
    sun: oneDay ? SUN_SHOWER_SPEED : MULTI_DAY_SUN_SHOWER_SPEED,
    windfall: oneDay ? WINDFALL_BONUS : MULTI_DAY_WINDFALL_BONUS,
    bee: oneDay ? BEE_MIGRATION_HONEY : MULTI_DAY_BEE_MIGRATION_HONEY,
    lureMult: oneDay ? LURE_GUARDIAN_MULTIPLIER : MULTI_DAY_LURE_GUARDIAN_MULTIPLIER
  };
}

export function weatherValuesNow(g) {
  return weatherValuesAt(g, Date.now());
}

export const FRENZIED_FISH_WEATHER_RANKS = {
  flat: [ 0, 1, 1 ],
  crit: [ 60, 0, 20 ]
};

function asObj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : null;
}

function field(g, key) {
  if (!g) return null;
  if (g[key] != null) return g[key];
  if (g.land && g.land[key] != null) return g.land[key];
  return null;
}

function collectibleBags(g) {
  const bags = [];
  const farmBag = asObj(field(g, "collectibles"));
  if (farmBag) bags.push(farmBag);
  const home = asObj(g && g.home);
  if (home) {
    const b = asObj(home.collectibles != null ? home.collectibles : home.land && home.land.collectibles);
    if (b) bags.push(b);
  }
  const interior = asObj(g && g.interior);
  if (interior) {
    Object.keys(interior).forEach(k => {
      const level = asObj(interior[k]);
      const b = level && asObj(level.collectibles);
      if (b) bags.push(b);
    });
  }
  return bags;
}

export function placementsOf(g, name) {
  const out = [];
  collectibleBags(g).forEach(bag => {
    const arr = bag[name];
    if (Array.isArray(arr)) arr.forEach(p => {
      if (p && typeof p === "object") out.push(p);
    });
  });
  return out;
}

function boostHistoryOf(g, name) {
  const h = asObj(field(g, "boostHistory"));
  const arr = h && h[name];
  return Array.isArray(arr) ? arr.filter(w => w && typeof w.from === "number" && typeof w.to === "number") : [];
}

export function seasonAt(ts) {
  const days = Math.floor((ts - FIRST_WEEK_START_AT) / DAY_MS);
  const weeks = Math.max(Math.floor(days / 7), 0);
  return SEASON_ROTATION[weeks % 4];
}

export function hasBetaPass(g) {
  const inv = asObj(field(g, "inventory"));
  return !!inv && Number(inv["Beta Pass"]) > 0;
}

export function weatherOn(g, now) {
  const at = typeof now === "number" ? now : Date.now();
  return hasBetaPass(g) || at >= WEATHER_FLAG_START;
}

export function weatherEvents(g) {
  const island = asObj(field(g, "island"));
  if (island && island.type === "basic") return [];
  const weather = asObj(field(g, "weather"));
  const forecast = weather && weather.forecast;
  if (!Array.isArray(forecast)) return [];
  return forecast.filter(e => e && typeof e.name === "string" && typeof e.startAt === "number" && typeof e.endAt === "number");
}

export function weatherOverlays(g) {
  const weather = asObj(field(g, "weather"));
  const list = weather && weather.overlays;
  return Array.isArray(list) ? list.filter(e => e && typeof e.name === "string" && typeof e.startAt === "number" && typeof e.endAt === "number") : [];
}

export const GOLDEN_SHRINE_COVERS = [ "Obsidian Shrine", "Fox Shrine", "Hound Shrine", "Boar Shrine", "Sparrow Shrine", "Toucan Shrine", "Collie Shrine", "Badger Shrine", "Stag Shrine", "Mole Shrine", "Bear Shrine", "Tortoise Shrine", "Moth Shrine", "Bantam Shrine" ];

export const GOLDEN_SHRINE_PERMANENT_MS = 1e15;

export function goldenShrineCovers(name) {
  return GOLDEN_SHRINE_COVERS.includes(name);
}

export function goldenShrinePeriods(g) {
  const placed = placementsOf(g, "Golden Shrine").filter(p => !!p.coordinates && typeof p.placedAt === "number").map(p => ({
    from: p.placedAt,
    to: Number.MAX_SAFE_INTEGER
  }));
  return placed.concat(boostHistoryOf(g, "Golden Shrine"));
}

export function goldenShrineActiveAt(g, name, at) {
  if (!goldenShrineCovers(name)) return false;
  const when = typeof at === "number" ? at : Date.now();
  return goldenShrinePeriods(g).some(p => p.from <= when && when < p.to);
}

export function weatherOverlayActive(g, name, now) {
  const at = typeof now === "number" ? now : Date.now();
  return weatherOverlays(g).concat(weatherEvents(g)).some(o => o.name === name && o.startAt <= at && at < o.endAt);
}

export function hasOverlaySchedule(g) {
  const special = e => e.name === "fullMoon" || e.name === "doubleDelivery";
  return weatherOverlays(g).some(special) || weatherEvents(g).some(special);
}

export function hasWeatherData(g) {
  return weatherEvents(g).length > 0;
}

export function liveWeatherEvents(g) {
  return weatherEvents(g).filter(e => weatherOn(g, e.startAt));
}

export function activeWeatherEvent(g, now) {
  const at = typeof now === "number" ? now : Date.now();
  if (!weatherOn(g, at)) return null;
  return weatherEvents(g).find(e => e.startAt <= at && at < e.endAt) || null;
}

let lureFlowerOverride = null;

export function setLureFlowerOverride(name) {
  lureFlowerOverride = name && LURE_FLOWER_TIERS[name] ? name : null;
}

export function getLureFlowerOverride() {
  return lureFlowerOverride;
}

export function lureFlower(g) {
  if (lureFlowerOverride) return lureFlowerOverride;
  const weather = asObj(field(g, "weather"));
  return weather && typeof weather.lureFlower === "string" ? weather.lureFlower : null;
}

export function lureTier(g) {
  const flower = lureFlower(g);
  return flower && LURE_FLOWER_TIERS[flower] ? LURE_FLOWER_TIERS[flower] : 1;
}

export function guardianOutAt(g, startAt) {
  const guardian = GUARDIAN_BY_SEASON[seasonAt(startAt)];
  if (!guardian) return undefined;
  const placed = placementsOf(g, guardian).some(p => !!p.coordinates && (typeof p.placedAt === "number" ? p.placedAt : 0) <= startAt);
  const wasPlaced = boostHistoryOf(g, guardian).some(w => w.from <= startAt && startAt < w.to);
  return placed || wasPlaced || !!guardianSelections[guardian] ? guardian : undefined;
}

export function coveredByGuardian(g, event) {
  const meta = WEATHER_EVENTS[event.name];
  return !!meta && meta.kind === "threat" && !!guardianOutAt(g, event.startAt);
}

export function guardianPlacedPeriods(g, guardian) {
  return placementsOf(g, guardian).filter(p => !!p.coordinates).map(p => ({
    from: typeof p.placedAt === "number" ? p.placedAt : 0,
    to: Number.MAX_SAFE_INTEGER
  })).concat(boostHistoryOf(g, guardian)).concat(guardianSelections[guardian] ? [ {
    from: 0,
    to: Number.MAX_SAFE_INTEGER
  } ] : []);
}

export function seasonGuardianAt(ts) {
  return GUARDIAN_BY_SEASON[seasonAt(ts)];
}

function unsettledFrom(p, placedAt) {
  const at = placedAt === undefined ? typeof p.placedAt === "number" ? p.placedAt : 0 : placedAt;
  return Math.max(at, typeof p.weatherCheckedUntil === "number" ? p.weatherCheckedUntil : 0);
}

function findUsedEvent(g, item, from, to, events) {
  const name = WEATHER_ITEM_EVENTS[item];
  return events.find(e => e.name === name && e.startAt < to && from < e.endAt && !coveredByGuardian(g, e));
}

export function itemUsedUntil(g, item, placement, events, now) {
  if (typeof placement.usedUntil === "number") return placement.usedUntil;
  if (!placement.coordinates) return undefined;
  const used = findUsedEvent(g, item, unsettledFrom(placement), now, events);
  return used ? used.endAt : undefined;
}

function coveredWindow(g, item, placement, from, to, events) {
  const event = typeof placement.usedUntil === "number" ? events.find(e => e.name === WEATHER_ITEM_EVENTS[item] && e.endAt === placement.usedUntil) : findUsedEvent(g, item, unsettledFrom(placement, from), to, events);
  if (!event) return undefined;
  const win = {
    from: Math.max(from, event.startAt),
    to: Math.min(to, event.endAt)
  };
  return win.to > win.from ? win : undefined;
}

export function itemCoverWindows(g, item, events) {
  const kept = boostHistoryOf(g, item).map(w => ({
    from: w.from,
    to: w.to
  }));
  const placed = [];
  placementsOf(g, item).forEach(p => {
    if (!p.coordinates) return;
    const win = coveredWindow(g, item, p, typeof p.placedAt === "number" ? p.placedAt : 0, Number.MAX_SAFE_INTEGER, events);
    if (win) placed.push(win);
  });
  return kept.concat(placed);
}

export function itemGreyed(g, item, placement, events, now) {
  const usedUntil = itemUsedUntil(g, item, placement, events, now);
  return usedUntil !== undefined && usedUntil <= now;
}

export function itemCover(g, item, events, now) {
  const event = events.find(e => e.name === WEATHER_ITEM_EVENTS[item] && e.startAt <= now && now < e.endAt);
  if (!event) return undefined;
  const covers = placementsOf(g, item).some(p => {
    if (!p.coordinates) return false;
    const usedUntil = itemUsedUntil(g, item, p, events, now);
    return usedUntil === undefined || usedUntil === event.endAt;
  });
  return covers ? event : undefined;
}

export function unprotectedThreat(g, name, events, now) {
  const event = events.find(e => e.name === name && e.startAt <= now && now < e.endAt);
  if (!event || coveredByGuardian(g, event)) return undefined;
  const item = WEATHER_ITEM_BY_EVENT[name];
  if (item && itemCover(g, item, events, now)) return undefined;
  return event;
}

export function windfallBonus(g, name, events, now) {
  const event = events.find(e => e.name === name && e.startAt <= now && now < e.endAt);
  if (!event) return {
    amount: 0
  };
  const guardian = guardianOutAt(g, event.startAt);
  const base = weatherValuesAt(g, event.startAt).windfall[name];
  const oneDay = isOneDayWeather(event.startAt, g);
  if (!guardian) return {
    amount: base,
    oneDay: oneDay
  };
  return {
    amount: base * 2,
    guardian: guardian,
    oneDay: oneDay
  };
}

function covers(periods, at) {
  return periods.some(p => p.from <= at && at < p.to);
}

export function withoutWindows(windows, blockers) {
  return blockers.reduce((pieces, blocker) => pieces.flatMap(piece => [ {
    ...piece,
    to: Math.min(piece.to, blocker.from)
  }, {
    ...piece,
    from: Math.max(piece.from, blocker.to)
  } ].filter(part => part.to > part.from)), windows);
}

export function heavyRainsCropYield(g, events, at) {
  if (!weatherOn(g, at)) return {
    amount: 0,
    boostsUsed: []
  };
  const event = events.find(e => e.name === "heavyRains" && e.startAt <= at && at < e.endAt);
  if (!event) return {
    amount: 0,
    boostsUsed: []
  };
  const guardian = seasonGuardianAt(event.startAt);
  const blessed = !!guardian && covers(guardianPlacedPeriods(g, guardian), at);
  const item = covers(itemCoverWindows(g, "Merino Wool Insulation", events), at);
  const amount = item ? blessed ? HEAVY_RAINS_CROP_YIELD.itemBlessed : HEAVY_RAINS_CROP_YIELD.item : blessed ? HEAVY_RAINS_CROP_YIELD.eventBlessed : HEAVY_RAINS_CROP_YIELD.event;
  return {
    amount: amount,
    boostsUsed: [ ...blessed && guardian ? [ guardian ] : [], ...item ? [ "Merino Wool Insulation" ] : [] ]
  };
}

export function sunShowerWindows(g) {
  const events = liveWeatherEvents(g);
  const cloth = itemCoverWindows(g, "Shade Cloth", events);
  return events.filter(e => e.name === "sunshower").flatMap(event => {
    const sunSpeeds = weatherValuesAt(g, event.startAt).sun;
    const guardian = seasonGuardianAt(event.startAt);
    const placed = guardian ? guardianPlacedPeriods(g, guardian) : [];
    const cuts = [ event.startAt, event.endAt, ...cloth.concat(placed).flatMap(p => [ p.from, p.to ]) ].filter(at => at >= event.startAt && at <= event.endAt);
    const points = [ ...new Set(cuts) ].sort((a, b) => a - b);
    const windows = [];
    points.slice(0, -1).forEach((from, index) => {
      const to = points[index + 1];
      const withCloth = covers(cloth, from);
      const withGuardian = covers(placed, from);
      const speed = withCloth && withGuardian ? sunSpeeds.both : withCloth || withGuardian ? sunSpeeds.boosted : sunSpeeds.base;
      const last = windows[windows.length - 1];
      if (last && last.to === from && last.speed === speed) {
        last.to = to;
      } else {
        windows.push({
          from: from,
          to: to,
          speed: speed
        });
      }
    });
    return windows;
  });
}

export function floodWindows(g) {
  const events = liveWeatherEvents(g);
  const floods = events.filter(e => e.name === "flood").filter(e => !coveredByGuardian(g, e)).map(e => ({
    from: e.startAt,
    to: e.endAt,
    speed: FLOOD_SPEED
  }));
  return withoutWindows(floods, itemCoverWindows(g, "Sandbag", events));
}

export function lureHoneyBonus(tier, blessed, mult) {
  const guardianMult = typeof mult === "number" ? mult : LURE_GUARDIAN_MULTIPLIER;
  return Math.round(LURE_HONEY[tier] * (blessed ? guardianMult : 1) * 1e6) / 1e6;
}

export function weatherHoneyBonus(g, events, at) {
  if (!weatherOn(g, at)) return {
    amount: 0,
    boostsUsed: []
  };
  const event = events.find(e => e.name === "beeMigration" && e.startAt <= at && at < e.endAt);
  if (!event || !weatherOn(g, event.startAt)) return {
    amount: 0,
    boostsUsed: []
  };
  const guardian = seasonGuardianAt(event.startAt);
  const blessed = !!guardian && covers(guardianPlacedPeriods(g, guardian), at);
  const lure = covers(itemCoverWindows(g, "Wildflower Lure", events), at);
  const values = weatherValuesAt(g, event.startAt);
  const base = blessed ? values.bee.eventBlessed : values.bee.event;
  let amount = base;
  if (lure) amount += lureHoneyBonus(lureTier(g), blessed, values.lureMult);
  return {
    amount: Math.round(amount * 1e6) / 1e6,
    base: base,
    boostsUsed: [ ...blessed && guardian ? [ guardian ] : [], ...lure ? [ "Wildflower Lure" ] : [] ]
  };
}

export function weatherHoneyFactor(g, at) {
  return covers(floodWindows(g), at) ? FLOOD_HONEY_FACTOR : 1;
}

export function weatherHoneyBoundaries(g, events, from) {
  const live = events.filter(e => weatherOn(g, e.startAt));
  const bees = live.filter(e => e.name === "beeMigration");
  const periods = [ ...floodWindows(g), ...bees.length === 0 ? [] : [ ...bees.map(e => ({
    from: e.startAt,
    to: e.endAt
  })), ...itemCoverWindows(g, "Wildflower Lure", live), ...bees.flatMap(e => {
    const guardian = seasonGuardianAt(e.startAt);
    return guardian ? guardianPlacedPeriods(g, guardian) : [];
  }) ] ];
  const times = periods.flatMap(p => [ p.from, p.to ]).filter(at => at > from && at < from + WEATHER_LOOKAHEAD_MS);
  return [ ...new Set(times) ].sort((a, b) => a - b);
}

export function greatFreezeLock(g, now) {
  if (!weatherOn(g, now)) return undefined;
  const weather = asObj(field(g, "weather"));
  const pick = weather && asObj(weather.greatFreeze);
  if (!pick) return undefined;
  const event = unprotectedThreat(g, "greatFreeze", weatherEvents(g), now);
  if (!event || event.startAt !== pick.startAt) return undefined;
  return {
    event: event,
    plotIds: Array.isArray(pick.plotIds) ? pick.plotIds : []
  };
}

export function isPlotFrozen(g, id, now) {
  const lock = greatFreezeLock(g, now);
  return !!lock && lock.plotIds.includes(id);
}

export function tornadoDisabledBuildings(g, now) {
  if (!weatherOn(g, now)) return [];
  const tornado = unprotectedThreat(g, "tornado", weatherEvents(g), now);
  const weather = asObj(field(g, "weather"));
  const pick = weather && asObj(weather.tornado);
  if (!tornado || !pick || pick.startAt !== tornado.startAt) return [];
  return Array.isArray(pick.buildings) ? pick.buildings : [];
}

export function isBuildingDisabled(g, name, id, now) {
  const disabled = tornadoDisabledBuildings(g, now);
  if (disabled.length === 0) return false;
  const bag = asObj(field(g, "buildings"));
  const copies = (bag && Array.isArray(bag[name]) ? bag[name] : []).filter(b => id === undefined || b.id === id);
  const placed = copies.filter(b => !!b.coordinates);
  const checked = id === undefined && placed.length > 0 ? placed : copies;
  return checked.length > 0 && checked.every(b => disabled.some(p => p.name === name && p.id === b.id));
}

export function fishFrenzyAt(g, now) {
  const at = typeof now === "number" ? now : Date.now();
  if (!weatherOn(g, at)) return null;
  const events = weatherEvents(g);
  const amount = windfallBonus(g, "fishFrenzy", events, at);
  if (!(amount.amount > 0)) return null;
  return amount.oneDay ? {
    fish: amount.amount,
    guardian: amount.guardian
  } : {
    chance: Math.round(amount.amount * 100),
    guardian: amount.guardian
  };
}

export function weatherItemStatus(g, item, now) {
  const at = typeof now === "number" ? now : Date.now();
  const events = weatherEvents(g);
  const list = placementsOf(g, item).filter(p => !!p.coordinates);
  if (!list.length) return {
    placed: 0,
    covering: false,
    greyed: false
  };
  const covering = !!itemCover(g, item, events, at);
  const greyed = list.every(p => itemGreyed(g, item, p, events, at));
  return {
    placed: list.length,
    covering: covering,
    greyed: greyed
  };
}

export const GREAT_FREEZE_PLOT_SHARE = .3;

export const TORNADO_DISABLED_SHARE = .3;

export const TORNADO_BUILDINGS = [ "Fire Pit", "Kitchen", "Bakery", "Deli", "Smoothie Shack", "Hen House", "Barn", "Pigpen", "Compost Bin", "Turbo Composter", "Premium Composter", "Greenhouse", "Crop Machine", "Fish Market", "Crafting Box", "Aging Shed", "Cave" ];

let weatherItemOverrides = {};

export function setWeatherItemOverrides(map) {
  weatherItemOverrides = Object.assign({}, map || {});
}

export function getWeatherItemOverrides() {
  return Object.assign({}, weatherItemOverrides);
}

export function weatherItemSyncedPlaced(g, name) {
  return placementsOf(g, name).some(p => !!p.coordinates);
}

export function setGuardianSelections(map) {
  guardianSelections = Object.assign({}, map || {});
}

function placedNow(g, name) {
  if (Object.prototype.hasOwnProperty.call(weatherItemOverrides, name)) return !!weatherItemOverrides[name];
  if (guardianSelections[name]) return true;
  return weatherItemSyncedPlaced(g, name);
}

export function weatherItemPlacedNow(g, name) {
  return placedNow(g, name);
}

export function weatherPlanAverages(g) {
  const events = weatherEvents(g);
  if (!events.length) return null;
  const start = Math.min(...events.map(e => e.startAt));
  const end = Math.max(...events.map(e => e.endAt));
  const span = end - start;
  if (!(span > 0)) return null;
  const out = {};
  const cloth = placedNow(g, "Shade Cloth");
  const insulation = placedNow(g, "Merino Wool Insulation");
  const lure = placedNow(g, "Wildflower Lure");
  events.forEach(e => {
    const meta = WEATHER_EVENTS[e.name];
    if (!meta) return;
    const dur = e.endAt - e.startAt;
    const guardian = seasonGuardianAt(e.startAt);
    const eventSeasons = meta.seasons || [];
    const pickedSeason = eventSeasons.find(season => !!guardianSelections[GUARDIAN_BY_SEASON[season]]);
    const pickedGuardian = pickedSeason ? GUARDIAN_BY_SEASON[pickedSeason] : undefined;
    const blessed = (!!guardian && placedNow(g, guardian)) || !!pickedGuardian;
    const itemName = WEATHER_ITEM_BY_EVENT[e.name];
    const covered = meta.kind === "threat" && (blessed || !!itemName && placedNow(g, itemName));
    const entry = out[e.name] || (out[e.name] = {
      fraction: 0,
      durSum: 0,
      valueSum: 0,
      value: 0,
      lureSum: 0,
      lureValue: 0
    });
    let value = 0;
    const values = weatherValuesAt(g, e.startAt);
    if (e.name === "sunshower") value = cloth && blessed ? values.sun.both : cloth || blessed ? values.sun.boosted : values.sun.base;
    else if (e.name === "heavyRains") value = insulation ? blessed ? HEAVY_RAINS_CROP_YIELD.itemBlessed : HEAVY_RAINS_CROP_YIELD.item : blessed ? HEAVY_RAINS_CROP_YIELD.eventBlessed : HEAVY_RAINS_CROP_YIELD.event;
    else if (e.name === "bountifulHarvest" || e.name === "fishFrenzy") value = values.windfall[e.name] * (blessed ? 2 : 1);
    else if (e.name === "beeMigration") {
      const lureAdd = lure ? lureHoneyBonus(lureTier(g), blessed, values.lureMult) : 0;
      value = (blessed ? values.bee.eventBlessed : values.bee.event) + lureAdd;
      entry.lureSum += lureAdd * dur;
    }
    if (!covered) entry.fraction += dur / span;
    entry.blessedSum = (entry.blessedSum || 0) + (blessed ? dur : 0);
    entry.seasons = entry.seasons || [];
    entry.guardians = entry.guardians || [];
    eventSeasons.forEach(season => {
      if (!entry.seasons.includes(season)) entry.seasons.push(season);
    });
    const blessingGuardian = guardian && placedNow(g, guardian) ? guardian : pickedGuardian;
    if (blessed && blessingGuardian && !entry.guardians.includes(blessingGuardian)) entry.guardians.push(blessingGuardian);
    entry.durSum += dur;
    entry.valueSum += value * dur;
    entry.value = entry.valueSum / entry.durSum;
    entry.blessedShare = entry.blessedSum / entry.durSum;
    entry.lureValue = entry.lureSum / entry.durSum;
  });
  return out;
}
