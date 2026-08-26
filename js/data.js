export const INGREDIENTS = {
  moonBerry: {
    id: 'moonBerry', name: 'Moon Berries', icon: '🫐', colour: '#7057db', state: 'solid', unit: 'scoop', measures: [0.5, 1, 1.5, 2, 3, 4, 6],
    property: 'glows in dim light', magic: 'moon', chapter: 0, description: 'Soft berries that shimmer when the room gets dark.'
  },
  starFlower: {
    id: 'starFlower', name: 'Star Flowers', icon: '🌼', colour: '#ffd85c', state: 'solid', unit: 'flower', measures: [0.5, 1, 1.5, 2, 3, 4, 6],
    property: 'adds sparkle', magic: 'light', chapter: 0, description: 'Sunny little flowers with five twinkly petals.'
  },
  sunDrop: {
    id: 'sunDrop', name: 'Sun Drops', icon: '💧', colour: '#ffad33', state: 'liquid', unit: 'ml', measures: [5, 10, 20, 30, 40, 60],
    property: 'warms mixtures', magic: 'sun', chapter: 0, description: 'A warm golden liquid collected just after sunrise.'
  },
  sugarCrystal: {
    id: 'sugarCrystal', name: 'Sugar Crystals', icon: '💎', colour: '#f5b8f0', state: 'solid', unit: 'crystal', measures: [1, 2, 3, 4, 6, 8],
    property: 'makes bubbles', magic: 'fizz', chapter: 0, description: 'Crunchy pink crystals that fizz when stirred.'
  },
  glowMoss: {
    id: 'glowMoss', name: 'Glow Moss', icon: '🌿', colour: '#58c96f', state: 'solid', unit: 'scoop', measures: [0.5, 1, 1.5, 2, 3, 4, 6],
    property: 'stores light', magic: 'forest', chapter: 1, description: 'Springy forest moss that keeps a gentle green glow.'
  },
  dewWater: {
    id: 'dewWater', name: 'Fairy Dew', icon: '💦', colour: '#7ddcff', state: 'liquid', unit: 'ml', measures: [5, 10, 20, 30, 40, 60],
    property: 'cools gently', magic: 'water', chapter: 1, description: 'Clear morning dew gathered from giant fern leaves.'
  },
  acornDust: {
    id: 'acornDust', name: 'Acorn Dust', icon: '🌰', colour: '#af744d', state: 'powder', unit: 'pinch', measures: [0.5, 1, 1.5, 2, 3, 4],
    property: 'thickens liquids', magic: 'earth', chapter: 1, description: 'Fine brown powder that makes runny potions thicker.'
  },
  frostMint: {
    id: 'frostMint', name: 'Frost Mint', icon: '🍃', colour: '#72e1cf', state: 'solid', unit: 'leaf', measures: [0.5, 1, 1.5, 2, 3, 4, 6],
    property: 'absorbs heat', magic: 'ice', chapter: 2, description: 'Mint leaves so chilly they make your fingers tingle.'
  },
  snowCrystal: {
    id: 'snowCrystal', name: 'Snow Crystals', icon: '❄️', colour: '#d9f5ff', state: 'solid', unit: 'crystal', measures: [1, 2, 3, 4, 6, 8],
    property: 'freezes water', magic: 'ice', chapter: 2, description: 'Tiny never-melting snowflakes kept in a silver jar.'
  },
  emberNectar: {
    id: 'emberNectar', name: 'Ember Nectar', icon: '🧡', colour: '#ff7043', state: 'liquid', unit: 'ml', measures: [5, 10, 20, 30, 40, 60],
    property: 'holds heat', magic: 'fire', chapter: 3, description: 'Orange nectar from flowers that grow beside lava.'
  },
  dragonScale: {
    id: 'dragonScale', name: 'Dragon Scales', icon: '🐲', colour: '#d64b59', state: 'solid', unit: 'scale', measures: [0.5, 1, 1.5, 2, 3, 4, 6],
    property: 'makes mixtures tough', magic: 'dragon', chapter: 3, description: 'Shed scales donated by friendly dragons. No dragons were tickled.'
  },
  ironRoot: {
    id: 'ironRoot', name: 'Iron Root', icon: '🪵', colour: '#6f6a72', state: 'solid', unit: 'piece', measures: [1, 2, 3, 4, 6, 8],
    property: 'hardens when heated', magic: 'strength', chapter: 3, description: 'A heavy mountain root that feels almost like metal.'
  },
  cometDust: {
    id: 'cometDust', name: 'Comet Dust', icon: '☄️', colour: '#b58cff', state: 'powder', unit: 'pinch', measures: [0.5, 1, 1.5, 2, 3, 4],
    property: 'moves in circles', magic: 'space', chapter: 4, description: 'Purple dust that refuses to stay still for very long.'
  },
  voidPearl: {
    id: 'voidPearl', name: 'Void Pearls', icon: '⚫', colour: '#383051', state: 'solid', unit: 'pearl', measures: [1, 2, 3, 4, 6],
    property: 'absorbs colour', magic: 'space', chapter: 4, description: 'Dark little pearls that seem to contain a tiny night sky.'
  }
};

