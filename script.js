// Efek ketik otomatis di subtitle
const roles = ["Web Developer", "Designer", "Programmer", "Content Creator"];
const typingEl = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex--);
  } else {
    typingEl.textContent = current.substring(0, charIndex++);
  }

  let speed = isDeleting ? 55 : 95;

  if (!isDeleting && charIndex > current.length) {
    isDeleting = true;
    speed = 1400; // jeda saat kata selesai diketik
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// Klik kotak email untuk menyalin ke clipboard
const copyBox = document.getElementById("copy-email");
const emailLabel = document.getElementById("email-label");

if (copyBox && emailLabel) {
  const originalText = emailLabel.textContent;

  copyBox.addEventListener("click", () => {
    const value = copyBox.dataset.copy;
    navigator.clipboard.writeText(value).then(() => {
      emailLabel.textContent = "Tersalin!";
      setTimeout(() => {
        emailLabel.textContent = originalText;
      }, 1500);
    });
  });
}

// Modal Tentang Saya
const openAboutBtn = document.getElementById("open-about");
const closeAboutBtn = document.getElementById("close-about");
const aboutModal = document.getElementById("about-modal");

function setAboutModalOpen(isOpen) {
  if (!aboutModal) return;
  aboutModal.classList.toggle("is-open", isOpen);
  aboutModal.setAttribute("aria-hidden", String(!isOpen));
}

if (openAboutBtn && aboutModal) {
  openAboutBtn.addEventListener("click", () => setAboutModalOpen(true));
}

if (closeAboutBtn) {
  closeAboutBtn.addEventListener("click", () => setAboutModalOpen(false));
}

if (aboutModal) {
  aboutModal.addEventListener("click", (event) => {
    if (event.target === aboutModal) {
      setAboutModalOpen(false);
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setAboutModalOpen(false);
  }
});