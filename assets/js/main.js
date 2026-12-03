const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
const header = document.querySelector(".site-header");
const wideNavigation = window.matchMedia("(min-width: 56.25rem)");
const navigationLinks = Array.from(navigation.querySelectorAll("a"));
const sections = navigationLinks.map((link) => document.getElementById(link.hash.slice(1)));

function menuIsOpen() {
  return menuButton.getAttribute("aria-expanded") === "true";
}

function updateHeaderOffset() {
  if (menuIsOpen()) return;
  document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
}

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = !wideNavigation.matches && !open;
  updateHeaderOffset();
}

function updateMenuLayout() {
  const previousFocus = document.activeElement;
  menuButton.hidden = wideNavigation.matches;
  setMenu(false);

  if (!wideNavigation.matches && navigation.contains(previousFocus)) {
    menuButton.focus();
  } else if (wideNavigation.matches && previousFocus === menuButton) {
    (navigation.querySelector('[aria-current="location"]') || navigationLinks[0]).focus();
  }
}

function markCurrentSection(sectionId) {
  navigationLinks.forEach((link) => {
    if (link.hash === `#${sectionId}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let pendingUpdate = false;

function getReadingSection() {
  const readingLine = header.getBoundingClientRect().bottom + 48;
  const pageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current;
  for (let index = sections.length - 1; index >= 0; index -= 1) {
    const section = sections[index];
    if (section.getBoundingClientRect().top <= readingLine) {
      current = section;
      break;
    }
  }

  if (pageBottom) {
    // Sections near the footer may share the same final scroll position.
    // Keep a visible fragment destination current when the browser runs out of room to scroll.
    const fragment = document.getElementById(window.location.hash.slice(1));
    const destination = fragment?.closest("main > section");
    const bounds = fragment?.getBoundingClientRect();
    current = destination && bounds.bottom > readingLine && bounds.top < window.innerHeight
      ? destination
      : sections[sections.length - 1];
  }

  return current || sections[0];
}

function getReadingHeading(section) {
  const projects = section.querySelector(".selected-projects");
  const readingLine = header.getBoundingClientRect().bottom + 48;
  const isAtReadingLine = (element) => {
    const bounds = element.getBoundingClientRect();
    return bounds.top <= readingLine && bounds.bottom > readingLine;
  };

  if (projects && isAtReadingLine(projects)) {
    const card = Array.from(projects.querySelectorAll(".project-card")).find(isAtReadingLine);
    return document.getElementById((card || projects).getAttribute("aria-labelledby"));
  }
  return document.getElementById(section.getAttribute("aria-labelledby"));
}

function updateCurrentSection() {
  pendingUpdate = false;

  // Keep the location stable while the expanded mobile menu covers the reading area.
  if (menuIsOpen()) return;
  markCurrentSection(getReadingSection().id);
}

function scheduleLocationUpdate() {
  if (pendingUpdate) return;
  pendingUpdate = true;
  window.requestAnimationFrame(updateCurrentSection);
}

menuButton.addEventListener("click", () => {
  setMenu(!menuIsOpen());
  scheduleLocationUpdate();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menuIsOpen()) return;
  setMenu(false);
  menuButton.focus();
  scheduleLocationUpdate();
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;

  setMenu(false);

  // Preserve native fragment scrolling and history, then move keyboard focus to the destination.
  const heading = document.getElementById(destination.getAttribute("aria-labelledby"));
  window.requestAnimationFrame(() => (heading || destination).focus({ preventScroll: true }));
});

wideNavigation.addEventListener("change", updateMenuLayout);
window.addEventListener("scroll", scheduleLocationUpdate, { passive: true });
window.addEventListener("resize", scheduleLocationUpdate);
window.addEventListener("hashchange", scheduleLocationUpdate);
window.addEventListener("pageshow", scheduleLocationUpdate);

document.documentElement.classList.add("is-enhanced");
updateMenuLayout();
scheduleLocationUpdate();

const copyEmail = document.getElementById("contact-copy");
const contactAddress = document.getElementById("contact-address");
const copyStatus = document.getElementById("contact-copy-status");
const copySuccess = document.getElementById("contact-copy-success");
const copyError = document.getElementById("contact-copy-error");
let copyFeedback;

copyEmail.addEventListener("click", async () => {
  copyFeedback = undefined;
  copyStatus.textContent = "";

  try {
    await navigator.clipboard.writeText(contactAddress.textContent.trim());
    copyFeedback = copySuccess;
  } catch {
    copyFeedback = copyError;
  }
  copyStatus.textContent = copyFeedback.textContent;
});
copyEmail.hidden = false;

const photoViewer = document.getElementById("photo-viewer");
const viewerMedia = photoViewer.querySelector(".viewer-media");
const viewerCaption = photoViewer.querySelector(".viewer-caption");
let photoTrigger;

function updateViewerText(photo) {
  photo.alt = photoTrigger.querySelector("img").alt;
  viewerCaption.textContent = photoTrigger.closest("figure").querySelector("figcaption").textContent;
}

if (typeof photoViewer.showModal === "function") {
  document.querySelectorAll("[data-photo]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      setMenu(false);
      photoTrigger = link;

      const photo = document.createElement("img");
      photo.src = link.href;
      updateViewerText(photo);
      viewerMedia.replaceChildren(photo);
      photoViewer.showModal();
    });
  });

  photoViewer.querySelector(".viewer-close").addEventListener("click", () => photoViewer.close());
  photoViewer.addEventListener("close", () => {
    // The browser may deliver the close event after another photo has already opened.
    if (photoViewer.open) return;
    viewerMedia.replaceChildren();
    photoTrigger?.focus({ preventScroll: true });
  });
}

const languageSwitcher = document.getElementById("language-switcher");
const languageOptions = languageSwitcher.querySelectorAll('input[type="radio"]');
const languageStorageKey = "portfolio-language";

function readLanguage() {
  try {
    const saved = localStorage.getItem(languageStorageKey);
    if (Object.hasOwn(portfolioTranslations, saved)) return saved;
  } catch {
    // The site still works if the browser blocks access to storage.
  }
  return "en";
}

function applyLanguage(language) {
  const dictionary = portfolioTranslations[language];
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = dictionary[element.dataset.i18n];
  }
  for (const attribute of ["content", "aria-label", "alt"]) {
    const hook = `data-i18n-${attribute}`;
    for (const element of document.querySelectorAll(`[${hook}]`)) {
      element.setAttribute(attribute, dictionary[element.getAttribute(hook)]);
    }
  }

  document.documentElement.lang = language;
  for (const option of languageOptions) {
    option.checked = option.value === language;
  }
  if (copyFeedback) copyStatus.textContent = copyFeedback.textContent;
  if (photoViewer.open) updateViewerText(viewerMedia.querySelector("img"));
  updateHeaderOffset();
}

if (typeof portfolioTranslations !== "undefined") {
  let translationFrame;
  languageSwitcher.hidden = false;
  applyLanguage(readLanguage());

  languageSwitcher.addEventListener("change", (event) => {
    const option = event.target;
    const language = option.value;
    if (!Object.hasOwn(portfolioTranslations, language)) return;

    const section = menuIsOpen()
      ? sections.find((_, index) => navigationLinks[index].hasAttribute("aria-current")) || sections[0]
      : getReadingSection();
    const heading = getReadingHeading(section);
    const previousOffset = heading.getBoundingClientRect().top;

    // Keep browser scroll anchoring from shifting the explicitly restored position.
    document.documentElement.classList.add("is-translating");
    applyLanguage(language);
    option.focus({ preventScroll: true });
    window.scrollBy({ top: heading.getBoundingClientRect().top - previousOffset, behavior: "instant" });
    cancelAnimationFrame(translationFrame);
    translationFrame = requestAnimationFrame(() => {
      translationFrame = requestAnimationFrame(() => {
        document.documentElement.classList.remove("is-translating");
      });
    });
    scheduleLocationUpdate();

    try {
      localStorage.setItem(languageStorageKey, language);
    } catch {
      // The selection already applies to the current document.
    }
  });
}

if ("ResizeObserver" in window) {
  const headerResize = new ResizeObserver(updateHeaderOffset);
  headerResize.observe(header);
}

// Cards stay visible by default. The observer adds a short entrance when motion is welcome.
if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealing");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll("[data-reveal]").forEach((card) => reveal.observe(card));
}
