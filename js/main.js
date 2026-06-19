(function () {
  const data = window.SiteData;
  const body = document.body;
  const page = body.dataset.page;
  const qs = (selector, root = document) => root.querySelector(selector);
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const initials = (name = "") => {
    const pieces = name
      .replace(/\s+(de|da|do|das|dos)\s+/gi, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return pieces.slice(0, 2).map((piece) => piece[0]).join("").toUpperCase();
  };

  const projectMark = (project) => {
    const map = { pesquisa: "PE", ensino: "EN", extensao: "EX" };
    return map[project.group] || "AV";
  };

  const setHTML = (selector, html) => {
    const target = qs(selector);
    if (target) target.innerHTML = html;
    return target;
  };

  function initNavigation() {
    const nav = qs("#site-nav");
    const toggle = qs(".nav-toggle");
    const current = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");

    qsa(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === current || (current === "" && href === "index.html")) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });

    if (!nav || !toggle) return;

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir navegação");
      body.classList.remove("nav-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      nav.classList.toggle("is-open", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Abrir navegação" : "Fechar navegação");
      body.classList.toggle("nav-open", !isOpen);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  function setupImageFallbacks(root = document) {
    qsa(".js-fallback-img", root).forEach((img) => {
      const wrapper = img.closest(".avatar, .image-fallback");
      const markFallback = () => {
        if (wrapper) wrapper.classList.add("is-fallback");
        img.removeAttribute("src");
      };

      if (!img.getAttribute("src")) {
        markFallback();
        return;
      }

      img.addEventListener("error", markFallback, { once: true });
    });
  }

  function renderStats(targetId) {
    const target = qs(`#${targetId}`);
    if (!target) return;

    target.innerHTML = data.course.facts.map((fact) => `
      <article class="stat ${fact.number ? "stat--numeric" : "stat--text"}">
        <span class="stat__label">${escapeHTML(fact.label)}</span>
        <strong class="stat__value">${escapeHTML(fact.value)}</strong>
        ${fact.detail ? `<span class="stat__detail">${escapeHTML(fact.detail)}</span>` : ""}
      </article>
    `).join("");
  }

  function teacherCard(teacher, index, asLink = false) {
    const tag = asLink ? "a" : "button";
    const action = asLink
      ? `href="professores.html"`
      : `type="button" data-teacher="${index}"`;

    return `
      <${tag} class="teacher-card" ${action} data-reveal>
        <span class="teacher-card__media avatar" data-initials="${escapeHTML(initials(teacher.name))}">
          <img class="js-fallback-img" src="${escapeHTML(teacher.image)}" alt="Foto de ${escapeHTML(teacher.name)}" loading="lazy">
        </span>
        <span class="teacher-card__body">
          <span class="teacher-card__degree">${escapeHTML(teacher.degree)}</span>
          <h3>${escapeHTML(teacher.name)}</h3>
        </span>
      </${tag}>
    `;
  }

  function projectCard(project) {
    const hasImage = Boolean(project.image);
    const statusLabel = project.status;
    return `
      <article class="project-card" data-reveal>
        <figure class="project-card__media image-fallback ${hasImage ? "" : "is-fallback"}" data-mark="${escapeHTML(projectMark(project))}">
          ${hasImage ? `<img class="js-fallback-img" src="${escapeHTML(project.image)}" alt="Imagem do projeto ${escapeHTML(project.title)}" loading="lazy">` : ""}
        </figure>
        <div class="project-card__body">
          <div class="project-meta">
            <span class="project-meta__type">${escapeHTML(project.type)}</span>
            <span class="project-meta__item">${escapeHTML(project.period)}</span>
            <span class="project-meta__item">${escapeHTML(statusLabel)}</span>
          </div>
          <h3>${escapeHTML(project.title)}</h3>
          <p class="project-card__responsible">${escapeHTML(project.responsible)}</p>
        </div>
      </article>
    `;
  }

  function testimonialCard(item) {
    return `
      <figure class="testimonial-card" data-reveal>
        <div class="testimonial-card__media avatar" data-initials="${escapeHTML(initials(item.name))}">
          <img class="js-fallback-img" src="${escapeHTML(item.image)}" alt="Foto de ${escapeHTML(item.name)}" loading="lazy">
        </div>
        <figcaption class="testimonial-card__quote">
          <blockquote>&ldquo;${escapeHTML(item.quote)}&rdquo;</blockquote>
          <span>${escapeHTML(item.name)}<br>${escapeHTML(item.role)}</span>
        </figcaption>
      </figure>
    `;
  }

  function renderTestimonials(targetId) {
    const target = qs(`#${targetId}`);
    if (!target) return;

    target.innerHTML = `
      <div class="scroller__track" tabindex="0" aria-label="Depoimentos de ex-alunos">
        ${data.testimonials.map(testimonialCard).join("")}
      </div>
      <div class="scroller__controls" aria-hidden="true">
        <button class="icon-button" type="button" data-scroll-prev>&larr;</button>
        <button class="icon-button" type="button" data-scroll-next>&rarr;</button>
      </div>
    `;

    const track = qs(".scroller__track", target);
    target.addEventListener("click", (event) => {
      const prev = event.target.closest("[data-scroll-prev]");
      const next = event.target.closest("[data-scroll-next]");
      if (!prev && !next) return;
      track.scrollBy({
        left: (next ? 1 : -1) * Math.min(track.clientWidth * 0.9, 620),
        behavior: "smooth"
      });
    });
  }

  function renderHome() {
    const heroProject = qs('[data-home-image="project"]');
    const heroTeacher = qs('[data-home-image="teacher"]');

    if (heroProject) heroProject.src = "assets/hero-bordado.jpg";
    if (heroTeacher) heroTeacher.src = "assets/hero-fotografia.jpg";

    renderStats("homeStats");
    setHTML("#graduateProfile", escapeHTML(data.course.graduateProfile));
    setHTML("#courseDescription", data.course.description.map((text) => `<p>${escapeHTML(text)}</p>`).join(""));

    setHTML("#historyPreview", data.history.milestones.map((item, index) => `
      <a class="link-card" href="historia.html#marco-${index + 1}" data-reveal>
        <span class="link-card__index">${escapeHTML(item.year)}</span>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
      </a>
    `).join(""));

    setHTML("#featuredProjects", data.projects.slice(0, 4).map(projectCard).join(""));
    setHTML("#teacherPreview", data.teachers.slice(0, 4).map((teacher, index) => teacherCard(teacher, index, true)).join(""));
    renderTestimonials("homeTestimonials");
  }

  function renderHistory() {
    setHTML("#historyCopy", data.history.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join(""));

    setHTML("#timeline", `
      <span class="timeline__progress" aria-hidden="true"></span>
      ${data.history.milestones.map((item, index) => `
        <article class="timeline-item" id="marco-${index + 1}" data-reveal>
          <span class="timeline-item__year">${escapeHTML(item.year)}</span>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </article>
      `).join("")}
    `);

    renderTestimonials("historyTestimonials");
  }

  function renderCurriculum() {
    setHTML("#curriculum", data.curriculum.periods.map((period, index) => {
      const expanded = index === 0 ? "true" : "false";
      return `
        <article class="period-card" data-reveal>
          <button class="period-card__button" type="button" aria-expanded="${expanded}" aria-controls="period-${index + 1}">
            <span>${escapeHTML(period.period)}</span>
            <span aria-hidden="true">+</span>
          </button>
          <div class="period-card__panel" id="period-${index + 1}">
            <div class="period-card__inner">
              <ol class="course-list">
                ${period.courses.map((course, courseIndex) => `
                  <li>
                    <span>${String(courseIndex + 1).padStart(2, "0")}</span>
                    <span>${escapeHTML(course)}</span>
                  </li>
                `).join("")}
              </ol>
            </div>
          </div>
        </article>
      `;
    }).join(""));

    renderStats("curriculumStats");
    qsa(".period-card__button").forEach((button) => {
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
      });
    });
  }

  function renderTeachers() {
    setHTML("#teacherCount", `${data.teachers.length} docentes`);
    const grid = setHTML("#teachersGrid", data.teachers.map(teacherCard).join(""));
    const modal = qs("#teacherModal");
    const modalContent = qs("#teacherModalContent");
    let lastFocus = null;

    if (!grid || !modal || !modalContent) return;

    const closeModal = () => {
      modal.hidden = true;
      body.classList.remove("modal-open");
      if (lastFocus) lastFocus.focus();
    };

    const openModal = (index) => {
      const teacher = data.teachers[index];
      if (!teacher) return;
      lastFocus = document.activeElement;
      modalContent.innerHTML = `
        <div class="modal__header">
          <figure class="modal__portrait avatar" data-initials="${escapeHTML(initials(teacher.name))}">
            <img class="js-fallback-img" src="${escapeHTML(teacher.image)}" alt="Foto de ${escapeHTML(teacher.name)}" loading="lazy">
          </figure>
          <div class="flow">
            <p class="eyebrow">${escapeHTML(teacher.degree)}</p>
            <h2 class="display" id="modalTitle">${escapeHTML(teacher.name)}</h2>
            <a class="button button--ghost" href="${escapeHTML(teacher.lattes)}" target="_blank" rel="noopener noreferrer">Currículo Lattes</a>
          </div>
        </div>
        <p>${escapeHTML(teacher.bio)}</p>
      `;
      modal.hidden = false;
      body.classList.add("modal-open");
      setupImageFallbacks(modal);
      qs("[data-close-modal]", modal).focus();
    };

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-teacher]");
      if (!button) return;
      openModal(Number(button.dataset.teacher));
    });

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeModal();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  function renderProjects() {
    const filters = qs("#projectFilters");
    const grid = qs("#projectsGrid");
    const empty = qs("#projectsEmpty");
    if (!filters || !grid || !empty) return;

    const state = { group: "todos", status: "todos" };
    const groupFilters = [
      ["todos", "Todos"],
      ["pesquisa", "Pesquisa"],
      ["ensino", "Ensino"],
      ["extensao", "Extensão"]
    ];
    const statusFilters = [
      ["todos", "Todos"],
      ["em andamento", "Em andamento"],
      ["encerrado", "Encerrados"]
    ];

    const renderFilterGroup = (label, kind, items) => `
      <div class="projects-toolbar__group">
        <span class="projects-toolbar__label">${label}</span>
        <div class="filter-bar">
          ${items.map(([value, text]) => `
            <button class="filter-button" type="button" data-filter-kind="${kind}" data-filter-value="${escapeHTML(value)}" aria-pressed="${state[kind] === value}">
              ${escapeHTML(text)}
            </button>
          `).join("")}
        </div>
      </div>
    `;

    const renderFilters = () => {
      filters.innerHTML = renderFilterGroup("Tipo", "group", groupFilters) + renderFilterGroup("Status", "status", statusFilters);
    };

    const renderGrid = () => {
      const filtered = data.projects.filter((project) => {
        const byGroup = state.group === "todos" || project.group === state.group;
        const byStatus = state.status === "todos" || project.status === state.status;
        return byGroup && byStatus;
      });

      grid.innerHTML = filtered.map(projectCard).join("");
      empty.hidden = filtered.length > 0;
      setupImageFallbacks(grid);
      window.SiteAnimations?.refresh?.();
    };

    renderFilters();
    renderGrid();

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter-kind]");
      if (!button) return;
      state[button.dataset.filterKind] = button.dataset.filterValue;
      renderFilters();
      renderGrid();
    });
  }

  function renderArea() {
    setHTML("#docsIndex", data.documents.map((doc) => `
      <a class="doc-link" href="#" data-doc-no-link title="Link não informado no PDF" data-reveal>
        <span class="doc-link__num">${String(doc.index).padStart(2, "0")}</span>
        <span class="doc-link__title">${escapeHTML(doc.title)}</span>
        <span class="doc-link__icon" aria-hidden="true">&rarr;</span>
      </a>
    `).join(""));

    qsa("[data-doc-no-link]").forEach((link) => {
      link.addEventListener("click", (event) => event.preventDefault());
    });
  }

  function renderPage() {
    if (!data) return;
    if (page === "home") renderHome();
    if (page === "historia") renderHistory();
    if (page === "curriculo") renderCurriculum();
    if (page === "professores") renderTeachers();
    if (page === "projetos") renderProjects();
    if (page === "area") renderArea();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    renderPage();
    setupImageFallbacks();
    window.SiteAnimations?.init?.();
    document.documentElement.classList.add("ready");

    window.setTimeout(() => {
      body.classList.add("is-loaded");
    }, page === "home" ? 650 : 80);
  });
})();
