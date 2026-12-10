export default {
  1: {
    title: "The Marshy Horizon",
    questions: [
      {
        id: "sw1-q1",
        title: "Muddy Patch",
        icon: "🌱",
        tags: ["HTML"],
        description: "Create a div with class 'mud' to serve as the structural base layer of the swamp.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: ".mud { background: #3c2f2f; height: 110px; width: 100%; }" },
        hints: ["Expected pattern: <div class=\"mud\"></div>"],
        answer: { html: "<div class=\"mud\"></div>" },
        targetImage: "/gameplay/swamp-1/targets/q1.png"
      },
      {
        id: "sw1-q2",
        title: "Crocodile Warning",
        icon: "🐊",
        tags: ["HTML"],
        description: "Wrap 'Danger! Crocodile spotted!' in a strong tag to emphasize the alert.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p>Mire Alert: Danger! Crocodile spotted!</p>", css: "strong { color: #d90429; font-weight: bold; }" },
        hints: ["Expected pattern: <p>Mire Alert: <strong>Danger! Crocodile spotted!</strong></p>"],
        answer: { html: "<p>Mire Alert: <strong>Danger! Crocodile spotted!</strong></p>" },
        targetImage: "/gameplay/swamp-1/targets/q2.png"
      },
      {
        id: "sw1-q3",
        title: "Bioluminescent Trail",
        icon: "🌌",
        tags: ["HTML"],
        description: "Create a link pointing to '/escape-route' with the text 'Follow Fireflies'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "a { color: #70e000; text-decoration: none; }" },
        hints: ["Expected pattern: <a href=\"/escape-route\">Follow Fireflies</a>"],
        answer: { html: "<a href=\"/escape-route\">Follow Fireflies</a>" },
        targetImage: "/gameplay/swamp-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Peat and Peril",
    questions: [
      {
        id: "sw2-q1",
        title: "Submerged Logs",
        icon: "🪵",
        tags: ["HTML"],
        description: "Add an image of a log with source '/log.png' and alt text 'log'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "img { width: 90px; filter: contrast(1.2); }" },
        hints: ["Expected pattern: <img src=\"/log.png\" alt=\"log\" />"],
        answer: { html: "<img src=\"/log.png\" alt=\"log\" />" },
        targetImage: "/gameplay/swamp-2/targets/q1.png"
      },
      {
        id: "sw2-q2",
        title: "Drain Sluice",
        icon: "🚰",
        tags: ["HTML"],
        description: "Create a button of type 'button' with the text 'Open Valve'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "button { background: #0b5257; border: 1px solid #000; padding: 8px; color: #fff; }" },
        hints: ["Expected pattern: <button type=\"button\">Open Valve</button>"],
        answer: { html: "<button type=\"button\">Open Valve</button>" },
        targetImage: "/gameplay/swamp-2/targets/q2.png"
      },
      {
        id: "sw2-q3",
        title: "Wader Verification",
        icon: "🥾",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default, to confirm high-water wader boots are secured.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "input[type=\"checkbox\"] { accent-color: #52b788; transform: scale(1.2); }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" },
        targetImage: "/gameplay/swamp-2/targets/q3.png"
      }
    ]
  },
  3: {
    title: "Murky Hues",
    questions: [
      {
        id: "sw3-q1",
        title: "Algae Bloom",
        icon: "🟢",
        tags: ["CSS"],
        description: "Set the text color of the '.algae' class to #2d6a4f.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h3 class=\"algae\">Toxic Vegetation Surface</h3>", css: ".algae {\n  /* TODO: Set color to #2d6a4f */\n}" },
        hints: ["Expected pattern: .algae { color: #2d6a4f; }"],
        answer: { css: ".algae {\n  color: #2d6a4f;\n}" },
        targetImage: "/gameplay/swamp-3/targets/q1.png"
      },
      {
        id: "sw3-q2",
        title: "Bog Core",
        icon: "🟫",
        tags: ["CSS"],
        description: "Give the '.bog' block a deep earthy solid background-color using the hex code #1b4332.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"bog\">Silt Layer</div>", css: ".bog {\n  width: 150px;\n  height: 90px;\n  /* TODO: Set background-color to #1b4332 */\n}" },
        hints: ["Expected pattern: .bog { width: 150px; height: 90px; background-color: #1b4332; }"],
        answer: { css: ".bog {\n  width: 150px;\n  height: 90px;\n  background-color: #1b4332;\n}" },
        targetImage: "/gameplay/swamp-3/targets/q2.png"
      },
      {
        id: "sw3-q3",
        title: "Quicksand Boundary",
        icon: "⏳",
        tags: ["CSS"],
        description: "Apply a solid gold (#ee9b00) border that is 5px thick to the '.quicksand' element.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"quicksand\">Unstable Pit</div>", css: ".quicksand {\n  padding: 15px;\n  /* TODO: Set a 5px solid #ee9b00 border */\n}" },
        hints: ["Expected pattern: .quicksand { padding: 15px; border: 5px solid #ee9b00; }"],
        answer: { css: ".quicksand {\n  padding: 15px;\n  border: 5px solid #ee9b00;\n}" },
        targetImage: "/gameplay/swamp-3/targets/q3.png"
      }
    ]
  },
  4: {
    title: "Mangrove Flex",
    questions: [
      {
        id: "sw4-q1",
        title: "Root Alignment",
        icon: "🌿",
        tags: ["CSS"],
        description: "Convert the '.roots' container to a layout using Flexbox to run elements in a line.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"roots\">\n  <span>🌾</span><span>🌾</span><span>🌾</span>\n</div>", css: ".roots {\n  /* TODO: Set display to flex */\n}" },
        hints: ["Expected pattern: .roots { display: flex; }"],
        answer: { css: ".roots {\n  display: flex;\n}" },
        targetImage: "/gameplay/swamp-4/targets/q1.png"
      },
      {
        id: "sw4-q2",
        title: "Center Current",
        icon: "🛶",
        tags: ["CSS"],
        description: "Vertically align items to the center inside the '.bayou' flex container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"bayou\">\n  <span>🛶</span>\n</div>", css: ".bayou {\n  display: flex;\n  height: 110px;\n  /* TODO: Align items vertically to center */\n}" },
        hints: ["Expected pattern: .bayou { display: flex; height: 110px; align-items: center; }"],
        answer: { css: ".bayou {\n  display: flex;\n  height: 110px;\n  align-items: center;\n}" },
        targetImage: "/gameplay/swamp-4/targets/q2.png"
      },
      {
        id: "sw4-q3",
        title: "Lillypad Spacing",
        icon: "🪷",
        tags: ["CSS"],
        description: "Distribute elements inside '.pads' evenly with space between them along the line.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"pads\">\n  <span>🪷</span><span>🪷</span>\n</div>", css: ".pads {\n  display: flex;\n  /* TODO: Set justify-content to space-between */\n}" },
        hints: ["Expected pattern: .pads { display: flex; justify-content: space-between; }"],
        answer: { css: ".pads {\n  display: flex;\n  justify-content: space-between;\n}" },
        targetImage: "/gameplay/swamp-4/targets/q3.png"
      }
    ]
  },
  5: {
    title: "Submerged Matrices",
    questions: [
      {
        id: "sw5-q1",
        title: "Bramble Grid",
        icon: "🕸️",
        tags: ["CSS"],
        description: "Turn the '.brambles' block into a standard CSS Grid container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"brambles\">\n  <div>Thorn</div><div>Vine</div>\n</div>", css: ".brambles {\n  /* TODO: Set display to grid */\n}" },
        hints: ["Expected pattern: .brambles { display: grid; }"],
        answer: { css: ".brambles {\n  display: grid;\n}" },
        targetImage: "/gameplay/swamp-5/targets/q1.png"
      },
      {
        id: "sw5-q2",
        title: "Moss Patches",
        icon: "🟢",
        tags: ["CSS"],
        description: "Explicitly divide the grid into three equal width columns using fractions.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"moss\">\n  <div>Patch 1</div><div>Patch 2</div><div>Patch 3</div>\n</div>", css: ".moss {\n  display: grid;\n  /* TODO: Set grid template for 3 equal columns */\n}" },
        hints: ["Expected pattern: .moss { display: grid; grid-template-columns: 1fr 1fr 1fr; }"],
        answer: { css: ".moss {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}" },
        targetImage: "/gameplay/swamp-5/targets/q2.png"
      },
      {
        id: "sw5-q3",
        title: "Sinkhole Spacing",
        icon: "🕳️",
        tags: ["CSS"],
        description: "Add a consistent grid spacing gap of exactly 15px between grid blocks.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"sinkhole\">\n  <div>Safe A</div><div>Safe B</div>\n</div>", css: ".sinkhole {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  /* TODO: Set gap to 15px */\n}" },
        hints: ["Expected pattern: .sinkhole { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }"],
        answer: { css: ".sinkhole {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 15px;\n}" },
        targetImage: "/gameplay/swamp-5/targets/q3.png"
      }
    ]
  },
  6: {
    title: "Mire Expansion",
    questions: [
      {
        id: "sw6-q1",
        title: "High Water View",
        icon: "📈",
        tags: ["CSS"],
        description: "Create a media query ruleset for viewports up to a max-width of 768px. Change the background of '.mire' to #52b788 inside it.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"mire\"></div>", css: "/* TODO: Create media query for max-width 768px changing .mire */\n" },
        hints: ["Expected pattern: @media (max-width: 768px) { .mire { background: #52b788; } }"],
        answer: { css: "@media (max-width: 768px) {\n  .mire {\n    background: #52b788;\n  }\n}" },
        targetImage: "/gameplay/swamp-6/targets/q1.png"
      },
      {
        id: "sw6-q2",
        title: "Narrow Canopy",
        icon: "🌳",
        tags: ["CSS"],
        description: "Inside the provided mobile media query, stack the flex alignment direction rules into a column configuration.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"canopy\"><span>Willow</span><span>Cypress</span></div>", css: "@media (max-width: 500px) {\n  .canopy {\n    display: flex;\n    /* TODO: Set flex-direction to column */\n  }\n}" },
        hints: ["Expected pattern: @media (max-width: 500px) { .canopy { display: flex; flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) {\n  .canopy {\n    display: flex;\n    flex-direction: column;\n  }\n}" },
        targetImage: "/gameplay/swamp-6/targets/q2.png"
      },
      {
        id: "sw6-q3",
        title: "Swamp Span",
        icon: "📏",
        tags: ["CSS"],
        description: "Force the '.wetlands' element width rule to match exactly 100% of the horizontal viewport screen scale using vw.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"wetlands\"></div>", css: ".wetlands {\n  /* TODO: Set width to 100vw */\n  height: 90px;\n}" },
        hints: ["Expected pattern: .wetlands { width: 100vw; height: 90px; }"],
        answer: { css: ".wetlands {\n  width: 100vw;\n  height: 90px;\n}" },
        targetImage: "/gameplay/swamp-6/targets/q3.png"
      }
    ]
  },
  7: {
    title: "Vaporous Shifts",
    questions: [
      {
        id: "sw7-q1",
        title: "Methane Haze",
        icon: "🌫️",
        tags: ["CSS"],
        description: "Apply a standard CSS visual rendering filter targeting a blur at 4px strength on '.haze'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"haze\">Toxic Mists</div>", css: ".haze {\n  /* TODO: Apply a 4px blur filter */\n}" },
        hints: ["Expected pattern: .haze { filter: blur(4px); }"],
        answer: { css: ".haze {\n  filter: blur(4px);\n}" },
        targetImage: "/gameplay/swamp-7/targets/q1.png"
      },
      {
        id: "sw7-q2",
        title: "Ripple Effect",
        icon: "🌊",
        tags: ["CSS"],
        description: "Add a transition declaration targeting transform operations over exactly 0.6 seconds duration.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"ripple\">🪷</div>", css: ".ripple {\n  /* TODO: Add a 0.6s transition for transform */\n}\n.ripple:hover { transform: scale(1.3); }" },
        hints: ["Expected pattern: .ripple { transition: transform 0.6s; } .ripple:hover { transform: scale(1.3); }"],
        answer: { css: ".ripple {\n  transition: transform 0.6s;\n}\n.ripple:hover { transform: scale(1.3); }" },
        targetImage: "/gameplay/swamp-7/targets/q2.png"
      },
      {
        id: "sw7-q3",
        title: "Firefly Blink",
        icon: "🪰",
        tags: ["CSS"],
        description: "Bind the keyframe named 'glow' to loop infinitely over an uninterrupted 1.5-second linear timeline window.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"bug\">✨</div>", css: ".bug {\n  /* TODO: Attach glow animation, 1.5s, linear, infinite loop */\n}\n@keyframes glow { 50% { opacity: 0.1; } }" },
        hints: ["Expected pattern: .bug { animation: glow 1.5s linear infinite; } @keyframes glow { 50% { opacity: 0.1; } }"],
        answer: { css: ".bug {\n  animation: glow 1.5s linear infinite;\n}\n@keyframes glow { 50% { opacity: 0.1; } }" },
        targetImage: "/gameplay/swamp-7/targets/q3.png"
      }
    ]
  },
  8: {
    title: "Hydrological Calculations",
    questions: [
      {
        id: "sw8-q1",
        title: "Toxicity Check",
        icon: "🧪",
        tags: ["JS"],
        description: "Write an evaluation condition block that reassigns unsafe to true only if the variable sporeCount breaks past 400.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let sporeCount = 450;\nlet unsafe = false;\n// TODO: Set unsafe to true if sporeCount > 400" },
        hints: ["Expected pattern: if (sporeCount > 400) { unsafe = true; }"],
        answer: { js: "if (sporeCount > 400) {\n  unsafe = true;\n}" },
        targetImage: "/gameplay/swamp-8/targets/q1.png"
      },
      {
        id: "sw8-q2",
        title: "Flow Velocity",
        icon: "🚣",
        tags: ["JS"],
        description: "Implement return execution details inside 'calcVelocity' dividing parameter instance volume by time.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "function calcVelocity(volume, time) {\n  // TODO: Return volume divided by time\n}" },
        hints: ["Expected pattern: function calcVelocity(volume, time) { return volume / time; }"],
        answer: { js: "function calcVelocity(volume, time) {\n  return volume / time;\n}" },
        targetImage: "/gameplay/swamp-8/targets/q2.png"
      },
      {
        id: "sw8-q3",
        title: "Submersion Alert",
        icon: "⚠️",
        tags: ["JS"],
        description: "Refactor code configurations to assemble an arrow syntax constant execution tracking pointer evaluating true if target depth exceeds 8.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "// TODO: Create const arrow function isSubmerged taking depth evaluating depth > 8" },
        hints: ["Expected pattern: const isSubmerged = (depth) => depth > 8;"],
        answer: { js: "const isSubmerged = (depth) => depth > 8;" },
        targetImage: "/gameplay/swamp-8/targets/q3.png"
      }
    ]
  },
  9: {
    title: "Bayou Mechanics",
    questions: [
      {
        id: "sw9-q1",
        title: "Pump Switch",
        icon: "🕹️",
        tags: ["JS"],
        description: "Target the selected operational node instance and reset the assigned structural text content string explicitly to reading value 'RUNNING'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"pump\">IDLE</div>", css: "", js: "const pump = document.getElementById('pump');\n// TODO: Set textContent to 'RUNNING'" },
        hints: ["Expected pattern: pump.textContent = 'RUNNING';"],
        answer: { js: "pump.textContent = 'RUNNING';" },
        targetImage: "/gameplay/swamp-9/targets/q1.png"
      },
      {
        id: "sw9-q2",
        title: "Expose Map",
        icon: "🗺️",
        tags: ["JS"],
        description: "Access structural visibility mechanics to modify internal styling property layouts, setting display strictly value execution to 'block'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"map\" style=\"display:none;\">SECRETS</div>", css: "", js: "const map = document.getElementById('map');\n// TODO: Change style.display to 'block'" },
        hints: ["Expected pattern: map.style.display = 'block';"],
        answer: { js: "map.style.display = 'block';" },
        targetImage: "/gameplay/swamp-9/targets/q2.png"
      },
      {
        id: "sw9-q3",
        title: "Flare Trigger",
        icon: "🎆",
        tags: ["JS"],
        description: "Establish tracking listeners monitoring target button interactions calling logic operations pointing to tracking functional parameter pointer 'signal'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<button id=\"flare\">Launch Flare</button>", css: "", js: "const flare = document.getElementById('flare');\nfunction signal() { console.log(\"Rescue alerted.\"); }\n// TODO: Add click event listener to flare executing signal" },
        hints: ["Expected pattern: flare.addEventListener('click', signal);"],
        answer: { js: "flare.addEventListener('click', signal);" },
        targetImage: "/gameplay/swamp-9/targets/q3.png"
      }
    ]
  },
  10: {
    title: "Bog Ecosystem Logs",
    questions: [
      {
        id: "sw10-q1",
        title: "Flora Catalog",
        icon: "🌿",
        tags: ["JS"],
        description: "Run standard structural manipulation stack rules appending target string entity array data reading value 'Fern' directly to the back end indexing edge layer.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let flora = ['Lichen'];\n// TODO: Push 'Fern' into array data stack" },
        hints: ["Expected pattern: flora.push('Fern');"],
        answer: { js: "flora.push('Fern');" },
        targetImage: "/gameplay/swamp-10/targets/q1.png"
      },
      {
        id: "sw10-q2",
        title: "Isolate Toxins",
        icon: "🧬",
        tags: ["JS"],
        description: "Execute scanning filters tracking conditional arrays extraction targeting values strictly matching array item value bounds of 'toxic'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let herbs = ['safe', 'toxic', 'medicinal', 'toxic'];\n// TODO: Filter elements matching 'toxic' assigning results into const isolated tracker 'bad'" },
        hints: ["Expected pattern: const bad = herbs.filter(h => h === 'toxic');"],
        answer: { js: "const bad = herbs.filter(h => h === 'toxic');" },
        targetImage: "/gameplay/swamp-10/targets/q2.png"
      },
      {
        id: "sw10-q3",
        title: "Sensor Ping",
        icon: "📡",
        tags: ["JS"],
        description: "Call functional parsing iterations cycling linear map pointers explicitly looping operations target loops pointers to function configuration name instances pointing directly at 'pingSensor'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let locations = [404, 503, 200];\nfunction pingSensor(loc) { console.log(\"Pinging sector:\", loc); }\n// TODO: Parse each element utilizing operational call structures forwarding data pointers down through loop parameters to target tracker 'pingSensor'" },
        hints: ["Expected pattern: locations.forEach(pingSensor);"],
        answer: { js: "locations.forEach(pingSensor);" },
        targetImage: "/gameplay/swamp-10/targets/q3.png"
      }
    ]
  }
};
