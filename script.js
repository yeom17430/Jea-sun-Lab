const sectionLinks = document.querySelectorAll("[data-section-target]");
const sections = document.querySelectorAll(".content-flow .section");
const modal = document.getElementById("section-modal");
const modalContent = document.getElementById("modal-content");
const closeButtons = document.querySelectorAll("[data-modal-close]");
const validSectionIds = new Set(
  Array.from(sectionLinks).map((link) => link.dataset.sectionTarget)
);

function setActiveLink(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionTarget === sectionId);
  });
}

function openSectionModal(sectionId) {
  if (!validSectionIds.has(sectionId)) {
    return;
  }

  const sourceSection = document.getElementById(sectionId);

  if (!sourceSection || !modal || !modalContent) {
    return;
  }

  const sectionClone = sourceSection.cloneNode(true);
  sectionClone.hidden = false;

  const title = sectionClone.querySelector("h2");
  if (title) {
    title.id = "modal-title";
  }

  modalContent.replaceChildren(sectionClone);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  setActiveLink(sectionId);
}

function closeModal() {
  if (!modal || !modalContent) {
    return;
  }

  modal.hidden = true;
  modalContent.replaceChildren();
  document.body.classList.remove("modal-open");
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const sectionId = link.dataset.sectionTarget;

    if (!sectionId) {
      return;
    }

    event.preventDefault();
    history.pushState(null, "", `#${sectionId}`);
    openSectionModal(sectionId);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

window.addEventListener("popstate", () => {
  const sectionId = location.hash.replace("#", "");

  if (validSectionIds.has(sectionId)) {
    openSectionModal(sectionId);
    return;
  }

  closeModal();
});

sections.forEach((section) => {
  section.hidden = true;
});

const initialSection = location.hash.replace("#", "");
if (validSectionIds.has(initialSection)) {
  openSectionModal(initialSection);
}
