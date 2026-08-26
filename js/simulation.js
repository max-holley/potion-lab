import { INGREDIENTS, RECIPES, FAILURES } from './data.js';

export function createEmptyMixture() {
  return {
    ingredients: {},
    ingredientOrder: [],
    temperature: 20,
    stirCount: 0,
    events: [],
    colour: '#8c72ff'
  };
}

export function addIngredient(mixture, ingredientId, amount) {
  const ingredient = INGREDIENTS[ingredientId];
  if (!ingredient || !Number.isFinite(amount) || amount <= 0) return mixture;
  mixture.ingredients[ingredientId] = round((mixture.ingredients[ingredientId] || 0) + amount);
  mixture.ingredientOrder.push(ingredientId);
  mixture.events.push({ type: 'ingredient', id: ingredientId, amount, atStirs: mixture.stirCount, temp: mixture.temperature });
  mixture.colour = mixIngredientColours(mixture.ingredients);
  return mixture;
}

export function changeTemperature(mixture, delta) {
  const before = mixture.temperature;
  mixture.temperature = clamp(mixture.temperature + delta, 0, 100);
  mixture.events.push({ type: delta > 0 ? 'heat' : 'cool', from: before, to: mixture.temperature, atStirs: mixture.stirCount });
  return mixture;
}

export function stir(mixture) {
  mixture.stirCount += 1;
  mixture.events.push({ type: 'stir', number: mixture.stirCount, temp: mixture.temperature });
  return mixture;
}

export function evaluateMixture(mixture, recipe) {
  const issues = [];
  const expectedIds = Object.keys(recipe.ingredients);
  const actualIds = Object.keys(mixture.ingredients).filter(id => mixture.ingredients[id] > 0);

  for (const id of expectedIds) {
    const actual = mixture.ingredients[id] || 0;
    const expected = recipe.ingredients[id];
    if (!nearlyEqual(actual, expected)) {
      issues.push({ type: 'amount', id, expected, actual });
    }
  }
  for (const id of actualIds) {
    if (!(id in recipe.ingredients)) issues.push({ type: 'extra', id, actual: mixture.ingredients[id] });
  }
  if (mixture.temperature !== recipe.targetTemp) issues.push({ type: 'temperature', expected: recipe.targetTemp, actual: mixture.temperature });
  if (mixture.stirCount !== recipe.stirCount) issues.push({ type: 'stir', expected: recipe.stirCount, actual: mixture.stirCount });

  if (recipe.sequence?.includes('all-stirs-before-heating')) {
    const lastStirIndex = findLastIndex(mixture.events, e => e.type === 'stir');
    const firstHeatIndex = mixture.events.findIndex(e => e.type === 'heat');
    if (lastStirIndex < 0 || firstHeatIndex < 0 || firstHeatIndex < lastStirIndex) {
      issues.push({ type: 'sequence', rule: 'all-stirs-before-heating' });
    }
    const stirEvent = mixture.events[lastStirIndex];
    if (!stirEvent || stirEvent.number !== recipe.stirCount) issues.push({ type: 'sequence', rule: 'finish-stirring-before-heat' });
  }

  const ingredientRule = recipe.sequence?.find(item => item.startsWith('ingredients:'));
  if (ingredientRule) {
    const requiredOrder = ingredientRule.replace('ingredients:', '').split(',');
    const firstOccurrences = [];
    for (const id of mixture.ingredientOrder) if (!firstOccurrences.includes(id)) firstOccurrences.push(id);
    const relevant = firstOccurrences.filter(id => requiredOrder.includes(id));
    if (relevant.join(',') !== requiredOrder.join(',')) issues.push({ type: 'sequence', rule: 'ingredient-order', requiredOrder });
  }

  return { success: issues.length === 0, issues };
}

export function findMatchingRecipe(mixture, unlockedChapter = 4) {
  const possible = RECIPES.filter(r => r.chapter <= unlockedChapter);
  return possible.find(recipe => evaluateMixture(mixture, recipe).success) || null;
}

