const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
const header = document.querySelector(".site-header");
const wideNavigation = window.matchMedia("(min-width: 56.25rem)");
const navigationLinks = Array.from(navigation.querySelectorAll("a"));
const sections = navigationLinks.map((link) => document.getElementById(link.hash.slice(1)));

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = !wideNavigation.matches && !open;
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

function updateCurrentSection() {
  pendingUpdate = false;

  // Keep the location stable while the expanded mobile menu covers the reading area.
  if (menuButton.getAttribute("aria-expanded") === "true") return;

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

  markCurrentSection((current || sections[0]).id);
}

function scheduleLocationUpdate() {
  if (pendingUpdate) return;
  pendingUpdate = true;
  window.requestAnimationFrame(updateCurrentSection);
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  setMenu(!open);
  scheduleLocationUpdate();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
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

copyEmail.addEventListener("click", async () => {
  copyStatus.textContent = "";

  try {
    await navigator.clipboard.writeText(contactAddress.textContent.trim());
    copyStatus.textContent = copySuccess.textContent;
  } catch {
    copyStatus.textContent = copyError.textContent;
  }
});
copyEmail.hidden = false;

const photoViewer = document.getElementById("photo-viewer");

if (typeof photoViewer.showModal === "function") {
  const viewerMedia = photoViewer.querySelector(".viewer-media");
  const viewerCaption = photoViewer.querySelector(".viewer-caption");
  let photoTrigger;

  document.querySelectorAll("[data-photo]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      setMenu(false);
      photoTrigger = link;

      const photo = document.createElement("img");
      photo.src = link.href;
      photo.alt = link.querySelector("img").alt;
      viewerMedia.replaceChildren(photo);
      viewerCaption.textContent = link.closest("figure").querySelector("figcaption").textContent;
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
