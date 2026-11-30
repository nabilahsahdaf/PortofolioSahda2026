/**
 * Script Interaktif Portofolio - Nabilah Sahda Firjatullah
 * UI/UX Designer & Data Analyst
 */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    // Ensure portfolioData is loaded
    const data = typeof window !== "undefined" ? window.portfolioData : null;
    if (!data) {
      console.error("Data portofolio tidak ditemukan!");
      return;
    }

  // 1. Inisialisasi Fitur & Render
  initThemeToggle();
  initAmbientStars();
  initInteractiveBackground();
  renderHeroSection(data.profile);
  initTypewriter(data.profile.roles);
  renderAboutSection(data.about, data.profile);
  init3DLanyardCard();
  renderExperiences(data.experiences);
  renderSkills(data.skillsData);
  renderProjects(data.projects);
  initPrototypeStudio(data.projects);
  renderEducationAndCertifications(data.education, data.certifications, data.trainings);
  renderPublications(data.publications);
  renderAchievements(data.achievements);
  renderContactSection(data.profile);
  initNavScroll();
  initMobileMenu();
  initProjectModal(data.projects);
  initContactForm();
  });
}

/* ==========================================================================
   2. TEMA WARNA (DARK / LIGHT MODE TOGGLE)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const htmlRoot = document.documentElement;

  // Baca preferensi tersimpan atau deteksi tema sistem
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  htmlRoot.setAttribute("data-theme", savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme = htmlRoot.getAttribute("data-theme");
      const newTheme = currentTheme === "light" ? "dark" : "light";
      htmlRoot.setAttribute("data-theme", newTheme);
      localStorage.setItem("portfolio-theme", newTheme);
      showToast(`Beralih ke ${newTheme === "light" ? "Mode Terang (Pastel)" : "Mode Gelap (Slate)"}`);
    });
  }
}

/* ==========================================================================
   3. AMBIENT BACKGROUND & CURSOR SPOTLIGHT
   ========================================================================== */
function initAmbientStars() {
  const container = document.getElementById("stars-container");
  if (!container) return;
  container.innerHTML = "";
}

function initInteractiveBackground() {
  const decor = document.getElementById("bg-ambient-decor");
  if (!decor || !window.matchMedia("(pointer: fine)").matches) return;

  let rafPending = false;
  let lastX = 0;
  let lastY = 0;

  window.addEventListener("pointermove", (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      decor.style.setProperty("--cursor-x", `${lastX}px`);
      decor.style.setProperty("--cursor-y", `${lastY}px`);
      rafPending = false;
    });
  }, { passive: true });
}

/* ==========================================================================
   4. HERO SECTION RENDER & TYPEWRITER
   ========================================================================== */
