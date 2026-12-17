const skills = [
  {
    name: "Python",
    category: "Programming",
    filter: "programming",
    summary: "Used for system maintenance, auto-recovery, and file-management project work.",
    applied: "Internship project; automated file organizer",
    source: "Python Essentials 1 · Cisco Networking Academy",
    highlights: "Automation, system tools, file handling",
  },
  {
    name: "Java",
    category: "Programming",
    filter: "programming",
    summary: "Programming language included in the resume's technical skills.",
    applied: "Programming foundations",
    source: "Technical skills",
    highlights: "Object-oriented programming",
  },
  {
    name: "HTML & CSS",
    category: "Web",
    filter: "programming",
    summary: "Web technologies used to build and style interfaces.",
    applied: "Web development projects",
    source: "Technical skills",
    highlights: "Page structure, styling, responsive layouts",
  },
  {
    name: "JavaScript",
    category: "Web",
    filter: "programming",
    summary: "Used to add interactive behavior to web pages.",
    applied: "Web development",
    source: "Technical skills",
    highlights: "Browser interaction, event handling",
  },
  {
    name: "SQL",
    category: "Data & Systems",
    filter: "systems",
    summary: "Database technology included in technical skills and project work.",
    applied: "System maintenance project",
    source: "SQL Fundamentals · HackerRank",
    highlights: "Relational data, queries",
  },
  {
    name: "Networking",
    category: "Data & Systems",
    filter: "systems",
    summary: "Knowledge of networking concepts and connectivity troubleshooting.",
    applied: "System maintenance project",
    source: "Introduction to Networks · Cisco Networking Academy",
    highlights: "Network concepts, connectivity",
  },
  {
    name: "Operating Systems",
    category: "Data & Systems",
    filter: "systems",
    summary: "Applied operating-systems knowledge to maintenance and file-handling projects.",
    applied: "System maintenance; file organizer",
    source: "Technical skills and project work",
    highlights: "Windows OS, system maintenance, file handling",
  },
  {
    name: "Troubleshooting",
    category: "Data & Systems",
    filter: "systems",
    summary: "Identifies common system and connectivity issues.",
    applied: "Internship project",
    source: "Technical skills and project work",
    highlights: "Problem diagnosis, system support",
  },
  {
    name: "Communication",
    category: "Professional",
    filter: "soft",
    summary: "Professional skill listed in the resume.",
    applied: "Internship and project collaboration",
    source: "Soft skills",
    highlights: "Clear communication",
  },
  {
    name: "Teamwork",
    category: "Professional",
    filter: "soft",
    summary: "Professional skill listed in the resume.",
    applied: "Internship and project collaboration",
    source: "Soft skills",
    highlights: "Collaboration",
  },
  {
    name: "Adaptability",
    category: "Professional",
    filter: "soft",
    summary: "Professional skill listed in the resume.",
    applied: "Learning and project work",
    source: "Soft skills",
    highlights: "Flexibility, learning",
  },
];

const skillGrid = document.querySelector("#skills-grid");
const skillFilterButtons = [...document.querySelectorAll("[data-skill-filter]")];
const inspector = {
  category: document.querySelector("#inspector-category"),
  title: document.querySelector("#inspector-title"),
  description: document.querySelector("#inspector-desc"),
  applied: document.querySelector("#inspector-applied"),
  source: document.querySelector("#inspector-source"),
  highlights: document.querySelector("#inspector-highlights"),
};

function showSkill(skill) {
  inspector.category.textContent = skill.category;
  inspector.title.textContent = skill.name;
  inspector.description.textContent = skill.summary;
  inspector.applied.textContent = skill.applied;
  inspector.source.textContent = skill.source;
  inspector.highlights.textContent = skill.highlights;
  skillGrid.querySelectorAll(".skill-card").forEach((card) => {
    const selected = card.dataset.skillName === skill.name;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
}

if (skillGrid) {
  skills.forEach((skill) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "skill-card";
    card.dataset.skillName = skill.name;
    card.setAttribute("aria-pressed", "false");

    const category = document.createElement("span");
    category.className = "skill-card-cat";
    category.textContent = skill.category;
    const name = document.createElement("span");
    name.className = "skill-card-name";
    name.textContent = skill.name;
    const summary = document.createElement("span");
    summary.className = "skill-card-sub";
    summary.textContent = skill.summary;
    card.append(category, name, summary);
    card.addEventListener("click", () => showSkill(skill));
    skillGrid.append(card);
  });
  showSkill(skills[0]);
}

skillFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.skillFilter;
    skillFilterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    const cards = [...skillGrid.querySelectorAll(".skill-card")];
    cards.forEach((card) => {
      card.hidden = filter !== "all" && skills.find((skill) => skill.name === card.dataset.skillName).filter !== filter;
    });
    const current = skills.find((skill) => skill.name === inspector.title.textContent);
    if (filter !== "all" && current.filter !== filter) {
      showSkill(skills.find((skill) => skill.filter === filter));
    }
  });
});

