import { ACHIEVEMENTS, CHAPTERS, CHARACTERS, INGREDIENTS, RECIPES, REWARDS } from './data.js';
import { formatAmount, fractionString } from './simulation.js';
import { getUnlockedChapter } from './state.js';

export class GameUI {
  constructor(store) {
    this.store = store;
    this.els = Object.fromEntries([
      'app','chapterName','starCount','coinCount','customerPortrait','customerName','requestTitle','requestText','clueVisuals','hintBox',
      'ingredientShelf','ingredientCount','measureOutput','tempValue','tempGaugeFill','liquid','bottlePreview','flame','cauldron','cauldronStatus','mixList','stirCount',
      'toastRegion','panelDialog','dialogEyebrow','dialogTitle','dialogContent','resultDialog','resultArt','resultTitle','resultText','resultLearning','resultRewards',
      'saveIndicator','failureEffect','sparkles','labDecor'
    ].map(id => [id, document.getElementById(id)]));
    this.handlers = {};
  }

  setHandlers(handlers) { this.handlers = handlers; }

  render(state, mixture, activeRecipe, experimentMode, selectedIngredientId, measureValue) {
    const chapter = CHAPTERS[getUnlockedChapter(state.stars)];
    this.els.chapterName.textContent = chapter.name;
    this.els.starCount.textContent = state.stars;
    this.els.coinCount.textContent = state.coins;
    this.els.app.dataset.cauldron = state.settings.cauldron || 'classic';
    document.body.classList.toggle('reduce-motion', Boolean(state.settings.reducedMotion));
    const decor = [];
    if (state.unlockedRewards.includes('leafDecor')) decor.push('🌱');
    if (state.unlockedRewards.includes('masterBanner')) decor.push('🏆');
    this.els.labDecor.textContent = decor.join(' ');

    this.renderRequest(activeRecipe, experimentMode);
    this.renderIngredientShelf(state, selectedIngredientId);
    this.renderMeasure(selectedIngredientId, measureValue);
    this.renderMixture(mixture);
  }

  renderRequest(recipe, experimentMode) {
    this.els.hintBox.hidden = true;
    if (experimentMode) {
      this.els.customerPortrait.textContent = '🔬';
      this.els.customerName.textContent = 'Free Experiment';
      this.els.requestTitle.textContent = 'Discover something new';
      this.els.requestText.textContent = 'Try ingredients, temperatures and stirring. If your experiment matches a hidden potion, it will be added to your Potion Book.';
      this.els.clueVisuals.innerHTML = '<span class="clue-chip">🧪 Try</span><span class="clue-chip">👀 Observe</span><span class="clue-chip">📖 Discover</span>';
      return;
    }
    const character = CHARACTERS[recipe.customer];
    this.els.customerPortrait.textContent = character.icon;
    this.els.customerName.textContent = character.name;
    this.els.requestTitle.textContent = recipe.requestTitle;
    this.els.requestText.textContent = recipe.request;
    if (recipe.type === 'guided') {
      this.els.clueVisuals.innerHTML = [
        ...Object.entries(recipe.ingredients).map(([id, amount]) => `<span class="clue-chip">${INGREDIENTS[id].icon} ${escapeHtml(formatAmount(amount, INGREDIENTS[id]))}</span>`),
        `<span class="clue-chip">🌡️ ${recipe.targetTemp}°C</span>`,
        `<span class="clue-chip">🥄 ×${recipe.stirCount}</span>`
      ].join('');
    } else {
      this.els.clueVisuals.innerHTML = '<span class="clue-chip">🧩 Clue recipe</span><span class="clue-chip">💡 Hints available</span>';
    }
  }

  showHint(recipe, index) {
    if (!recipe) return;
    const hint = recipe.hints[Math.min(index, recipe.hints.length - 1)];
    this.els.hintBox.textContent = `💡 ${hint}`;
    this.els.hintBox.hidden = false;
  }

