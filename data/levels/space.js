export default {
  1: {
    title: "Cosmic Insertion",
    questions: [
      {
        id: "sp1-q1",
        title: "Hull Outer Layer",
        icon: "🚀",
        tags: ["HTML"],
        description: "Create a div with class 'hull' to serve as the structural base layer of the starship.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: ".hull { background: #2b2d42; height: 140px; width: 100%; }" },
        hints: ["Expected pattern: <div class=\"hull\"></div>"],
        answer: { html: "<div class=\"hull\"></div>" },
        targetImage: "/gameplay/space-1/targets/q1.png"
      },
      {
        id: "sp1-q2",
        title: "Proximity Alert",
        icon: "☄️",
        tags: ["HTML"],
        description: "Wrap 'Debris collision warning!' in a strong tag to emphasize the alert.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p>HUD Message: Debris collision warning!</p>", css: "strong { color: #ff0054; font-weight: bold; }" },
        hints: ["Expected pattern: <p>HUD Message: <strong>Debris collision warning!</strong></p>"],
        answer: { html: "<p>HUD Message: <strong>Debris collision warning!</strong></p>" },
        targetImage: "/gameplay/space-1/targets/q2.png"
      },
      {
        id: "sp1-q3",
        title: "Docking Coordinates",
        icon: "🛰️",
        tags: ["HTML"],
        description: "Create a link pointing to '/station' with the text 'Initiate Docking'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "a { color: #7209b7; text-decoration: none; border-bottom: 2px dashed #7209b7; }" },
        hints: ["Expected pattern: <a href=\"/station\">Initiate Docking</a>"],
        answer: { html: "<a href=\"/station\">Initiate Docking</a>" },
        targetImage: "/gameplay/space-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Zero-G Systems",
    questions: [
      {
        id: "sp2-q1",
        title: "Solar Array",
        icon: "☀️",
        tags: ["HTML"],
        description: "Add an image of a panel with source '/solar-panel.png' and alt text 'panel'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "img { width: 100px; filter: saturate(1.5); }" },
        hints: ["Expected pattern: <img src=\"/solar-panel.png\" alt=\"panel\" />"],
        answer: { html: "<img src=\"/solar-panel.png\" alt=\"panel\" />" },
        targetImage: "/gameplay/space-2/targets/q1.png"
      },
      {
        id: "sp2-q2",
        title: "Engage Thruster",
        icon: "🔥",
        tags: ["HTML"],
        description: "Create a button of type 'button' with the text 'Fire Thruster'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "button { background: #ffaa00; border: none; padding: 14px; color: #000; font-weight: bold; }" },
        hints: ["Expected pattern: <button type=\"button\">Fire Thruster</button>"],
        answer: { html: "<button type=\"button\">Fire Thruster</button>" },
        targetImage: "/gameplay/space-2/targets/q2.png"
      },
      {
        id: "sp2-q3",
        title: "Airlock Seal",
        icon: "🚪",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default, to confirm the primary airlock is sealed.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "input[type=\"checkbox\"] { accent-color: #38b000; transform: scale(1.5); }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" },
        targetImage: "/gameplay/space-2/targets/q3.png"
      }
    ]
  },
  3: {
    title: "Nebula Glow",
    questions: [
      {
        id: "sp3-q1",
        title: "Plasma Trail",
        icon: "🌌",
        tags: ["CSS"],
        description: "Set the text color of the '.nebula' class to #e0aaff.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h2 class=\"nebula\">Ionized Fuel Burst</h2>", css: ".nebula {\n  /* TODO: Set color to #e0aaff */\n}" },
        hints: ["Expected pattern: .nebula { color: #e0aaff; }"],
        answer: { css: ".nebula {\n  color: #e0aaff;\n}" },
        targetImage: "/gameplay/space-3/targets/q1.png"
      },
      {
        id: "sp3-q2",
        title: "Reactor Core",
        icon: "⚛️",
        tags: ["CSS"],
        description: "Give the '.core' block a luminous solid background-color using the hex code #240046.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"core\">Antimatter Drive</div>", css: ".core {\n  width: 160px;\n  height: 100px;\n  /* TODO: Set background-color to #240046 */\n}" },
        hints: ["Expected pattern: .core { width: 160px; height: 100px; background-color: #240046; }"],
        answer: { css: ".core {\n  width: 160px;\n  height: 100px;\n  background-color: #240046;\n}" },
        targetImage: "/gameplay/space-3/targets/q2.png"
      },
      {
        id: "sp3-q3",
        title: "Deflector Shield",
        icon: "🛡️",
        tags: ["CSS"],
        description: "Apply a solid cyan (#00f5d4) border that is 5px thick to the '.shield' element.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"shield\">Hull Buffer Matrix</div>", css: ".shield {\n  padding: 12px;\n  /* TODO: Set a 5px solid #00f5d4 border */\n}" },
        hints: ["Expected pattern: .shield { padding: 12px; border: 5px solid #00f5d4; }"],
        answer: { css: ".shield {\n  padding: 12px;\n  border: 5px solid #00f5d4;\n}" },
        targetImage: "/gameplay/space-3/targets/q3.png"
      }
    ]
  },
  4: {
    title: "Orbital Flex",
    questions: [
      {
        id: "sp4-q1",
        title: "Constellation Alignment",
        icon: "✨",
        tags: ["CSS"],
        description: "Convert the '.stars' container to a layout using Flexbox to run elements in a line.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"stars\">\n  <span>✨</span><span>✨</span><span>✨</span>\n</div>", css: ".stars {\n  /* TODO: Set display to flex */\n}" },
        hints: ["Expected pattern: .stars { display: flex; }"],
        answer: { css: ".stars {\n  display: flex;\n}" },
        targetImage: "/gameplay/space-4/targets/q1.png"
      },
      {
        id: "sp4-q2",
        title: "Center Satellite",
        icon: "🛰️",
        tags: ["CSS"],
        description: "Vertically align items to the center inside the '.orbit' flex container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"orbit\">\n  <span>🛰️</span>\n</div>", css: ".orbit {\n  display: flex;\n  height: 140px;\n  /* TODO: Align items vertically to center */\n}" },
        hints: ["Expected pattern: .orbit { display: flex; height: 140px; align-items: center; }"],
        answer: { css: ".orbit {\n  display: flex;\n  height: 140px;\n  align-items: center;\n}" },
        targetImage: "/gameplay/space-4/targets/q2.png"
      },
      {
        id: "sp4-q3",
        title: "Cargo Pod Space",
        icon: "📦",
        tags: ["CSS"],
        description: "Distribute elements inside '.cargo' evenly with space between them along the line.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"cargo\">\n  <span>📦</span><span>📦</span>\n</div>", css: ".cargo {\n  display: flex;\n  /* TODO: Set justify-content to space-between */\n}" },
        hints: ["Expected pattern: .cargo { display: flex; justify-content: space-between; }"],
        answer: { css: ".cargo {\n  display: flex;\n  justify-content: space-between;\n}" },
        targetImage: "/gameplay/space-4/targets/q3.png"
      }
    ]
  },
  5: {
    title: "Matrix Grid Launch",
    questions: [
      {
        id: "sp5-q1",
        title: "Telemetry Grid",
        icon: "📊",
        tags: ["CSS"],
        description: "Turn the '.telemetry' block into a standard CSS Grid container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"telemetry\">\n  <div>Radar</div><div>Comms</div>\n</div>", css: ".telemetry {\n  /* TODO: Set display to grid */\n}" },
        hints: ["Expected pattern: .telemetry { display: grid; }"],
        answer: { css: ".telemetry {\n  display: grid;\n}" },
        targetImage: "/gameplay/space-5/targets/q1.png"
      },
      {
        id: "sp5-q2",
        title: "Console Columns",
        icon: "🖥️",
        tags: ["CSS"],
        description: "Explicitly divide the grid into three equal width columns using fractions.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"console\">\n  <div>Screen 1</div><div>Screen 2</div><div>Screen 3</div>\n</div>", css: ".console {\n  display: grid;\n  /* TODO: Set grid template for 3 equal columns */\n}" },
        hints: ["Expected pattern: .console { display: grid; grid-template-columns: 1fr 1fr 1fr; }"],
        answer: { css: ".console {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}" },
        targetImage: "/gameplay/space-5/targets/q2.png"
      },
      {
        id: "sp5-q3",
        title: "Isolation Gaps",
        icon: "🧱",
        tags: ["CSS"],
        description: "Add a consistent grid spacing gap of exactly 20px between grid blocks.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"isolation\">\n  <div>Rack A</div><div>Rack B</div>\n</div>", css: ".isolation {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  /* TODO: Set gap to 20px */\n}" },
        hints: ["Expected pattern: .isolation { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }"],
        answer: { css: ".isolation {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}" },
        targetImage: "/gameplay/space-5/targets/q3.png"
      }
    ]
  },
  6: {
    title: "Relativistic Ratios",
    questions: [
      {
        id: "sp6-q1",
        title: "Bandwidth Drop",
        icon: "📡",
        tags: ["CSS"],
        description: "Create a media query ruleset for viewports up to a max-width of 768px. Change the background of '.terminal' to #10002b inside it.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"terminal\"></div>", css: "/* TODO: Create media query for max-width 768px changing .terminal */\n" },
        hints: ["Expected pattern: @media (max-width: 768px) { .terminal { background: #10002b; } }"],
        answer: { css: "@media (max-width: 768px) {\n  .terminal {\n    background: #10002b;\n  }\n}" },
        targetImage: "/gameplay/space-6/targets/q1.png"
      },
      {
        id: "sp6-q2",
        title: "Module Stack",
        icon: "🚀",
        tags: ["CSS"],
        description: "Inside the provided mobile media query, stack the flex alignment direction rules into a column configuration.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"modules\"><span>Habitation</span><span>Engineering</span></div>", css: "@media (max-width: 500px) {\n  .modules {\n    display: flex;\n    /* TODO: Set flex-direction to column */\n  }\n}" },
        hints: ["Expected pattern: @media (max-width: 500px) { .modules { display: flex; flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) {\n  .modules {\n    display: flex;\n    flex-direction: column;\n  }\n}" },
        targetImage: "/gameplay/space-6/targets/q2.png"
      },
      {
        id: "sp6-q3",
        title: "Deep Space Span",
        icon: "🌌",
        tags: ["CSS"],
        description: "Force the '.void' element width rule to match exactly 100% of the horizontal viewport screen scale using vw.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"void\"></div>", css: ".void {\n  /* TODO: Set width to 100vw */\n  height: 100px;\n}" },
        hints: ["Expected pattern: .void { width: 100vw; height: 100px; }"],
        answer: { css: ".void {\n  width: 100vw;\n  height: 100px;\n}" },
        targetImage: "/gameplay/space-6/targets/q3.png"
      }
    ]
  },
  7: {
    title: "Hyperdrive Shifts",
    questions: [
      {
        id: "sp7-q1",
        title: "Warp Blur",
        icon: "🌀",
        tags: ["CSS"],
        description: "Apply a standard CSS visual rendering filter targeting a blur at 8px strength on '.warp-field'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"warp-field\">Distorted Space</div>", css: ".warp-field {\n  /* TODO: Apply an 8px blur filter */\n}" },
        hints: ["Expected pattern: .warp-field { filter: blur(8px); }"],
        answer: { css: ".warp-field {\n  filter: blur(8px);\n}" },
        targetImage: "/gameplay/space-7/targets/q1.png"
      },
      {
        id: "sp7-q2",
        title: "Shuttle Launch",
        icon: "🛸",
        tags: ["CSS"],
        description: "Add a transition declaration targeting transform operations over exactly 0.7 seconds duration.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"shuttle\">🛸</div>", css: ".shuttle {\n  /* TODO: Add a 0.7s transition for transform */\n}\n.shuttle:hover { transform: translateY(-50px) scale(0.5); }" },
        hints: ["Expected pattern: .shuttle { transition: transform 0.7s; } .shuttle:hover { transform: translateY(-50px) scale(0.5); }"],
        answer: { css: ".shuttle {\n  transition: transform 0.7s;\n}\n.shuttle:hover { transform: translateY(-50px) scale(0.5); }" },
        targetImage: "/gameplay/space-7/targets/q2.png"
      },
      {
        id: "sp7-q3",
        title: "Pulsar Cycle",
        icon: "🚨",
        tags: ["CSS"],
        description: "Bind the keyframe named 'pulse' to loop infinitely over an uninterrupted 2-second linear timeline window.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"pulsar\">🚨</div>", css: ".pulsar {\n  /* TODO: Attach pulse animation, 2s, linear, infinite loop */\n}\n@keyframes pulse { 50% { transform: scale(1.4); opacity: 0.3; } }" },
        hints: ["Expected pattern: .pulsar { animation: pulse 2s linear infinite; } @keyframes pulse { 50% { transform: scale(1.4); opacity: 0.3; } }"],
        answer: { css: ".pulsar {\n  animation: pulse 2s linear infinite;\n}\n@keyframes pulse { 50% { transform: scale(1.4); opacity: 0.3; } }" },
        targetImage: "/gameplay/space-7/targets/q3.png"
      }
    ]
  },
  8: {
    title: "Quantum Logic",
    questions: [
      {
        id: "sp8-q1",
        title: "Radiation Check",
        icon: "☢️",
        tags: ["JS"],
        description: "Write an evaluation condition block that reassigns shieldsCritical to true only if the variable radLevel breaks past 800.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let radLevel = 920;\nlet shieldsCritical = false;\n// TODO: Set shieldsCritical to true if radLevel > 800" },
        hints: ["Expected pattern: if (radLevel > 800) { shieldsCritical = true; }"],
        answer: { js: "if (radLevel > 800) {\n  shieldsCritical = true;\n}" },
        targetImage: "/gameplay/space-8/targets/q1.png"
      },
      {
        id: "sp8-q2",
        title: "Trajectory Math",
        icon: "🧮",
        tags: ["JS"],
        description: "Implement return execution details inside 'calcTrajectory' dividing parameter instance distance by velocity.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "function calcTrajectory(distance, velocity) {\n  // TODO: Return distance divided by velocity\n}" },
        hints: ["Expected pattern: function calcTrajectory(distance, velocity) { return distance / velocity; }"],
        answer: { js: "function calcTrajectory(distance, velocity) {\n  return distance / velocity;\n}" },
        targetImage: "/gameplay/space-8/targets/q2.png"
      },
      {
        id: "sp8-q3",
        title: "Life Support Tracker",
        icon: "🫁",
        tags: ["JS"],
        description: "Refactor code configurations to assemble an arrow syntax constant execution tracking pointer evaluating true if target oxygenPct falls below 19.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "// TODO: Create const arrow function isLow taking oxygenPct evaluating oxygenPct < 19" },
        hints: ["Expected pattern: const isLow = (oxygenPct) => oxygenPct < 19;"],
        answer: { js: "const isLow = (oxygenPct) => oxygenPct < 19;" },
        targetImage: "/gameplay/space-8/targets/q3.png"
      }
    ]
  },
  9: {
    title: "Bridge Intercept",
    questions: [
      {
        id: "sp9-q1",
        title: "Comms Override",
        icon: "📻",
        tags: ["JS"],
        description: "Target the selected operational node instance and reset the assigned structural text content string explicitly to reading value 'TRANSMITTING'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"comms\">MUTED</div>", css: "", js: "const comms = document.getElementById('comms');\n// TODO: Set textContent to 'TRANSMITTING'" },
        hints: ["Expected pattern: comms.textContent = 'TRANSMITTING';"],
        answer: { js: "comms.textContent = 'TRANSMITTING';" },
        targetImage: "/gameplay/space-9/targets/q1.png"
      },
      {
        id: "sp9-q2",
        title: "Expose Star Chart",
        icon: "🗺️",
        tags: ["JS"],
        description: "Access structural visibility mechanics to modify internal styling property layouts, setting display strictly value execution to 'block'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"chart\" style=\"display:none;\">MAP STACK</div>", css: "", js: "const chart = document.getElementById('chart');\n// TODO: Change style.display to 'block'" },
        hints: ["Expected pattern: chart.style.display = 'block';"],
        answer: { js: "chart.style.display = 'block';" },
        targetImage: "/gameplay/space-9/targets/q2.png"
      },
      {
        id: "sp9-q3",
        title: "Warp Trigger",
        icon: "⚡",
        tags: ["JS"],
        description: "Establish tracking listeners monitoring target button interactions calling logic operations pointing to tracking functional parameter pointer 'engageHyperdrive'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<button id=\"warp\">Hyperdrive</button>", css: "", js: "const warp = document.getElementById('warp');\nfunction engageHyperdrive() { console.log(\"Entering warp velocity.\"); }\n// TODO: Add click event listener to warp executing engageHyperdrive" },
        hints: ["Expected pattern: warp.addEventListener('click', engageHyperdrive);"],
        answer: { js: "warp.addEventListener('click', engageHyperdrive);" },
        targetImage: "/gameplay/space-9/targets/q3.png"
      }
    ]
  },
  10: {
    title: "Black Box Manifest",
    questions: [
      {
        id: "sp10-q1",
        title: "Log Entry",
        icon: "📝",
        tags: ["JS"],
        description: "Run standard structural manipulation stack rules appending target string entity array data reading value 'Signal Lost' directly to the back end indexing edge layer.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let logs = ['Orbit Sync'];\n// TODO: Push 'Signal Lost' into array data stack" },
        hints: ["Expected pattern: logs.push('Signal Lost');"],
        answer: { js: "logs.push('Signal Lost');" },
        targetImage: "/gameplay/space-10/targets/q1.png"
      },
      {
        id: "sp10-q2",
        title: "Filter Frequencies",
        icon: "📡",
        tags: ["JS"],
        description: "Execute scanning filters tracking conditional arrays extraction targeting values strictly matching array item value bounds of 'beacon'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let frequencies = ['noise', 'beacon', 'static', 'beacon'];\n// TODO: Filter elements matching 'beacon' assigning results into const targeted array 'pings'" },
        hints: ["Expected pattern: const pings = frequencies.filter(f => f === 'beacon');"],
        answer: { js: "const pings = frequencies.filter(f => f === 'beacon');" },
        targetImage: "/gameplay/space-10/targets/q2.png"
      },
      {
        id: "sp10-q3",
        title: "Ping Sector Array",
        icon: "🛸",
        tags: ["JS"],
        description: "Call functional parsing iterations cycling linear map pointers explicitly looping operations target loops pointers to function configuration name instances pointing directly at 'pingModule'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let sectors = ['Alpha', 'Gamma', 'Zeta'];\nfunction pingModule(name) { console.log(\"Pinging array node:\", name); }\n// TODO: Parse each element utilizing operational call structures forwarding data pointers down through loop parameters to target tracker 'pingModule'" },
        hints: ["Expected pattern: sectors.forEach(pingModule);"],
        answer: { js: "sectors.forEach(pingModule);" },
        targetImage: "/gameplay/space-10/targets/q3.png"
      }
    ]
  }
};
