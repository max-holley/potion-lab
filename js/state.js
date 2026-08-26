import { ACHIEVEMENTS, CHAPTERS, INGREDIENTS, RECIPES, REWARDS, SAVE_VERSION } from './data.js';

const STORAGE_KEY = 'potion-lab-save-v1';

export function createDefaultState() {
  return {
    version: SAVE_VERSION,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    currentChapter: 0,
    stars: 0,
    coins: 0,
    unlockedIngredients: Object.values(INGREDIENTS).filter(i => i.chapter === 0).map(i => i.id),
    discoveredRecipes: [],
    completedRecipes: {},
    equipment: ['Basic Measuring Scoop', 'Wooden Stirring Spoon', 'Lab Thermometer', 'Classic Cauldron'],
    unlockedRewards: [],
    achievements: [],
    stats: {
      successes: 0,
      failures: 0,
      hintsUsed: 0,
      totalStirs: 0,
      ingredientsAdded: 0
    },
    experimentLog: [],
    settings: {
      sound: true,
      reducedMotion: false,
      cauldron: 'classic'
    }
  };
}

export class GameStore {
  constructor() {
    this.state = loadState();
    this.listeners = new Set();
    this.refreshUnlocks(false);
  }

  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  notify() { for (const fn of this.listeners) fn(this.state); }

  save() {
    this.state.updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    this.notify();
  }

  patch(mutator) {
    mutator(this.state);
    this.refreshUnlocks(false);
    this.save();
  }

  refreshUnlocks(shouldSave = true) {
    const chapter = getUnlockedChapter(this.state.stars);
    this.state.currentChapter = Math.max(this.state.currentChapter || 0, chapter);

    for (const ingredient of Object.values(INGREDIENTS)) {
      if (ingredient.chapter <= chapter && !this.state.unlockedIngredients.includes(ingredient.id)) {
        this.state.unlockedIngredients.push(ingredient.id);
      }
    }

    for (const c of CHAPTERS) {
      if (c.stars <= this.state.stars) {
        for (const equipment of c.unlocks) if (!this.state.equipment.includes(equipment)) this.state.equipment.push(equipment);
      }
    }

    for (const reward of REWARDS) {
      if (this.state.stars >= reward.unlockStars && !this.state.unlockedRewards.includes(reward.id)) {
        this.state.unlockedRewards.push(reward.id);
      }
    }

    checkAchievements(this.state);
    if (shouldSave) this.save();
  }

  recordHint() { this.patch(s => { s.stats.hintsUsed += 1; }); }
  recordStir() { this.patch(s => { s.stats.totalStirs += 1; }); }
  recordIngredient() { this.patch(s => { s.stats.ingredientsAdded += 1; }); }

  recordFailure(summary) {
    this.patch(s => {
      s.stats.failures += 1;
      s.experimentLog.unshift({ success: false, date: new Date().toISOString(), ...summary });
      s.experimentLog = s.experimentLog.slice(0, 30);
    });
  }

  recordSuccess(recipe, mixture) {
    let firstTime = false;
    let earnedStars = 0;
    let earnedCoins = 0;
    this.patch(s => {
      firstTime = !s.discoveredRecipes.includes(recipe.id);
      if (firstTime) {
        s.discoveredRecipes.push(recipe.id);
        earnedStars = recipe.reward.stars;
        earnedCoins = recipe.reward.coins;
        s.stars += earnedStars;
        s.coins += earnedCoins;
      } else {
        earnedCoins = 2;
        s.coins += earnedCoins;
      }
      s.completedRecipes[recipe.id] = (s.completedRecipes[recipe.id] || 0) + 1;
      s.stats.successes += 1;
      s.experimentLog.unshift({
        success: true,
        recipeId: recipe.id,
        name: recipe.name,
        date: new Date().toISOString(),
        temperature: mixture.temperature,
        stirs: mixture.stirCount
      });
      s.experimentLog = s.experimentLog.slice(0, 30);
    });
    return { firstTime, earnedStars, earnedCoins, chapter: this.state.currentChapter };
  }

  setSetting(key, value) {
    this.patch(s => { s.settings[key] = value; });
  }

  resetProgress() {
    this.state = createDefaultState();
    this.save();
  }

  exportSave() {
    return JSON.stringify({ ...this.state, exportedAt: new Date().toISOString() }, null, 2);
  }

  importSave(text) {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object') throw new Error('This file does not contain a Potion Lab save.');
    if (parsed.version !== SAVE_VERSION) throw new Error(`Save version ${parsed.version ?? 'unknown'} is not supported.`);
    this.state = normalizeState(parsed);
    this.refreshUnlocks(false);
    this.save();
    return this.state;
  }
}

export function getUnlockedChapter(stars) {
  let highest = 0;
  for (const chapter of CHAPTERS) if (stars >= chapter.stars) highest = chapter.id;
  return highest;
}

export function getAvailableRecipes(state) {
  return RECIPES.filter(r => r.type !== 'secret' && r.chapter <= getUnlockedChapter(state.stars));
}

export function getNextRecipe(state) {
  const available = getAvailableRecipes(state);
  return available.find(r => !state.discoveredRecipes.includes(r.id)) || available[(state.stats.successes || 0) % Math.max(available.length, 1)] || RECIPES[0];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeState(JSON.parse(raw));
  } catch (error) {
    console.warn('Potion Lab save could not be loaded:', error);
    return createDefaultState();
  }
}

function normalizeState(input) {
  const base = createDefaultState();
  const state = {
    ...base,
    ...input,
    stats: { ...base.stats, ...(input.stats || {}) },
    settings: { ...base.settings, ...(input.settings || {}) }
  };
  state.unlockedIngredients = uniqueValid(state.unlockedIngredients, Object.keys(INGREDIENTS), base.unlockedIngredients);
  state.discoveredRecipes = uniqueValid(state.discoveredRecipes, RECIPES.map(r => r.id), []);
  state.achievements = uniqueValid(state.achievements, ACHIEVEMENTS.map(a => a.id), []);
  state.unlockedRewards = uniqueValid(state.unlockedRewards, REWARDS.map(r => r.id), []);
  state.equipment = Array.isArray(state.equipment) ? [...new Set(state.equipment.filter(v => typeof v === 'string'))] : base.equipment;
  state.completedRecipes = state.completedRecipes && typeof state.completedRecipes === 'object' ? state.completedRecipes : {};
  state.experimentLog = Array.isArray(state.experimentLog) ? state.experimentLog.slice(0, 30) : [];
  state.stars = safeNumber(state.stars, 0);
  state.coins = safeNumber(state.coins, 0);
  return state;
}

function checkAchievements(state) {
  const add = id => { if (!state.achievements.includes(id)) state.achievements.push(id); };
  if (state.stats.successes >= 1) add('firstPotion');
  if (state.stats.failures >= 3) add('curious');
  if (state.unlockedIngredients.length >= 10) add('collector');
  if (state.discoveredRecipes.some(id => (RECIPES.find(r => r.id === id)?.targetTemp ?? 0) >= 70)) add('hotStuff');
  if (state.discoveredRecipes.some(id => (RECIPES.find(r => r.id === id)?.targetTemp ?? 100) <= 10)) add('iceExpert');
  if (state.discoveredRecipes.length >= 10) add('bookworm');
  if (state.discoveredRecipes.length >= RECIPES.length) add('master');
}

function uniqueValid(values, valid, fallback) {
  if (!Array.isArray(values)) return [...fallback];
  return [...new Set(values.filter(v => valid.includes(v)))];
}
function safeNumber(value, fallback) { return Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : fallback; }