export const CHAPTERS = [
  { id: 0, name: 'Apprentice Workshop', icon: '🏠', stars: 0, mechanic: 'Counting, measuring and simple sequences', description: 'Learn the lab controls and make your first colourful mixtures.', unlocks: ['Basic Measuring Scoop'] },
  { id: 1, name: 'Enchanted Forest', icon: '🌲', stars: 6, mechanic: 'Addition, subtraction, ratios and materials', description: 'Forest ingredients introduce thicker mixtures and clue solving.', unlocks: ['Half Scoop Measure', 'Leafy Shelf Decoration'] },
  { id: 2, name: 'Frozen Laboratory', icon: '🧊', stars: 15, mechanic: 'Fractions, division and cooling', description: 'Control low temperatures and split quantities into equal parts.', unlocks: ['Precision Thermometer', 'Ice Cauldron'] },
  { id: 3, name: 'Dragon Mountain', icon: '🌋', stars: 24, mechanic: 'Multiplication, sequencing and heat', description: 'Hotter recipes need careful order and stronger ingredients.', unlocks: ['Heatproof Tongs', 'Dragon Cauldron'] },
  { id: 4, name: 'Celestial Observatory', icon: '🔭', stars: 33, mechanic: 'Ratios, multi-step logic and deduction', description: 'Combine everything you have learned to solve starry mysteries.', unlocks: ['Star Measure', 'Moon Cauldron'] }
];

export const CHARACTERS = {
  puddlewick: { name: 'Professor Puddlewick', icon: '🧙‍♀️', personality: 'Cheerful teacher who celebrates every experiment.' },
  pip: { name: 'Pip the Pixie', icon: '🧚', personality: 'Fast-talking pixie who always forgets something.' },
  grumble: { name: 'Grumblebeard', icon: '🧌', personality: 'A kind troll who pretends not to like sparkles.' },
  snowball: { name: 'Snowball', icon: '⛄', personality: 'A snow golem who worries about getting too warm.' },
  ember: { name: 'Ember', icon: '🐉', personality: 'Young dragon with a dramatic sneeze.' },
  nova: { name: 'Nova the Stargazer', icon: '🧑‍🚀', personality: 'Curious astronomer who speaks in cosmic clues.' }
};

