const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["en", "pt"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const statement = document.querySelector("[data-statement]");
const translatable = [...document.querySelectorAll("[data-i18n]")];
const ariaTranslatable = [...document.querySelectorAll("[data-i18n-aria]")];
const altTranslatable = [...document.querySelectorAll("[data-i18n-alt]")];
const langButtons = [...document.querySelectorAll("[data-set-lang]")];
const metaDescription = document.querySelector('meta[name="description"]');
const languageStatus = document.getElementById("lang-status");

let currentLang = "en";
let words = [];
let statementPending = false;
let statementFrame = 0;

const revealStatement = () => {
  statementPending = false;
  words.forEach((word) => word.classList.add("is-on"));
};

const checkStatementVisibility = () => {
  statementFrame = 0;
  if (!statement || !statementPending) return;
  const rect = statement.getBoundingClientRect();
  const visible = Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top);
  if (rect.top <= 0 || visible / rect.height >= 0.3) revealStatement();
};

const onStatementScroll = () => {
  if (!statementPending || statementFrame) return;
  statementFrame = requestAnimationFrame(checkStatementVisibility);
};

window.addEventListener("scroll", onStatementScroll, { passive: true });
window.addEventListener("resize", onStatementScroll);

const observeStatement = () => {
  if (!statement || !words.length) return;
  statementPending = true;
  onStatementScroll();
};

const renderStatement = (lang) => {
  if (!statement) return;

  statement.classList.remove("is-animated");
  statementPending = false;
  statement.innerHTML = translations[lang].aboutHtml;
  words = [];

  if (reduceMotion) return;

  const wrap = (node, accent) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const tokens = node.nodeValue.trim().split(/\s+/).filter(Boolean);
      if (!tokens.length) return;
      const fragment = document.createDocumentFragment();
      for (const token of tokens) {
        const span = document.createElement("span");
        span.className = "sw" + (accent ? " is-accent" : "");
        span.style.transitionDelay = `${Math.min(words.length * 10, 400)}ms`;
        span.textContent = token + " ";
        fragment.appendChild(span);
        words.push(span);
      }
      node.replaceWith(fragment);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const isAccent = accent || node.tagName === "STRONG";
      [...node.childNodes].forEach((child) => wrap(child, isAccent));
    }
  };

  [...statement.childNodes].forEach((node) => wrap(node, false));
  if (!words.length) return;
  statement.classList.add("is-animated");
  observeStatement();
};

const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

const updateNavOverflow = () => {
  if (!siteNav) return;
  const max = siteNav.scrollWidth - siteNav.clientWidth;
  siteNav.classList.toggle("is-scrollable-left", siteNav.scrollLeft > 1);
  siteNav.classList.toggle("is-scrollable-right", max - siteNav.scrollLeft > 1);
};

const revealNavLink = (link) => {
  if (!siteNav || !link) return;
  const navRect = siteNav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  if (linkRect.left < navRect.left) {
    siteNav.scrollLeft -= navRect.left - linkRect.left;
  } else if (linkRect.right > navRect.right) {
    siteNav.scrollLeft += linkRect.right - navRect.right;
  }
  updateNavOverflow();
};

const navSections = [
  ["about", "#about"],
  ["work", "#work"],
  ["experience", "#experience"],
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
      revealNavLink(link);
    } else {
      link.removeAttribute("aria-current");
    }
  });
  if (window.scrollY <= 1 && siteNav) siteNav.scrollLeft = 0;
  updateNavOverflow();
};

const onNavScroll = () => {
  if (!navFrame) navFrame = requestAnimationFrame(updateActiveNav);
};

window.addEventListener("scroll", onNavScroll, { passive: true });
window.addEventListener("resize", () => {
  updateActiveNav();
  updateNavOverflow();
});
siteNav?.addEventListener("scroll", updateNavOverflow, { passive: true });
siteNav?.addEventListener("focusin", (event) => {
  const link = event.target.closest("a");
  if (link) revealNavLink(link);
});
updateActiveNav();
updateNavOverflow();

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