document.querySelectorAll("[data-profile-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTab = button.dataset.profileTab;
    document.querySelectorAll("[data-profile-tab]").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".profile-pane").forEach((pane) => {
      pane.hidden = pane.id !== `profile-pane-${selectedTab}`;
    });
  });
});

const themeToggle = document.querySelector("#theme-toggle");
themeToggle?.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});

const menuToggle = document.querySelector("#menu-toggle");
const mobileNav = document.querySelector("#mobile-nav-panel");
menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(expanded));
  mobileNav.hidden = !expanded;
});
mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll("[data-cert-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const detail = document.getElementById(button.dataset.certTarget);
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    detail.hidden = !expanded;
  });
});

const resumeModal = document.querySelector("#resume-modal");
const closeResumeButton = document.querySelector("#close-resume-modal");
let resumeOpener = null;

function closeResumeModal() {
  if (resumeModal.hidden) return;
  resumeModal.hidden = true;
  resumeOpener?.focus();
}

document.querySelectorAll('[data-open-resume="true"]').forEach((button) => {
  button.addEventListener("click", () => {
    resumeOpener = button;
    resumeModal.hidden = false;
    closeResumeButton.focus();
  });
});
closeResumeButton?.addEventListener("click", closeResumeModal);
resumeModal?.addEventListener("click", (event) => {
  if (event.target === resumeModal) closeResumeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeResumeModal();
    if (mobileNav && !mobileNav.hidden) {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  }
});

const simulation = {
  cpu: 24,
  memory: 41,
  network: 92,
  timer: null,
};
const simFields = {
  cpu: document.querySelector("#sim-cpu-val"),
  cpuBar: document.querySelector("#sim-cpu-bar"),
  memory: document.querySelector("#sim-mem-val"),
  memoryBar: document.querySelector("#sim-mem-bar"),
  network: document.querySelector("#sim-net-val"),
  networkBar: document.querySelector("#sim-net-bar"),
  status: document.querySelector("#sim-status-label"),
  log: document.querySelector("#sim-log-output"),
};

function addSimulationLog(message) {
  const item = document.createElement("li");
  const time = document.createElement("span");
  time.className = "console-time";
  time.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const text = document.createElement("span");
  text.textContent = message;
  item.append(time, text);
  simFields.log.prepend(item);
  while (simFields.log.children.length > 8) simFields.log.lastElementChild.remove();
}

function updateSimulation() {
  simFields.cpu.textContent = `${simulation.cpu}%`;
  simFields.cpuBar.style.width = `${simulation.cpu}%`;
  simFields.memory.textContent = `${simulation.memory}%`;
  simFields.memoryBar.style.width = `${simulation.memory}%`;
  simFields.network.textContent = simulation.network ? "Connected (18ms)" : "Disconnected";
  simFields.networkBar.style.width = `${simulation.network}%`;
  simFields.networkBar.classList.toggle("is-danger", !simulation.network);
}

function resetSimulation() {
  simulation.cpu = 24;
  simulation.memory = 41;
  simulation.network = 92;
  simFields.status.textContent = "Status: Healthy";
  simFields.status.classList.remove("is-warn", "is-danger");
  updateSimulation();
}

document.querySelectorAll(".fault-btn").forEach((button) => {
  button.addEventListener("click", () => {
    window.clearTimeout(simulation.timer);
    const fault = button.dataset.fault;
    if (fault === "cpu") {
      simulation.cpu = 94;
      simFields.status.textContent = "Status: High CPU";
      simFields.status.classList.add("is-danger");
      addSimulationLog("High CPU use detected; recovery simulated.");
    } else if (fault === "memory") {
      simulation.memory = 92;
      simFields.status.textContent = "Status: High Memory";
      simFields.status.classList.add("is-warn");
      addSimulationLog("High memory use detected; recovery simulated.");
    } else if (fault === "network") {
      simulation.network = 0;
      simFields.status.textContent = "Status: Network Offline";
      simFields.status.classList.add("is-danger");
      addSimulationLog("Network interruption detected; recovery simulated.");
    } else {
      addSimulationLog("Health check complete; system status is healthy.");
      resetSimulation();
      return;
    }
    updateSimulation();
    simulation.timer = window.setTimeout(() => {
      resetSimulation();
      addSimulationLog("System returned to the healthy demo state.");
    }, 1800);
  });
});