export const RECIPES = [
  {
    id: 'giggleFizz', chapter: 0, name: 'Giggle Fizz', icon: '😄', colours: ['#b89bff','#ffb7df'], difficulty: 1, type: 'guided', customer: 'puddlewick',
    description: 'A fizzy lavender potion that makes even serious socks seem funny.',
    requestTitle: 'A potion for a gloomy teapot',
    request: 'My teapot has forgotten how to giggle! Add 2 Moon Berry scoops and 2 Sugar Crystals. Warm it to 40°C, then stir 2 times.',
    hints: ['Count two of each ingredient.', '40°C is two Heat presses from 20°C.', 'Use the same number of berries and crystals. That is an equal ratio.'],
    learning: 'You matched equal quantities: 2 and 2. Equal amounts make a 1:1 ratio.',
    ingredients: { moonBerry: 2, sugarCrystal: 2 }, targetTemp: 40, stirCount: 2,
    reward: { stars: 3, coins: 12 }
  },
  {
    id: 'sunnySocks', chapter: 0, name: 'Sunny Socks', icon: '🧦', colours: ['#ffd56b','#ff9a58'], difficulty: 1, type: 'guided', customer: 'pip',
    description: 'Warm golden potion for socks that insist on feeling chilly.',
    requestTitle: 'Pip has freezing feet',
    request: 'My flying boots are warm but my socks are not! Pour 20 ml of Sun Drops and add 1 Star Flower. Heat to 30°C and stir once.',
    hints: ['Select Sun Drops and set the measure to 20 ml.', 'You only need one flower and one stir.', '30°C is 10 degrees warmer than the lab starts.'],
    learning: 'Temperature tells us how hot or cold something is. You increased the mixture by 10°C.',
    ingredients: { sunDrop: 20, starFlower: 1 }, targetTemp: 30, stirCount: 1,
    reward: { stars: 3, coins: 12 }
  },
  {
    id: 'purpleCloud', chapter: 0, name: 'Purple Cloud', icon: '☁️', colours: ['#8f75ef','#c6b4ff'], difficulty: 2, type: 'clue', customer: 'grumble',
    description: 'A soft cloud in a bottle. It drifts around your head when it rains.',
    requestTitle: 'Grumblebeard wants a pocket cloud',
    request: 'I found this note: “One berry, one flower. Keep it room-temperature. Stir twice.” Hmph. Clouds are NOT cute.',
    hints: ['Room temperature in this lab is 20°C.', 'The note asks for one of each ingredient.', 'Do not heat or cool this one.'],
    learning: 'Following a sequence carefully matters: ingredients, temperature and stirring all describe the process.',
    ingredients: { moonBerry: 1, starFlower: 1 }, targetTemp: 20, stirCount: 2,
    reward: { stars: 3, coins: 15 }
  },

  {
    id: 'forestLantern', chapter: 1, name: 'Forest Lantern', icon: '🏮', colours: ['#68df7d','#dff46a'], difficulty: 2, type: 'guided', customer: 'pip',
    description: 'A green glowing potion used to light tiny woodland paths.',
    requestTitle: 'The pixie path has gone dark',
    request: 'We need 4 scoops of Glow Moss and half as many Moon Berries. Heat the mixture to 50°C and stir 3 times.',
    hints: ['Half of 4 is 2, so use 2 Moon Berry scoops.', 'You need 4 + 2 = 6 scoops altogether.', 'From 20°C to 50°C needs three Heat presses.'],
    learning: 'Half of 4 is 2. The quantities 4 and 2 also make a 2:1 ratio.',
    ingredients: { glowMoss: 4, moonBerry: 2 }, targetTemp: 50, stirCount: 3,
    reward: { stars: 3, coins: 16 }
  },
  {
    id: 'fernFloat', chapter: 1, name: 'Fern Float', icon: '🪽', colours: ['#7fe4c1','#87d7f6'], difficulty: 2, type: 'guided', customer: 'puddlewick',
    description: 'A cool green-blue potion that makes fallen leaves hover for a moment.',
    requestTitle: 'Floating leaves for science',
    request: 'Measure 30 ml of Fairy Dew. Add 3 Glow Moss scoops, then remove 10 degrees of heat by cooling to 10°C. Stir 4 times.',
    hints: ['The cauldron starts at 20°C. Cooling once makes 10°C.', 'Use 30 ml of the liquid ingredient.', 'Three moss scoops plus 30 ml of dew are different kinds of measurement.'],
    learning: 'Liquids can be measured by volume in millilitres (ml), while solid ingredients can be counted or scooped.',
    ingredients: { dewWater: 30, glowMoss: 3 }, targetTemp: 10, stirCount: 4,
    reward: { stars: 3, coins: 16 }
  },
  {
    id: 'jellyBoots', chapter: 1, name: 'Jelly Boots', icon: '🥾', colours: ['#b976e8','#74dc91'], difficulty: 3, type: 'clue', customer: 'grumble',
    description: 'Turns puddles bouncy for exactly seven seconds.',
    requestTitle: 'A suspiciously bouncy problem',
    request: 'My note is smudged. I can read: “3 scoops in total. Twice as much Moon Berry as Acorn Dust. 40°C. Stir 3.” Can you work out the amounts?',
    hints: ['Split 3 scoops into three equal half? Try a 2:1 ratio.', '2 scoops of Moon Berry plus 1 scoop of Acorn Dust makes 3 scoops total.', 'Acorn Dust thickens liquids — too much can make jelly.'],
    learning: 'A 2:1 ratio can be 2 scoops and 1 scoop. Together they total 3.',
    ingredients: { moonBerry: 2, acornDust: 1 }, targetTemp: 40, stirCount: 3,
    reward: { stars: 3, coins: 18 }
  },

  {
    id: 'snowstep', chapter: 2, name: 'Snowstep', icon: '👣', colours: ['#bdf6ff','#78dfd5'], difficulty: 3, type: 'guided', customer: 'snowball',
    description: 'Leaves tiny snowflake footprints behind you.',
    requestTitle: 'Snowball needs colder footsteps',
    request: 'Please use 6 Snow Crystals and half as many Frost Mint leaves. Cool everything to 0°C, then stir 3 times.',
    hints: ['Half of 6 is 3.', '20°C down to 0°C takes two Cool presses.', 'Use 6 crystals and 3 leaves.'],
    learning: 'Dividing 6 by 2 gives 3. “Half as many” means divide the first amount by two.',
    ingredients: { snowCrystal: 6, frostMint: 3 }, targetTemp: 0, stirCount: 3,
    reward: { stars: 3, coins: 20 }
  },
  {
    id: 'cosyComet', chapter: 2, name: 'Cosy Comet', icon: '🧣', colours: ['#65c9f2','#ffaf61'], difficulty: 3, type: 'guided', customer: 'puddlewick',
    description: 'A warm-and-cool experiment that makes scarves sparkle.',
    requestTitle: 'Can cold and warm ingredients cooperate?',
    request: 'Mix 20 ml Fairy Dew with 2 Frost Mint leaves. Stir twice while it is cool, THEN heat the mixture to 40°C. Bottle it without stirring again.',
    hints: ['The order matters for this potion.', 'Stir exactly twice before your final heating step.', 'If you heat first, the mint behaves differently.'],
    learning: 'Scientific procedures often depend on sequence. Doing the right steps in the wrong order can change the result.',
    ingredients: { dewWater: 20, frostMint: 2 }, targetTemp: 40, stirCount: 2,
    sequence: ['all-stirs-before-heating'], reward: { stars: 3, coins: 20 }
  },
  {
    id: 'halfMoonIce', chapter: 2, name: 'Half-Moon Ice', icon: '🌙', colours: ['#a7c8ff','#d5faff'], difficulty: 4, type: 'clue', customer: 'snowball',
    description: 'Makes ice cubes freeze into neat crescent moons.',
    requestTitle: 'A fractional frost puzzle',
    request: 'The frost chart says: 1½ Frost Mint leaves + ½ scoop Moon Berry. Cool to 10°C. Stir 4 times. Fractions make my snowy head spin!',
    hints: ['1½ means one whole plus one half.', 'Use the 1.5 measure for Frost Mint and 0.5 for Moon Berry.', 'One Cool press takes 20°C down to 10°C.'],
    learning: 'A half is ½ or 0.5. One and a half is 1½ or 1.5.',
    ingredients: { frostMint: 1.5, moonBerry: 0.5 }, targetTemp: 10, stirCount: 4,
    reward: { stars: 3, coins: 22 }
  },

  {
    id: 'dragonSneeze', chapter: 3, name: 'Dragon Sneeze Shield', icon: '🛡️', colours: ['#ff744e','#d04c4c'], difficulty: 4, type: 'guided', customer: 'ember',
    description: 'A fiery orange shield against accidental dragon sneezes.',
    requestTitle: 'ACHOO! Ember needs a sneeze shield',
    request: 'Pour 30 ml Ember Nectar and add 3 Dragon Scales. Heat it to 80°C and stir 4 times. Hot, but not hotter!',
    hints: ['From 20°C to 80°C is an increase of 60 degrees.', 'Six Heat presses add 60°C.', '30 ml is three groups of 10 ml.'],
    learning: 'Repeated addition connects to multiplication: six jumps of 10°C make a 60°C increase.',
    ingredients: { emberNectar: 30, dragonScale: 3 }, targetTemp: 80, stirCount: 4,
    reward: { stars: 3, coins: 24 }
  },
  {
    id: 'stoneSkin', chapter: 3, name: 'Stone-Skin Polish', icon: '🪨', colours: ['#8f8181','#d28058'], difficulty: 4, type: 'guided', customer: 'grumble',
    description: 'Temporarily makes garden statues shiny and very pleased with themselves.',
    requestTitle: 'The troll statues are looking dull',
    request: 'Use 4 Iron Root pieces and half as many Dragon Scales. Add 1 pinch of Acorn Dust. Heat to 70°C and stir twice.',
    hints: ['Half of 4 scales would be 2 — but the 4 belongs to Iron Root.', 'Use 4 root pieces, 2 scales and 1 pinch.', 'Three different solid materials can still have different properties.'],
    learning: 'Materials have properties. Iron Root hardens with heat, while Acorn Dust thickens the mixture.',
    ingredients: { ironRoot: 4, dragonScale: 2, acornDust: 1 }, targetTemp: 70, stirCount: 2,
    reward: { stars: 3, coins: 24 }
  },
  {
    id: 'phoenixPop', chapter: 3, name: 'Phoenix Pop', icon: '🔥', colours: ['#ffdf61','#ff5d4a'], difficulty: 5, type: 'clue', customer: 'ember',
    description: 'A bright potion that makes a harmless puff of flame shaped like a bird.',
    requestTitle: 'A multiplication mystery',
    request: 'Grandma Dragon wrote: “Use 4 times as many Sugar Crystals as Dragon Scales. Use 2 scales. Add 20 ml Ember Nectar. 60°C. Stir 5.”',
    hints: ['Four times 2 is 8.', 'You need 8 Sugar Crystals because 4 × 2 = 8.', 'The final temperature is 60°C, not 80°C.'],
    learning: 'Multiplication is repeated groups: four groups of 2 make 8.',
    ingredients: { sugarCrystal: 8, dragonScale: 2, emberNectar: 20 }, targetTemp: 60, stirCount: 5,
    reward: { stars: 3, coins: 26 }
  },

  {
    id: 'moonlightPotion', chapter: 4, name: 'Moonlight Potion', icon: '🌕', colours: ['#8576ff','#cbd0ff'], difficulty: 5, type: 'guided', customer: 'nova',
    description: 'A silver-blue potion that glows like moonlight in a dark observatory.',
    requestTitle: 'The telescope needs moonlight',
    request: 'Use twice as many Moon Berry scoops as Star Flowers. Use 2 Star Flowers. Heat the mixture to 60°C and stir 3 times.',
    hints: ['Twice 2 is 4, so use 4 Moon Berry scoops.', 'The ratio of berries to flowers is 4:2, which simplifies to 2:1.', 'Four Heat presses take 20°C to 60°C.'],
    learning: 'Ratios can be simplified. 4:2 and 2:1 describe the same relationship.',
    ingredients: { moonBerry: 4, starFlower: 2 }, targetTemp: 60, stirCount: 3,
    reward: { stars: 3, coins: 28 }
  },
  {
    id: 'orbitInk', chapter: 4, name: 'Orbit Ink', icon: '🪐', colours: ['#40385c','#927bf2'], difficulty: 5, type: 'guided', customer: 'nova',
    description: 'Dark ink that draws circles all by itself.',
    requestTitle: 'Nova needs self-drawing star maps',
    request: 'Add 2 Void Pearls first, then 20 ml Fairy Dew, then 1 pinch Comet Dust. Stir 5 times. Only after stirring, heat to 50°C.',
    hints: ['Ingredient order matters: pearls → dew → comet dust.', 'Stir 5 times before your final heating.', 'The final temperature should be exactly 50°C.'],
    learning: 'A controlled experiment records both quantities and order. Changing one variable can change the result.',
    ingredients: { voidPearl: 2, dewWater: 20, cometDust: 1 }, targetTemp: 50, stirCount: 5,
    sequence: ['ingredients:voidPearl,dewWater,cometDust', 'all-stirs-before-heating'], reward: { stars: 3, coins: 30 }
  },
  {
    id: 'starlightPrism', chapter: 4, name: 'Starlight Prism', icon: '🌈', colours: ['#7f6cff','#64e5d5'], difficulty: 6, type: 'clue', customer: 'puddlewick',
    description: 'Splits a beam of light into tiny rainbow stars.',
    requestTitle: 'The final observatory puzzle',
    request: 'A prism needs 6 solid pieces in total. Star Flowers must be twice the number of Void Pearls. Add 20 ml Sun Drops. Heat to 40°C and stir 6 times.',
    hints: ['Split 6 solid pieces into a 2:1 ratio.', '4 Star Flowers + 2 Void Pearls = 6 solid pieces.', 'The liquid 20 ml Sun Drops is extra; it is not part of the six solid pieces.'],
    learning: 'You combined a total, a ratio, a liquid measurement, temperature and sequencing in one multi-step problem.',
    ingredients: { starFlower: 4, voidPearl: 2, sunDrop: 20 }, targetTemp: 40, stirCount: 6,
    reward: { stars: 3, coins: 35 }
  },
  {
    id: 'bubbleComet', chapter: 0, name: 'Bubble Comet', icon: '🫧', colours: ['#ffbd62','#f8a8e8'], difficulty: 2, type: 'secret', customer: 'puddlewick',
    description: 'A trail of fizzy bubbles that zooms around the bottle like a comet.',
    discoveryHint: 'Try combining something warm and golden with something that loves to make bubbles. Keep it at room temperature.',
    requestTitle: '', request: '', hints: [],
    learning: 'Discovery works best when you use ingredient properties to make a prediction, test it, then change one thing at a time.',
    ingredients: { sunDrop: 10, sugarCrystal: 3 }, targetTemp: 20, stirCount: 3,
    reward: { stars: 0, coins: 18 }
  },
  {
    id: 'mossMarble', chapter: 1, name: 'Moss Marble', icon: '🟢', colours: ['#63c976','#a47b5c'], difficulty: 3, type: 'secret', customer: 'pip',
    description: 'A potion that rolls itself into a soft green ball for a few seconds.',
    discoveryHint: 'What might happen if a glowing forest ingredient meets a powder that thickens mixtures?',
    requestTitle: '', request: '', hints: [],
    learning: 'Material properties can help you predict outcomes. Thickening a mixture can change how it flows.',
    ingredients: { glowMoss: 1, acornDust: 0.5 }, targetTemp: 30, stirCount: 2,
    reward: { stars: 0, coins: 20 }
  },
  {
    id: 'frostFizz', chapter: 2, name: 'Frost Fizz', icon: '🥤', colours: ['#d8f7ff','#f3b9f0'], difficulty: 4, type: 'secret', customer: 'snowball',
    description: 'An icy fizz that makes tiny snow bubbles instead of ordinary ones.',
    discoveryHint: 'Pair an ingredient that freezes things with one that makes bubbles. The colder the better.',
    requestTitle: '', request: '', hints: [],
    learning: 'Combining properties can produce a new effect: freezing plus fizzing creates an icy bubble mixture.',
    ingredients: { snowCrystal: 2, sugarCrystal: 2 }, targetTemp: 0, stirCount: 3,
    reward: { stars: 0, coins: 22 }
  },
  {
    id: 'emberJelly', chapter: 3, name: 'Ember Jelly', icon: '🟠', colours: ['#ff784c','#b98662'], difficulty: 4, type: 'secret', customer: 'ember',
    description: 'A warm orange jelly that gently wobbles like a sleepy flame.',
    discoveryHint: 'Try a heat-holding liquid with a thickening powder. Warm it, but do not make it extremely hot.',
    requestTitle: '', request: '', hints: [],
    learning: 'A liquid can become thicker when another material changes its flow properties.',
    ingredients: { emberNectar: 10, acornDust: 1 }, targetTemp: 50, stirCount: 2,
    reward: { stars: 0, coins: 25 }
  },
  {
    id: 'nightRainbow', chapter: 4, name: 'Night Rainbow', icon: '🌌', colours: ['#3b3454','#8b73e9'], difficulty: 6, type: 'secret', customer: 'nova',
    description: 'Looks almost black until light touches it, then tiny rainbow sparks appear.',
    discoveryHint: 'Combine something that absorbs colour, something that circles through space, and something that adds sparkle. No heating needed.',
    requestTitle: '', request: '', hints: [],
    learning: 'Logical deduction can combine several known properties into a prediction before you test it.',
    ingredients: { voidPearl: 1, cometDust: 1, starFlower: 1 }, targetTemp: 20, stirCount: 5,
    reward: { stars: 0, coins: 32 }
  }

];

