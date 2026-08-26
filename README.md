# Potion Lab

Potion Lab is a fully static browser-based educational game for children aged 6–12. It uses only HTML, CSS, vanilla JavaScript and browser-native APIs.

## Run it

For ordinary static hosting, upload the contents of this folder as-is. It works on services such as GitHub Pages, Cloudflare Pages, Netlify, Apache, Nginx and any simple static web server.

For local development, serve the folder over localhost. For example, if Python is available:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The service worker/PWA features require localhost or HTTPS. The game itself has no backend and no server-side dependencies.

## Gameplay systems

- Physical potion workflow: select ingredients, choose measures, add to the cauldron, heat/cool, stir and bottle.
- 5 chapters: Apprentice Workshop, Enchanted Forest, Frozen Laboratory, Dragon Mountain and Celestial Observatory.
- 15 customer-request recipes plus 5 secret Experiment Mode recipes.
- Skills progress through counting, addition/subtraction, ratios, fractions, multiplication/division, measurement, temperature, sequencing, material properties and deduction.
- Funny failed experiments explain what likely went wrong instead of using hard failure screens.
- Potion Book records discovered recipes, ingredients and recent experiments.
- Stars, coins, ingredients, equipment, decorations, cauldron designs and achievements.
- Local progress saving and JSON export/import.
- Keyboard, mouse and touch controls.
- Sound toggle, reduced-motion support, focus states and large controls.
- Installable offline PWA.

## Architecture

### `js/data.js`
All game content is data-driven:

- ingredients
- recipes
- chapters
- characters
- rewards
- achievements
- funny failures

Add most new game content here without changing the game engine.

### `js/simulation.js`
Pure potion simulation and validation logic:

- ingredient quantities
- temperature
- stirring
- step history
- sequence validation
- recipe matching
- mixture colour generation
- failure explanations

This module does not manipulate the DOM.

### `js/state.js`
Persistent game state:

- localStorage save/load
- progress
- chapter/ingredient/reward unlocks
- achievements
- experiment history
- settings
- save import/export validation

### `js/ui.js`
Presentation layer:

- workstation rendering
- ingredient shelf
- potion book
- progress/rewards
- settings
- result screens
- animations/toasts

### `js/main.js`
Game controller. Connects input events, simulation, state and UI.

### `js/audio.js`
Small offline sound effects generated with the Web Audio API. No audio files are required.

### `sw.js` and `manifest.webmanifest`
PWA installation and offline application-shell caching.

## Adding a recipe

Add an object to `RECIPES` in `js/data.js`.

A normal customer recipe uses `type: 'guided'` or `type: 'clue'`.
A discovery-only potion uses `type: 'secret'`; secret recipes do not appear in customer requests but can be matched in Experiment Mode.

Recipe requirements are expressed using:

```js
{
  ingredients: { moonBerry: 4, starFlower: 2 },
  targetTemp: 60,
  stirCount: 3
}
```

Optional sequence rules currently include:

```js
sequence: [
  'ingredients:voidPearl,dewWater,cometDust',
  'all-stirs-before-heating'
]
```

## Save data

Progress is stored under the localStorage key:

`potion-lab-save-v1`

The Settings panel can export the complete save as JSON and import it later.

## Validation performed

The packaged build was checked for:

- JavaScript syntax errors across every module and the service worker.
- Valid PWA manifest JSON.
- Successful HTTP loading of all application-shell assets.
- Correct simulation of all 20 recipes.
- Correct filtering of secret recipes from customer requests.
- Chapter progression after star thresholds.
- Save export/import round-trip behaviour.