function renderHeroSection(profile) {
  const heroName = document.getElementById("hero-name");
  const heroBio = document.getElementById("hero-bio");
  const statusBadge = document.getElementById("hero-status-text");
  const statsContainer = document.getElementById("hero-stats");

  if (heroName) heroName.textContent = profile.name;
  if (heroBio) heroBio.textContent = profile.headline;
  if (statusBadge) statusBadge.textContent = profile.badgeStatus;

  // Render Stats Cards
  if (statsContainer && profile.stats) {
    statsContainer.innerHTML = profile.stats.map(stat => `
      <div class="stat-item">
        <div class="stat-val-wrapper">
          <span class="stat-value">${stat.value}</span>
          <span class="stat-suffix">${stat.suffix}</span>
        </div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join("");
  }

  // Bind Hero CV preview button while preserving native new-tab behavior for modified clicks
  const cvBtn = document.getElementById("btn-hero-cv");
  const cvUrl = profile.cvUrl && profile.cvUrl !== "#" ? profile.cvUrl : "assets/CV-Nabilah-Sahda-Firjatullah.pdf";
  if (cvBtn) {
    cvBtn.setAttribute("href", cvUrl);
    if (!cvBtn.dataset.boundCv) {
      cvBtn.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        openCvModal(cvUrl, profile.name);
      });
      cvBtn.dataset.boundCv = "true";
    }
  }
}

/* ==========================================================================
   4. ANIMASI NGEROLL TEKS PERAN (3D TEXT ROLLER ANIMATION)
   ========================================================================== */
function initRoleRoller(roles) {
  const container = document.getElementById("role-roller-wrapper") || document.getElementById("typewriter-text")?.parentElement;
  if (!container || !roles || roles.length === 0) return;

  // Pastikan daftar peran bersih dan terpisah
  const cleanRoles = roles.flatMap(r => r.includes(",") ? r.split(",").map(s => s.trim()) : [r.trim()]);
  if (cleanRoles.length === 0) return;

  container.innerHTML = `<span class="role-roller-text active" id="typewriter-text">${cleanRoles[0]}</span>`;
  
  if (cleanRoles.length === 1) return;

  let currentIndex = 0;
  const intervalMs = 2800; // Durasi tampil 2.8 detik sebelum ngeroll ke peran berikutnya

  setInterval(() => {
    const currentEl = container.querySelector(".role-roller-text.active");
    const nextIndex = (currentIndex + 1) % cleanRoles.length;
    const nextText = cleanRoles[nextIndex];

    const nextEl = document.createElement("span");
    nextEl.className = "role-roller-text roll-in-prep";
    nextEl.id = "typewriter-text";
    nextEl.textContent = nextText;
    container.appendChild(nextEl);

    // Trigger browser reflow untuk memastikan transisi CSS berjalan mulus
    void nextEl.offsetWidth;

    // Gulir keluar teks lama ke atas
    if (currentEl) {
      currentEl.removeAttribute("id");
      currentEl.classList.remove("active");
      currentEl.classList.add("roll-out");
      setTimeout(() => {
        currentEl.remove();
      }, 700);
    }

    // Gulir masuk teks baru dari bawah
    nextEl.classList.remove("roll-in-prep");
    nextEl.classList.add("active");

    currentIndex = nextIndex;
  }, intervalMs);
}

// Alias untuk kompatibilitas fungsi pemanggilan lama
const initTypewriter = initRoleRoller;

/* ==========================================================================
   5. ABOUT ME SECTION & 3D LANYARD TILT
   ========================================================================== */
function renderAboutSection(about, profile) {
  const storyContainer = document.getElementById("about-story");
  const quickInfoContainer = document.getElementById("quick-info-grid");
  const principlesContainer = document.getElementById("principles-grid");

  if (storyContainer && about.story) {
    // Ubah markdown newline ke HTML paragraphs
    const paragraphs = about.story.split("\n\n").map(p => `<p>${p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</p>`).join("");
    storyContainer.innerHTML = paragraphs;
  }

  if (quickInfoContainer && about.quickInfo) {
    quickInfoContainer.innerHTML = about.quickInfo.map(info => `
      <div class="quick-info-item">
        <span class="qi-label">${info.label}</span>
        <span class="qi-value">${info.value}</span>
      </div>
    `).join("");
  }

  if (principlesContainer && about.principles) {
    const iconSVGs = {
      heart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
      brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path></svg>`,
      "chart-bar": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>`,
      sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15 8.5 22 9.5 17 14.5 18.5 21.5 12 18 5.5 21.5 7 14.5 2 9.5 9 8.5 12 2"></polygon></svg>`,
      users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
    };

    principlesContainer.innerHTML = about.principles.map(p => `
      <div class="principle-card">
        <div class="principle-icon">${iconSVGs[p.icon] || iconSVGs.sparkles}</div>
        <h4 class="principle-title">${p.title}</h4>
        <p class="principle-desc">${p.description}</p>
      </div>
    `).join("");
  }
}

function init3DLanyardCard() {
  const card = document.getElementById("interactive-id-card");
  if (!card) return;

  const reflection = card.querySelector(".card-reflection");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

    if (reflection) {
      const moveX = (x / rect.width) * 100;
      const moveY = (y / rect.height) * 100;
      reflection.style.background = `radial-gradient(circle at ${moveX}% ${moveY}%, rgba(255,255,255,0.3) 0%, transparent 60%)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    if (reflection) {
      reflection.style.background = "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 60%)";
    }
  });
}

/* ==========================================================================
   6. EXPERIENCES TIMELINE RENDER
   ========================================================================== */
function renderExperiences(experiences) {
  const container = document.getElementById("timeline-container");
  if (!container || !experiences) return;

  container.innerHTML = experiences.map(exp => `
    <div class="timeline-card" id="${exp.id}">
      <div class="timeline-marker">
        <div class="marker-node">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
        </div>
      </div>
      <div class="timeline-content-card">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${exp.role}</h3>
            <div class="exp-company">${exp.company}</div>
          </div>
          <div class="exp-badge-group">
            <span class="exp-period">${exp.period}</span>
            <span class="exp-location">${exp.location}</span>
          </div>
        </div>

        <p class="exp-summary">${exp.summary}</p>

        <ul class="exp-achievements">
          ${exp.achievements.map(ach => `<li>${ach}</li>`).join("")}
        </ul>

        <div class="exp-skills-tags">
          ${exp.skills.map(s => `<span class="skill-tag-pill">${s}</span>`).join("")}
        </div>

        ${exp.certificates && exp.certificates.length ? `
          <div class="exp-cert-actions">
            ${exp.certificates.map(c => `
              <button type="button" class="btn-cert-preview" data-cert-img="${c.image}" data-cert-title="${c.title}" data-cert-issuer="${c.issuer}" data-cert-details="${c.details || ''}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                <span>${c.label}</span>
              </button>
            `).join("")}
          </div>
        ` : ''}
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   7. SKILLS SECTION RENDER & FILTER TABS
   ========================================================================== */
function renderSkills(skillsData) {
  const gridContainer = document.getElementById("skills-grid");
  const filterTabs = document.querySelectorAll("#skills-filter-tabs .filter-tab");
  if (!gridContainer || !skillsData) return;

  const SKILL_ICON_MAP = {
    figma: `<path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path>`,
    palette: `<circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>`,
    lightbulb: `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>`,
    "git-merge": `<circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M6 21V9a9 9 0 0 0 9 9"></path>`,
    brush: `<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"></path><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"></path>`,
    "message-square": `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>`,
    brain: `<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path>`,
    workflow: `<rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect>`,
    users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>`,
    "check-circle": `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>`,
    clock: `<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>`,
    python: `<path d="M12 9H7a4 4 0 0 1 0-8h5v8zm0 6h5a4 4 0 0 1 0 8h-5v-8z"></path><circle cx="9" cy="5" r="1"></circle><circle cx="15" cy="19" r="1"></circle>`,
    database: `<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>`,
    "bar-chart-2": `<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>`,
    chart: `<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>`,
    "pie-chart": `<path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path>`,
    "file-spreadsheet": `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="16" y2="17"></line>`,
    table: `<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>`,
    html5: `<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>`,
    css3: `<rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M9 3v18"></path><path d="M9 12h12"></path>`,
    javascript: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>`,
    code: `<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>`
  };

  const getSkillIconSVG = (icon, size = 20) => {
    const body = SKILL_ICON_MAP[icon] || SKILL_ICON_MAP.code;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  };

  const getLevelClass = (level) => (level === "Advanced" ? "advanced" : "intermediate");

  const renderCards = (filter = "all") => {
    if (filter === "all" && skillsData.categories) {
      gridContainer.className = "skills-bento-grid";
      gridContainer.innerHTML = skillsData.categories.map(cat => {
        const catItems = skillsData.items.filter(item => item.category === cat.id);
        return `
          <div class="skill-pillar-card" data-pillar="${cat.id}">
            <div class="skill-pillar-header">
              <div class="skill-icon-box pillar">${getSkillIconSVG(cat.icon, 22)}</div>
              <div class="skill-pillar-head-text">
                <div class="skill-pillar-title-row">
                  <h3 class="skill-pillar-title">${cat.name}</h3>
                  <span class="skill-count-pill">${catItems.length} Skill</span>
                </div>
                <p class="skill-pillar-tagline">${cat.tagline || ""}</p>
              </div>
            </div>
            <ul class="skill-compact-list">
              ${catItems.map(skill => `
                <li class="skill-compact-item">
                  <div class="skill-compact-icon">${getSkillIconSVG(skill.icon, 16)}</div>
                  <div class="skill-compact-info">
                    <div class="skill-compact-top">
                      <span class="skill-compact-name">${skill.name}</span>
                      <span class="skill-level-badge ${getLevelClass(skill.level)}">${skill.level}</span>
                    </div>
                    <p class="skill-compact-desc">${skill.desc}</p>
                  </div>
                </li>
              `).join("")}
            </ul>
          </div>
        `;
      }).join("");
      return;
    }

    const filteredItems = skillsData.items.filter(item => item.category === filter);
    gridContainer.className = "skills-grid skills-grid--compact";
    gridContainer.innerHTML = filteredItems.map(skill => `
      <div class="skill-card compact" data-category="${skill.category}">
        <div class="skill-compact-card-row">
          <div class="skill-icon-box">${getSkillIconSVG(skill.icon, 20)}</div>
          <div class="skill-compact-card-body">
            <div class="skill-card-top">
              <h4 class="skill-name">${skill.name}</h4>
              <span class="skill-level-badge ${getLevelClass(skill.level)}">${skill.level}</span>
            </div>
            <p class="skill-desc">${skill.desc}</p>
          </div>
        </div>
      </div>
    `).join("");
  };

  renderCards("all");

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      renderCards(filter);
    });
  });
}

/* ==========================================================================
   8. PROJECTS SHOWCASE & FILTER
   ========================================================================== */
function renderProjects(projects) {
  const container = document.getElementById("projects-grid");
  const filterTabs = document.querySelectorAll("#projects-filter-tabs .filter-tab");
  if (!container || !projects) return;

  const renderProjectCards = (filter = "all") => {
    const filtered = filter === "all"
      ? projects
      : projects.filter(p => p.category === filter || (filter === "uiux" && p.category.includes("uiux")));

    container.innerHTML = filtered.map(p => `
      <div class="project-card" data-id="${p.id}">
        <div class="project-thumb-wrapper">
          <img src="${p.thumbnail}" alt="${p.title}" class="project-thumb" loading="lazy">
          <div class="project-thumb-top-row">
            <span class="project-category-tag">${p.categoryLabel}</span>
            <span class="project-year-pill">${p.year}</span>
          </div>
        </div>
        <div class="project-info">
          ${p.badge ? `
            <div class="project-badge-wrapper">
              <span class="project-badge-pill ${p.badge.includes('Finalis') || p.badge.includes('Award') ? 'award' : ''}">
                ${p.badge.includes('Finalis') || p.badge.includes('Award') ? `
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.45 1-1 1H8c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1v-2.34"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
                ` : `
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                `}
                <span>${p.badge}</span>
              </span>
            </div>
          ` : ''}
          <h3 class="project-title">${p.title}</h3>
          <div class="project-role-text">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span>Peran: <strong>${p.role}</strong></span>
          </div>
          <p class="project-summary">${p.summary}</p>
          
          <div class="project-tags-list">
            ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join("")}
          </div>

          <div class="project-card-footer">
            <button class="btn btn-sm btn-primary btn-view-project" data-project-id="${p.id}">
              <span>Detail Case Study</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <div class="project-card-links">
              ${["peduligula", "agrofriend", "paddlepals"].includes(p.id) ? `
                <button type="button" class="btn-card-link-icon btn-proto-jump" data-jump-proto="${p.id}" title="Coba Prototipe Interaktif">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                  <span>Prototipe</span>
                </button>
              ` : ''}
              ${(p.github || (p.id === 'paddlepals' && p.link)) ? `
                <a href="${p.github || p.link}" target="_blank" rel="noopener noreferrer" class="btn-card-link-icon" title="Repository GitHub" aria-label="Repository GitHub">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>GitHub</span>
                </a>
              ` : ''}
              ${p.figma ? `
                <a href="${p.figma}" target="_blank" rel="noopener noreferrer" class="btn-card-link-icon figma" title="Buka File Desain" aria-label="Buka File Desain">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  <span>Desain</span>
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Attach click event for detail modals
    container.querySelectorAll(".btn-view-project").forEach(btn => {
      btn.addEventListener("click", () => {
        const projId = btn.getAttribute("data-project-id");
        openProjectModal(projId);
      });
    });
  };

  renderProjectCards("all");

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      renderProjectCards(filter);
    });
  });
}

/* ==========================================================================
   8B. INTERACTIVE LIVE UI/UX PROTOTYPE STUDIO
   ========================================================================== */
function initPrototypeStudio(projects) {
  const stage = document.getElementById("prototype-stage");
  const switcher = document.getElementById("prototype-switcher");
  if (!stage || !switcher || !projects) return;

  const PROTO_CONFIG = {
    peduligula: {
      steps: [
        "Geser slider kadar glukosa darah untuk melihat perubahan status & rekomendasi ramah lansia.",
        "Beralih ke tab Karbo & Obat untuk menandai asupan harian dan pengingat obat."
      ],
      renderMockup: renderPeduliGulaMockup
    },
    agrofriend: {
      steps: [
        "Tambahkan hasil panen ke keranjang atau tandai favorit di katalog Produk Baru Kami.",
        "Buka tab Agro Pedia & Agro Sosial untuk melihat panduan cuaca dan komunitas petani."
      ],
      renderMockup: renderAgroFriendMockup
    },
    paddlepals: {
      steps: [
        "Ganti periode ringkasan (Hari Ini / Minggu Ini) untuk melihat metrik kapal & stok es.",
        "Klik tombol status kapal atau '+ Catat Tangkapan' untuk simulasi input stok langsung."
      ],
      renderMockup: renderAmarineMockup
    }
  };

  const selectPrototype = (protoId) => {
    const project = projects.find(p => p.id === protoId) || projects[0];
    const config = PROTO_CONFIG[protoId] || PROTO_CONFIG.peduligula;

    switcher.querySelectorAll(".proto-tab").forEach(tab => {
      const isActive = tab.getAttribute("data-proto") === protoId;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    stage.innerHTML = `
      <div class="proto-context-panel">
        <div class="proto-badge-row">
          <span class="project-badge-pill ${project.badge?.includes("Finalis") ? "award" : ""}">${project.badge || project.year}</span>
          <span class="project-category-tag">${project.categoryLabel}</span>
        </div>
        <h4 class="proto-context-title">${project.title}</h4>
        <p class="proto-context-desc">${project.summary}</p>
        <ul class="proto-try-list">
          ${config.steps.map(s => `<li><span class="proto-try-dot"></span><span>${s}</span></li>`).join("")}
        </ul>
        <div class="proto-context-actions">
          ${project.figma ? `
            <a href="${project.figma}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              <span>Buka File Figma</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          ` : ""}
          <button type="button" class="btn btn-sm btn-outline" id="proto-open-case-btn">Detail Case Study</button>
        </div>
      </div>
      <div class="proto-device-stage" id="proto-device-mount"></div>
    `;

    document.getElementById("proto-open-case-btn")?.addEventListener("click", () => openProjectModal(project.id));
    config.renderMockup(document.getElementById("proto-device-mount"));
  };

  switcher.querySelectorAll(".proto-tab").forEach(tab => {
    tab.addEventListener("click", () => selectPrototype(tab.getAttribute("data-proto")));
  });

  if (!window._protoJumpAttached) {
    document.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-jump-proto]");
      if (!jumpBtn) return;
      const targetProto = jumpBtn.getAttribute("data-jump-proto");
      closePortfolioModal();
      selectPrototype(targetProto);
      document.getElementById("prototype-studio")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    window._protoJumpAttached = true;
  }

  selectPrototype("peduligula");
}

function renderPeduliGulaMockup(mount) {
  if (!mount) return;
  const state = {
    tab: "glukosa",
    glucose: 112,
    carbs: new Set(["Nasi Merah (45g)"]),
    meds: new Set(["Cek Gula Puasa (07:00)"])
  };

  const getGlucoseMeta = (val) => {
    if (val < 140) return { label: "Normal", cls: "normal", tip: "Kadar glukosa terkontrol baik. Pertahankan pola makan seimbang." };
    if (val <= 199) return { label: "Waspada", cls: "warn", tip: "Kadar meningkat. Batasi asupan gula & minum air putih cukup." };
    return { label: "Tinggi", cls: "high", tip: "Segera istirahat, ikuti anjuran obat, dan konsultasi medis bila berlanjut." };
  };

  const draw = () => {
    const meta = getGlucoseMeta(state.glucose);
    let bodyHTML = "";
    if (state.tab === "glukosa") {
      bodyHTML = `
        <div class="pg-glucose-card">
          <div class="pg-glucose-top">
            <div><span class="pg-glucose-val" id="pg-val-num">${state.glucose}</span> <span class="pg-glucose-unit">mg/dL</span></div>
            <span class="pg-status-badge ${meta.cls}" id="pg-status-badge">${meta.label}</span>
          </div>
          <input type="range" min="75" max="250" value="${state.glucose}" class="pg-slider" id="pg-glucose-slider" aria-label="Simulasi kadar gula darah">
          <p class="pg-tip-text" id="pg-tip-text">${meta.tip}</p>
        </div>
        <div class="pg-checklist">
          <div class="pg-check-item"><span>Grafik Cek Harian</span><span id="pg-daily-reading">Pagi: ${state.glucose} mg/dL</span></div>
          <div class="pg-check-item"><span>Obat Selesai</span><span>${state.meds.size}/3 Jadwal</span></div>
        </div>
      `;
    } else if (state.tab === "karbo") {
      const foods = ["Nasi Merah (45g)", "Sayur & Ikan (18g)", "Apel Segar (15g)"];
      bodyHTML = `
        <div class="pg-glucose-card">
          <strong>Pelacakan Karbohidrat Harian</strong>
          <p class="pg-tip-text">Terpilih: ${state.carbs.size} dari ${foods.length} porsi terencana.</p>
        </div>
        <div class="pg-checklist">
          ${foods.map(f => `<button type="button" class="pg-check-item ${state.carbs.has(f) ? "done" : ""}" data-pg-carb="${f}"><span>${f}</span><span>${state.carbs.has(f) ? "✓" : "+"}</span></button>`).join("")}
        </div>
      `;
    } else {
      const meds = ["Cek Gula Puasa (07:00)", "Metformin 500mg (08:00)", "Vitamin B Kompleks (19:00)"];
      bodyHTML = `
        <div class="pg-glucose-card">
          <strong>Pengingat Konsumsi Obat</strong>
          <p class="pg-tip-text">Progres hari ini: ${state.meds.size} dari ${meds.length} jadwal.</p>
        </div>
        <div class="pg-checklist">
          ${meds.map(m => `<button type="button" class="pg-check-item ${state.meds.has(m) ? "done" : ""}" data-pg-med="${m}"><span>${m}</span><span>${state.meds.has(m) ? "Diminum ✓" : "Tandai"}</span></button>`).join("")}
        </div>
      `;
    }

    mount.innerHTML = `
      <div class="proto-device-phone">
        <div class="proto-phone-notch"></div>
        <div class="proto-phone-screen">
          <div class="pg-topbar">
            <span class="pg-brand">Peduli Gula</span>
            <span class="pg-a11y-pill">Ramah Lansia</span>
          </div>
          <div class="pg-screen-body">${bodyHTML}</div>
          <div class="pg-bottom-nav">
            <button type="button" class="pg-nav-btn ${state.tab === "glukosa" ? "active" : ""}" data-pg-tab="glukosa">Glukosa</button>
            <button type="button" class="pg-nav-btn ${state.tab === "karbo" ? "active" : ""}" data-pg-tab="karbo">Karbo</button>
            <button type="button" class="pg-nav-btn ${state.tab === "obat" ? "active" : ""}" data-pg-tab="obat">Obat</button>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-pg-tab]").forEach(b => b.addEventListener("click", () => { state.tab = b.dataset.pgTab; draw(); }));
    mount.querySelector("#pg-glucose-slider")?.addEventListener("input", (e) => {
      state.glucose = Number(e.target.value);
      const nextMeta = getGlucoseMeta(state.glucose);
      const valEl = mount.querySelector("#pg-val-num");
      const badgeEl = mount.querySelector("#pg-status-badge");
      const tipEl = mount.querySelector("#pg-tip-text");
      const dailyEl = mount.querySelector("#pg-daily-reading");
      if (valEl) valEl.textContent = String(state.glucose);
      if (badgeEl) {
        badgeEl.className = `pg-status-badge ${nextMeta.cls}`;
        badgeEl.textContent = nextMeta.label;
      }
      if (tipEl) tipEl.textContent = nextMeta.tip;
      if (dailyEl) dailyEl.textContent = `Pagi: ${state.glucose} mg/dL`;
    });
    mount.querySelectorAll("[data-pg-carb]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.pgCarb;
      state.carbs.has(k) ? state.carbs.delete(k) : state.carbs.add(k);
      draw();
    }));
    mount.querySelectorAll("[data-pg-med]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.pgMed;
      state.meds.has(k) ? state.meds.delete(k) : state.meds.add(k);
      draw();
    }));
  };
  draw();
}