export const FAILURES = [
  { id: 'jelly', icon: '🟣', title: 'Wobble Jelly!', text: 'The potion has become very determined jelly.', learning: 'Check your ingredient amounts. Too much of a thickening or solid ingredient can change a mixture’s state.' },
  { id: 'bubbles', icon: '🫧', title: 'Bubble Avalanche!', text: 'Bubbles are escaping. One of them is wearing a tiny hat.', learning: 'Count your ingredients and stirring carefully. Extra material or extra mixing can change a result.' },
  { id: 'cloud', icon: '☁️', title: 'Pocket Weather!', text: 'A tiny cloud has appeared above the cauldron and is raining on exactly one spoon.', learning: 'Temperature is part of the recipe. Heating and cooling can change how materials behave.' },
  { id: 'colour', icon: '🎨', title: 'Surprise Colour!', text: 'That is definitely a colour. Is it the right colour? Not quite.', learning: 'Different ingredients bring different colours and properties. Compare your ingredient list with the clue.' },
  { id: 'socks', icon: '🧦', title: 'Sock Summoning!', text: 'The potion has summoned one extremely confused sock.', learning: 'The right steps in the right order matter. Review the clue and try changing one thing at a time.' }
];

export const ACHIEVEMENTS = [
  { id: 'firstPotion', icon: '🧪', name: 'First Brew', description: 'Make your first successful potion.' },
  { id: 'curious', icon: '🔬', name: 'Curious Apprentice', description: 'Bottle 3 funny failed experiments.' },
  { id: 'collector', icon: '🌿', name: 'Ingredient Collector', description: 'Unlock 10 ingredients.' },
  { id: 'hotStuff', icon: '🔥', name: 'Hot Stuff', description: 'Successfully make a potion at 70°C or hotter.' },
  { id: 'iceExpert', icon: '❄️', name: 'Cool Customer', description: 'Successfully make a potion at 10°C or colder.' },
  { id: 'bookworm', icon: '📖', name: 'Potion Bookworm', description: 'Discover 10 recipes.' },
  { id: 'master', icon: '🌟', name: 'Master Mixer', description: 'Discover every potion in the book.' }
];

export const REWARDS = [
  { id: 'leafDecor', type: 'decoration', icon: '🌱', name: 'Leafy Shelf', description: 'A little enchanted plant for the workbench.', unlockStars: 6 },
  { id: 'iceCauldron', type: 'cauldron', value: 'ice', icon: '🧊', name: 'Ice Cauldron', description: 'A frosty blue cauldron design.', unlockStars: 15 },
  { id: 'dragonCauldron', type: 'cauldron', value: 'dragon', icon: '🐉', name: 'Dragon Cauldron', description: 'A warm mountain-forged cauldron.', unlockStars: 24 },
  { id: 'moonCauldron', type: 'cauldron', value: 'moon', icon: '🌙', name: 'Moon Cauldron', description: 'A silvery observatory cauldron.', unlockStars: 33 },
  { id: 'masterBanner', type: 'decoration', icon: '🏆', name: 'Master Mixer Banner', description: 'Awarded for discovering every potion.', unlockStars: 45 }
];

export const SAVE_VERSION = 1;
