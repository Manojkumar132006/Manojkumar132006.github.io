(() => {
  "use strict";

  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // 1. Theme Persistence
  const THEME_KEY = "mkl_portfolio_theme";
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f6f7f9" : "#0b0d10");
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
    showToast(`Theme switched to ${next}`);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 3. Copy Email Buttons
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "manojkumar132006@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  });

  // 4. Project Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  function applyFilter(filter) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === filter;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(/\s+/);
      card.hidden = filter !== "all" && !tags.includes(filter);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
  });

  // 5. Architecture Specification Modal
  const PROJECT_SPECS = {
    lattice: {
      tag: "SYSTEMS / AI INFRASTRUCTURE",
      title: "Lattice (lt) — AI-Native Context Layer",
      summary:
        "Co-located with standard .git/ repositories (inspired by Jujutsu jj). Eliminates context bloat and superficial line-diff churn by parsing source files into Tree-sitter Token Trees and serving symbol skeletons over an embedded MCP server.",
      metrics: [
        { label: "Language", value: "Rust (Single Binary)" },
        { label: "Context Savings", value: "90%+ Token Reduction" },
        { label: "Protocol", value: "Embedded MCP (stdio)" },
        { label: "Repository", value: "github.com/Manojkumar132006/lattice" },
      ],
      snippet: `lt init                    # Co-locate alongside .git/\nlt skeleton src/main.rs    # Emit signatures without function bodies\nlt diff                    # Semantic AST logic diff (ignores comments/fmt)\nlt mcp                     # Start stdio MCP server for coding agents`,
    },
    doppio: {
      tag: "SOLANA / ZERO-COPY DEFI",
      title: "Doppio — Self-Repaying Credit Protocol",
      summary:
        "Non-custodial Solana credit engine built with Pinocchio 0.8.4 (zero external dependencies, zero-copy deserialization). Users deposit LSTs like JitoSOL, draw against a hard 70% LTV limit, and let staking yield amortize debt epoch-by-epoch.",
      metrics: [
        { label: "Program ID (Devnet)", value: "4xu1Gz6G3zoEYqRffUNXcsfo4b4dDgEH5bRAm4UXmc3F" },
        { label: "Binary Footprint", value: "<20KB SBF Binary" },
        { label: "Verification", value: "28/28 LiteSVM Tests Passing" },
        { label: "Account Layout", value: "72B VaultPosition PDA / 64B Config PDA" },
      ],
      snippet: `// Shot 1: Lock yield-bearing JitoSOL collateral\n// Shot 2: Draw credit up to 70% LTV (Tag 4)\n// Crank : Harvest LST yield & amortize debt autonomously (Tag 5)`,
    },
    spindle: {
      tag: "AI AGENTS / NARRATIVE ENGINE",
      title: "Spindle — Constraint-Driven Narrative Intelligence",
      summary:
        "Integrates directly with Obsidian vaults via SHA-256 change detection and a Markdown/Wikilink AST parser. Enforces hard chronology, character mortality, and epistemic bounds with deterministic Python validators before any plot branch is proposed.",
      metrics: [
        { label: "Agent Pipeline", value: "8-Agent LangGraph Workflow" },
        { label: "Storage", value: "PostgreSQL 16 + pgvector" },
        { label: "Client", value: "Native TypeScript Obsidian Plugin" },
        { label: "Test Coverage", value: "50 Backend Unit/Integration Tests" },
      ],
      snippet: `spindle/backend/core/        # Constraint validators & canon commit service\nspindle/backend/ingestion/   # Wikilink AST, SHA-256 sync, ghost pruning\nspindle/obsidian-plugin/     # Desktop plugin, modals & vault scaffolder`,
    },
    sieve: {
      tag: "SECURITY / RUST + FASTAPI",
      title: "Sieve — Sensitive-Data-Exposure Scanner",
      summary:
        "End-to-end credential & PII scanner combining an async Rust CLI/TUI crawler (local folders, Docker images, web targets) with a Python/FastAPI detection server using GLiNER NER and pgvector similarity matching.",
      metrics: [
        { label: "Client", value: "Async Rust CLI + TUI" },
        { label: "Detection", value: "FastAPI + GLiNER NER + pgvector" },
        { label: "Transport Auth", value: "HMAC-SHA256 Signed Requests/Responses" },
        { label: "Privacy Guarantee", value: "Local Masking Before Transmission" },
      ],
      snippet: `[Rust CLI/TUI] --(local secret masking + HMAC-SHA256)--> [FastAPI + GLiNER + pgvector]\nNo raw secret ever crosses the network unmasked.`,
    },
    fort: {
      tag: "SOLANA / ENTERPRISE IDENTITY",
      title: "Fort — Self-Sovereign Identity & Provenance",
      summary:
        "Anchor 0.32.1 enterprise protocol on Solana Devnet providing biometric device key derivation (no seed phrases), sequential OwnershipRecord provenance chains, 64-bit team role permission bitmasks, M-of-N PoA governance, and guardian key recovery.",
      metrics: [
        { label: "Program ID (Devnet)", value: "FPMb6CKZ6hnpjSZ1WgkVToZAExe5hisjJ3VjYyDnaZ6M" },
        { label: "Test Suite", value: "57 Passing Tests" },
        { label: "Compliance", value: "Zero-PII (GDPR / DPDP Aligned)" },
        { label: "User Gas", value: "0 SOL (Sponsored Relayers)" },
      ],
      snippet: `Identity PDA      : [b"identity", controller.key()]\nAsset Provenance  : Sequential OwnershipRecord PDAs (seq = 0..n)\nAccess Control    : 64-bit Team Role Permission Bitmasks`,
    },
    medchain: {
      tag: "IEEE ICMACC 2026 / SOLIDITY",
      title: "MedChain — Decentralized Insurance Adjudication",
      summary:
        "Peer-reviewed paper co-authored and presented at IEEE ICMACC 2026 in collaboration with IIIT Hyderabad. Replaces opaque central insurance authorities with DAO-governed proof-of-authority claim adjudication and tamper-proof health record verification.",
      metrics: [
        { label: "Conference", value: "IEEE ICMACC 2026 (Presented)" },
        { label: "Smart Contracts", value: "Solidity + Hardhat + Ethers.js" },
        { label: "Governance", value: "DAO + Proof-of-Authority Quorum" },
        { label: "Institution", value: "IIIT Hyderabad Collaboration" },
      ],
      snippet: `Paper: "MedChain: A Blockchain-Based Decentralized Framework for Secure Health\nRecord Management and DAO-Governed Insurance Claim Adjudication"`,
    },
    vada: {
      tag: "GO / EVM DEVELOPER TOOLING",
      title: "Vada — Interactive Foundry CLI",
      summary:
        "Menu-driven Go wrapper over Foundry (forge, cast, anvil) supporting local Anvil, Sepolia, Mainnet, and custom RPCs, ABI function inspection, indexed key management, and guided contract deployment.",
      metrics: [
        { label: "Language", value: "Go 1.21+" },
        { label: "Toolchain", value: "Foundry (forge / cast / anvil)" },
        { label: "Networks", value: "Anvil, Sepolia, Mainnet, Custom RPC" },
        { label: "Repository", value: "github.com/Manojkumar132006/Vada" },
      ],
      snippet: `go build -o vada .\n./vada   # Guided network setup, ABI inspection & deployment`,
    },
    campus: {
      tag: "NEXT.JS / INTERACTIVE MAPS",
      title: "Campus Navigation — Interactive SVG + BFS Router",
      summary:
        "Static-exported Next.js & TypeScript campus map featuring BFS shortest-path routing across campus buildings, searchable club/room labeling, category filters, and a Hoodmaps-inspired visual mode toggle.",
      metrics: [
        { label: "Framework", value: "Next.js + TypeScript + Tailwind" },
        { label: "Routing", value: "Client-side BFS Algorithm" },
        { label: "Map Renderer", value: "Interactive Responsive SVG" },
        { label: "Repository", value: "github.com/Manojkumar132006/campus-navigation" },
      ],
      snippet: `Features: Classic <-> Hoodmaps View Toggle | Club Room Search | Static Export`,
    },
  };

  const specModal = document.getElementById("spec-modal");
  const specTag = document.getElementById("spec-modal-tag");
  const specTitle = document.getElementById("spec-modal-title");
  const specBody = document.getElementById("spec-modal-body");
  const specClose = document.getElementById("spec-modal-close");

  function openSpecModal(key) {
    const spec = PROJECT_SPECS[key];
    if (!spec || !specModal || !specBody) return;
    specTag.textContent = spec.tag;
    specTitle.textContent = spec.title;

    const kvHtml = spec.metrics
      .map(
        (m) => `
      <div class="spec-kv">
        <div class="spec-kv-label">${escapeHtml(m.label)}</div>
        <div class="spec-kv-val">${escapeHtml(m.value)}</div>
      </div>`
      )
      .join("");

    specBody.innerHTML = `
      <p style="margin:0;">${escapeHtml(spec.summary)}</p>
      <div class="spec-kv-grid">${kvHtml}</div>
      <pre><code>${escapeHtml(spec.snippet)}</code></pre>
    `;

    specModal.hidden = false;
    specClose.focus();
  }

  function closeSpecModal() {
    if (specModal) specModal.hidden = true;
  }

  document.querySelectorAll("[data-open-spec]").forEach((btn) => {
    btn.addEventListener("click", () => openSpecModal(btn.dataset.openSpec));
  });

  if (specClose) specClose.addEventListener("click", closeSpecModal);
  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  // 6. Command Palette (Cmd/Ctrl + K)
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const cmdTrigger = document.getElementById("cmd-trigger");

  const COMMANDS = [
    { label: "Jump to Selected Systems", hint: "#systems", run: () => scrollToSection("#systems") },
    { label: "Jump to Experience", hint: "#experience", run: () => scrollToSection("#experience") },
    { label: "Jump to Research & Honors", hint: "#research", run: () => scrollToSection("#research") },
    { label: "Jump to Technical Stack", hint: "#stack", run: () => scrollToSection("#stack") },
    { label: "Filter: Systems & Rust", hint: "filter", run: () => { scrollToSection("#systems"); applyFilter("systems"); } },
    { label: "Filter: Solana & Web3", hint: "filter", run: () => { scrollToSection("#systems"); applyFilter("web3"); } },
    { label: "Filter: AI & Tooling", hint: "filter", run: () => { scrollToSection("#systems"); applyFilter("ai"); } },
    { label: "Inspect Lattice Specs", hint: "modal", run: () => openSpecModal("lattice") },
    { label: "Inspect Doppio Specs (Solana Devnet)", hint: "modal", run: () => openSpecModal("doppio") },
    { label: "Inspect Fort Specs (Solana Devnet)", hint: "modal", run: () => openSpecModal("fort") },
    { label: "Copy Email (manojkumar132006@gmail.com)", hint: "clipboard", run: () => copyEmail() },
    { label: "Toggle Light / Dark Theme", hint: "theme", run: () => toggleTheme() },
    { label: "Open GitHub Profile", hint: "external", run: () => window.open("https://github.com/Manojkumar132006", "_blank", "noopener") },
    { label: "Open LinkedIn Profile", hint: "external", run: () => window.open("https://linkedin.com/in/manojkumarlakkala", "_blank", "noopener") },
    { label: "Open X (@ohbyte_)", hint: "external", run: () => window.open("https://x.com/ohbyte_", "_blank", "noopener") },
  ];

  let filteredCmds = [...COMMANDS];
  let selectedIdx = 0;

  function scrollToSection(id) {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  async function copyEmail() {
    const email = "manojkumar132006@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  }

  function renderCommands() {
    if (!cmdList) return;
    cmdList.innerHTML = filteredCmds
      .map(
        (cmd, i) => `
      <li>
        <button type="button" class="cmd-item ${i === selectedIdx ? "selected" : ""}" data-cmd-idx="${i}">
          <span>${escapeHtml(cmd.label)}</span>
          <span>${escapeHtml(cmd.hint)}</span>
        </button>
      </li>`
      )
      .join("");

    cmdList.querySelectorAll(".cmd-item").forEach((item) => {
      item.addEventListener("click", () => {
        const idx = Number(item.dataset.cmdIdx);
        executeCommand(idx);
      });
    });
  }

  function openCmdModal() {
    if (!cmdModal || !cmdInput) return;
    filteredCmds = [...COMMANDS];
    selectedIdx = 0;
    cmdInput.value = "";
    renderCommands();
    cmdModal.hidden = false;
    cmdInput.focus();
  }

  function closeCmdModal() {
    if (cmdModal) cmdModal.hidden = true;
  }

  function executeCommand(idx) {
    const cmd = filteredCmds[idx];
    closeCmdModal();
    if (cmd) cmd.run();
  }

  if (cmdTrigger) cmdTrigger.addEventListener("click", openCmdModal);
  if (cmdModal) {
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeCmdModal();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = COMMANDS.filter(
        (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
      );
      selectedIdx = 0;
      renderCommands();
    });

    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = filteredCmds.length ? (selectedIdx + 1) % filteredCmds.length : 0;
        renderCommands();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = filteredCmds.length
          ? (selectedIdx - 1 + filteredCmds.length) % filteredCmds.length
          : 0;
        renderCommands();
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCommand(selectedIdx);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal && cmdModal.hidden) openCmdModal();
      else closeCmdModal();
    } else if (e.key === "Escape") {
      closeCmdModal();
      closeSpecModal();
    }
  });

  // 7. Active Nav Section Highlight
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 8. Subtle Interactive Lattice Canvas in Hero
  const canvas = document.getElementById("lattice-canvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    const spacing = 36;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawLattice() {
      ctx.clearRect(0, 0, width, height);
      const isDark = root.getAttribute("data-theme") !== "light";
      const baseColor = isDark ? "255,255,255" : "15,23,42";
      const accentColor = isDark ? "52,211,153" : "5,150,105";

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 150);

          ctx.beginPath();
          ctx.arc(x, y, 1.15 + influence * 1.6, 0, Math.PI * 2);
          ctx.fillStyle =
            influence > 0.05
              ? `rgba(${accentColor}, ${(0.18 + influence * 0.55).toFixed(2)})`
              : `rgba(${baseColor}, ${isDark ? "0.09" : "0.08"})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawLattice);
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    requestAnimationFrame(drawLattice);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
