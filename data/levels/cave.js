export default {
  1: {
    title: "Subterranean Entry",
    questions: [
      {
        id: "c1-q1",
        title: "Cavern Vault",
        icon: "🧗",
        tags: ["HTML"],
        description: "Create a div with class 'cavern' to serve as the structural base layer of the cave.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: ".cavern { background: #1c1a17; height: 120px; width: 100%; }" },
        hints: ["Expected pattern: <div class=\"cavern\"></div>"],
        answer: { html: "<div class=\"cavern\"></div>" },
        targetImage: "/gameplay/cave-1/targets/q1.png"
      },
      {
        id: "c1-q2",
        title: "Echo Warning",
        icon: "🦇",
        tags: ["HTML"],
        description: "Wrap 'Bat swarm detected!' in an em tag to emphasize the structural cave warning.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p>Echo Scanner: Bat swarm detected!</p>", css: "em { color: #d90429; font-style: italic; }" },
        hints: ["Expected pattern: <p>Echo Scanner: <em>Bat swarm detected!</em></p>"],
        answer: { html: "<p>Echo Scanner: <em>Bat swarm detected!</em></p>" },
        targetImage: "/gameplay/cave-1/targets/q2.png"
      },
      {
        id: "c1-q3",
        title: "Rope Ascent",
        icon: "🧗‍♂️",
        tags: ["HTML"],
        description: "Create a link pointing to '/surface' with the text 'Climb Up'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "a { color: #a3a3a3; text-decoration: underline; }" },
        hints: ["Expected pattern: <a href=\"/surface\">Climb Up</a>"],
        answer: { html: "<a href=\"/surface\">Climb Up</a>" },
        targetImage: "/gameplay/cave-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Crystal Spores",
    questions: [
      {
        id: "c2-q1",
        title: "Glow Crystal",
        icon: "💎",
        tags: ["HTML"],
        description: "Add an image of a crystal with source '/crystal.png' and alt text 'crystal'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "img { width: 80px; filter: drop-shadow(0 0 8px #00f5d4); }" },
        hints: ["Expected pattern: <img src=\"/crystal.png\" alt=\"crystal\" />"],
        answer: { html: "<img src=\"/crystal.png\" alt=\"crystal\" />" },
        targetImage: "/gameplay/cave-2/targets/q1.png"
      },
      {
        id: "c2-q2",
        title: "Ignite Torch",
        icon: "🔦",
        tags: ["HTML"],
        description: "Create a button of type 'button' with the text 'Ignite Torch'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "button { background: #ff5400; border: none; padding: 10px; color: #fff; border-radius: 4px; }" },
        hints: ["Expected pattern: <button type=\"button\">Ignite Torch</button>"],
        answer: { html: "<button type=\"button\">Ignite Torch</button>" },
        targetImage: "/gameplay/cave-2/targets/q2.png"
      },
      {
        id: "c2-q3",
        title: "Rappel Lock",
        icon: "🔒",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default, to verify harness locks.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "input[type=\"checkbox\"] { accent-color: #ff007f; transform: scale(1.4); }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" },
        targetImage: "/gameplay/cave-2/targets/q3.png"
      }
    ]
  },
  3: {
    title: "Bioluminescent Hues",
    questions: [
      {
        id: "c3-q1",
        title: "Moss Glow",
        icon: "🟢",
        tags: ["CSS"],
        description: "Set the text color of the '.moss-text' class to #38b000.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h2 class=\"moss-text\">Bioluminescent Coating</h2>", css: ".moss-text {\n  /* TODO: Set color to #38b000 */\n}" },
        hints: ["Expected pattern: .moss-text { color: #38b000; }"],
        answer: { css: ".moss-text {\n  color: #38b000;\n}" },
        targetImage: "/gameplay/cave-3/targets/q1.png"
      },
      {
        id: "c3-q2",
        title: "Bedrock Core",
        icon: "🧱",
        tags: ["CSS"],
        description: "Give the '.bedrock' block a dark solid background-color using the hex code #242423.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"bedrock\">Deep Crust</div>", css: ".bedrock {\n  width: 200px;\n  height: 80px;\n  /* TODO: Set background-color to #242423 */\n}" },
        hints: ["Expected pattern: .bedrock { width: 200px; height: 80px; background-color: #242423; }"],
        answer: { css: ".bedrock {\n  width: 200px;\n  height: 80px;\n  background-color: #242423;\n}" },
        targetImage: "/gameplay/cave-3/targets/q2.png"
      },
      {
        id: "c3-q3",
        title: "Chasm Edge",
        icon: "🕳️",
        tags: ["CSS"],
        description: "Apply a solid grey (#4a4e69) border that is 6px thick to the '.chasm' element.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"chasm\">Drop-off Point</div>", css: ".chasm {\n  padding: 20px;\n  /* TODO: Set a 6px solid #4a4e69 border */\n}" },
        hints: ["Expected pattern: .chasm { padding: 20px; border: 6px solid #4a4e69; }"],
        answer: { css: ".chasm {\n  padding: 20px;\n  border: 6px solid #4a4e69;\n}" },
        targetImage: "/gameplay/cave-3/targets/q3.png"
      }
    ]
  },
  4: {
    title: "Stalactite Flex",
    questions: [
      {
        id: "c4-q1",
        title: "Spike Alignment",
        icon: "📐",
        tags: ["CSS"],
        description: "Convert the '.stalactites' container to a layout using Flexbox to run elements in a line.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"stalactites\">\n  <span>▼</span><span>▼</span><span>▼</span>\n</div>", css: ".stalactites {\n  /* TODO: Set display to flex */\n}" },
        hints: ["Expected pattern: .stalactites { display: flex; }"],
        answer: { css: ".stalactites {\n  display: flex;\n}" },
        targetImage: "/gameplay/cave-4/targets/q1.png"
      },
      {
        id: "c4-q2",
        title: "Center Stream",
        icon: "💧",
        tags: ["CSS"],
        description: "Vertically align items to the center inside the '.river' flex container.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"river\">\n  <span>🌊</span>\n</div>", css: ".river {\n  display: flex;\n  height: 100px;\n  /* TODO: Align items vertically to center */\n}" },
        hints: ["Expected pattern: .river { display: flex; height: 100px; align-items: center; }"],
        answer: { css: ".river {\n  display: flex;\n  height: 100px;\n  align-items: center;\n}" },
        targetImage: "/gameplay/cave-4/targets/q2.png"
      },
      {
        id: "c4-q3",
        title: "Ore Distribution",
        icon: "💎",
        tags: ["CSS"],
        description: "Distribute elements inside '.ores' evenly with space around them along the line.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"ores\">\n  <span>💎</span><span>💎</span>\n</div>", css: ".ores {\n  display: flex;\n  /* TODO: Set justify-content to space-around */\n}" },
        hints: ["Expected pattern: .ores { display: flex; justify-content: space-around; }"],
        answer: { css: ".ores {\n  display: flex;\n  justify-content: space-around;\n}" },
        targetImage: "/gameplay/cave-4/targets/q3.png"
      }
    ]
  },
  5: {
    title: "Deep Mineral Grid",
    questions: [
      {
        id: "c5-q1",
        title: "Fossil Matrix",
        icon: "🦴",
        tags: ["CSS"],
        description: "Turn the '.matrix' block into a standard CSS Grid container.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"matrix\">\n  <div>Amber</div><div>Bone</div>\n</div>", css: ".matrix {\n  /* TODO: Set display to grid */\n}" },
        hints: ["Expected pattern: .matrix { display: grid; }"],
        answer: { css: ".matrix {\n  display: grid;\n}" },
        targetImage: "/gameplay/cave-5/targets/q1.png"
      },
      {
        id: "c5-q2",
        title: "Vault Pockets",
        icon: "📦",
        tags: ["CSS"],
        description: "Explicitly divide the grid into two equal width columns using fractions.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"vault\">\n  <div>Left Pocket</div><div>Right Pocket</div>\n</div>", css: ".vault {\n  display: grid;\n  /* TODO: Set grid template for 2 equal columns */\n}" },
        hints: ["Expected pattern: .vault { display: grid; grid-template-columns: 1fr 1fr; }"],
        answer: { css: ".vault {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}" },
        targetImage: "/gameplay/cave-5/targets/q2.png"
      },
      {
        id: "c5-q3",
        title: "Fissure Gaps",
        icon: "🪨",
        tags: ["CSS"],
        description: "Add a consistent grid spacing gap of exactly 25px between grid blocks.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"fissure\">\n  <div>Wall A</div><div>Wall B</div>\n</div>", css: ".fissure {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  /* TODO: Set gap to 25px */\n}" },
        hints: ["Expected pattern: .fissure { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }"],
        answer: { css: ".fissure {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 25px;\n}" },
        targetImage: "/gameplay/cave-5/targets/q3.png"
      }
    ]
  },
  6: {
    title: "Claustrophobic Ratios",
    questions: [
      {
        id: "c6-q1",
        title: "Narrow Passage",
        icon: "↔️",
        tags: ["CSS"],
        description: "Create a media query ruleset for viewports up to a max-width of 768px. Change the background of '.passage' to #6b705c inside it.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"passage\"></div>", css: "/* TODO: Create media query for max-width 768px changing .passage */\n" },
        hints: ["Expected pattern: @media (max-width: 768px) { .passage { background: #6b705c; } }"],
        answer: { css: "@media (max-width: 768px) {\n  .passage {\n    background: #6b705c;\n  }\n}" },
        targetImage: "/gameplay/cave-6/targets/q1.png"
      },
      {
        id: "c6-q2",
        title: "Stacked Shaft",
        icon: "🪜",
        tags: ["CSS"],
        description: "Inside the provided mobile media query, stack the flex alignment direction rules into a column configuration.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"shaft\"><span>Top Rope</span><span>Anchor</span></div>", css: "@media (max-width: 500px) {\n  .shaft {\n    display: flex;\n    /* TODO: Set flex-direction to column */\n  }\n}" },
        hints: ["Expected pattern: @media (max-width: 500px) { .shaft { display: flex; flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) {\n  .shaft {\n    display: flex;\n    flex-direction: column;\n  }\n}" },
        targetImage: "/gameplay/cave-6/targets/q2.png"
      },
      {
        id: "c6-q3",
        title: "Chamber Depth",
        icon: "📏",
        tags: ["CSS"],
        description: "Force the '.chamber' element width rule to match exactly 100% of the horizontal viewport screen scale using vw.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"chamber\"></div>", css: ".chamber {\n  /* TODO: Set width to 100vw */\n  height: 80px;\n}" },
        hints: ["Expected pattern: .chamber { width: 100vw; height: 80px; }"],
        answer: { css: ".chamber {\n  width: 100vw;\n  height: 80px;\n}" },
        targetImage: "/gameplay/cave-6/targets/q3.png"
      }
    ]
  },
  7: {
    title: "Subterranean Shifts",
    questions: [
      {
        id: "c7-q1",
        title: "Dust Blur",
        icon: "🌫️",
        tags: ["CSS"],
        description: "Apply a standard CSS visual rendering filter targeting a blur at 5px strength on '.dust'.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"dust\">Particulates</div>", css: ".dust {\n  /* TODO: Apply a 5px blur filter */\n}" },
        hints: ["Expected pattern: .dust { filter: blur(5px); }"],
        answer: { css: ".dust {\n  filter: blur(5px);\n}" },
        targetImage: "/gameplay/cave-7/targets/q1.png"
      },
      {
        id: "c7-q2",
        title: "Tremor Glide",
        icon: "🫨",
        tags: ["CSS"],
        description: "Add a transition declaration targeting transform operations over exactly 0.4 seconds duration.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"tremor\">🪨</div>", css: ".tremor {\n  /* TODO: Add a 0.4s transition for transform */\n}\n.tremor:hover { transform: translateX(15px); }" },
        hints: ["Expected pattern: .tremor { transition: transform 0.4s; } .tremor:hover { transform: translateX(15px); }"],
        answer: { css: ".tremor {\n  transition: transform 0.4s;\n}\n.tremor:hover { transform: translateX(15px); }" },
        targetImage: "/gameplay/cave-7/targets/q2.png"
      },
      {
        id: "c7-q3",
        title: "Geyser Cycle",
        icon: "💨",
        tags: ["CSS"],
        description: "Bind the keyframe named 'burst' to loop infinitely over an uninterrupted 4-second linear timeline window.",
        xp: 100,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"geyser\">💨</div>", css: ".geyser {\n  /* TODO: Attach burst animation, 4s, linear, infinite loop */\n}\n@keyframes burst { 50% { transform: translateY(-30px); } }" },
        hints: ["Expected pattern: .geyser { animation: burst 4s linear infinite; } @keyframes burst { 50% { transform: translateY(-30px); } }"],
        answer: { css: ".geyser {\n  animation: burst 4s linear infinite;\n}\n@keyframes burst { 50% { transform: translateY(-30px); } }" },
        targetImage: "/gameplay/cave-7/targets/q3.png"
      }
    ]
  },
  8: {
    title: "Seismic Logic",
    questions: [
      {
        id: "c8-q1",
        title: "Gas Detection",
        icon: "☣️",
        tags: ["JS"],
        description: "Write an evaluation condition block that reassigns hazard to true only if the variable gasLevel breaks past 50.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let gasLevel = 65;\nlet hazard = false;\n// TODO: Set hazard to true if gasLevel > 50" },
        hints: ["Expected pattern: if (gasLevel > 50) { hazard = true; }"],
        answer: { js: "if (gasLevel > 50) {\n  hazard = true;\n}" },
        targetImage: "/gameplay/cave-8/targets/q1.png"
      },
      {
        id: "c8-q2",
        title: "Echo Distance",
        icon: "🔊",
        tags: ["JS"],
        description: "Implement return execution details inside 'calcDistance' multiplying parameter instance speed by time.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "function calcDistance(speed, time) {\n  // TODO: Return speed multiplied by time\n}" },
        hints: ["Expected pattern: function calcDistance(speed, time) { return speed * time; }"],
        answer: { js: "function calcDistance(speed, time) {\n  return speed * time;\n}" },
        targetImage: "/gameplay/cave-8/targets/q2.png"
      },
      {
        id: "c8-q3",
        title: "Unstable Crust",
        icon: "⚠️",
        tags: ["JS"],
        description: "Refactor code configurations to assemble an arrow syntax constant execution tracking pointer evaluating true if target frequency exceeds 12.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "// TODO: Create const arrow function isUnstable taking frequency evaluating frequency > 12" },
        hints: ["Expected pattern: const isUnstable = (frequency) => frequency > 12;"],
        answer: { js: "const isUnstable = (frequency) => frequency > 12;" },
        targetImage: "/gameplay/cave-8/targets/q3.png"
      }
    ]
  },
  9: {
    title: "Gate Mechanisms",
    questions: [
      {
        id: "c9-q1",
        title: "Lever Release",
        icon: "🕹️",
        tags: ["JS"],
        description: "Target the selected operational node instance and reset the assigned structural text content string explicitly to reading value 'UNLOCKED'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"gate\">LOCKED</div>", css: "", js: "const gate = document.getElementById('gate');\n// TODO: Set textContent to 'UNLOCKED'" },
        hints: ["Expected pattern: gate.textContent = 'UNLOCKED';"],
        answer: { js: "gate.textContent = 'UNLOCKED';" },
        targetImage: "/gameplay/cave-9/targets/q1.png"
      },
      {
        id: "c9-q2",
        title: "Reveal Shaft",
        icon: "🗺️",
        tags: ["JS"],
        description: "Access structural visibility mechanics to modify internal styling property layouts, setting display strictly value execution to 'block'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"shaft\" style=\"display:none;\">HIDDEN WAY</div>", css: "", js: "const shaft = document.getElementById('shaft');\n// TODO: Change style.display to 'block'" },
        hints: ["Expected pattern: shaft.style.display = 'block';"],
        answer: { js: "shaft.style.display = 'block';" },
        targetImage: "/gameplay/cave-9/targets/q2.png"
      },
      {
        id: "c9-q3",
        title: "Detonation Trigger",
        icon: "💥",
        tags: ["JS"],
        description: "Establish tracking listeners monitoring target button interactions calling logic operations pointing to tracking functional parameter pointer 'blast'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "<button id=\"detonate\">Detonate</button>", css: "", js: "const detonate = document.getElementById('detonate');\nfunction blast() { console.log(\"Clearance complete.\"); }\n// TODO: Add click event listener to detonate executing blast" },
        hints: ["Expected pattern: detonate.addEventListener('click', blast);"],
        answer: { js: "detonate.addEventListener('click', blast);" },
        targetImage: "/gameplay/cave-9/targets/q3.png"
      }
    ]
  },
  10: {
    title: "Speleologist's Archive",
    questions: [
      {
        id: "c10-q1",
        title: "Secure Specimen",
        icon: "🧪",
        tags: ["JS"],
        description: "Run standard structural manipulation stack rules appending target string entity array data reading value 'Quartz' directly to the back end indexing edge layer.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let pouch = ['Geode'];\n// TODO: Push 'Quartz' into array data stack" },
        hints: ["Expected pattern: pouch.push('Quartz');"],
        answer: { js: "pouch.push('Quartz');" },
        targetImage: "/gameplay/cave-10/targets/q1.png"
      },
      {
        id: "c10-q2",
        title: "Filter Pathing",
        icon: "🗺️",
        tags: ["JS"],
        description: "Execute scanning filters tracking conditional arrays extraction targeting values strictly matching array item value bounds of 'stable'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let paths = ['unstable', 'stable', 'blocked', 'stable'];\n// TODO: Filter elements matching 'stable' assigning results into const path tracker 'clear'" },
        hints: ["Expected pattern: const clear = paths.filter(p => p === 'stable');"],
        answer: { js: "const clear = paths.filter(p => p === 'stable');" },
        targetImage: "/gameplay/cave-10/targets/q2.png"
      },
      {
        id: "c10-q3",
        title: "Telemetry Sync",
        icon: "📡",
        tags: ["JS"],
        description: "Call functional parsing iterations cycling linear map pointers explicitly looping operations target loops pointers to function configuration name instances pointing directly at 'syncNode'.",
        xp: 100,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let nodes = [101, 102, 103];\nfunction syncNode(id) { console.log(\"Syncing:\", id); }\n// TODO: Parse each element utilizing operational call structures forwarding data pointers down through loop parameters to target tracker 'syncNode'" },
        hints: ["Expected pattern: nodes.forEach(syncNode);"],
        answer: { js: "nodes.forEach(syncNode);" },
        targetImage: "/gameplay/cave-10/targets/q3.png"
      }
    ]
  }
};
