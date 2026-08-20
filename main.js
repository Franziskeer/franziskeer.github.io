const supportedLangs = ["es", "en"];
const storageKey = "lang";

const catalogs = {};

function lookup(dict, key) {
  if (!dict || !key) {
    return undefined;
  }

  return key.split(".").reduce((acc, part) => acc?.[part], dict);
}

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("lang");
  if (supportedLangs.includes(fromQuery)) {
    return fromQuery;
  }

  try {
    const stored = localStorage.getItem(storageKey);
    if (supportedLangs.includes(stored)) {
      return stored;
    }
  } catch {
    /* ignore */
  }

  return "es";
}

let currentLang = null;
let langCutGen = 0;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function paintLang(lang) {
  const dict = catalogs[lang];
  if (!dict) {
    return;
  }

  document.documentElement.lang = lang;
  document.title = lookup(dict, "meta.title") ?? document.title;

  const description = document.querySelector('meta[name="description"]');
  const metaDescription = lookup(dict, "meta.description");
  if (description && metaDescription) {
    description.setAttribute("content", metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = lookup(dict, key);
    if (value != null) {
      el.textContent = value;
    }
  });

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    const isActive = button.getAttribute("data-set-lang") === lang;
    button.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem(storageKey, lang);
  } catch {
    /* ignore */
  }

  currentLang = lang;
}

function applyLang(lang, { cut = false } = {}) {
  if (lang === currentLang) {
    return Promise.resolve();
  }

  const shouldCut = cut && currentLang !== null && !prefersReducedMotion();
  if (!shouldCut) {
    paintLang(lang);
    return Promise.resolve();
  }

  const gen = ++langCutGen;
  document.body.classList.add("lang-cut");
  return new Promise((resolve) => {
    window.setTimeout(() => {
      if (gen !== langCutGen) {
        return;
      }
      paintLang(lang);
    }, 100);
    window.setTimeout(() => {
      if (gen === langCutGen) {
        document.body.classList.remove("lang-cut");
      }
      resolve();
    }, 200);
  });
}

async function loadCatalogs() {
  const entries = await Promise.all(
    supportedLangs.map(async (lang) => {
      const response = await fetch(`lang/${lang}.json`);
      if (!response.ok) {
        throw new Error(`No se pudo cargar lang/${lang}.json`);
      }
      return [lang, await response.json()];
    }),
  );

  entries.forEach(([lang, dict]) => {
    catalogs[lang] = dict;
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

let skillsData = { max: 5, filters: [], items: [] };
let stackView = "featured";

function levelLabel(level, max) {
  const lang = document.documentElement.lang || "es";
  const template = lookup(catalogs[lang], "skills.level") ?? "{level} / {max}";
  return template.replace("{level}", String(level)).replace("{max}", String(max));
}

function filterLabel(id) {
  const lang = document.documentElement.lang || "es";
  if (id === "featured") {
    return lookup(catalogs[lang], "skills.filter.featured") ?? id;
  }
  return lookup(catalogs[lang], `skills.groups.${id}`) ?? id;
}

function renderStars(level, max) {
  const marks = Array.from({ length: max }, (_, index) => {
    const on = index < level ? " is-on" : "";
    return `<svg class="skill-star${on}" viewBox="0 0 32 32" aria-hidden="true">
      <path class="skill-star__body" d="M16 4.7 L20.2 11.02 L27.51 13.06 L22.8 19.01 L23.11 26.59 L16 23.95 L8.89 26.59 L9.2 19.01 L4.49 13.06 L11.8 11.02 Z" />
      <ellipse class="skill-star__shine" cx="12.4" cy="13.2" rx="3.1" ry="2.15" transform="rotate(-28 12.4 13.2)" />
    </svg>`;
  }).join("");

  return `<span class="skill-stars" role="img" aria-label="${levelLabel(level, max)}">${marks}</span>`;
}

function itemMatchesFilter(item, view) {
  if (view === "featured") {
    return Boolean(item.featured);
  }
  return item.group === view;
}

function renderSkillList() {
  const list = document.querySelector(".stack-list");
  if (!list) {
    return;
  }

  const max = Number(skillsData.max) || 5;
  const items = (skillsData.items ?? [])
    .filter((item) => itemMatchesFilter(item, stackView))
    .sort((a, b) => (Number(b.level) || 0) - (Number(a.level) || 0));

  list.replaceChildren();

  items.forEach((item) => {
    const level = Math.min(max, Math.max(0, Number(item.level) || 0));
    const li = document.createElement("li");
    li.innerHTML = `<span class="skill-name"></span>${renderStars(level, max)}`;
    li.querySelector(".skill-name").textContent = item.name;
    list.append(li);
  });
}

function renderSkillFilters() {
  const root = document.querySelector("[data-stack] .stack-filter");
  if (!root) {
    return;
  }

  const label = root.querySelector("#stack-filter-label");
  root.replaceChildren();
  if (label) {
    root.append(label);
  }

  const filters = skillsData.filters ?? [
    "featured",
    "interface",
    "system",
    "cloud",
    "data",
    "ai",
  ];

  filters.forEach((id) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-stack-filter", id);
    button.setAttribute("aria-pressed", String(id === stackView));
    button.setAttribute(
      "data-i18n",
      id === "featured" ? "skills.filter.featured" : `skills.groups.${id}`,
    );
    button.textContent = filterLabel(id);

    button.addEventListener("click", () => {
      stackView = id;
      root.querySelectorAll("[data-stack-filter]").forEach((el) => {
        el.setAttribute(
          "aria-pressed",
          String(el.getAttribute("data-stack-filter") === stackView),
        );
      });
      renderSkillList();
    });

    root.append(button);
  });
}

async function loadSkills() {
  const response = await fetch("data/skills.json");
  if (!response.ok) {
    throw new Error("No se pudo cargar data/skills.json");
  }
  skillsData = await response.json();
  stackView = skillsData.defaultFilter || "featured";
}

function initHoseIn() {
  const blocks = document.querySelectorAll("[data-hose-in]");

  const show = (el) => {
    el.classList.add("is-in");
  };

  if (!("IntersectionObserver" in window)) {
    blocks.forEach(show);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
  );

  blocks.forEach((el) => observer.observe(el));
}

async function init() {
  await Promise.all([loadCatalogs(), loadSkills()]);
  renderSkillFilters();
  applyLang(getInitialLang());
  renderSkillList();
  initHoseIn();

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLang(button.getAttribute("data-set-lang"), { cut: true }).then(() => {
        renderSkillList();
      });
    });
  });
}

init();
