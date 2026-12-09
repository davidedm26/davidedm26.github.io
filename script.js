/* ==========================================================================
   Portfolio interactivity: theme toggle, filters, case-study modals, email copy
   ========================================================================== */

const CASE_STUDIES = {
  "thesis-vlm": {
    badge: "Private · M.Sc. Thesis (Ongoing)",
    badgeClass: "badge-accent",
    title: "Hardware-Aware Edge VLM Optimization & Deployment",
    repoUrl: null,
    note: "Private thesis repository · Inference optimization, vlm-dim CLI & LaTeX thesis",
    sections: [
      {
        heading: "Problem & Engineering Goal",
        text: "Running multimodal 2B–9B Vision-Language Models on an 8 GB unified-memory edge device (NVIDIA Jetson Orin NX) hits a hard memory wall driven by language weights, vision projectors, KV-cache allocation, and visual token explosions across video frames. This thesis designs hardware-aware optimization strategies and deployment tooling to make local VLM inference feasible, predictable, and efficient on edge hardware.",
      },
      {
        heading: "Inference Optimization & Hardware Characterization",
        bullets: [
          "Mixed-precision optimization across language K-quants (Q8/Q4/Q3/Q2 with and without importance matrices), vision encoder quantization, KV-cache precision, and visual-token budgets (frame count × image resolution).",
          "Phase-level profiling separating vision encoding, multimodal prefill, and autoregressive decoding, combined with roofline analysis and live tegrastats RAM/OOM telemetry on Jetson Orin NX (8 GB) and NVIDIA GB10.",
          "End-to-end quality validation on CaReBench video captioning and downstream retrieval: CapST (local Nemotron 3 Nano judge), BERTScore, grammar-constrained reference-caption perplexity, and ONNX retrieval (E5-small-v2, Jina CLIP v1), all orchestrated via resumable YAML campaigns and MLflow.",
        ],
      },
      {
        heading: "vlm-dim — Custom Edge Sizing & Quantization CLI/TUI",
        bullets: [
          "Parses Hugging Face model metadata and binary GGUF headers to compute effective bits-per-weight (BPW) and verify importance-matrix provenance.",
          "Analytically estimates weights, vision projector, visual patch count, and KV-cache footprint against live Jetson /proc/meminfo (or target VRAM budget) to fit context and prevent OOM failures.",
          "Automates mixed-precision quantization via llama-quantize (e.g., Q3_K_M language weights + Q8_0 vision encoder), probes real peak memory under sample frames with tegrastats/nvidia-smi, and launches reproducible llama-server deployments.",
        ],
      },
    ],
    tags: ["llama.cpp", "GGUF / imatrix", "KV-Cache Quantization", "vlm-dim CLI", "Jetson Orin NX", "Roofline / tegrastats", "MLflow", "ONNX"],
  },

  "med-fact-check": {
    badge: "Public Repo",
    badgeClass: "badge-public",
    title: "MedFactCheck — Multi-Agent Biomedical Claim Verification",
    repoUrl: "https://github.com/davidedm26/med-fact-check",
    note: "Big Data Engineering @ Federico II · Open-source MIT license",
    sections: [
      {
        heading: "Problem & Objective",
        text: "Single-prompt LLM fact-checking struggles on complex biomedical claims due to hallucination and limited PubMed abstract coverage. MedFactCheck decomposes free-text medical claims and verifies them against full-text scientific literature with traceable citations.",
      },
      {
        heading: "Architecture",
        bullets: [
          "Stateful LangGraph Super-Graph implementing a Map-Reduce (Fan-out / Fan-in) pattern across specialized agents: Claim Decomposition, Evidence Retrieval, NLI Reasoning, and Verdict Aggregation.",
          "Extended corpus beyond PubMed abstracts: Europe PMC full-text articles, UniProt structured biological knowledge, and PubMed Meta-Analyses.",
          "Asynchronous hybrid retrieval combining BM25 and INT8-quantized MedCPT embeddings (PyTorch), paired with DeBERTa-v3-large NLI classification.",
          "Supports both local inference (Ollama) and remote APIs (NVIDIA NIM), served through FastAPI (SSE streaming), Streamlit dashboard, MongoDB, and Docker Compose.",
        ],
      },
      {
        heading: "Evaluation",
        text: "Benchmarked on SciFact, BioASQ, and HealthFC with Accuracy, Macro-Precision, Macro-Recall, Macro-F1, and a binary-with-abstention protocol tracking NEI abstention rates. Includes auto-resumable full-benchmark scripts and automated test suites.",
      },
    ],
    tags: ["LangGraph", "Hybrid RAG", "MedCPT INT8", "DeBERTa-v3", "FastAPI", "Streamlit", "MongoDB", "Docker"],
  },

  "legalaize": {
    badge: "Public Repo",
    badgeClass: "badge-public",
    title: "LegalAIze — EU AI Act & ISO/IEC 42001 Compliance Auditor",
    repoUrl: "https://github.com/davidedm26/LegalAIze",
    note: "AI Software Engineering @ Federico II · Open-source MIT license",
    sections: [
      {
        heading: "Problem & Objective",
        text: "Auditing AI system technical documentation against the EU AI Act and ISO/IEC 42001 is manual and inconsistent. LegalAIze automates compliance checks through a reproducible MLOps pipeline mapping regulatory clauses to concrete technical controls.",
      },
      {
        heading: "Architecture & MLOps Practices",
        bullets: [
          "Pre-computed RAG pipeline backed by Qdrant vector search to ensure deterministic, repeatable retrieval over regulatory requirements.",
          "Full artifact and data versioning via DVC + DagsHub, paired with MLflow experiment tracking for RAG evaluation runs.",
          "Decoupled FastAPI backend and Streamlit document-upload UI packaged in Docker containers with GitHub Actions CI/CD workflows.",
        ],
      },
    ],
    tags: ["Pre-computed RAG", "Qdrant", "MLflow", "DVC", "DagsHub", "FastAPI", "Streamlit", "Docker"],
  },

  "midas-pipelines": {
    badge: "Production · Industry",
    badgeClass: "badge-work",
    title: "Large-Scale ETL & Web Scraping Pipelines — Midas Analytics",
    repoUrl: null,
    note: "Proprietary production codebase · Junior Data Engineer (2025, 6 months)",
    sections: [
      {
        heading: "Scope & Impact",
        text: "Worked remotely with an international team based in Hong Kong to build and operate automated data collection infrastructure powering downstream corporate and financial analytics.",
      },
      {
        heading: "Key Engineering Contributions",
        bullets: [
          "Developed 15+ modular Python scrapers and ETL pipelines covering Asian and global regulatory/financial sources (CNINFO, EDINET, SGX, DART, Baidu company metadata, Bloomberg tickers, 36Kr, TechCrunch, China Daily, logistics portals).",
          "Designed storage and metadata insertion flows integrating MongoDB for structured documents and Amazon S3 for raw filings and artifacts.",
          "Containerized services using multi-platform Docker Buildx (linux/arm64) and operated recurring workloads on Linux and AWS EC2.",
        ],
      },
    ],
    tags: ["Python", "ETL", "Web Scraping", "MongoDB", "Amazon S3", "AWS EC2", "Docker ARM64", "Linux"],
  },

  "xai-iiot": {
    badge: "Private · Research",
    badgeClass: "badge-private",
    title: "XAI & Adversarial Analysis for Edge IIoT Intrusion Detection",
    repoUrl: null,
    note: "Co-authored M.Sc. research study · PyTorch & FACIL framework",
    sections: [
      {
        heading: "Problem & Objective",
        text: "Deep learning intrusion detection systems for Industrial IoT often suffer from catastrophic forgetting when new attack classes arrive and may rely on brittle shortcut features rather than true traffic semantics.",
      },
      {
        heading: "Methodology",
        bullets: [
          "Extended the FACIL continual learning framework in PyTorch with Bias Correction (BiC) and exemplar replay (herding/random) across CNN (Lopez17CNN) and BiflowTransformer architectures.",
          "Evaluated multi-task intrusion detection on Parquet-processed biflow traffic from edge-iiot, ton-iot, and cic-iomt datasets.",
          "Applied Gradient SHAP / DeepExplainer and targeted adversarial perturbations to inspect packet-level feature attributions (Payload Length, IAT, Direction, Window Size) and explain class confusions (e.g., Backdoor-TCP vs. Injection-HTTP).",
          "Mapped attack embeddings with UMAP across heterogeneous datasets to visualize domain shift.",
        ],
      },
    ],
    tags: ["PyTorch", "Continual Learning", "BiC", "Gradient SHAP", "UMAP", "Adversarial ML", "Parquet"],
  },

  "ncis-sdn": {
    badge: "Public Repo",
    badgeClass: "badge-public",
    title: "SDN Network Slicing & Traffic Measurement",
    repoUrl: "https://github.com/davidedm26/ncis-project-work",
    note: "Network & Cloud Infrastructures @ Federico II",
    sections: [
      {
        heading: "Architecture & Experiments",
        bullets: [
          "Implemented MAC-based topology slicing for logical host isolation and service slicing for traffic classification across heterogeneous capacity links using Mininet and the Ryu OpenFlow 1.3 controller.",
          "Executed repeatable iPerf2 measurement campaigns exporting CSV telemetry, analyzed and plotted via Python/Matplotlib, with a complete LaTeX technical report.",
        ],
      },
    ],
    tags: ["Python", "Mininet", "Ryu", "OpenFlow 1.3", "iPerf2", "Matplotlib", "LaTeX"],
  },

  "toto-pwa": {
    badge: "Private · Live Side Project",
    badgeClass: "badge-private",
    title: "Totò Serie A — Serverless Mobile-First Prediction PWA",
    repoUrl: null,
    note: "Private production app · 18 active users · 13+ matchdays",
    sections: [
      {
        heading: "Why It Matters",
        text: "Built and maintained for a real community of 18 players to replace manual Excel sheets. Evolved from an earlier Python CLI + MongoDB Atlas + Telegram WebApp prototype into a zero-cost, 24/7 serverless PWA hosted on Firebase.",
      },
      {
        heading: "Engineering Highlights",
        bullets: [
          "React 19 + TypeScript + Vite + Tailwind CSS PWA with Google Authentication, live leaderboards, automatic seasonal Jolly multiplier logic, and an interactive local demo mode.",
          "Security enforced server-side via Firestore Security Rules: strict -30 min pre-kickoff submission locks checked against Google server time, read isolation before deadlines, and immutable append-only audit_logs.",
          "3-tier zero-data-loss backup strategy: real-time Google Sheets webhook mirror (Apps Script verifying Firebase auth tokens), automated nightly & post-matchday GitHub Actions Firestore snapshots (JSON + CSV), and 1-click admin export/restore.",
          "Automated Serie A match result synchronization scripts and Python Excel-to-Firestore historical migration pipeline.",
        ],
      },
    ],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Firebase", "Firestore Rules", "GitHub Actions", "Python"],
  },
};

// Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

// Mobile Menu
const mobileBtn = document.getElementById("mobile-menu-btn");
const siteNav = document.getElementById("site-nav");
if (mobileBtn && siteNav) {
  mobileBtn.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Project Category Filters + Auto Counts
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll("#projects-grid .card");

function applyFilter(filter) {
  filterBtns.forEach((b) => {
    const active = b.dataset.filter === filter;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });

  projectCards.forEach((card) => {
    const categories = (card.dataset.categories || "").split(" ");
    const visible = filter === "all" || categories.includes(filter);
    card.classList.toggle("hidden", !visible);
  });
}

filterBtns.forEach((btn) => {
  const filter = btn.dataset.filter;
  const countEl = btn.querySelector(".filter-count");
  if (countEl) {
    let count = projectCards.length;
    if (filter !== "all") {
      count = Array.from(projectCards).filter((c) =>
        (c.dataset.categories || "").split(" ").includes(filter)
      ).length;
    }
    countEl.textContent = String(count);
  }

  btn.addEventListener("click", () => applyFilter(filter));
});

// Ensure deep-linked project card is visible
window.addEventListener("hashchange", () => {
  const id = window.location.hash.slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (target && target.classList.contains("card") && target.classList.contains("hidden")) {
    applyFilter("all");
  }
});

// Active Navigation Scroll-Spy
const navLinks = Array.from(document.querySelectorAll("#site-nav a[href^='#']"));
const observedSections = navLinks
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter(Boolean);

function setActiveNav(id) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
}

