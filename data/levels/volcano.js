export default {
  1: {
    title: "The Fire Pit",
    questions: [
      {
        id: "v1-q1",
        title: "Magma Chamber",
        icon: "🌋",
        tags: ["HTML"],
        description: "Create a div with class 'magma' to serve as the base of the volcano.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: Create a div with class 'magma' -->", css: ".magma { background: #d00000; height: 100px; width: 100%; }" },
        hints: ["Expected pattern: <div class=\"magma\"></div>"],
        answer: { html: "<div class=\"magma\"></div>" },
        targetImage: "/gameplay/volcano-1/targets/q1.png"
      },
      {
        id: "v1-q2",
        title: "Lava Alert",
        icon: "⚠️",
        tags: ["HTML"],
        description: "Wrap 'Eruption Imminent!' in an em tag to emphasize the warning.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<p><!-- TODO: Wrap in em tag -->Eruption Imminent!</p>", css: "em { color: #ffba08; font-style: italic; }" },
        hints: ["Expected pattern: <p><em>Eruption Imminent!</em></p>"],
        answer: { html: "<p><em>Eruption Imminent!</em></p>" },
        targetImage: "/gameplay/volcano-1/targets/q2.png"
      },
      {
        id: "v1-q3",
        title: "Escape Route",
        icon: "🏃",
        tags: ["HTML"],
        description: "Create a link pointing to '/safety' with the text 'Run to Safety'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: Anchor link to /safety -->", css: "a { color: #f48c06; }" },
        hints: ["Expected pattern: <a href=\"/safety\">Run to Safety</a>"],
        answer: { html: "<a href=\"/safety\">Run to Safety</a>" },
        targetImage: "/gameplay/volcano-1/targets/q3.png"
      }
    ]
  },
  2: {
    title: "Obsidian Collection",
    questions: [
      {
        id: "v2-q1",
        title: "Ash Cloud",
        icon: "☁️",
        tags: ["HTML"],
        description: "Add an image of an ash cloud with source '/ash.png' and alt text 'ash'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: img tag with src '/ash.png' -->", css: "img { width: 100px; }" },
        hints: ["Expected pattern: <img src=\"/ash.png\" alt=\"ash\" />"],
        answer: { html: "<img src=\"/ash.png\" alt=\"ash\" />" }
      },
      {
        id: "v2-q2",
        title: "Start Drill",
        icon: "🏗️",
        tags: ["HTML"],
        description: "Create a button of type 'button' with the text 'Start Drill'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: button tag -->", css: "button { background: #e85d04; }" },
        hints: ["Expected pattern: <button type=\"button\">Start Drill</button>"],
        answer: { html: "<button type=\"button\">Start Drill</button>" }
      },
      {
        id: "v2-q3",
        title: "Thermal Suit",
        icon: "🥽",
        tags: ["HTML"],
        description: "Create a checkbox input, checked by default.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<!-- TODO: input checkbox -->", css: "input { accent-color: #d00000; }" },
        hints: ["Expected pattern: <input type=\"checkbox\" checked />"],
        answer: { html: "<input type=\"checkbox\" checked />" }
      }
    ]
  },
  3: {
    title: "Molten CSS",
    questions: [
      {
        id: "v3-q1",
        title: "Lava Glow",
        icon: "✨",
        tags: ["CSS"],
        description: "Set the text color of '.lava-text' to #fca311.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<h2 class=\"lava-text\">Magma</h2>", css: ".lava-text { /* TODO: color */ }" },
        hints: ["Expected pattern: .lava-text { color: #fca311; }"],
        answer: { css: ".lava-text { color: #fca311; }" }
      },
      {
        id: "v3-q2",
        title: "Igneous Rock",
        icon: "🪨",
        tags: ["CSS"],
        description: "Give '.rock' a background-color of #370617.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"rock\"></div>", css: ".rock { /* TODO: background */ }" },
        hints: ["Expected pattern: .rock { background-color: #370617; }"],
        answer: { css: ".rock { background-color: #370617; }" }
      },
      {
        id: "v3-q3",
        title: "Vent Border",
        icon: "🔥",
        tags: ["CSS"],
        description: "Set a 4px solid red (#d00000) border for '.vent'.",
        xp: 100,
        difficulty: "Easy",
        starterCode: { html: "<div class=\"vent\"></div>", css: ".vent { /* TODO: border */ }" },
        hints: ["Expected pattern: .vent { border: 4px solid #d00000; }"],
        answer: { css: ".vent { border: 4px solid #d00000; }" }
      }
    ]
  },
  4: {
    title: "Flowing Lava Flex",
    questions: [
      {
        id: "v4-q1",
        title: "Lava Flow",
        icon: "〰️",
        tags: ["CSS"],
        description: "Make '.flow' a flex container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"flow\"></div>", css: ".flow { /* TODO: display flex */ }" },
        hints: ["Expected pattern: .flow { display: flex; }"],
        answer: { css: ".flow { display: flex; }" }
      },
      {
        id: "v4-q2",
        title: "Magma Alignment",
        icon: "📍",
        tags: ["CSS"],
        description: "Align items to 'center' in the '.magma-stream' flex container.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"magma-stream\"></div>", css: ".magma-stream { display: flex; /* TODO: align-items */ }" },
        hints: ["Expected pattern: .magma-stream { display: flex; align-items: center; }"],
        answer: { css: ".magma-stream { display: flex; align-items: center; }" }
      },
      {
        id: "v4-q3",
        title: "Debris Spread",
        icon: "☄️",
        tags: ["CSS"],
        description: "Justify content to 'space-around' in '.debris'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"debris\"></div>", css: ".debris { display: flex; /* TODO: justify-content */ }" },
        hints: ["Expected pattern: .debris { display: flex; justify-content: space-around; }"],
        answer: { css: ".debris { display: flex; justify-content: space-around; }" }
      }
    ]
  },
  5: {
    title: "Tectonic Grid",
    questions: [
      {
        id: "v5-q1",
        title: "Tectonic Plates",
        icon: "🧩",
        tags: ["CSS"],
        description: "Set '.plates' to display: grid.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"plates\"></div>", css: ".plates { /* TODO: grid */ }" },
        hints: ["Expected pattern: .plates { display: grid; }"],
        answer: { css: ".plates { display: grid; }" }
      },
      {
        id: "v5-q2",
        title: "Plate Rows",
        icon: "🏗️",
        tags: ["CSS"],
        description: "Create two equal columns using grid-template-columns: 1fr 1fr.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"grid\"></div>", css: ".grid { display: grid; /* TODO: columns */ }" },
        hints: ["Expected pattern: .grid { display: grid; grid-template-columns: 1fr 1fr; }"],
        answer: { css: ".grid { display: grid; grid-template-columns: 1fr 1fr; }" }
      },
      {
        id: "v5-q3",
        title: "Crust Gap",
        icon: "📉",
        tags: ["CSS"],
        description: "Add a 'gap' of 20px between grid items.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"crust\"></div>", css: ".crust { display: grid; /* TODO: gap */ }" },
        hints: ["Expected pattern: .crust { display: grid; gap: 20px; }"],
        answer: { css: ".crust { display: grid; gap: 20px; }" }
      }
    ]
  },
  6: {
    title: "Heat Wave Responsive",
    questions: [
      {
        id: "v6-q1",
        title: "Heat Wave",
        icon: "🌡️",
        tags: ["CSS"],
        description: "Media query for max-width 768px changing background to #ffb703.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { html: "<div class=\"surface\"></div>", css: "/* TODO: media query */" },
        hints: ["Expected pattern: @media (max-width: 768px) { .surface { background: #ffb703; } }"],
        answer: { css: "@media (max-width: 768px) { .surface { background: #ffb703; } }" }
      },
      {
        id: "v6-q2",
        title: "Mobile Vent",
        icon: "📱",
        tags: ["CSS"],
        description: "Stack flex items in column for screen < 500px.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { css: "@media (max-width: 500px) { .vent { /* TODO: column */ } }" },
        hints: ["Expected pattern: @media (max-width: 500px) { .vent { flex-direction: column; } }"],
        answer: { css: "@media (max-width: 500px) { .vent { flex-direction: column; } }" }
      },
      {
        id: "v6-q3",
        title: "Full Blast",
        icon: "📏",
        tags: ["CSS"],
        description: "Set width to 100vw.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { css: ".blast { width: /* TODO: 100vw */ }" },
        hints: ["Expected pattern: .blast { width: 100vw; }"],
        answer: { css: ".blast { width: 100vw; }" }
      }
    ]
  },
  7: {
    title: "Ash Cloud Effects",
    questions: [
      {
        id: "v7-q1",
        title: "Ash Filter",
        icon: "🌫️",
        tags: ["CSS"],
        description: "Apply grayscale(50%) filter to '.ash-fall'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { css: ".ash-fall { filter: /* TODO: grayscale */ }" },
        hints: ["Expected pattern: .ash-fall { filter: grayscale(50%); }"],
        answer: { css: ".ash-fall { filter: grayscale(50%); }" }
      },
      {
        id: "v7-q2",
        title: "Eruption Fade",
        icon: "💨",
        tags: ["CSS"],
        description: "Add transition of 'opacity 0.5s' to '.eruption'.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { css: ".eruption { transition: /* TODO: opacity */ }" },
        hints: ["Expected pattern: .eruption { transition: opacity 0.5s; }"],
        answer: { css: ".eruption { transition: opacity 0.5s; }" }
      },
      {
        id: "v7-q3",
        title: "Lava Pulse",
        icon: "💓",
        tags: ["CSS"],
        description: "Animate 'pulse' 2s infinite.",
        xp: 150,
        difficulty: "Medium",
        starterCode: { css: ".lava { animation: /* TODO: pulse */ }" },
        hints: ["Expected pattern: .lava { animation: pulse 2s infinite; }"],
        answer: { css: ".lava { animation: pulse 2s infinite; }" }
      }
    ]
  },
  8: {
    title: "Thermal Logic",
    questions: [
      {
        id: "v8-q1",
        title: "Temperature Check",
        icon: "🌡️",
        tags: ["JS"],
        description: "If temp > 1000, set 'danger' to true.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "let temp = 1200; let danger = false; // TODO: if" },
        hints: ["Expected pattern: if (temp > 1000) { danger = true; }"],
        answer: { js: "if (temp > 1000) { danger = true; }" }
      },
      {
        id: "v8-q2",
        title: "Magma Volume",
        icon: "🧮",
        tags: ["JS"],
        description: "Function 'calcVolume' returning width * height.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "function calcVolume(w, h) { /* TODO: return */ }" },
        hints: ["Expected pattern: function calcVolume(w, h) { return w * h; }"],
        answer: { js: "function calcVolume(w, h) { return w * h; }" }
      },
      {
        id: "v8-q3",
        title: "Danger Level",
        icon: "⚠️",
        tags: ["JS"],
        description: "Arrow function 'isHot' returning true if t > 800.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "const isHot = (t) => /* TODO */" },
        hints: ["Expected pattern: const isHot = (t) => t > 800;"],
        answer: { js: "const isHot = (t) => t > 800;" }
      }
    ]
  },
  9: {
    title: "Vent Automation",
    questions: [
      {
        id: "v9-q1",
        title: "Vent Control",
        icon: "🔓",
        tags: ["JS"],
        description: "Set textContent of 'vent' to 'Open'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "const vent = document.getElementById('vent'); // TODO: textContent" },
        hints: ["Expected pattern: vent.textContent = 'Open';"],
        answer: { js: "vent.textContent = 'Open';" }
      },
      {
        id: "v9-q2",
        title: "Show Lava",
        icon: "🔥",
        tags: ["JS"],
        description: "Set display style to 'block'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "const lava = document.getElementById('lava'); // TODO: style.display" },
        hints: ["Expected pattern: lava.style.display = 'block';"],
        answer: { js: "lava.style.display = 'block';" }
      },
      {
        id: "v9-q3",
        title: "Eruption Trigger",
        icon: "🕹️",
        tags: ["JS"],
        description: "Add click listener to 'btn' calling 'erupt'.",
        xp: 200,
        difficulty: "Hard",
        starterCode: { js: "const btn = document.getElementById('btn'); // TODO: addEventListener" },
        hints: ["Expected pattern: btn.addEventListener('click', erupt);"],
        answer: { js: "btn.addEventListener('click', erupt);" }
      }
    ]
  },
  10: {
    title: "Seismic Analysis",
    questions: [
      {
        id: "v10-q1",
        title: "Rock Storage",
        icon: "📦",
        tags: ["JS"],
        description: "Push 'Basalt' to 'rocks' array.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { js: "let rocks = ['Obsidian']; // TODO: push" },
        hints: ["Expected pattern: rocks.push('Basalt');"],
        answer: { js: "rocks.push('Basalt');" }
      },
      {
        id: "v10-q2",
        title: "Filter Magma",
        icon: "🧬",
        tags: ["JS"],
        description: "Filter 'temps' for > 900.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { js: "let temps = [500, 1000]; // TODO: filter" },
        hints: ["Expected pattern: const hot = temps.filter(t => t > 900);"],
        answer: { js: "const hot = temps.filter(t => t > 900);" }
      },
      {
        id: "v10-q3",
        title: "Log Seismic Data",
        icon: "📊",
        tags: ["JS"],
        description: "Use forEach to call 'logData'.",
        xp: 250,
        difficulty: "Hard",
        starterCode: { js: "let data = [1, 2]; // TODO: forEach" },
        hints: ["Expected pattern: data.forEach(logData);"],
        answer: { js: "data.forEach(logData);" }
      }
    ]
  }
};