document.querySelector("#clear-sim-log")?.addEventListener("click", () => {
  simFields.log.replaceChildren();
});

const initialFiles = [
  { name: "resume.pdf", folder: "Documents", size: 2.4 },
  { name: "project-notes.txt", folder: "Documents", size: 0.1 },
  { name: "profile-photo.jpg", folder: "Images", size: 1.8 },
  { name: "system-report.docx", folder: "Documents", size: 0.5 },
  { name: "network-log.txt", folder: "Logs", size: 0.2, duplicate: true },
  { name: "old-network-log.txt", folder: "Logs", size: 0.2, duplicate: true },
  { name: "setup-copy.exe", folder: "Installers", size: 5.2, duplicate: true },
  { name: "archive.zip", folder: "Archives", size: 3.1 },
];
let organizerFiles = initialFiles.map((file) => ({ ...file }));
let fileSequence = 1;
const fileList = document.querySelector("#org-file-list");
const totalCount = document.querySelector("#org-total-count");
const duplicateCount = document.querySelector("#org-dup-count");
const organizerMode = document.querySelector("#org-mode-label");
const reclaimed = document.querySelector("#org-reclaimed");

function renderFiles() {
  fileList.replaceChildren();
  organizerFiles.forEach((file) => {
    const row = document.createElement("div");
    row.className = "file-item";
    const name = document.createElement("span");
    name.className = "file-name";
    name.textContent = file.name;
    const folder = document.createElement("span");
    folder.className = "file-folder";
    folder.textContent = file.folder;
    const flag = document.createElement("span");
    flag.className = `file-flag${file.duplicate ? " is-dup" : ""}`;
    flag.textContent = file.duplicate ? "Duplicate" : "Ready";
    const size = document.createElement("span");
    size.className = "file-size tabular";
    size.textContent = `${file.size.toFixed(1)} MB`;
    row.append(name, folder, flag, size);
    fileList.append(row);
  });
  totalCount.textContent = String(organizerFiles.length);
  duplicateCount.textContent = String(organizerFiles.filter((file) => file.duplicate).length);
}

document.querySelector("#org-sort-btn")?.addEventListener("click", () => {
  organizerFiles.sort((a, b) => a.folder.localeCompare(b.folder) || a.name.localeCompare(b.name));
  organizerMode.textContent = "Sorted by Type";
  renderFiles();
});
document.querySelector("#org-clean-btn")?.addEventListener("click", () => {
  const removed = organizerFiles.filter((file) => file.duplicate);
  if (!removed.length) {
    organizerMode.textContent = "Already Clean";
    return;
  }
  const megabytes = removed.reduce((total, file) => total + file.size, 0);
  organizerFiles = organizerFiles.filter((file) => !file.duplicate);
  reclaimed.textContent = `Reclaimed: ${megabytes.toFixed(1)} MB`;
  organizerMode.textContent = "Duplicates Removed";
  renderFiles();
});
document.querySelector("#org-add-btn")?.addEventListener("click", () => {
  organizerFiles.push({
    name: `sample-file-${fileSequence++}.txt`,
    folder: "Unsorted",
    size: 0.4,
  });
  organizerMode.textContent = "Unsorted Root";
  renderFiles();
});
document.querySelector("#org-reset-btn")?.addEventListener("click", () => {
  organizerFiles = initialFiles.map((file) => ({ ...file }));
  fileSequence = 1;
  reclaimed.textContent = "Reclaimed: 0 MB";
  organizerMode.textContent = "Unsorted Root";
  renderFiles();
});
renderFiles();

const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-form-status");

function openContactEmail() {
  if (!contactForm.reportValidity()) {
    contactStatus.textContent = "Please complete the required fields with a valid email address.";
    return;
  }
  const formData = new FormData(contactForm);
  const subject = `${formData.get("subject")} — Portfolio inquiry`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    "",
    String(formData.get("message")),
  ].join("\n");
  contactStatus.textContent = "Opening your email app with this message.";
  window.location.href = `mailto:rsreepathireddy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  openContactEmail();
});
document.querySelector("#mailto-launch-btn")?.addEventListener("click", openContactEmail);
document.querySelector("#contact-copy-email")?.addEventListener("click", async (event) => {
  try {
    await navigator.clipboard.writeText("rsreepathireddy@gmail.com");
    event.currentTarget.textContent = "Copied";
  } catch (error) {
    event.currentTarget.textContent = "Copy failed";
    console.error("Could not copy the contact email.", error);
  }
});

const activeSectionObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" })
  : null;
document.querySelectorAll("main section[id]").forEach((section) => {
  activeSectionObserver?.observe(section);
});
