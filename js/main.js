/* Shared behavior for every page.
   1. The Menu button opens and closes navigation on small screens.
   2. Clicking a photo opens it larger. Press Escape or Close to dismiss it. */

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "Close" : "Menu";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    });
  });
}

const dialog = document.querySelector("#lightbox");
const dialogImage = document.querySelector("#lightbox-image");
const closeButton = document.querySelector("#lightbox-close");

if (dialog && dialogImage && closeButton) {
  document.querySelectorAll(".photo-button").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      dialogImage.src = image.src;
      dialogImage.alt = image.alt;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    dialogImage.src = "";
    dialogImage.alt = "";
  });
}
