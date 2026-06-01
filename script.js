const sectionLinks = document.querySelectorAll("[data-section-target]");
const observedSections = Array.from(sectionLinks)
  .map((link) => document.getElementById(link.dataset.sectionTarget))
  .filter(Boolean);

function setActiveLink(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionTarget === sectionId);
  });
}

function getHeaderOffset() {
  const header = document.querySelector(".site-header");
  return header ? header.offsetHeight + 24 : 92;
}

function updateActiveLink() {
  const pageBottom = window.scrollY + window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  if (pageBottom >= documentHeight - 2) {
    setActiveLink("contact");
    return;
  }

  const activationPoint =
    window.scrollY + Math.max(getHeaderOffset(), window.innerHeight * 0.35);
  let currentSection = observedSections[0];

  observedSections.forEach((section) => {
    if (section.offsetTop <= activationPoint) {
      currentSection = section;
    }
  });

  if (currentSection?.id) {
    setActiveLink(currentSection.id);
  }
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const sectionId = link.dataset.sectionTarget;

    if (sectionId) {
      setActiveLink(sectionId);
    }
  });
});

updateActiveLink();
window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
