(() => {
  "use strict";

  const STORAGE_KEY = "hafiz_shamir_lang";
  let currentLang = "ur";

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function buildWhatsappUrl(message) {
    const num = (SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message || "");
    return `https://wa.me/${num}?text=${encoded}`;
  }

  function renderCourses(t) {
    const grid = document.getElementById("courses-grid");
    if (!grid) return;

    grid.innerHTML = t.courses.items
      .map(
        (item) => `
      <article class="course-card">
        <span class="course-badge">${item.badge}</span>
        <h3 class="course-title">${item.title}</h3>
        <p class="course-desc">${item.desc}</p>
        <ul class="course-points">
          ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
        <div class="course-ref">
          <p class="ref-arabic" dir="rtl" lang="ar">${item.refArabic}</p>
          <p class="ref-translation">${item.refTranslation}</p>
          <span class="ref-citation">${item.refCitation}</span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm course-cta" data-course-id="${item.id}">
          ${t.courses.cta}
        </button>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".course-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        const courseId = btn.getAttribute("data-course-id");
        const select = document.getElementById("course-select");
        if (select && courseId) {
          select.value = courseId;
        }
        const enroll = document.getElementById("enroll");
        if (enroll) {
          enroll.scrollIntoView({ behavior: "smooth" });
        }
        const nameInput = document.getElementById("student-name");
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 450);
        }
      });
    });
  }

  function renderHighlights(t) {
    const container = document.getElementById("about-highlights");
    if (!container) return;

    container.innerHTML = t.about.highlights
      .map(
        (h) => `
      <div class="highlight-item">
        <h3>${h.title}</h3>
        <p>${h.text}</p>
      </div>
    `
      )
      .join("");
  }

  function renderSteps(t) {
    const list = document.getElementById("method-steps");
    if (!list) return;

    list.innerHTML = t.method.steps
      .map(
        (step) => `
      <li class="step-item">
        <span class="step-num" aria-hidden="true">${step.num}</span>
        <div class="step-body">
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </div>
      </li>
    `
      )
      .join("");
  }

  function renderReferences(t) {
    const grid = document.getElementById("references-grid");
    if (!grid) return;

    grid.innerHTML = t.references.cards
      .map(
        (card) => `
      <article class="reference-card">
        <p class="ref-arabic" dir="rtl" lang="ar">${card.arabic}</p>
        <p class="ref-translation">${card.translation}</p>
        <cite class="ref-citation">${card.citation}</cite>
      </article>
    `
      )
      .join("");
  }

  function renderFaq(t) {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = t.faq.items
      .map(
        (item, idx) => `
      <div class="faq-item${idx === 0 ? " is-open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faq-ans-${idx}" id="faq-q-${idx}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer-wrap" id="faq-ans-${idx}" role="region" aria-labelledby="faq-q-${idx}">
          <div class="faq-answer">
            <p>${item.a}</p>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    list.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const itemEl = btn.closest(".faq-item");
        if (!itemEl) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        itemEl.classList.toggle("is-open", !expanded);
      });
    });
  }

  function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = "ur";
    currentLang = lang;
    const t = TRANSLATIONS[lang];
    const dir = lang === "en" ? "ltr" : "rtl";

    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getByPath(t, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getByPath(t, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    const heroImg = document.getElementById("hero-img");
    if (heroImg) heroImg.alt = t.hero.imageAlt;

    const deskImg = document.getElementById("desk-img");
    if (deskImg) deskImg.alt = t.method.imageAlt;

    const portraitImg = document.getElementById("about-portrait-img");
    if (portraitImg) portraitImg.alt = t.brandName;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const waHref = buildWhatsappUrl(t.whatsappPrefill);
    document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
      link.setAttribute("href", waHref);
    });

    const waDisplay = document.getElementById("wa-display-number");
    if (waDisplay) waDisplay.textContent = SITE_CONFIG.whatsappDisplay;

    const emailLink = document.getElementById("contact-email-link");
    if (emailLink) {
      emailLink.textContent = SITE_CONFIG.email;
      emailLink.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    }

    renderCourses(t);
    renderHighlights(t);
    renderSteps(t);
    renderReferences(t);
    renderFaq(t);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function initLanguageSwitchers() {
    const mainEl = document.getElementById("main-content");
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang || lang === currentLang) return;

        if (!mainEl) {
          setLanguage(lang);
          return;
        }

        mainEl.classList.add("is-switching");
        setTimeout(() => {
          setLanguage(lang);
          requestAnimationFrame(() => {
            mainEl.classList.remove("is-switching");
          });
        }, 90);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      drawer.classList.toggle("is-open", !isOpen);
      drawer.setAttribute("aria-hidden", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  function initTrialForm() {
    const form = document.getElementById("trial-form");
    const errorEl = document.getElementById("form-error");
    const successEl = document.getElementById("form-success");
    const summaryEl = document.getElementById("success-summary");
    const sendWaBtn = document.getElementById("send-whatsapp-summary");
    const resetBtn = document.getElementById("reset-form-btn");

    if (!form || !errorEl || !successEl) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = TRANSLATIONS[currentLang];

      const name = document.getElementById("student-name").value.trim();
      const courseKey = document.getElementById("course-select").value;
      const formatKey = document.getElementById("format-select").value;
      const ageKey = document.getElementById("age-select").value;
      const country = document.getElementById("country-input").value.trim();
      const contact = document.getElementById("contact-input").value.trim();
      const notes = document.getElementById("notes-input").value.trim();

      if (!name || !country || !contact) {
        errorEl.textContent = t.enroll.form.errorRequired;
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;

      const courseLabel = t.enroll.form.courseOptions[courseKey] || courseKey;
      const formatLabel = t.enroll.form.formatOptions[formatKey] || formatKey;
      const ageLabel = t.enroll.form.ageOptions[ageKey] || ageKey;

      const lines = [
        `Assalamu Alaikum ${SITE_CONFIG.teacherName[currentLang]},`,
        `Name: ${name}`,
        `Course: ${courseLabel}`,
        `Format: ${formatLabel}`,
        `Age Group: ${ageLabel}`,
        `Country / Timezone: ${country}`,
        `Contact: ${contact}`
      ];
      if (notes) lines.push(`Notes: ${notes}`);

      const formattedMessage = lines.join("\n");
      summaryEl.textContent = formattedMessage;
      sendWaBtn.setAttribute("href", buildWhatsappUrl(formattedMessage));

      form.hidden = true;
      successEl.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        errorEl.hidden = true;
        successEl.hidden = true;
        form.hidden = false;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedLang = "ur";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && TRANSLATIONS[stored]) savedLang = stored;
    } catch {
      savedLang = "ur";
    }

    initLanguageSwitchers();
    initMobileMenu();
    initTrialForm();
    setLanguage(savedLang);
  });
})();
