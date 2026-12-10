export default {
  1: {
    title: "Cloud Nine",
    questions: [
      {
        id: "s1-q1",
        title: "Nimbus Base",
        icon: "☁️",
        tags: ["HTML"],
        description: "Create a div with class 'cloud' to form a base cloud.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: ".cloud { background: white; width: 100px; height: 50px; border-radius: 20px; }" },
        hints: ["Expected pattern: <div class=\"cloud\"></div>"],
        answer: { html: "<div class=\"cloud\"></div>" },
        targetImage: "/gameplay/sky-1/targets/q1.png"
      },
      {
        id: "s1-q2",
        title: "Sunlight Alert",
        icon: "☀️",
        tags: ["HTML"],
        description: "Wrap 'Sunlight detected!' in a strong tag.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p>Sunlight detected!</p>", css: "strong { color: #ffba08; }" },
        hints: ["Expected pattern: <p><strong>Sunlight detected!</strong></p>"],
        answer: { html: "<p><strong>Sunlight detected!</strong></p>" },
        targetImage: "/gameplay/sky-1/targets/q2.png"
      },
      {
        id: "s1-q3",
        title: "Take Off",
        icon: "✈️",
        tags: ["HTML"],
        description: "Create a link pointing to '/ascend' with text 'Take Off'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "a { color: #00b4d8; }" },
        hints: ["Expected pattern: <a href=\"/ascend\">Take Off</a>"],
        answer: { html: "<a href=\"/ascend\">Take Off</a>" },
        targetImage: "/gameplay/sky-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Aviation Basics",
    questions: [
      {
        id: "s2-q1",
        title: "Bird Spot",
        icon: "🦅",
        tags: ["HTML"],
        description: "Add an img tag with src '/bird.png' and alt 'bird'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "img { width: 50px; opacity: 0.95; }" },
        hints: ["Expected pattern: <img src=\"/bird.png\" alt=\"bird\" />"],
        answer: { html: "<img src=\"/bird.png\" alt=\"bird\" />" },
        targetImage: "/gameplay/sky-2/targets/q1.png"
      },
      {
        id: "s2-q2",
        title: "Propeller Start",
        icon: "⚙️",
        tags: ["HTML"],
        description: "Create a button of type 'button' with text 'Start Propeller'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "button { background: #90e0ef; border: none; padding: 12px; color: #03045e; }" },
        hints: ["Expected pattern: <button type=\"button\">Start Propeller</button>"],
        answer: { html: "<button type=\"button\">Start Propeller</button>" },
        targetImage: "/gameplay/sky-2/targets/q2.png"
      },
      {
        id: "s2-q3",
        title: "Oxygen Mask",
        icon: "🤿",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "", css: "input[type=\"checkbox\"] { accent-color: #0077b6; transform: scale(1.3); }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" },
        targetImage: "/gameplay/sky-2/targets/q3.png"
      }
    ]
  },
  3: {
    title: "Atmospheric CSS",
    questions: [
      {
        id: "s3-q1",
        title: "Sky Blue",
        icon: "🌌",
        tags: ["CSS"],
        description: "Set text color of '.sky-text' to #00b4d8.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h2 class=\"sky-text\">High Altitude</h2>", css: ".sky-text {\n  /* TODO: Set color to #00b4d8 */\n}" },
        hints: ["Expected pattern: .sky-text { color: #00b4d8; }"],
        answer: { css: ".sky-text {\n  color: #00b4d8;\n}" },
        targetImage: "/gameplay/sky-3/targets/q1.png"
      },
      {
        id: "s3-q2",
        title: "Horizon Line",
        icon: "🌅",
        tags: ["CSS"],
        description: "Give '.horizon' a background-color of #ff9e00.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"horizon\">Stratosphere Edge</div>", css: ".horizon {\n  width: 140px;\n  height: 50px;\n  /* TODO: Set background-color to #ff9e00 */\n}" },
        hints: ["Expected pattern: .horizon { width: 140px; height: 50px; background-color: #ff9e00; }"],
        answer: { css: ".horizon {\n  width: 140px;\n  height: 50px;\n  background-color: #ff9e00;\n}" },
        targetImage: "/gameplay/sky-3/targets/q2.png"
      },
      {
        id: "s3-q3",
        title: "Wing Tip",
        icon: "🛩️",
        tags: ["CSS"],
        description: "Set a 3px solid white (#ffffff) border for '.wing'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"wing\">Aileron Flap</div>", css: ".wing {\n  padding: 10px;\n  /* TODO: Set a 3px solid #ffffff border */\n}" },
        hints: ["Expected pattern: .wing { padding: 10px; border: 3px solid #ffffff; }"],
        answer: { css: ".wing {\n  padding: 10px;\n  border: 3px solid #ffffff;\n}" },
        targetImage: "/gameplay/sky-3/targets/q3.png"
      }
    ]
  },
  4: {
    title: "Soaring Flexbox",
    questions: [
      {
        id: "s4-q1",
        title: "Formation Flight",
        icon: "🦢",
        tags: ["CSS"],
        description: "Make '.formation' a flex container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"formation\">\n  <span>🦅</span><span>🦅</span>\n</div>", css: ".formation {\n  /* TODO: Set display to flex */\n}" },
        hints: ["Expected pattern: .formation { display: flex; }"],
        answer: { css: ".formation {\n  display: flex;\n}" },
        targetImage: "/gameplay/sky-4/targets/q1.png"
      },
      {
        id: "s4-q2",
        title: "Altitude Sync",
        icon: "⬆️",
        tags: ["CSS"],
        description: "Align items to 'center' in '.flight-path'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"flight-path\">\n  <span>✈️</span>\n</div>", css: ".flight-path {\n  display: flex;\n  height: 120px;\n  /* TODO: Align items vertically to center */\n}" },
        hints: ["Expected pattern: .flight-path { display: flex; height: 120px; align-items: center; }"],
        answer: { css: ".flight-path {\n  display: flex;\n  height: 120px;\n  align-items: center;\n}" },
        targetImage: "/gameplay/sky-4/targets/q2.png"
      },
      {
        id: "s4-q3",
        title: "Drift Spacing",
        icon: "🌬️",
        tags: ["CSS"],
        description: "Justify content to 'space-between' in '.drift'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"drift\">\n  <span>☁️</span><span>☁️</span>\n</div>", css: ".drift {\n  display: flex;\n  /* TODO: Set justify-content to space-between */\n}" },
        hints: ["Expected pattern: .drift { display: flex; justify-content: space-between; }"],
        answer: { css: ".drift {\n  display: flex;\n  justify-content: space-between;\n}" },
        targetImage: "/gameplay/sky-4/targets/q3.png"
      }
    ]
  },
  5: {
    title: "Air Traffic Grid",
    questions: [
      {
        id: "s5-q1",
        title: "Runway Grid",
        icon: "✈️",
        tags: ["CSS"],
        description: "Set '.runway' to display: grid.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"runway\">\n  <div>Terminal 1</div><div>Terminal 2</div>\n</div>", css: ".runway {\n  /* TODO: Set display to grid */\n}" },
        hints: ["Expected pattern: .runway { display: grid; }"],
        answer: { css: ".runway {\n  display: grid;\n}" },
        targetImage: "/gameplay/sky-5/targets/q1.png"
      },
      {
        id: "s5-q2",
        title: "Hangar Bays",
        icon: "🏗️",
        tags: ["CSS"],
        description: "Create three equal columns using grid-template-columns: 1fr 1fr 1fr.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"hangar\">\n  <div>Bay A</div><div>Bay B</div><div>Bay C</div>\n</div>", css: ".hangar {\n  display: grid;\n  /* TODO: Set grid template for 3 equal columns */\n}" },
        hints: ["Expected pattern: .hangar { display: grid; grid-template-columns: 1fr 1fr 1fr; }"],
        answer: { css: ".hangar {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}" },
        targetImage: "/gameplay/sky-5/targets/q2.png"
      },
      {
        id: "s5-q3",
        title: "Safe Buffer",
        icon: "🚧",
        tags: ["CSS"],
        description: "Add a 'gap' of 30px between grid items.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"buffer\">\n  <div>Zone 1</div><div>Zone 2</div>\n</div>", css: ".buffer {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  /* TODO: Set gap to 30px */\n}" },
        hints: ["Expected pattern: .buffer { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }"],
        answer: { css: ".buffer {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n}" },
        targetImage: "/gameplay/sky-5/targets/q3.png"
      }
    ]
  },
  6: {
    title: "High-Altitude Responsive",
    questions: [
      {
        id: "s6-q1",
        title: "Turbulence View",
        icon: "🌩️",
        tags: ["CSS"],
        description: "Media query for max-width 768px changing background to #90e0ef.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"sky\"></div>", css: "/* TODO: Create media query for max-width 768px changing .sky */\n" },
        hints: ["Expected pattern: @media (max-width: 768px) { .sky { background: #90e0ef; } }"],
        answer: { css: "@media (max-width: 768px) {\n  .sky {\n    background: #90e0ef;\n  }\n}" },
        targetImage: "/gameplay/sky-6/targets/q1.png"
      },
      {
        id: "s6-q2",
        title: "Vertical Ascent",
        icon: "🚀",
        tags: ["CSS"],
        description: "Stack flex items in column for screen < 500px.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"ascent\"><span>Ship 1</span><span>Ship 2</span></div>", css: "@media (max-width: 500px) {\n  .ascent {\n    display: flex;\n    /* TODO: Set flex-direction to column */\n  }\n}" },
        hints: ["Expected pattern: @media (max-width: 500px) { .ascent { display: flex; flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) {\n  .ascent {\n    display: flex;\n    flex-direction: column;\n  }\n}" },
        targetImage: "/gameplay/sky-6/targets/q2.png"
      },
      {
        id: "s6-q3",
        title: "Wide Horizon",
        icon: "🌍",
        tags: ["CSS"],
        description: "Set width to 100vw.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"wide\"></div>", css: ".wide {\n  /* TODO: Set width to 100vw */\n  height: 60px;\n}" },
        hints: ["Expected pattern: .wide { width: 100vw; height: 60px; }"],
        answer: { css: ".wide {\n  width: 100vw;\n  height: 60px;\n}" },
        targetImage: "/gameplay/sky-6/targets/q3.png"
      }
    ]
  },
  7: {
    title: "Aero Dynamics",
    questions: [
      {
        id: "s7-q1",
        title: "Fog Effect",
        icon: "🌫️",
        tags: ["CSS"],
        description: "Apply blur(2px) filter to '.fog'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"fog\">Cloud Bank</div>", css: ".fog {\n  /* TODO: Apply a 2px blur filter */\n}" },
        hints: ["Expected pattern: .fog { filter: blur(2px); }"],
        answer: { css: ".fog {\n  filter: blur(2px);\n}" },
        targetImage: "/gameplay/sky-7/targets/q1.png"
      },
      {
        id: "s7-q2",
        title: "Landing Transition",
        icon: "🛬",
        tags: ["CSS"],
        description: "Add transition of 'transform 0.8s' to '.plane'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"plane\">🛬</div>", css: ".plane {\n  /* TODO: Add a 0.8s transition for transform */\n}\n.plane:hover { transform: scale(1.5); }" },
        hints: ["Expected pattern: .plane { transition: transform 0.8s; } .plane:hover { transform: scale(1.5); }"],
        answer: { css: ".plane {\n  transition: transform 0.8s;\n}\n.plane:hover { transform: scale(1.5); }" },
        targetImage: "/gameplay/sky-7/targets/q2.png"
      },
      {
        id: "s7-q3",
        title: "Propeller Spin",
        icon: "🔄",
        tags: ["CSS"],
        description: "Animate 'spin' 1s infinite.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"prop\">🚁</div>", css: ".prop {\n  /* TODO: Attach spin animation, 1s, linear, infinite loop */\n}\n@keyframes spin { 100% { transform: rotate(360deg); } }" },
        hints: ["Expected pattern: .prop { animation: spin 1s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } }"],
        answer: { css: ".prop {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin { 100% { transform: rotate(360deg); } }" },
        targetImage: "/gameplay/sky-7/targets/q3.png"
      }
    ]
  },
  8: {
    title: "Navigation Logic",
    questions: [
      {
        id: "s8-q1",
        title: "Altitude Check",
        icon: "📏",
        tags: ["JS"],
        description: "If alt > 30000, set 'oxygen' to false.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let alt = 35000;\nlet oxygen = true;\n// TODO: Set oxygen to false if alt > 30000" },
        hints: ["Expected pattern: if (alt > 30000) { oxygen = false; }"],
        answer: { js: "if (alt > 30000) {\n  oxygen = false;\n}" },
        targetImage: "/gameplay/sky-8/targets/q1.png"
      },
      {
        id: "s8-q2",
        title: "Speed Calcs",
        icon: "⚡",
        tags: ["JS"],
        description: "Function 'calcSpeed' returning distance / time.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "function calcSpeed(d, t) {\n  // TODO: Return d divided by t\n}" },
        hints: ["Expected pattern: function calcSpeed(d, t) { return d / t; }"],
        answer: { js: "function calcSpeed(d, t) {\n  return d / t;\n}" },
        targetImage: "/gameplay/sky-8/targets/q2.png"
      },
      {
        id: "s8-q3",
        title: "Clear Skies",
        icon: "✅",
        tags: ["JS"],
        description: "Arrow function 'isSafe' returning true if visibility > 5.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "// TODO: Create const arrow function isSafe taking parameter v evaluating v > 5" },
        hints: ["Expected pattern: const isSafe = (v) => v > 5;"],
        answer: { js: "const isSafe = (v) => v > 5;" },
        targetImage: "/gameplay/sky-8/targets/q3.png"
      }
    ]
  },
  9: {
    title: "Cockpit Automation",
    questions: [
      {
        id: "s9-q1",
        title: "Panel Toggle",
        icon: "🔘",
        tags: ["JS"],
        description: "Set textContent of 'display' to 'ON'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"display\">OFF</div>", css: "", js: "const display = document.getElementById('display');\n// TODO: Set textContent to 'ON'" },
        hints: ["Expected pattern: display.textContent = 'ON';"],
        answer: { js: "display.textContent = 'ON';" },
        targetImage: "/gameplay/sky-9/targets/q1.png"
      },
      {
        id: "s9-q2",
        title: "Radar View",
        icon: "📡",
        tags: ["JS"],
        description: "Set display style to 'block'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<div id=\"radar\" style=\"display:none;\">SCANNING</div>", css: "", js: "const radar = document.getElementById('radar');\n// TODO: Change style.display to 'block'" },
        hints: ["Expected pattern: radar.style.display = 'block';"],
        answer: { js: "radar.style.display = 'block';" },
        targetImage: "/gameplay/sky-9/targets/q2.png"
      },
      {
        id: "s9-q3",
        title: "Beacon Event",
        icon: "🚨",
        tags: ["JS"],
        description: "Add click listener to 'beacon' calling 'activate'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { html: "<button id=\"beacon\">Signal</button>", css: "", js: "const beacon = document.getElementById('beacon');\nfunction activate() { console.log(\"Radar pinged.\"); }\n// TODO: Add click event listener to beacon executing activate" },
        hints: ["Expected pattern: beacon.addEventListener('click', activate);"],
        answer: { js: "beacon.addEventListener('click', activate);" },
        targetImage: "/gameplay/sky-9/targets/q3.png"
      }
    ]
  },
  10: {
    title: "Flight Data Log",
    questions: [
      {
        id: "s10-q1",
        title: "Log Entries",
        icon: "📝",
        tags: ["JS"],
        description: "Push 'Landing' to 'flightLogs' array.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let logs = ['Takeoff'];\n// TODO: Push 'Landing' into array data stack" },
        hints: ["Expected pattern: logs.push('Landing');"],
        answer: { js: "logs.push('Landing');" },
        targetImage: "/gameplay/sky-10/targets/q1.png"
      },
      {
        id: "s10-q2",
        title: "Weather Filter",
        icon: "☔",
        tags: ["JS"],
        description: "Filter 'reports' for condition == 'clear'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let reports = ['rain', 'clear', 'fog', 'clear'];\n// TODO: Filter elements matching 'clear' assigning results into const safe tracking instance 'clear'" },
        hints: ["Expected pattern: const clear = reports.filter(r => r === 'clear');"],
        answer: { js: "const clear = reports.filter(r => r === 'clear');" },
        targetImage: "/gameplay/sky-10/targets/q2.png"
      },
      {
        id: "s10-q3",
        title: "Report Broadcast",
        icon: "📣",
        tags: ["JS"],
        description: "Use forEach to call 'broadcast'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { html: "", css: "", js: "let data = ['Alt high', 'Wind safe'];\nfunction broadcast(val) { console.log(\"Transmission:\", val); }\n// TODO: Parse each element utilizing operational call structures forwarding data pointers down through loop parameters to target tracker 'broadcast'" },
        hints: ["Expected pattern: data.forEach(broadcast);"],
        answer: { js: "data.forEach(broadcast);" },
        targetImage: "/gameplay/sky-10/targets/q3.png"
      }
    ]
  }
};