if ("IntersectionObserver" in window && observedSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActiveNav(visible[0].target.id);
      }
    },
    { rootMargin: "-80px 0px -55% 0px", threshold: 0.01 }
  );

  observedSections.forEach((sec) => observer.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveNav(observedSections[observedSections.length - 1].id);
      }
    },
    { passive: true }
  );
}

// Copy Email Buttons
document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  let resetTimer = null;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    const label = btn.querySelector(".copy-label");
    if (!email || !label) return;

    const original = btn.dataset.originalLabel || label.textContent;
    btn.dataset.originalLabel = original;
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = "Copied ✓";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        label.textContent = original;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});

// Case Study Modal
const backdrop = document.getElementById("modal-backdrop");
const modal = backdrop ? backdrop.querySelector(".modal") : null;
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalFooter = document.getElementById("modal-footer");
const modalClose = document.getElementById("modal-close");

let lastFocusedEl = null;

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function openModal(projectId) {
  const data = CASE_STUDIES[projectId];
  if (!data || !backdrop || !modal) return;

  lastFocusedEl = document.activeElement;

  modalBadge.className = `badge ${data.badgeClass}`;
  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;

  modalBody.innerHTML = "";
  data.sections.forEach((sec) => {
    const wrapper = createEl("div", "modal-section");
    wrapper.appendChild(createEl("h4", "", sec.heading));

    if (sec.text) {
      wrapper.appendChild(createEl("p", "", sec.text));
    }

    if (sec.bullets) {
      const ul = createEl("ul");
      sec.bullets.forEach((item) => ul.appendChild(createEl("li", "", item)));
      wrapper.appendChild(ul);
    }

    modalBody.appendChild(wrapper);
  });

  if (data.tags && data.tags.length) {
    const tagsWrapper = createEl("div", "tag-list");
    data.tags.forEach((t) => tagsWrapper.appendChild(createEl("span", "tag", t)));
    modalBody.appendChild(tagsWrapper);
  }

  modalFooter.innerHTML = "";
  modalFooter.appendChild(createEl("span", "meta-note", data.note));

  if (data.repoUrl) {
    const link = createEl("a", "btn btn-sm btn-primary", "Open GitHub Repository ↗");
    link.href = data.repoUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    modalFooter.appendChild(link);
  }

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  modal.focus();
}

function closeModal() {
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.projectId));
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (backdrop) {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    return;
  }

  if (e.key === "Tab" && backdrop && !backdrop.hidden && modal) {
    const focusables = modal.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});
