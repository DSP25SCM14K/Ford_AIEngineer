const rotatingText = document.getElementById("rotatingText");
const words = [
  "production AI systems",
  "feature pipelines",
  "RAG evaluation loops",
  "monitored model services",
  "data-driven decisions"
];

let wordIndex = 0;
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  rotatingText.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 420, easing: "ease-out" }
  );
  rotatingText.textContent = words[wordIndex];
}, 2200);

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((node) => revealObserver.observe(node));

const counters = document.querySelectorAll(".metric-value");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.count);
      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        entry.target.textContent = value;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.42 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const projects = [
  {
    title: "LangChain Chat with Search",
    tag: "GenAI Agent",
    category: "ai",
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    description: "LLM agent with LangChain and Groq using tool-calling for real-time web and Wikipedia queries with zero-shot and fusion prompting.",
    flow: ["Prompt", "Tool Call", "Search Context", "Response"]
  },
  {
    title: "AskMyStore",
    tag: "RAG",
    category: "ai",
    source: "https://github.com/devthedevil/AskMyStore",
    live: "https://askmystore.vercel.app/",
    description: "Agentic RAG assistant over store data using LangGraph orchestration, retrieval, and vector-search style grounding.",
    flow: ["Store Data", "Retriever", "Router", "Answer"]
  },
  {
    title: "TradeSentinel",
    tag: "AI Insights",
    category: "ai",
    source: "https://github.com/devthedevil/tradesentinel",
    live: "https://tradesentinel.vercel.app/",
    description: "AI-powered insights platform combining data-connected services with agentic analysis and production web delivery.",
    flow: ["Market Data", "Agents", "Risk Signals", "Insight UI"]
  },
  {
    title: "AgentFlow",
    tag: "Agent SDK",
    category: "ai",
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    description: "Agent orchestration patterns for multi-step tool use, planning, routing, and workflow automation.",
    flow: ["Goal", "Planner", "Tools", "Result"]
  },
  {
    title: "MCP",
    tag: "Protocol",
    category: "ai",
    source: "https://github.com/devthedevil/MCP",
    description: "Model Context Protocol exploration for connecting AI assistants with structured tools and service interfaces.",
    flow: ["Client", "Server", "Schema", "Action"]
  },
  {
    title: "Comparative Movie Recommendation Study",
    tag: "ML Research",
    category: "data",
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    live: "https://ieeexplore.ieee.org/document/10094480",
    extra: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view",
    description: "IEEE-published recommendation-system study covering feature engineering and improved error functions across collaborative, content-based, and hybrid models.",
    flow: ["Dataset", "Features", "Models", "Evaluation"]
  },
  {
    title: "Real-time Stock Market Analysis Pipeline",
    tag: "Streaming ML",
    category: "data",
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    description: "Event-driven data pipeline with Kafka-style ingest, processing, analytics, feature-pipeline patterns, and MLOps-style monitoring.",
    flow: ["Ingest", "Preprocess", "Feature Flow", "Analytics"]
  },
  {
    title: "CME MDP 3.0 Multicast Feed Handler",
    tag: "Systems",
    category: "systems",
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    description: "Low-level market-data feed handler focused on multicast processing, decode paths, and performance-aware publishing.",
    flow: ["Packets", "Decode", "Normalize", "Publish"]
  },
  {
    title: "Experimental Operating System",
    tag: "OS",
    category: "systems",
    source: "https://github.com/devthedevil/EXPOS",
    description: "Operating-system lab implementation exploring kernel, process, memory, syscall, and low-level systems fundamentals.",
    flow: ["Boot", "Kernel", "Memory", "Processes"]
  },
  {
    title: "Character Device Driver",
    tag: "Kernel",
    category: "systems",
    source: "https://github.com/devthedevil/Character-Device-Driver",
    description: "Linux character device driver project demonstrating kernel module structure, device nodes, and user-space I/O.",
    flow: ["Kernel Module", "Device Node", "Read/Write", "User Space"]
  },
  {
    title: "16-Bit RISC Processor",
    tag: "Hardware",
    category: "systems",
    source: "https://github.com/devthedevil/Hardware-lab",
    description: "Hardware-lab project covering digital design, datapath thinking, control logic, and instruction-level architecture.",
    flow: ["ISA", "Datapath", "Control", "Execution"]
  },
  {
    title: "STRANGERS",
    tag: "Application",
    category: "systems",
    source: "https://github.com/devthedevil/Strangers",
    description: "Application project demonstrating product engineering, feature development, and user-facing delivery.",
    flow: ["Idea", "Build", "Interface", "Release"]
  },
  {
    title: "HireLoop",
    tag: "Workflow AI",
    category: "ai",
    source: "https://github.com/devthedevil/hireloop",
    description: "Hiring workflow project connected to candidate flow, matching signals, and operational decision support.",
    flow: ["Candidate", "Workflow", "Signals", "Decision"]
  },
  {
    title: "Pitch Perfect",
    tag: "iOS",
    category: "mobile",
    source: "https://github.com/devthedevil/Pitch_Perfect",
    description: "iOS app focused on audio capture, playback transformation, and mobile user experience fundamentals.",
    flow: ["Record", "Transform", "Playback", "Share"]
  },
  {
    title: "TicTacToe Android App",
    tag: "Android",
    category: "mobile",
    source: "https://github.com/devthedevil/TicTacToe-Game",
    description: "Android game project implementing turn logic, interaction state, win detection, and mobile UI flow.",
    flow: ["Board", "Turns", "Win Check", "Reset"]
  }
];