  renderIngredientShelf(state, selectedId) {
    const unlocked = new Set(state.unlockedIngredients);
    const chapter = getUnlockedChapter(state.stars);
    const visible = Object.values(INGREDIENTS).filter(i => i.chapter <= Math.min(chapter + 1, CHAPTERS.length - 1));
    this.els.ingredientCount.textContent = `${state.unlockedIngredients.length}/${Object.keys(INGREDIENTS).length} found`;
    this.els.ingredientShelf.innerHTML = '';
    for (const ingredient of visible) {
      const isUnlocked = unlocked.has(ingredient.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `ingredient${selectedId === ingredient.id ? ' selected' : ''}${isUnlocked ? '' : ' locked'}`;
      button.dataset.ingredient = ingredient.id;
      button.disabled = !isUnlocked;
      button.setAttribute('aria-pressed', selectedId === ingredient.id ? 'true' : 'false');
      button.setAttribute('aria-label', isUnlocked ? `${ingredient.name}, ${ingredient.state}, ${ingredient.property}` : 'Locked ingredient');
      button.innerHTML = isUnlocked
        ? `<span class="ingredient-icon" aria-hidden="true">${ingredient.icon}</span><span class="ingredient-name">${escapeHtml(ingredient.name)}</span><span class="ingredient-property">${escapeHtml(ingredient.property)}</span>`
        : `<span class="ingredient-icon" aria-hidden="true">🔒</span><span class="ingredient-name">Mystery jar</span><span class="ingredient-property">Unlock later</span>`;
      if (isUnlocked) button.addEventListener('click', () => this.handlers.selectIngredient?.(ingredient.id));
      this.els.ingredientShelf.appendChild(button);
    }
  }

  renderMeasure(selectedId, value) {
    if (!selectedId) {
      this.els.measureOutput.textContent = 'Choose ingredient';
      return;
    }
    const ingredient = INGREDIENTS[selectedId];
    this.els.measureOutput.textContent = formatAmount(value, ingredient);
  }

  renderMixture(mixture) {
    this.els.tempValue.textContent = mixture.temperature;
    this.els.tempGaugeFill.style.width = `${Math.max(2, mixture.temperature)}%`;
    this.els.stirCount.textContent = mixture.stirCount;
    this.els.cauldron.setAttribute('aria-label', `Stir potion in cauldron. Stirred ${mixture.stirCount} time${mixture.stirCount === 1 ? '' : 's'}.`);
    this.els.liquid.style.background = mixture.colour;
    this.els.liquid.style.boxShadow = `inset 0 7px 12px rgba(255,255,255,.25), 0 0 18px ${mixture.colour}88`;
    this.els.bottlePreview.querySelector('span').style.background = mixture.colour;
    this.els.flame.classList.toggle('hot', mixture.temperature >= 40);

    const entries = Object.entries(mixture.ingredients);
    this.els.mixList.innerHTML = '';
    if (!entries.length) {
      this.els.mixList.innerHTML = '<span class="empty-note">Add an ingredient to begin.</span>';
      this.els.cauldronStatus.textContent = 'The cauldron is empty.';
    } else {
      for (const [id, amount] of entries) {
        const ingredient = INGREDIENTS[id];
        const chip = document.createElement('span');
        chip.className = 'mix-chip';
        chip.textContent = `${ingredient.icon} ${formatAmount(amount, ingredient)}`;
        this.els.mixList.appendChild(chip);
      }
      this.els.cauldronStatus.textContent = `${entries.length} ingredient${entries.length === 1 ? '' : 's'} · ${mixture.temperature}°C · stirred ${mixture.stirCount}×`;
    }
  }

  sparkle(count = 7) {
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'sparkle';
      span.textContent = ['✨','✦','⋆'][i % 3];
      span.style.left = `${25 + Math.random() * 50}%`;
      span.style.top = `${25 + Math.random() * 38}%`;
      span.style.animationDelay = `${Math.random() * .2}s`;
      this.els.sparkles.appendChild(span);
      setTimeout(() => span.remove(), 1500);
    }
  }

  animateFailure(icon) {
    this.els.failureEffect.textContent = icon;
    this.els.failureEffect.classList.remove('show');
    void this.els.failureEffect.offsetWidth;
    this.els.failureEffect.classList.add('show');
  }

