const container = document.querySelector(".container");

function showPage() {
  if (!container) return;
  container.classList.remove("is-leaving");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      container.classList.add("is-ready");
    });
  });
}

window.addEventListener("DOMContentLoaded", showPage);
// Mencegah halaman tetap transparan saat kembali lewat tombol Back browser (bfcache)
window.addEventListener("pageshow", (event) => {
  if (event.persisted) showPage();
});

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      link.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const targetUrl = new URL(href, window.location.href);
    if (targetUrl.origin !== window.location.origin) return;

    event.preventDefault();
    if (!container) {
      window.location.href = targetUrl.href;
      return;
    }

    container.classList.remove("is-ready");
    container.classList.add("is-leaving");

    let navigated = false;
    const go = () => {
      if (navigated) return;
      navigated = true;
      window.location.href = targetUrl.href;
    };

    container.addEventListener("transitionend", go, { once: true });
    setTimeout(go, 420); // fallback jika transitionend terlewat
  });
});