function renderAgroFriendMockup(mount) {
  if (!mount) return;
  const state = {
    tab: "beranda",
    cart: 1,
    favs: new Set(["Apel Fuji"]),
    weather: "Cerah 31°C",
    likes: 12
  };
  const products = [
    { name: "Beras Dua Tani", price: "Rp 136.500 / 5kg", origin: "Cianjur" },
    { name: "Apel Fuji", price: "Rp 48.500 / 1kg", origin: "Malang" },
    { name: "Ubi Cilembu", price: "Rp 26.800 / 3pcs", origin: "Bandung" },
    { name: "Kacang Merah", price: "Rp 36.000 / 1kg", origin: "Balikpapan" }
  ];

  const draw = () => {
    let bodyHTML = "";
    if (state.tab === "beranda") {
      bodyHTML = `
        <div class="af-banner">
          <h4>Hubungkan Petani Lokal dengan Pembeli Indonesia</h4>
          <p>Produk segar langsung dari petani mitra dengan transaksi aman.</p>
        </div>
        <div class="af-products-grid">
          ${products.map(p => `
            <div class="af-product-card">
              <div class="af-product-top">
                <span class="af-product-name">${p.name}</span>
                <span class="af-product-price">${p.price}</span>
              </div>
              <span style="font-size:0.68rem; color:#64748b;">Asal: ${p.origin}</span>
              <div class="af-product-actions">
                <button type="button" class="af-btn-add" data-af-add="${p.name}">+ Keranjang</button>
                <button type="button" class="af-btn-fav ${state.favs.has(p.name) ? "active" : ""}" data-af-fav="${p.name}">♥</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (state.tab === "pedia") {
      const advice = state.weather === "Cerah 31°C"
        ? "Lakukan penyiraman pagi/sore dan cek kelembapan daun stroberi secara berkala."
        : "Pastikan drainase bedengan lancar untuk mencegah jamur akibat kelembapan tinggi.";
      bodyHTML = `
        <div class="af-banner">
          <h4>Agro Pedia • Prakiraan & Panduan Tanam</h4>
          <p>Simulasi kondisi cuaca lahan: <strong>${state.weather}</strong></p>
        </div>
        <div class="af-products-grid">
          <button type="button" class="af-btn-add" data-af-weather="Cerah 31°C">Simulasi: Cerah 31°C</button>
          <button type="button" class="af-btn-add" data-af-weather="Hujan Ringan 25°C">Simulasi: Hujan 25°C</button>
        </div>
        <p style="margin-top:12px; font-size:0.78rem; color:#334155; background:#f8fafc; padding:10px; border-radius:8px; border:1px solid #e2e8f0;">${advice}</p>
      `;
    } else {
      bodyHTML = `
        <div class="af-banner">
          <h4>Agro Sosial • Komunitas Petani Lokal</h4>
          <p>Forum berbagi teknik panen dan pengendalian hama terpadu.</p>
        </div>
        <div class="af-product-card">
          <div class="af-product-top">
            <span class="af-product-name">Petani Mitra Malang</span>
            <button type="button" class="af-btn-fav active" id="af-like-btn">Dukung (${state.likes})</button>
          </div>
          <p style="font-size:0.74rem; color:#334155; margin-top:4px;">Panen stroberi minggu ini siap kirim dengan kemasan ramah lingkungan.</p>
        </div>
      `;
    }

    mount.innerHTML = `
      <div class="proto-device-browser">
        <div class="proto-browser-bar">
          <div class="proto-browser-dots"><span></span><span></span><span></span></div>
          <div class="proto-browser-url">agrofriend.app/${state.tab}</div>
        </div>
        <div class="af-navbar">
          <span class="af-logo">AgroFriend</span>
          <div class="af-nav-pills">
            <button type="button" class="af-nav-pill ${state.tab === "beranda" ? "active" : ""}" data-af-tab="beranda">Beranda</button>
            <button type="button" class="af-nav-pill ${state.tab === "pedia" ? "active" : ""}" data-af-tab="pedia">Agro Pedia</button>
            <button type="button" class="af-nav-pill ${state.tab === "sosial" ? "active" : ""}" data-af-tab="sosial">Agro Sosial</button>
          </div>
          <span class="af-cart-pill">Keranjang (${state.cart})</span>
        </div>
        <div class="af-body">${bodyHTML}</div>
      </div>
    `;

    mount.querySelectorAll("[data-af-tab]").forEach(b => b.addEventListener("click", () => { state.tab = b.dataset.afTab; draw(); }));
    mount.querySelectorAll("[data-af-add]").forEach(b => b.addEventListener("click", () => { state.cart += 1; draw(); showToast(`${b.dataset.afAdd} masuk keranjang prototipe`); }));
    mount.querySelectorAll("[data-af-fav]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.afFav;
      state.favs.has(k) ? state.favs.delete(k) : state.favs.add(k);
      draw();
    }));
    mount.querySelectorAll("[data-af-weather]").forEach(b => b.addEventListener("click", () => { state.weather = b.dataset.afWeather; draw(); }));
    mount.querySelector("#af-like-btn")?.addEventListener("click", () => { state.likes += 1; draw(); });
  };
  draw();
}