  animateStir() {
    const cauldron = this.els.cauldron;
    if (cauldron.classList.contains('stirring')) return false;

    const spoon = cauldron.querySelector('.stirring-spoon');
    cauldron.classList.add('stirring');
    cauldron.setAttribute('aria-busy', 'true');

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cauldron.classList.remove('stirring');
      cauldron.removeAttribute('aria-busy');
    };
    spoon.addEventListener('animationend', finish, { once: true });
    setTimeout(finish, 1100);
    return true;
  }

  toast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    this.els.toastRegion.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  showResult({ success, title, text, learning, icon, rewards = [] }) {
    this.els.resultArt.textContent = icon;
    this.els.resultTitle.textContent = title;
    this.els.resultText.textContent = text;
    this.els.resultLearning.textContent = learning;
    this.els.resultRewards.innerHTML = rewards.map(r => `<span class="reward-pill">${escapeHtml(r)}</span>`).join('');
    document.getElementById('resultRetryBtn').hidden = success;
    document.getElementById('resultContinueBtn').textContent = success ? 'Next request' : 'Keep experimenting';
    this.els.resultDialog.showModal();
  }

  closeResult() { if (this.els.resultDialog.open) this.els.resultDialog.close(); }

  openPanel(name) {
    const state = this.store.state;
    const renderers = { book: () => this.renderBook(state), progress: () => this.renderProgress(state), settings: () => this.renderSettings(state) };
    if (!renderers[name]) return;
    renderers[name]();
    this.els.panelDialog.showModal();
  }

  renderBook(state, initialTab = 'potions') {
    this.els.dialogEyebrow.textContent = 'Discovery journal';
    this.els.dialogTitle.textContent = 'Potion Book';
    const tabs = `<div class="tab-row">
      <button type="button" data-book-tab="potions" class="${initialTab==='potions'?'active':''}">🧪 Potions</button>
      <button type="button" data-book-tab="ingredients" class="${initialTab==='ingredients'?'active':''}">🌿 Ingredients</button>
      <button type="button" data-book-tab="experiments" class="${initialTab==='experiments'?'active':''}">🔬 Experiments</button>
    </div><div id="bookTabContent"></div>`;
    this.els.dialogContent.innerHTML = tabs;
    this.renderBookTab(initialTab, state);
    this.els.dialogContent.querySelectorAll('[data-book-tab]').forEach(btn => btn.addEventListener('click', () => this.renderBook(state, btn.dataset.bookTab)));
  }

  renderBookTab(tab, state) {
    const host = this.els.dialogContent.querySelector('#bookTabContent');
    if (!host) return;
    if (tab === 'potions') {
      host.innerHTML = `<div class="book-grid">${RECIPES.map(recipe => {
        const found = state.discoveredRecipes.includes(recipe.id);
        return found ? `<article class="recipe-card" style="--recipe-a:${recipe.colours[0]};--recipe-b:${recipe.colours[1]}">
          <div class="recipe-art">${recipe.icon}</div><h3>${escapeHtml(recipe.name)}</h3><p>${escapeHtml(recipe.description)}</p>
          <div class="recipe-facts"><span>🌡️ ${recipe.targetTemp}°C</span><span>🥄 ×${recipe.stirCount}</span><span>✓ ${state.completedRecipes[recipe.id] || 0}</span></div>
        </article>` : `<article class="recipe-card locked"><div><div class="silhouette">🧪</div><b>${recipe.type==='secret'?'Secret potion':'Unknown potion'}</b><p>${recipe.type==='secret' && recipe.chapter <= getUnlockedChapter(state.stars) ? `Clue: ${escapeHtml(recipe.discoveryHint)}` : CHAPTERS[recipe.chapter].name}</p></div></article>`;
      }).join('')}</div>`;
    } else if (tab === 'ingredients') {
      host.innerHTML = `<div class="ingredient-book-grid">${Object.values(INGREDIENTS).map(i => {
        const found = state.unlockedIngredients.includes(i.id);
        return `<article class="ingredient-book-card"><div class="big">${found?i.icon:'❔'}</div><div><h4>${found?escapeHtml(i.name):'Unknown ingredient'}</h4><p>${found?`${escapeHtml(i.state)} · ${escapeHtml(i.property)}. ${escapeHtml(i.description)}`:'Keep progressing to discover this ingredient.'}</p></div></article>`;
      }).join('')}</div>`;
    } else {
      const log = state.experimentLog;
      host.innerHTML = log.length ? `<div class="chapter-list">${log.map(item => `<article class="chapter-card"><div class="chapter-icon">${item.success?'✅':'🫧'}</div><div><h3>${escapeHtml(item.success ? item.name : item.title || 'Funny experiment')}</h3><p>${new Date(item.date).toLocaleString()}${item.success ? ` · ${item.temperature}°C · ${item.stirs} stirs` : ''}</p></div><span class="badge">${item.success?'Success':'Learned'}</span></article>`).join('')}</div>` : '<p>No bottled experiments yet. The book is ready when you are.</p>';
    }
  }

  renderProgress(state) {
    this.els.dialogEyebrow.textContent = 'Stars, rewards & badges';
    this.els.dialogTitle.textContent = 'Progress';
    const unlockedChapter = getUnlockedChapter(state.stars);
    this.els.dialogContent.innerHTML = `
      <div class="chapter-list">${CHAPTERS.map(ch => `<article class="chapter-card ${ch.id<=unlockedChapter?'':'locked'}"><div class="chapter-icon">${ch.id<=unlockedChapter?ch.icon:'🔒'}</div><div><h3>${escapeHtml(ch.name)}</h3><p>${escapeHtml(ch.mechanic)} · ${escapeHtml(ch.description)}</p></div><span class="badge">${ch.id<=unlockedChapter?'Unlocked':`${ch.stars} ⭐`}</span></article>`).join('')}</div>
      <h3>Equipment</h3><div class="reward-grid">${state.equipment.map(item => `<article class="reward-card"><div class="reward-icon">🧰</div><b>${escapeHtml(item)}</b><small>Unlocked laboratory equipment.</small></article>`).join('')}</div>
      <h3>Lab rewards</h3><div class="reward-grid">${REWARDS.map(r => `<article class="reward-card ${state.unlockedRewards.includes(r.id)?'':'locked'}"><div class="reward-icon">${state.unlockedRewards.includes(r.id)?r.icon:'🔒'}</div><b>${escapeHtml(r.name)}</b><small>${state.unlockedRewards.includes(r.id)?escapeHtml(r.description):`Unlock at ${r.unlockStars} stars`}</small>${r.type==='cauldron'&&state.unlockedRewards.includes(r.id)?`<button class="btn btn-soft full" type="button" data-cauldron-choice="${r.value}">${state.settings.cauldron===r.value?'Using this':'Use design'}</button>`:''}</article>`).join('')}<article class="reward-card"><div class="reward-icon">⚗️</div><b>Classic Cauldron</b><small>Your trusty starter cauldron.</small><button class="btn btn-soft full" type="button" data-cauldron-choice="classic">${state.settings.cauldron==='classic'?'Using this':'Use design'}</button></article></div>
      <h3>Badges</h3><div class="reward-grid">${ACHIEVEMENTS.map(a => `<article class="reward-card ${state.achievements.includes(a.id)?'':'locked'}"><div class="reward-icon">${state.achievements.includes(a.id)?a.icon:'🔒'}</div><b>${escapeHtml(a.name)}</b><small>${escapeHtml(a.description)}</small></article>`).join('')}</div>`;
    this.els.dialogContent.querySelectorAll('[data-cauldron-choice]').forEach(btn => btn.addEventListener('click', () => {
      this.handlers.setCauldron?.(btn.dataset.cauldronChoice);
      this.renderProgress(this.store.state);
    }));
  }

  renderSettings(state) {
    this.els.dialogEyebrow.textContent = 'Accessibility & saves';
    this.els.dialogTitle.textContent = 'Settings';
    this.els.dialogContent.innerHTML = `<div class="settings-grid">
      <div class="setting-row"><div><h3>Sound effects</h3><p>Simple generated lab sounds. No audio files or internet needed.</p></div><button type="button" class="switch ${state.settings.sound?'on':''}" data-setting="sound" role="switch" aria-checked="${state.settings.sound}"><span class="sr-only">Toggle sound</span></button></div>
      <div class="setting-row"><div><h3>Reduce motion</h3><p>Stops most bubbles, sparkles and movement.</p></div><button type="button" class="switch ${state.settings.reducedMotion?'on':''}" data-setting="reducedMotion" role="switch" aria-checked="${state.settings.reducedMotion}"><span class="sr-only">Toggle reduced motion</span></button></div>
      <div class="setting-row"><div><h3>Local save</h3><p>Progress stays in this browser. Export a backup before clearing browser data.</p><div class="save-tools"><button id="exportSaveBtn" class="btn btn-primary" type="button">⬇️ Export save</button><button id="importSaveBtn" class="btn btn-soft" type="button">⬆️ Import save</button></div></div><span class="badge">Offline</span></div>
      <div class="setting-row"><div><h3>Reset progress</h3><p>Start Potion Lab again from the Apprentice Workshop.</p></div><button id="resetProgressBtn" class="btn btn-soft" type="button">Reset</button></div>
    </div>`;
    this.els.dialogContent.querySelectorAll('[data-setting]').forEach(btn => btn.addEventListener('click', () => {
      const key = btn.dataset.setting;
      this.handlers.toggleSetting?.(key, !this.store.state.settings[key]);
      this.renderSettings(this.store.state);
    }));
    this.els.dialogContent.querySelector('#exportSaveBtn')?.addEventListener('click', () => this.handlers.exportSave?.());
    this.els.dialogContent.querySelector('#importSaveBtn')?.addEventListener('click', () => this.handlers.importSave?.());
    this.els.dialogContent.querySelector('#resetProgressBtn')?.addEventListener('click', () => this.handlers.resetProgress?.());
  }

  markSaved() {
    this.els.saveIndicator.textContent = 'Saved locally ✓';
    clearTimeout(this.savedTimer);
    this.savedTimer = setTimeout(() => { this.els.saveIndicator.textContent = 'Saved locally'; }, 1600);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
}
