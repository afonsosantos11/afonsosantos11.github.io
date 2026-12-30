const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["en", "pt"];
const statement = document.querySelector("[data-statement]");
const translatable = [...document.querySelectorAll("[data-i18n]")];
const ariaTranslatable = [...document.querySelectorAll("[data-i18n-aria]")];
const altTranslatable = [...document.querySelectorAll("[data-i18n-alt]")];
const langButtons = [...document.querySelectorAll("[data-set-lang]")];
const metaDescription = document.querySelector('meta[name="description"]');
const languageStatus = document.getElementById("lang-status");

let currentLang = "en";

const renderStatement = (lang) => {
  if (!statement) return;
  statement.innerHTML = translations[lang].aboutHtml;
};

const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

const navSections = [
  ["about", "#about"],
  ["work", "#work"],
  ["experience", "#experience"],
  ["other", "#work"],
  ["education", "#education"],
  ["contact", "#contact"],
]
  .map(([id, href]) => ({ section: document.getElementById(id), href }))
  .filter((item) => item.section);
let navFrame = 0;

const updateActiveNav = () => {
  navFrame = 0;
  const marker = window.scrollY + window.innerHeight * 0.35;
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  let activeHref = null;
  navSections.forEach(({ section, href }) => {
    if (section.getBoundingClientRect().top + window.scrollY <= marker) {
      activeHref = href;
    }
  });
  if (atBottom && navSections.length) {
    activeHref = navSections[navSections.length - 1].href;
  }
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === activeHref) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const onNavScroll = () => {
  if (!navFrame) navFrame = requestAnimationFrame(updateActiveNav);
};

window.addEventListener("scroll", onNavScroll, { passive: true });
window.addEventListener("resize", updateActiveNav);
updateActiveNav();

const applyLanguage = (lang, persist = false) => {
  const nextLang = SUPPORTED.includes(lang) ? lang : "en";
  const dict = translations[nextLang];
  currentLang = nextLang;

  document.documentElement.lang = nextLang;
  document.title = dict.title;
  if (metaDescription) metaDescription.setAttribute("content", dict.metaDescription);

  translatable.forEach((element) => {
    const value = dict[element.dataset.i18n];
    if (value != null) element.textContent = value;
  });

  ariaTranslatable.forEach((element) => {
    const value = dict[element.dataset.i18nAria];
    if (value != null) element.setAttribute("aria-label", value);
  });

  altTranslatable.forEach((element) => {
    const value = dict[element.dataset.i18nAlt];
    if (value != null) element.setAttribute("alt", value);
  });

  langButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === currentLang));
  });

  renderStatement(currentLang);
  updateActiveNav();

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {}
  }
};

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.setLang, true);
    if (languageStatus) {
      languageStatus.textContent =
        currentLang === "pt" ? "Idioma: Português" : "Language: English";
    }
  });
});

const browserLanguage = () => {
  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  return /^pt\b/i.test(preferred) ? "pt" : "en";
};

let savedLang = null;
try {
  savedLang = localStorage.getItem(STORAGE_KEY);
} catch {}
applyLanguage(SUPPORTED.includes(savedLang) ? savedLang : browserLanguage());
window.__portfolioReady = true;
