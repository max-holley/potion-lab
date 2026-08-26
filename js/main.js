import { INGREDIENTS, RECIPES } from './data.js';
import { LabAudio } from './audio.js';
import { addIngredient, changeTemperature, chooseFailure, createEmptyMixture, evaluateMixture, explainIssues, findMatchingRecipe, stir } from './simulation.js';
import { GameStore, getAvailableRecipes, getNextRecipe, getUnlockedChapter } from './state.js';
import { GameUI } from './ui.js';

const store = new GameStore();
const ui = new GameUI(store);
const audio = new LabAudio(() => store.state.settings.sound);

let mixture = createEmptyMixture();
let activeRecipe = getNextRecipe(store.state);
let experimentMode = false;
let selectedIngredientId = store.state.unlockedIngredients[0] || 'moonBerry';
let measureIndex = defaultMeasureIndex(selectedIngredientId);
let hintIndex = 0;
let requestCursor = Math.max(0, getAvailableRecipes(store.state).findIndex(r => r.id === activeRecipe.id));
let lastResultWasSuccess = false;

ui.setHandlers({
  selectIngredient(id) {
    selectedIngredientId = id;
    measureIndex = defaultMeasureIndex(id);
    audio.click();
    render();
  },
  setCauldron(value) {
    store.setSetting('cauldron', value);
    audio.click();
    render();
    ui.toast('Cauldron design changed.');
  },
  toggleSetting(key, value) {
    store.setSetting(key, value);
    if (key === 'sound' && value) audio.click();
    render();
  },
  exportSave,
  importSave: () => document.getElementById('importInput').click(),
  resetProgress
});

store.subscribe(() => {
  ui.markSaved();
  render();
});

bindControls();
render();
registerServiceWorker();

function bindControls() {
  document.getElementById('measureDown').addEventListener('click', () => changeMeasure(-1));
  document.getElementById('measureUp').addEventListener('click', () => changeMeasure(1));
  document.getElementById('addIngredientBtn').addEventListener('click', addSelectedIngredient);
  document.getElementById('heatBtn').addEventListener('click', () => adjustTemp(10));
  document.getElementById('coolBtn').addEventListener('click', () => adjustTemp(-10));
  document.getElementById('cauldron').addEventListener('click', doStir);
  document.getElementById('resetBtn').addEventListener('click', resetMixture);
  document.getElementById('bottleBtn').addEventListener('click', bottlePotion);
  document.getElementById('hintBtn').addEventListener('click', showHint);
  document.getElementById('nextRequestBtn').addEventListener('click', nextRequest);
  document.getElementById('experimentBtn').addEventListener('click', toggleExperimentMode);
  document.getElementById('homeBtn').addEventListener('click', () => {
    experimentMode = false;
    activeRecipe = getNextRecipe(store.state);
    requestCursor = Math.max(0, getAvailableRecipes(store.state).findIndex(r => r.id === activeRecipe.id));
    hintIndex = 0;
    resetMixture();
  });

  document.querySelectorAll('[data-panel]').forEach(btn => btn.addEventListener('click', () => ui.openPanel(btn.dataset.panel)));
  document.getElementById('closeDialogBtn').addEventListener('click', () => document.getElementById('panelDialog').close());
  document.getElementById('panelDialog').addEventListener('click', event => { if (event.target === event.currentTarget) event.currentTarget.close(); });

  document.getElementById('resultRetryBtn').addEventListener('click', () => {
    ui.closeResult();
    resetMixture();
    ui.toast('Fresh cauldron, same clue.');
  });
  document.getElementById('resultContinueBtn').addEventListener('click', () => {
    ui.closeResult();
    if (lastResultWasSuccess) {
      experimentMode = false;
      activeRecipe = getNextRecipe(store.state);
      requestCursor = Math.max(0, getAvailableRecipes(store.state).findIndex(r => r.id === activeRecipe.id));
      hintIndex = 0;
      resetMixture();
    }
  });

  document.getElementById('importInput').addEventListener('change', importSaveFile);

  window.addEventListener('keydown', event => {
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || document.querySelector('dialog[open]')) return;
    const key = event.key.toLowerCase();
    if (key === 'h') { event.preventDefault(); showHint(); }
    else if (key === 's') { event.preventDefault(); doStir(); }
    else if (key === 'b') { event.preventDefault(); bottlePotion(); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); adjustTemp(10); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); adjustTemp(-10); }
  });
}

function render() {
  const ingredient = INGREDIENTS[selectedIngredientId];
  if (!ingredient || !store.state.unlockedIngredients.includes(selectedIngredientId)) {
    selectedIngredientId = store.state.unlockedIngredients[0] || 'moonBerry';
    measureIndex = defaultMeasureIndex(selectedIngredientId);
  }
  const measures = INGREDIENTS[selectedIngredientId].measures;
  measureIndex = Math.max(0, Math.min(measureIndex, measures.length - 1));
  ui.render(store.state, mixture, activeRecipe, experimentMode, selectedIngredientId, measures[measureIndex]);
}

function changeMeasure(direction) {
  const measures = INGREDIENTS[selectedIngredientId].measures;
  const next = Math.max(0, Math.min(measures.length - 1, measureIndex + direction));
  if (next === measureIndex) return;
  measureIndex = next;
  audio.click();
  render();
}

function addSelectedIngredient() {
  if (!selectedIngredientId) return;
  const ingredient = INGREDIENTS[selectedIngredientId];
  const amount = ingredient.measures[measureIndex];
  addIngredient(mixture, selectedIngredientId, amount);
  store.recordIngredient();
  audio.add();
  ui.sparkle(4);
  render();
}