function renderAmarineMockup(mount) {
  if (!mount) return;
  const state = {
    period: "hari",
    extraCatch: 0,
    vessels: [
      { name: "KM Samudra 01", catchKg: 180, status: "Siap Berlayar" },
      { name: "KM Bahari 04", catchKg: 240, status: "Di Laut" }
    ]
  };

  const draw = () => {
    const baseCatch = state.period === "hari" ? 420 : 2840;
    const iceStock = state.period === "hari" ? "65 Balok" : "410 Balok";
    const totalKg = baseCatch + state.extraCatch;

    mount.innerHTML = `
      <div class="proto-device-browser">
        <div class="proto-browser-bar">
          <div class="proto-browser-dots"><span></span><span></span><span></span></div>
          <div class="proto-browser-url">amarinedashboard.web/inventory</div>
        </div>
        <div class="am-body">
          <div class="am-topbar">
            <span class="am-title">Amarine • Fishery Stock Monitor</span>
            <div class="af-nav-pills">
              <button type="button" class="af-nav-pill ${state.period === "hari" ? "active" : ""}" data-am-period="hari">Hari Ini</button>
              <button type="button" class="af-nav-pill ${state.period === "minggu" ? "active" : ""}" data-am-period="minggu">Minggu Ini</button>
            </div>
          </div>
          <div class="am-kpi-grid">
            <div class="am-kpi-card"><span class="am-kpi-label">Total Tangkapan</span><span class="am-kpi-val">${totalKg} kg</span></div>
            <div class="am-kpi-card"><span class="am-kpi-label">Persediaan Es</span><span class="am-kpi-val">${iceStock}</span></div>
            <div class="am-kpi-card"><span class="am-kpi-label">Kapal Aktif</span><span class="am-kpi-val">${state.vessels.length} Armada</span></div>
          </div>
          <div class="am-table">
            ${state.vessels.map((v, idx) => `
              <div class="am-row">
                <span><strong>${v.name}</strong> • ${v.catchKg} kg</span>
                <button type="button" class="am-status-btn ${v.status === "Di Laut" ? "sailing" : ""}" data-am-vessel="${idx}">${v.status}</button>
              </div>
            `).join("")}
          </div>
          <button type="button" class="am-quick-btn" id="am-add-catch-btn">+ Catat Tangkapan Baru (+25 kg)</button>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-am-period]").forEach(b => b.addEventListener("click", () => { state.period = b.dataset.amPeriod; draw(); }));
    mount.querySelectorAll("[data-am-vessel]").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.dataset.amVessel);
      state.vessels[idx].status = state.vessels[idx].status === "Siap Berlayar" ? "Di Laut" : "Siap Berlayar";
      draw();
    }));
    mount.querySelector("#am-add-catch-btn")?.addEventListener("click", () => {
      state.extraCatch += 25;
      draw();
      showToast("Simulasi tangkapan +25 kg dicatat ke dashboard");
    });
  };
  draw();
}

/* ==========================================================================
   9. PROJECT CASE STUDY MODAL
   ========================================================================== */
function initProjectModal(projects) {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function openProjectModal(projectId) {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content-area");
  const projects = window.portfolioData?.projects;
  if (!modal || !modalContent || !projects) return;

  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  modalContent.innerHTML = `
    <img src="${project.thumbnail}" alt="${project.title}" class="modal-hero-img">
    <div class="modal-content-inner">
      <div class="modal-badge-row">
        ${project.badge ? `<span class="project-badge-pill ${project.badge.includes('Finalis') || project.badge.includes('Award') ? 'award' : ''}">${project.badge}</span>` : ''}
        <span class="project-category-tag">${project.categoryLabel}</span>
        <span class="project-year-pill">${project.year}</span>
      </div>

      <h2 class="modal-project-title">${project.title}</h2>
      <div class="modal-project-role">Peran: <strong>${project.role}</strong> (${project.year})</div>

      <p class="project-summary" style="font-size:1rem; margin-bottom:24px; line-height:1.7; -webkit-line-clamp:unset; display:block;">${project.summary}</p>

      <h4 class="modal-section-title">Sorotan & Pendekatan Desain (Case Study Highlights):</h4>
      <ul class="modal-highlights-list">
        ${project.highlights.map(h => `<li>${h}</li>`).join("")}
      </ul>

      <h4 class="modal-section-title">Tools & Metodologi:</h4>
      <div class="project-tags-list" style="margin-bottom:28px;">
        ${project.tools.map(t => `<span class="project-tag" style="padding:6px 12px; font-size:0.8rem; background:rgba(99,102,241,0.15); border-color:rgba(99,102,241,0.3); color:var(--text-primary);">${t}</span>`).join("")}
      </div>

      <div class="modal-actions-row">
        <a href="${project.figma}" 
          target="_blank" 
          rel="noopener noreferrer"
          class="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          <span>Lihat Tampilan Desain</span>
        </a>
        ${["peduligula", "agrofriend", "paddlepals"].includes(project.id) ? `
          <button type="button" class="btn btn-outline btn-modal-proto" data-jump-proto="${project.id}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            <span>Coba Prototipe</span>
          </button>
        ` : ''}
        ${project.certificateImage ? `
          <button type="button" class="btn btn-secondary btn-cert-preview" data-cert-img="${project.certificateImage}" data-cert-title="${project.certificateTitle || project.title}" data-cert-issuer="${project.certificateIssuer || 'ITASE 5.0'}" data-cert-details="${project.certificateDetails || ''}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Lihat Sertifikat Lomba</span>
          </button>
        ` : ''}
        ${(project.github || (project.id === 'paddlepals' && project.link)) ? `
          <a href="${project.github || project.link}" 
            target="_blank" 
            rel="noopener noreferrer"
            class="btn btn-secondary btn-modal-github">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            <span>Link GitHub</span>
          </a>
        ` : ''}
        <button class="btn btn-outline" onclick="document.getElementById('project-modal').classList.remove('active'); document.body.style.overflow='';">
          <span>Tutup</span>
        </button>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function openCertificateModal(imgSrc, title, issuer, details) {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content-area");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="cert-modal-header" style="margin-bottom:16px;">
      <span class="project-category-tag" style="position:static; margin-bottom:8px; display:inline-block;">Sertifikat Resmi</span>
      <h2 class="modal-project-title" style="font-size:1.35rem; margin-bottom:6px; line-height:1.3;">${title}</h2>
      <div style="font-size:0.875rem; color:var(--accent-teal); font-weight:600;">${issuer}</div>
      ${details ? `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:4px; font-family:var(--font-mono);">${details}</div>` : ''}
    </div>
    <div class="cert-modal-img-container" style="background:rgba(0,0,0,0.4); border-radius:var(--radius-md); overflow:hidden; border:1px solid var(--border-color); text-align:center; padding:12px; margin-bottom:20px;">
      <img src="${imgSrc}" alt="${title}" style="max-width:100%; height:auto; max-height:65vh; object-fit:contain; border-radius:var(--radius-sm); box-shadow:0 8px 30px rgba(0,0,0,0.5);" loading="lazy">
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <a href="${imgSrc}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <span>Buka Gambar Ukuran Penuh</span>
      </a>
      <button type="button" class="btn btn-outline" onclick="document.getElementById('project-modal').classList.remove('active'); document.body.style.overflow='';">
        <span>Tutup</span>
      </button>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

if (typeof window !== "undefined") {
  window.openCertificateModal = openCertificateModal;
}

/**
 * Menutup modal portofolio aktif dan mengembalikan scroll halaman.
 */
function closePortfolioModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

/**
 * Membuka modal pratinjau file CV (PDF) beserta tombol unduh langsung.
 */
function openCvModal(cvUrl, ownerName = "Nabilah Sahda Firjatullah") {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content-area");
  if (!modal || !modalContent || !cvUrl) return;

  modalContent.innerHTML = `
    <div class="modal-content-inner">
      <div class="cert-modal-header" style="margin-bottom:16px;">
        <span class="project-category-tag" style="position:static; margin-bottom:8px; display:inline-block;">Curriculum Vitae</span>
        <h2 class="modal-project-title" style="font-size:1.35rem; margin-bottom:6px; line-height:1.3;">CV - ${ownerName}</h2>
        <div style="font-size:0.875rem; color:var(--accent-teal); font-weight:600;">System Analyst & UI/UX Designer</div>
      </div>
      <div class="cv-pdf-viewer">
        <object data="${cvUrl}#view=FitH" type="application/pdf" class="cv-pdf-object" aria-label="Pratinjau CV ${ownerName}">
          <div class="cv-pdf-fallback">
            <p>Pratinjau PDF tidak didukung langsung di browser ini. Silakan unduh atau buka CV pada tab baru.</p>
            <a href="${cvUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Buka File CV (PDF)</a>
          </div>
        </object>
      </div>
      <div class="modal-actions-row" style="justify-content:space-between; margin-top:18px; padding-top:16px;">
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="${cvUrl}" download="CV-Nabilah-Sahda-Firjatullah.pdf" class="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Unduh CV (PDF)</span>
          </a>
          <a href="${cvUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            <span>Buka di Tab Baru</span>
          </a>
        </div>
        <button type="button" class="btn btn-secondary" id="cv-modal-close-btn">
          <span>Tutup</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById("cv-modal-close-btn")?.addEventListener("click", closePortfolioModal);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

if (typeof window !== "undefined") {
  window.openCvModal = openCvModal;
}

/* ==========================================================================
   10. EDUCATION, CERTIFICATIONS & TRAININGS
   ========================================================================== */
function renderEducationAndCertifications(education, certifications, trainings) {
  const eduContainer = document.getElementById("education-container");
  const certContainer = document.getElementById("certifications-container");
  const trainContainer = document.getElementById("trainings-container");

  if (eduContainer && education) {
    eduContainer.innerHTML = education.map(edu => `
      <div class="edu-card">
        <div class="edu-header">
          <h4 class="edu-degree">${edu.degree}</h4>
          <span class="edu-gpa-badge">${edu.gpa}</span>
        </div>
        <div class="edu-inst">${edu.institution}</div>
        <div class="edu-period">${edu.period}</div>
        <p class="edu-desc">${edu.description}</p>
      </div>
    `).join("");
  }

  if (certContainer && certifications) {
    certContainer.innerHTML = certifications.map(cert => `
      <div class="cert-card">
        <div class="cert-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
        </div>
        <div class="cert-body">
          <div class="cert-header-row">
            <h4 class="cert-title">${cert.title}</h4>
            ${cert.score ? `<span class="cert-score-pill">Skor: ${cert.score}</span>` : ''}
          </div>
          <div class="cert-issuer">${cert.issuer}</div>
          <div class="cert-validity">Masa Berlaku: ${cert.validity} • <span style="color:var(--accent-teal); font-weight:600;">${cert.badge}</span></div>
          <p class="cert-desc">${cert.description}</p>
          ${cert.scoreDetail ? `
            <div class="cert-score-breakdown">
              <span class="breakdown-label">Rincian Nilai:</span>
              <span>${cert.scoreDetail}</span>
            </div>
          ` : ''}
          ${cert.credentialId ? `
            <div class="cert-credential-id">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="7" y1="8" x2="17" y2="8"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="13" y2="16"></line></svg>
              <span>${cert.credentialId}</span>
            </div>
          ` : ''}
          ${cert.image ? `
            <div class="cert-action-row" style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn-cert-preview" data-cert-img="${cert.image}" data-cert-title="${cert.title}" data-cert-issuer="${cert.issuer}" data-cert-details="${cert.credentialId || ''} • ${cert.scoreDetail || cert.validity || ''}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                <span>Lihat Sertifikat</span>
              </button>
              ${cert.secondaryImage ? `
                <button type="button" class="btn-cert-preview" data-cert-img="${cert.secondaryImage}" data-cert-title="${cert.secondaryTitle || cert.title}" data-cert-issuer="${cert.secondaryIssuer || cert.issuer}" data-cert-details="${cert.secondaryDetails || ''}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  <span>${cert.secondaryLabel || 'Lihat Sertifikat MSIB'}</span>
                </button>
              ` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `).join("");
  }

  if (trainContainer && trainings) {
    trainContainer.innerHTML = trainings.map(tr => `
      <div class="training-card">
        <div class="training-top">
          <div class="training-meta-left">
            <span class="training-provider">${tr.provider}</span>
            <span class="training-category-pill">${tr.category}</span>
          </div>
          <span class="training-date">${tr.date}</span>
        </div>
        <h4 class="training-title">${tr.title}</h4>
        <p class="training-desc">${tr.desc}</p>
        <div class="training-bottom">
          ${tr.certId ? `<span class="training-cert-id">No: ${tr.certId}</span>` : ''}
          ${tr.image ? `
            <button type="button" class="btn-cert-preview small" data-cert-img="${tr.image}" data-cert-title="${tr.title}" data-cert-issuer="${tr.provider}" data-cert-details="No. Sertifikat: ${tr.certId || '-'} • ${tr.date}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Lihat Sertifikat</span>
            </button>
          ` : ''}
        </div>
      </div>
    `).join("");
  }

  // Delegated event listener for certificate preview buttons
  if (!window._certBtnListenerAttached) {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-cert-preview");
      if (btn) {
        const imgSrc = btn.getAttribute("data-cert-img");
        const title = btn.getAttribute("data-cert-title");
        const issuer = btn.getAttribute("data-cert-issuer");
        const details = btn.getAttribute("data-cert-details");
        if (imgSrc) {
          openCertificateModal(imgSrc, title, issuer, details);
        }
      }
    });
    window._certBtnListenerAttached = true;
  }
}