export function explainIssues(issues) {
  if (!issues.length) return '';
  const first = issues[0];
  if (first.type === 'amount') {
    const ingredient = INGREDIENTS[first.id];
    return `Check ${ingredient.name}. You used ${formatAmount(first.actual, ingredient)}, but the clue needs ${formatAmount(first.expected, ingredient)}.`;
  }
  if (first.type === 'extra') return `${INGREDIENTS[first.id]?.name || 'An extra ingredient'} was not part of this recipe. Try changing one ingredient at a time.`;
  if (first.type === 'temperature') return `Your potion finished at ${first.actual}°C. The clue points to ${first.expected}°C. Compare how many 10-degree heat or cool steps you need.`;
  if (first.type === 'stir') return `You stirred ${first.actual} time${first.actual === 1 ? '' : 's'}. The recipe needs ${first.expected}. Counting each stir changes the process.`;
  if (first.type === 'sequence') return 'Your ingredients may be right, but the order of the steps matters for this potion. Look for words like “then”, “first” and “only after”.';
  return 'Something in the experiment was different from the clue. Try changing one thing and testing again.';
}

export function chooseFailure(issues, failureCount = 0) {
  if (issues.some(i => i.type === 'temperature')) return FAILURES.find(f => f.id === 'cloud');
  if (issues.some(i => i.type === 'sequence')) return FAILURES.find(f => f.id === 'socks');
  const tooMuchStir = issues.find(i => i.type === 'stir' && i.actual > i.expected);
  if (tooMuchStir) return FAILURES.find(f => f.id === 'bubbles');
  const hasAcorn = issues.some(i => i.id === 'acornDust');
  if (hasAcorn) return FAILURES.find(f => f.id === 'jelly');
  return FAILURES[failureCount % FAILURES.length];
}

export function formatAmount(value, ingredient) {
  if (!ingredient) return String(value);
  const unit = ingredient.unit;
  if (unit === 'ml') return `${value} ml`;
  const label = value === 1 ? unit : pluralise(unit);
  return `${fractionString(value)} ${label}`;
}

export function fractionString(value) {
  if (value === 0.5) return '½';
  if (value === 1.5) return '1½';
  if (value === 2.5) return '2½';
  return String(value);
}

function pluralise(unit) {
  if (unit.endsWith('ch')) return `${unit}es`;
  if (unit === 'leaf') return 'leaves';
  return `${unit}s`;
}

function mixIngredientColours(amounts) {
  const entries = Object.entries(amounts).filter(([id, amount]) => INGREDIENTS[id] && amount > 0);
  if (!entries.length) return '#8c72ff';
  let totalWeight = 0, r = 0, g = 0, b = 0;
  for (const [id, amount] of entries) {
    const rgb = hexToRgb(INGREDIENTS[id].colour);
    const weight = Math.min(Math.max(amount, 0.5), INGREDIENTS[id].unit === 'ml' ? 4 : 8);
    r += rgb.r * weight; g += rgb.g * weight; b += rgb.b * weight; totalWeight += weight;
  }
  return rgbToHex(Math.round(r / totalWeight), Math.round(g / totalWeight), Math.round(b / totalWeight));
}

function hexToRgb(hex) {
  const value = hex.replace('#','');
  return { r: parseInt(value.slice(0,2),16), g: parseInt(value.slice(2,4),16), b: parseInt(value.slice(4,6),16) };
}
function rgbToHex(r,g,b) { return `#${[r,g,b].map(v => v.toString(16).padStart(2,'0')).join('')}`; }
function round(value) { return Math.round(value * 100) / 100; }
function nearlyEqual(a,b) { return Math.abs(a-b) < 0.001; }
function clamp(v,min,max) { return Math.max(min, Math.min(max,v)); }
function findLastIndex(arr, predicate) { for (let i=arr.length-1;i>=0;i--) if (predicate(arr[i])) return i; return -1; }