function adjustTemp(delta) {
  const before = mixture.temperature;
  changeTemperature(mixture, delta);
  if (mixture.temperature === before) {
    ui.toast(delta > 0 ? '100°C is the lab safety limit.' : '0°C is the lab safety limit.');
    return;
  }
  delta > 0 ? audio.heat() : audio.cool();
  ui.sparkle(2);
  render();
}

function doStir() {
  if (!ui.animateStir()) return;
  stir(mixture);
  store.recordStir();
  audio.stir();
  ui.sparkle(3);
  render();
}

function resetMixture() {
  mixture = createEmptyMixture();
  render();
}

function showHint() {
  if (experimentMode) {
    ui.toast('Experiment hint: change one thing at a time and observe what happens.');
    return;
  }
  ui.showHint(activeRecipe, hintIndex);
  hintIndex = Math.min(hintIndex + 1, activeRecipe.hints.length - 1);
  store.recordHint();
  audio.click();
}

function nextRequest() {
  const available = getAvailableRecipes(store.state);
  if (!available.length) return;
  requestCursor = (requestCursor + 1) % available.length;
  activeRecipe = available[requestCursor];
  experimentMode = false;
  hintIndex = 0;
  resetMixture();
  audio.click();
}

function toggleExperimentMode() {
  experimentMode = !experimentMode;
  hintIndex = 0;
  resetMixture();
  ui.toast(experimentMode ? 'Free Experiment mode: discover recipes your own way.' : 'Back to customer requests.');
  audio.click();
}

function bottlePotion() {
  if (!Object.keys(mixture.ingredients).length) {
    ui.toast('The bottle needs a potion first — add an ingredient.');
    return;
  }

  const recipe = experimentMode ? findMatchingRecipe(mixture, getUnlockedChapter(store.state.stars)) : activeRecipe;
  const result = recipe ? evaluateMixture(mixture, recipe) : { success: false, issues: [] };

  if (result.success && recipe) {
    const beforeChapter = getUnlockedChapter(store.state.stars);
    const beforeRewards = new Set(store.state.unlockedRewards);
    const progress = store.recordSuccess(recipe, mixture);
    const afterChapter = getUnlockedChapter(store.state.stars);
    const newRewards = store.state.unlockedRewards.filter(id => !beforeRewards.has(id));
    const rewards = [];
    if (progress.earnedStars) rewards.push(`⭐ +${progress.earnedStars}`);
    if (progress.earnedCoins) rewards.push(`🪙 +${progress.earnedCoins}`);
    if (!progress.firstTime) rewards.push('📖 Recipe practised');
    if (afterChapter > beforeChapter) rewards.push(`🔓 ${chapterName(afterChapter)}`);
    if (newRewards.length) rewards.push(`🎁 ${newRewards.length} lab reward${newRewards.length === 1 ? '' : 's'}`);

    lastResultWasSuccess = true;
    audio.success();
    ui.sparkle(18);
    ui.showResult({
      success: true,
      icon: recipe.icon,
      title: progress.firstTime ? `${recipe.name} discovered!` : `${recipe.name} brewed again!`,
      text: progress.firstTime ? `${recipe.description} It has been recorded in your Potion Book.` : 'Perfect process. Repeating an experiment carefully is good science too.',
      learning: recipe.learning,
      rewards
    });
    return;
  }

  const issues = recipe ? result.issues : [];
  const failure = chooseFailure(issues, store.state.stats.failures);
  const explanation = issues.length ? explainIssues(issues) : 'No known potion matched this experiment yet. Try changing one quantity, temperature or number of stirs.';
  store.recordFailure({ title: failure.title, effect: failure.id });
  lastResultWasSuccess = false;
  audio.fail();
  ui.animateFailure(failure.icon);
  ui.showResult({
    success: false,
    icon: failure.icon,
    title: failure.title,
    text: `${failure.text} ${explanation}`,
    learning: issues.length ? explanation : failure.learning,
    rewards: ['🔬 Experiment recorded']
  });
}

function exportSave() {
  const blob = new Blob([store.exportSave()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `potion-lab-save-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  ui.toast('Save file exported.');
}

async function importSaveFile(event) {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  try {
    store.importSave(await file.text());
    selectedIngredientId = store.state.unlockedIngredients[0] || 'moonBerry';
    measureIndex = defaultMeasureIndex(selectedIngredientId);
    activeRecipe = getNextRecipe(store.state);
    requestCursor = Math.max(0, getAvailableRecipes(store.state).findIndex(r => r.id === activeRecipe.id));
    experimentMode = false;
    resetMixture();
    document.getElementById('panelDialog').close();
    ui.toast('Potion Lab progress imported.');
  } catch (error) {
    ui.toast(error.message || 'That save file could not be imported.');
  }
}

function resetProgress() {
  if (!window.confirm('Reset all Potion Lab progress on this browser? Export a save first if you want a backup.')) return;
  store.resetProgress();
  selectedIngredientId = store.state.unlockedIngredients[0] || 'moonBerry';
  measureIndex = defaultMeasureIndex(selectedIngredientId);
  activeRecipe = RECIPES[0];
  requestCursor = 0;
  experimentMode = false;
  hintIndex = 0;
  resetMixture();
  document.getElementById('panelDialog').close();
  ui.toast('Progress reset. Welcome back, apprentice!');
}

function importSave() { document.getElementById('importInput').click(); }

function defaultMeasureIndex(id) {
  const measures = INGREDIENTS[id]?.measures || [1];
  const preferred = INGREDIENTS[id]?.unit === 'ml' ? 10 : 1;
  const index = measures.indexOf(preferred);
  return index >= 0 ? index : 0;
}

function chapterName(id) {
  return ['Apprentice Workshop','Enchanted Forest','Frozen Laboratory','Dragon Mountain','Celestial Observatory'][id] || 'New chapter';
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Service worker registration failed:', error)));
}
