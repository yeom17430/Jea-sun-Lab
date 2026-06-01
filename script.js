const sectionLinks = document.querySelectorAll("[data-section-target]");
const observedSections = document.querySelectorAll("main .section, #contact");

function setActiveLink(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionTarget === sectionId);
  });
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const sectionId = link.dataset.sectionTarget;

    if (sectionId) {
      setActiveLink(sectionId);
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleEntry) {
      setActiveLink(visibleEntry.target.id);
    }
  },
  {
    rootMargin: "-28% 0px -58% 0px",
    threshold: [0.2, 0.35, 0.5],
  }
);

observedSections.forEach((section) => observer.observe(section));