/* ==========================================================================
   11. PUBLICATIONS SECTION RENDER
   ========================================================================== */
function renderPublications(publications) {
  const container = document.getElementById("publications-container");
  if (!container || !publications) return;

  container.innerHTML = publications.map((pub, idx) => {
    const numberLabel = String(idx + 1).padStart(2, "0");
    const highlightedAuthors = pub.authors.replace(
      "Nabilah Sahda Firjatullah",
      '<strong class="pub-author-self">Nabilah Sahda Firjatullah</strong>'
    );
    const isLeadAuthor = pub.authorRole === "Penulis Pertama" || pub.authorRole === "Penulis Tunggal";

    return `
      <article class="publication-card">
        <div class="pub-index-col">
          <span class="pub-index-num">${numberLabel}</span>
          <span class="pub-year-pill">${pub.year}</span>
        </div>
        <div class="pub-body">
          <div class="pub-meta-row">
            <span class="pub-journal-name">${pub.journal}${pub.volumeIssue ? ` • ${pub.volumeIssue}` : ""}</span>
            <div class="pub-badges-group">
              ${pub.sinta ? `<span class="pub-sinta-pill">Terindeks ${pub.sinta}</span>` : ""}
              <span class="pub-role-pill ${isLeadAuthor ? "lead" : ""}">${pub.authorRole}</span>
            </div>
          </div>
          <h3 class="pub-title">${pub.title}</h3>
          <p class="pub-authors">Penulis: ${highlightedAuthors}</p>
          <div class="pub-footer-row">
            <div class="pub-tags-group">
              ${pub.tags.map(t => `<span class="project-tag">${t}</span>`).join("")}
            </div>
            <a href="${pub.url}" target="_blank" rel="noopener noreferrer" class="btn-cert-preview pub-doi-btn" aria-label="Buka jurnal ${pub.title} melalui DOI">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              <span>DOI: ${pub.doi}</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   12. ACHIEVEMENTS SECTION RENDER
   ========================================================================== */
function renderAchievements(achievements) {
  const container = document.getElementById("achievements-container");
  if (!container || !achievements) return;

  container.innerHTML = achievements.map(ach => `
    <div class="achievement-card">
      <div class="achievement-trophy-box">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.45 1-1 1H8c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1v-2.34"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
      </div>
      <div class="achievement-info">
        <span class="achievement-badge-pill">${ach.badge} • ${ach.year}</span>
        <h3 class="achievement-title">${ach.title}</h3>
        <div class="achievement-event">${ach.event} — ${ach.organizer}</div>
        <p class="achievement-desc">
          <strong>Karya: ${ach.projectTitle}</strong> — ${ach.description}
        </p>
        ${ach.image ? `
          <div style="margin-top: 14px;">
            <button type="button" class="btn-cert-preview" data-cert-img="${ach.image}" data-cert-title="${ach.title}" data-cert-issuer="${ach.organizer} (${ach.event})" data-cert-details="${ach.certificateNumber ? ach.certificateNumber + ' • ' : ''}Karya: ${ach.projectTitle}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Lihat Sertifikat Lomba UI/UX</span>
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   12. CONTACT SECTION & SOCIAL LINKS
   ========================================================================== */
function renderContactSection(profile) {
  const socialsList = document.getElementById("contact-socials-list");
  const footerSocials = document.getElementById("footer-socials");
  const copyBtn = document.getElementById("btn-copy-email");

  const socialLinks = [
    { name: "LinkedIn", url: profile.socialLinks.linkedin, icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>` },
    { name: "Instagram", url: profile.socialLinks.instagram, icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>` },
    { name: "GitHub", url: profile.socialLinks.github, icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>` }
  ];

  const renderSocialButtons = (container) => {
    if (!container) return;
    container.innerHTML = socialLinks.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-btn" title="${s.name}" aria-label="${s.name}">
        ${s.icon}
      </a>
    `).join("");
  };

  renderSocialButtons(socialsList);
  renderSocialButtons(footerSocials);

  // Copy email button
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(profile.email).then(() => {
        showToast("Email berhasil disalin ke clipboard!");
      }).catch(() => {
        showToast("Email: " + profile.email);
      });
    });
  }
}

/* ==========================================================================
   13. CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const subjectInput = document.getElementById("form-subject");
    const messageInput = document.getElementById("form-message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value;
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      showToast("Mohon lengkapi semua bidang isian bertanda *", true);
      return;
    }

    // Siapkan mailto link untuk fallback pengiriman instan
    const mailtoSubject = encodeURIComponent(`[Portofolio Inquiry] ${subject} - ${name}`);
    const mailtoBody = encodeURIComponent(`Halo Nabilah,\n\nNama: ${name}\nEmail: ${email}\nPerihal: ${subject}\n\nPesan:\n${message}\n\n---\nDikirim melalui portofolio website`);

    window.location.href = `mailto:nabilahsahdaf@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    showToast("Terima kasih! Membuka aplikasi email Anda...");
    form.reset();
  });
}

