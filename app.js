/**
 * ============================================================================
 * BRIGHT EXECUTIVE CV + 3D INTERACTIVE CONTROLLER
 * ============================================================================
 */
(function () {
  const profile = window.DRIVER_PROFILE;
  const i18n = window.I18N;

  let currentLang = localStorage.getItem("driver_portfolio_lang") || "fr";
  if (!i18n[currentLang]) currentLang = "fr";

  let currentTab = "tractors";
  let activeCorridorId = "euro-tir";

  function getKey(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function applyProfile() {
    const name = profile.fullName[currentLang] || profile.fullName.fr;
    const avail = profile.availability[currentLang] || profile.availability.fr;
    const loc = profile.location[currentLang] || profile.location.fr;

    document.getElementById("brand-monogram").textContent = profile.monogram;
    document.getElementById("footer-monogram").textContent = profile.monogram;
    document.getElementById("header-driver-name").textContent = name;
    document.getElementById("hero-driver-name").textContent = name;
    document.getElementById("footer-name").textContent = name;
    document.getElementById("header-availability").textContent = avail;

    const statusDot = document.getElementById("header-status-dot");
    statusDot.classList.toggle("busy", !profile.availability.available);

    document.getElementById("hero-location").textContent = loc;
    document.getElementById("hero-phone").textContent = profile.contact.phoneDisplay;

    document.getElementById("stat-years").textContent = `${profile.stats.yearsExp}+`;
    document.getElementById("stat-km").textContent = profile.stats.safeKm;
    document.getElementById("stat-time").textContent = profile.stats.onTimeRate;
    document.getElementById("stat-incidents").textContent = profile.stats.incidents;

    document.getElementById("contact-phone").textContent = profile.contact.phoneDisplay;
    document.getElementById("contact-email").textContent = profile.contact.email;
    document.getElementById("contact-location").textContent = loc;

    document.getElementById("direct-whatsapp-link").href =
      `https://wa.me/${profile.contact.phoneRaw}`;
  }

  function applyTranslations() {
    const dict = i18n[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getKey(dict, el.dataset.i18n);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.getElementById("form-name").placeholder = dict.contact.namePlaceholder;
    document.getElementById("form-type").placeholder = dict.contact.companyPlaceholder;
    document.getElementById("form-message").placeholder = dict.contact.msgPlaceholder;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    applyProfile();
    renderPillars(dict);
    renderSkills(dict);
    renderLanguages();
    renderFleet(dict);
    renderLicenses(dict);
    renderCorridors(dict);
    renderExperience(dict);
  }

  function renderPillars(dict) {
    const grid = document.getElementById("pillars-grid");
    grid.innerHTML = dict.cv.pillars
      .map(
        (p) => `
      <article class="pillar-card">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>`
      )
      .join("");
  }

  function renderSkills(dict) {
    const list = document.getElementById("skills-list");
    list.innerHTML = dict.cv.skills
      .map(
        (s) => `
      <div class="skill-row">
        <div class="skill-row-head">
          <span>${s.name}</span>
          <span>${s.pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${s.pct}%"></div>
        </div>
      </div>`
      )
      .join("");
  }

  function renderLanguages() {
    const langs = profile.languagesSpoken[currentLang] || profile.languagesSpoken.fr;
    const list = document.getElementById("languages-list");
    list.innerHTML = langs
      .map(
        (l) => `
      <div class="lang-row">
        <span class="lang-name">${l.name}</span>
        <span class="lang-level">${l.level}</span>
      </div>`
      )
      .join("");
  }

  function renderFleet(dict) {
    const items = dict.fleet.items[currentTab] || [];
    const grid = document.getElementById("fleet-grid");
    grid.innerHTML = items
      .map(
        (item) => `
      <article class="fleet-card">
        <div class="fleet-card-top">
          <span class="fleet-code">${item.code}</span>
          <span class="fleet-spec">${item.spec}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </article>`
      )
      .join("");
  }

  function renderLicenses(dict) {
    const grid = document.getElementById("licenses-grid");
    grid.innerHTML = dict.licenses.cards
      .map(
        (card) => `
      <article class="license-card">
        <div>
          <div class="license-top">
            <span class="license-code">${card.code}</span>
            <span class="license-status">${dict.licenses.statusValid}</span>
          </div>
          <h3>${card.title}</h3>
          <p>${card.detail}</p>
        </div>
        <div class="license-meta">${card.meta}</div>
      </article>`
      )
      .join("");
  }

  function renderCorridors(dict) {
    const list = document.getElementById("corridors-list");
    list.innerHTML = dict.routes.corridors
      .map(
        (c) => `
      <button type="button" class="corridor-item ${c.id === activeCorridorId ? "active" : ""}" data-corridor="${c.id}">
        <span class="corridor-item-tag">${c.tag}</span>
        <h3>${c.name}</h3>
        <span class="corridor-item-dist">${c.distance}</span>
      </button>`
      )
      .join("");

    list.querySelectorAll(".corridor-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCorridorId = btn.dataset.corridor;
        renderCorridors(i18n[currentLang]);
      });
    });

    const active =
      dict.routes.corridors.find((c) => c.id === activeCorridorId) ||
      dict.routes.corridors[0];

    document.getElementById("active-corridor-tag").textContent = active.tag;
    document.getElementById("active-corridor-distance").textContent = active.distance;
    document.getElementById("detail-hubs").textContent = active.hubs;
    document.getElementById("detail-cargo").textContent = active.cargo;
    document.getElementById("detail-notes").textContent = active.notes;

    document.querySelectorAll(".corridor-path").forEach((path) => {
      path.classList.toggle("active", path.id === `path-${active.id}`);
    });
    document.querySelectorAll(".hub-node").forEach((node) => {
      node.classList.toggle("highlighted", node.dataset.corridor === active.id);
    });
  }

  function renderExperience(dict) {
    const timeline = document.getElementById("experience-timeline");
    timeline.innerHTML = dict.experience.items
      .map(
        (exp) => `
      <article class="timeline-item">
        <div class="timeline-head">
          <h3 class="timeline-role">${exp.role}</h3>
          <span class="timeline-period">${exp.period}</span>
        </div>
        <div class="timeline-company">${exp.company} • ${exp.location}</div>
        <ul class="timeline-list">
          ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function setup3DTilt() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function setupEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        localStorage.setItem("driver_portfolio_lang", currentLang);
        applyTranslations();
      });
    });

    // 3D Trailer Mode Switcher
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
        if (typeof window.setTruckTrailerMode === "function") {
          window.setTruckTrailerMode(btn.dataset.mode);
        }
      });
    });

    // Fleet Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderFleet(i18n[currentLang]);
      });
    });

    // Mobile Menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.hasAttribute("hidden");
      if (open) {
        mobileDrawer.removeAttribute("hidden");
        mobileBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileDrawer.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Copy phone / email
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const type = btn.dataset.copy;
        const val =
          type === "phone" ? profile.contact.phoneDisplay : profile.contact.email;
        try {
          await navigator.clipboard.writeText(val);
          showToast(`${i18n[currentLang].contact.copySuccess} ${val}`);
        } catch {
          showToast(val);
        }
      });
    });

    // Print CV
    document.querySelectorAll(".print-trigger").forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });

    // Dispatch Form
    const form = document.getElementById("dispatch-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("form-name").value.trim();
      const type = document.getElementById("form-type").value.trim();
      const msg = document.getElementById("form-message").value.trim();
      const text = encodeURIComponent(
        `Bonjour ${profile.fullName.fr},\nNom/Société: ${name}\nPoste/Mission: ${type}\nMessage: ${msg}`
      );
      window.open(`https://wa.me/${profile.contact.phoneRaw}?text=${text}`, "_blank", "noopener");
    });

    document.getElementById("send-email-btn").addEventListener("click", () => {
      const name = document.getElementById("form-name").value.trim();
      const type = document.getElementById("form-type").value.trim();
      const msg = document.getElementById("form-message").value.trim();
      const subject = encodeURIComponent(`[Recrutement / Mission] ${type || "Transport"} - ${name || "Contact"}`);
      const body = encodeURIComponent(`Nom / Société: ${name}\nPoste: ${type}\n\n${msg}`);
      window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    });

    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    setup3DTilt();
  }

  document.getElementById("footer-year").textContent = new Date().getFullYear();
  setupEvents();
  applyTranslations();
})();
