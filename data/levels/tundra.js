export default {
  1: {
    title: "Permafrost Surface",
    questions: [
      {
        id: "t1-q1",
        title: "Frost Base",
        icon: "❄️",
        tags: ["HTML"],
        description: "Create a div with class 'permafrost' to serve as the structural base layer of the tundra.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: Create a div with class 'permafrost' -->", css: ".permafrost { background: #e9ecef; height: 130px; width: 100%; }" },
        hints: ["Expected pattern: <div class=\"permafrost\"></div>"],
        answer: { html: "<div class=\"permafrost\"></div>" },
        targetImage: "/gameplay/tundra-1/targets/q1.png"
      },
      {
        id: "t1-q2",
        title: "Blizzard Warning",
        icon: "💨",
        tags: ["HTML"],
        description: "Wrap 'Extreme wind chill!' in a strong tag to emphasize the freezing alert.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p>Weather Alert: <!-- TODO: Wrap in strong tag -->Extreme wind chill!</p>", css: "strong { color: #0077b6; font-weight: bold; }" },
        hints: ["Expected pattern: <p>Weather Alert: <strong>Extreme wind chill!</strong></p>"],
        answer: { html: "<p>Weather Alert: <strong>Extreme wind chill!</strong></p>" },
        targetImage: "/gameplay/tundra-1/targets/q2.png"
      },
      {
        id: "t1-q3",
        title: "Shelter Marker",
        icon: "⛺",
        tags: ["HTML"],
        description: "Create a link pointing to '/shelter' with the text 'Seek Warmth'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: Anchor link to /shelter -->", css: "a { color: #03045e; text-decoration: underline; }" },
        hints: ["Expected pattern: <a href=\"/shelter\">Seek Warmth</a>"],
        answer: { html: "<a href=\"/shelter\">Seek Warmth</a>" },
        targetImage: "/gameplay/tundra-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Glacial Expedition",
    questions: [
      {
        id: "t2-q1",
        title: "Ice Spike",
        icon: "🧊",
        tags: ["HTML"],
        description: "Add an image of an icicle with source '/icicle.png' and alt text 'icicle'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: img tag with src '/icicle.png' and alt 'icicle' -->", css: "img { width: 70px; filter: drop-shadow(0 0 6px #caf0f8); }" },
        hints: ["Expected pattern: <img src=\"/icicle.png\" alt=\"icicle\" />"],
        answer: { html: "<img src=\"/icicle.png\" alt=\"icicle\" />" },
        targetImage: "/gameplay/tundra-2/targets/q1.png"
      },
      {
        id: "t2-q2",
        title: "Ignite Heater",
        icon: "🔥",
        tags: ["HTML"],
        description: "Create a button of type 'button' with the text 'Start Heater'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: Create a button with type=\"button\" -->", css: "button { background: #e63946; border: none; padding: 12px; color: #fff; border-radius: 6px; }" },
        hints: ["Expected pattern: <button type=\"button\">Start Heater</button>"],
        answer: { html: "<button type=\"button\">Start Heater</button>" },
        targetImage: "/gameplay/tundra-2/targets/q2.png"
      },
      {
        id: "t2-q3",
        title: "Harness Double Check",
        icon: "🦺",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default, to confirm safety harness locks.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: input checkbox that is checked -->", css: "input[type=\"checkbox\"] { accent-color: #00b4d8; transform: scale(1.3); }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" },
        targetImage: "/gameplay/tundra-2/targets/q3.png"
      }
    ]
  },
  3: {
    title: "Aurora Borealis",
    questions: [
      {
        id: "t3-q1",
        title: "Glow Hue",
        icon: "🟢",
        tags: ["CSS"],
        description: "Set the text color of the '.aurora' class to #00f5d4.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h2 class=\"aurora\">Sky Curtain</h2>", css: ".aurora {\n  /* TODO: Set color to #00f5d4 */\n}" },
        hints: ["Expected pattern: .aurora { color: #00f5d4; }"],
        answer: { css: ".aurora {\n  color: #00f5d4;\n}" },
        targetImage: "/gameplay/tundra-3/targets/q1.png"
      },
      {
        id: "t3-q2",
        title: "Glacier Base",
        icon: "🏔️",
        tags: ["CSS"],
        description: "Give the '.glacier' block a cold solid background-color using the hex code #d8f3dc.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"glacier\">Pack Ice</div>", css: ".glacier {\n  width: 180px;\n  height: 95px;\n  /* TODO: Set background-color to #d8f3dc */\n}" },
        hints: ["Expected pattern: .glacier { width: 180px; height: 95px; background-color: #d8f3dc; }"],
        answer: { css: ".glacier {\n  width: 180px;\n  height: 95px;\n  background-color: #d8f3dc;\n}" },
        targetImage: "/gameplay/tundra-3/targets/q2.png"
      },
      {
        id: "t3-q3",
        title: "Crevasse Boundary",
        icon: "🕳️",
        tags: ["CSS"],
        description: "Apply a solid navy (#1a3a4b) border that is 4px thick to the '.crevasse' element.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"crevasse\">Abyss Edge</div>", css: ".crevasse {\n  padding: 18px;\n  /* TODO: Set a 4px solid #1a3a4b border */\n}" },
        hints: ["Expected pattern: .crevasse { padding: 18px; border: 4px solid #1a3a4b; }"],
        answer: { css: ".crevasse {\n  padding: 18px;\n  border: 4px solid #1a3a4b;\n}" },
        targetImage: "/gameplay/tundra-3/targets/q3.png"
      }
    ]
  },
  4: {
    title: "Pack Ice Flex",
    questions: [
      {
        id: "t4-q1",
        title: "Floe Alignment",
        icon: "🧊",
        tags: ["CSS"],
        description: "Convert the '.ice-floes' container to a layout using Flexbox to run elements in a line.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"ice-floes\">\n  <span>🧊</span><span>🧊</span><span>🧊</span>\n</div>", css: ".ice-floes {\n  /* TODO: Set display to flex */\n}" },
        hints: ["Expected pattern: .ice-floes { display: flex; }"],
        answer: { css: ".ice-floes {\n  display: flex;\n}" },
        targetImage: "/gameplay/tundra-4/targets/q1.png"
      },
      {
        id: "t4-q2",
        title: "Center Cairn",
        icon: "🪨",
        tags: ["CSS"],
        description: "Vertically align items to the center inside the '.cairn' flex container.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"cairn\">\n  <span>🪨</span>\n</div>", css: ".cairn {\n  display: flex;\n  height: 120px;\n  /* TODO: Align items vertically to center */\n}" },
        hints: ["Expected pattern: .cairn { display: flex; height: 120px; align-items: center; }"],
        answer: { css: ".cairn {\n  display: flex;\n  height: 120px;\n  align-items: center;\n}" },
        targetImage: "/gameplay/tundra-4/targets/q2.png"
      },
      {
        id: "t4-q3",
        title: "Sled Gear Space",
        icon: "🛷",
        tags: ["CSS"],
        description: "Distribute elements inside '.sled-gear' evenly with space between them along the line.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"sled-gear\">\n  <span>📦</span><span>📦</span>\n</div>", css: ".sled-gear {\n  display: flex;\n  /* TODO: Set justify-content to space-between */\n}" },
        hints: ["Expected pattern: .sled-gear { display: flex; justify-content: space-between; }"],
        answer: { css: ".sled-gear {\n  display: flex;\n  justify-content: space-between;\n}" },
        targetImage: "/gameplay/tundra-4/targets/q3.png"
      }
    ]
  },
  5: {
    title: "Crevasse Grid",
    questions: [
      {
        id: "t5-q1",
        title: "Shelter Matrix",
        icon: "🕸️",
        tags: ["CSS"],
        description: "Turn the '.matrix' block into a standard CSS Grid container.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"matrix\">\n  <div>Bunk</div><div>Storage</div>\n</div>", css: ".matrix {\n  /* TODO: Set display to grid */\n}" },
        hints: ["Expected pattern: .matrix { display: grid; }"],
        answer: { css: ".matrix {\n  display: grid;\n}" },
        targetImage: "/gameplay/tundra-5/targets/q1.png"
      },
      {
        id: "t5-q2",
        title: "Ice Cell Divisions",
        icon: "📦",
        tags: ["CSS"],
        description: "Explicitly divide the grid into two equal width columns using fractions.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"shelter-cells\">\n  <div>Bay A</div><div>Bay B</div>\n</div>", css: ".shelter-cells {\n  display: grid;\n  /* TODO: Set grid template for 2 equal columns */\n}" },
        hints: ["Expected pattern: .shelter-cells { display: grid; grid-template-columns: 1fr 1fr; }"],
        answer: { css: ".shelter-cells {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}" },
        targetImage: "/gameplay/tundra-5/targets/q2.png"
      },
      {
        id: "t5-q3",
        title: "Ventilation Gaps",
        icon: "💨",
        tags: ["CSS"],
        description: "Add a consistent grid spacing gap of exactly 20px between grid blocks.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"vents\">\n  <div>Intake</div><div>Exhaust</div>\n</div>", css: ".vents {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  /* TODO: Set gap to 20px */\n}" },
        hints: ["Expected pattern: .vents { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }"],
        answer: { css: ".vents {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}" },
        targetImage: "/gameplay/tundra-5/targets/q3.png"
      }
    ]
  },
  6: {
    title: "Sub-Zero Ratios",
    questions: [
      {
        id: "t6-q1",
        title: "Freezing Limit",
        icon: "📉",
        tags: ["CSS"],
        description: "Create a media query ruleset for viewports up to a max-width of 768px. Change the background of '.shelter' to #2b2d42 inside it.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"shelter\"></div>", css: "/* TODO: Create media query for max-width 768px changing .shelter */\n" },
        hints: ["Expected pattern: @media (max-width: 768px) { .shelter { background: #2b2d42; } }"],
        answer: { css: "@media (max-width: 768px) {\n  .shelter {\n    background: #2b2d42;\n  }\n}" },
        targetImage: "/gameplay/tundra-6/targets/q1.png"
      },
      {
        id: "t6-q2",
        title: "Windbreak Stack",
        icon: "🪵",
        tags: ["CSS"],
        description: "Inside the provided mobile media query, stack the flex alignment direction rules into a column configuration.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"windbreak\"><span>Barrier A</span><span>Barrier B</span></div>", css: "@media (max-width: 500px) {\n  .windbreak {\n    display: flex;\n    /* TODO: Set flex-direction to column */\n  }\n}" },
        hints: ["Expected pattern: @media (max-width: 500px) { .windbreak { display: flex; flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) {\n  .windbreak {\n    display: flex;\n    flex-direction: column;\n  }\n}" },
        targetImage: "/gameplay/tundra-6/targets/q2.png"
      },
      {
        id: "t6-q3",
        title: "Tundra Vista",
        icon: "📐",
        tags: ["CSS"],
        description: "Force the '.vista' element width rule to match exactly 100% of the horizontal viewport screen scale using vw.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"vista\"></div>", css: ".vista {\n  /* TODO: Set width to 100vw */\n  height: 95px;\n}" },
        hints: ["Expected pattern: .vista { width: 100vw; height: 95px; }"],
        answer: { css: ".vista {\n  width: 100vw;\n  height: 95px;\n}" },
        targetImage: "/gameplay/tundra-6/targets/q3.png"
      }
    ]
  },
  7: {
    title: "Glacial Drift",
    questions: [
      {
        id: "t7-q1",
        title: "Frosty Pane",
        icon: "🌫️",
        tags: ["CSS"],
        description: "Apply a standard CSS visual rendering filter targeting a blur at 6px strength on '.ice-window'.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"ice-window\">Frost Layer</div>", css: ".ice-window {\n  /* TODO: Apply a 6px blur filter */\n}" },
        hints: ["Expected pattern: .ice-window { filter: blur(6px); }"],
        answer: { css: ".ice-window {\n  filter: blur(6px);\n}" },
        targetImage: "/gameplay/tundra-7/targets/q1.png"
      },
      {
        id: "t7-q2",
        title: "Avalanche Slide",
        icon: "🏂",
        tags: ["CSS"],
        description: "Add a transition declaration targeting transform operations over exactly 0.5 seconds duration.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"slide\">🏂</div>", css: ".slide {\n  /* TODO: Add a 0.5s transition for transform */\n}\n.slide:hover { transform: translateY(20px); }" },
        hints: ["Expected pattern: .slide { transition: transform 0.5s; } .slide:hover { transform: translateY(20px); }"],
        answer: { css: ".slide {\n  transition: transform 0.5s;\n}\n.slide:hover { transform: translateY(20px); }" },
        targetImage: "/gameplay/tundra-7/targets/q2.png"
      },
      {
        id: "t7-q3",
        title: "Snowfall Cycle",
        icon: "❄️",
        tags: ["CSS"],
        description: "Bind the keyframe named 'drift' to loop infinitely over an uninterrupted 5-second linear timeline window.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"snowflake\">❄️</div>", css: ".snowflake {\n  /* TODO: Attach drift animation, 5s, linear, infinite loop */\n}\n@keyframes drift { 100% { transform: translateY(40px) rotate(360deg); } }" },
        hints: ["Expected pattern: .snowflake { animation: drift 5s linear infinite; } @keyframes drift { 100% { transform: translateY(40px) rotate(360deg); } }"],
        answer: { css: ".snowflake {\n  animation: drift 5s linear infinite;\n}\n@keyframes drift { 100% { transform: translateY(40px) rotate(360deg); } }" },
        targetImage: "/gameplay/tundra-7/targets/q3.png"
      }
    ]
  },
  8: {
    title: "Cryo Logic",
    questions: [
      {
        id: "t8-q1",
        title: "Hypothermia Check",
        icon: "🌡️",
        tags: ["JS"],
        description: "Write an evaluation condition block that reassigns critical to true only if the variable temperature drops below -10.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let temperature = -15;\nlet critical = false;\n// TODO: Set critical to true if temperature < -10" },
        hints: ["Expected pattern: if (temperature < -10) { critical = true; }"],
        answer: { js: "if (temperature < -10) {\n  critical = true;\n}" },
        targetImage: "/gameplay/tundra-8/targets/q1.png"
      },
      {
        id: "t8-q2",
        title: "Melt Rate",
        icon: "💧",
        tags: ["JS"],
        description: "Implement return execution details inside 'calcTime' dividing parameter instance volume by rate.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "function calcTime(volume, rate) {\n  // TODO: Return volume divided by rate\n}" },
        hints: ["Expected pattern: function calcTime(volume, rate) { return volume / rate; }"],
        answer: { js: "function calcTime(volume, rate) {\n  return volume / rate;\n}" },
        targetImage: "/gameplay/tundra-8/targets/q2.png"
      },
      {
        id: "t8-q3",
        title: "Ice Crack Tracker",
        icon: "⚠️",
        tags: ["JS"],
        description: "Refactor code configurations to assemble an arrow syntax constant execution tracking pointer evaluating true if target crackWidth exceeds 5.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "// TODO: Create const arrow function isUnstable taking crackWidth evaluating crackWidth > 5" },
        hints: ["Expected pattern: const isUnstable = (crackWidth) => crackWidth > 5;"],
        answer: { js: "const isUnstable = (crackWidth) => crackWidth > 5;" },
        targetImage: "/gameplay/tundra-8/targets/q3.png"
      }
    ]
  },
  9: {
    title: "Frostbite Override",
    questions: [
      {
        id: "t9-q1",
        title: "Beacon Switch",
        icon: "🚨",
        tags: ["JS"],
        description: "Target the selected operational node instance and reset the assigned structural text content string explicitly to reading value 'ACTIVE'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"beacon\">STANDBY</div>", css: "", js: "const beacon = document.getElementById('beacon');\n// TODO: Set textContent to 'ACTIVE'" },
        hints: ["Expected pattern: beacon.textContent = 'ACTIVE';"],
        answer: { js: "beacon.textContent = 'ACTIVE';" },
        targetImage: "/gameplay/tundra-9/targets/q1.png"
      },
      {
        id: "t9-q2",
        title: "Expose Route",
        icon: "🗺️",
        tags: ["JS"],
        description: "Access structural visibility mechanics to modify internal styling property layouts, setting display strictly value execution to 'block'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"route\" style=\"display:none;\">SAFE ZONE</div>", css: "", js: "const route = document.getElementById('route');\n// TODO: Change style.display to 'block'" },
        hints: ["Expected pattern: route.style.display = 'block';"],
        answer: { js: "route.style.display = 'block';" },
        targetImage: "/gameplay/tundra-9/targets/q2.png"
      },
      {
        id: "t9-q3",
        title: "SOS Trigger",
        icon: "📡",
        tags: ["JS"],
        description: "Establish tracking listeners monitoring target button interactions calling logic operations pointing to tracking functional parameter pointer 'transmit'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<button id=\"sos\">Send Signal</button>", css: "", js: "const sos = document.getElementById('sos');\nfunction transmit() { console.log(\"Coordinates sent.\"); }\n// TODO: Add click event listener to sos executing transmit" },
        hints: ["Expected pattern: sos.addEventListener('click', transmit);"],
        answer: { js: "sos.addEventListener('click', transmit);" },
        targetImage: "/gameplay/tundra-9/targets/q3.png"
      }
    ]
  },
  10: {
    title: "Expedition Archives",
    questions: [
      {
        id: "t10-q1",
        title: "Log Sample",
        icon: "🧪",
        tags: ["JS"],
        description: "Run standard structural manipulation stack rules appending target string entity array data reading value 'Core' directly to the back end indexing edge layer.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let samples = ['Snow'];\n// TODO: Push 'Core' into array data stack" },
        hints: ["Expected pattern: samples.push('Core');"],
        answer: { js: "samples.push('Core');" },
        targetImage: "/gameplay/tundra-10/targets/q1.png"
      },
      {
        id: "t10-q2",
        title: "Isolate Hazards",
        icon: "🏔️",
        tags: ["JS"],
        description: "Execute scanning filters tracking conditional arrays extraction targeting values strictly matching array item value bounds of 'unstable'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let slopes = ['stable', 'unstable', 'stable', 'unstable'];\n// TODO: Filter elements matching 'unstable' assigning results into const isolated tracker 'dangerous'" },
        hints: ["Expected pattern: const dangerous = slopes.filter(s => s === 'unstable');"],
        answer: { js: "const dangerous = slopes.filter(s => s === 'unstable');" },
        targetImage: "/gameplay/tundra-10/targets/q2.png"
      },
      {
        id: "t10-q3",
        title: "Sensor Ping",
        icon: "📡",
        tags: ["JS"],
        description: "Call functional parsing iterations cycling linear map pointers explicitly looping operations target loops pointers to function configuration name instances pointing directly at 'pingBeacon'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let coordinates = [882, 104, 709];\nfunction pingBeacon(coord) { console.log(\"Pinging beacon at:\", coord); }\n// TODO: Parse each element utilizing operational call structures forwarding data pointers down through loop parameters to target tracker 'pingBeacon'" },
        hints: ["Expected pattern: coordinates.forEach(pingBeacon);"],
        answer: { js: "coordinates.forEach(pingBeacon);" },
        targetImage: "/gameplay/tundra-10/targets/q3.png"
      }
    ]
  }
};