/* ==========================================================================
   14. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message, isWarning = false) {
  const toast = document.getElementById("toast-notification");
  const msgEl = document.getElementById("toast-message");
  const iconEl = document.getElementById("toast-icon");

  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  if (iconEl) {
    iconEl.textContent = isWarning ? "!" : "✓";
    iconEl.style.background = isWarning ? "var(--accent-rose)" : "var(--accent-teal)";
  }

  toast.classList.add("active");

  setTimeout(() => {
    toast.classList.remove("active");
  }, 3500);
}

/* ==========================================================================
   15. ACTIVE NAV SCROLL TRACKING
   ========================================================================== */
function initNavScroll() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links .nav-link, .mobile-nav-links .nav-link");

  function onScroll() {
    const scrollY = window.pageYOffset + 180;

    sections.forEach(sec => {
      const secHeight = sec.offsetHeight;
      const secTop = sec.offsetTop;
      const secId = sec.getAttribute("id");

      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${secId}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ==========================================================================
   16. MOBILE DRAWER MENU
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("close-mobile-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  const mobileLinks = drawer ? drawer.querySelectorAll(".nav-link") : [];

  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener("click", () => {
    drawer.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeDrawer);
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  function closeDrawer() {
    drawer.classList.remove("active");
    document.body.style.overflow = "";
  }
}