const projectGrid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalTag = document.getElementById("modalTag");
const modalBody = document.getElementById("modalBody");
const modalFlow = document.getElementById("modalFlow");
const modalActions = document.getElementById("modalActions");
const modalClose = document.getElementById("modalClose");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  projectGrid.innerHTML = "";

  visibleProjects.forEach((project, index) => {
    const article = document.createElement("article");
    article.className = "project-card reveal visible";
    article.style.transitionDelay = `${Math.min(index * 35, 220)}ms`;
    article.innerHTML = `
      <div>
        <span class="project-tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
      <div class="project-links">
        <button type="button" data-title="${project.title}">Demo</button>
        <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
        ${project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Live</a>` : ""}
        ${project.extra ? `<a href="${project.extra}" target="_blank" rel="noreferrer">Certificate</a>` : ""}
      </div>
    `;
    article.querySelector("button").addEventListener("click", () => openProject(project));
    projectGrid.appendChild(article);
  });
}

function openProject(project) {
  modalTitle.textContent = project.title;
  modalTag.textContent = `${project.tag} Demo`;
  modalBody.textContent = project.description;
  modalFlow.innerHTML = project.flow.map((item) => `<span>${item}</span>`).join("");
  modalActions.innerHTML = `
    <a href="${project.source}" target="_blank" rel="noreferrer">Source Code</a>
    ${project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Live Demo</a>` : ""}
    ${project.extra ? `<a href="${project.extra}" target="_blank" rel="noreferrer">Certificate</a>` : ""}
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

renderProjects();

const canvas = document.getElementById("telemetryCanvas");
const ctx = canvas.getContext("2d");
let traces = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  seedTraces();
}

function seedTraces() {
  const lanes = Math.max(7, Math.floor(window.innerHeight / 105));
  traces = Array.from({ length: lanes * 8 }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: 72 + (index % lanes) * ((window.innerHeight - 144) / lanes) + Math.random() * 18,
    speed: 0.28 + Math.random() * 0.82,
    size: 1.8 + Math.random() * 3.2,
    tone: Math.random() > 0.70 ? "amber" : Math.random() > 0.42 ? "cyan" : "blue"
  }));
}

function drawTelemetry() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.lineWidth = 1;

  for (let y = 90; y < window.innerHeight; y += 112) {
    ctx.strokeStyle = "rgba(124,214,255,0.045)";
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= window.innerWidth; x += 58) {
      ctx.lineTo(x, y + Math.sin((x + performance.now() * 0.025) / 112) * 11);
    }
    ctx.stroke();
  }

  traces.forEach((trace) => {
    trace.x += trace.speed;
    if (trace.x > window.innerWidth + 20) trace.x = -20;
    const color = trace.tone === "amber" ? "255, 200, 87" : trace.tone === "cyan" ? "56, 228, 255" : "31, 143, 255";
    const y = trace.y + Math.sin(trace.x / 88) * 8;
    ctx.fillStyle = `rgba(${color}, 0.78)`;
    ctx.beginPath();
    ctx.arc(trace.x, y, trace.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(${color}, 0.18)`;
    ctx.beginPath();
    ctx.moveTo(trace.x - 58, y);
    ctx.lineTo(trace.x, y);
    ctx.stroke();
  });

  requestAnimationFrame(drawTelemetry);
}

resizeCanvas();
drawTelemetry();
window.addEventListener("resize", resizeCanvas);
