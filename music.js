const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");

if (bgMusic && musicBtn) {
  bgMusic.volume = 0.4; // atur volume 0.0 - 1.0

  const savedTime = parseFloat(sessionStorage.getItem("bgm_time") || "0");
  const savedPreference = sessionStorage.getItem("bgm_playing");

  if (!Number.isNaN(savedTime) && savedTime > 0) {
    bgMusic.currentTime = savedTime;
  }

  function updateButton(isPlaying) {
    musicBtn.classList.toggle("is-playing", isPlaying);
    musicBtn.textContent = isPlaying ? "⏸ Pause" : "▶ Play";
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
  }

  function tryPlay() {
    return bgMusic
      .play()
      .then(() => {
        updateButton(true);
        sessionStorage.setItem("bgm_playing", "true");
        return true;
      })
      .catch(() => {
        updateButton(false);
        return false;
      });
  }

  let userPaused = savedPreference === "false";

  if (!userPaused) {
    tryPlay().then((started) => {
      if (!started) {
        // Fallback: mulai otomatis saat interaksi pertama di halaman
        const unlockAudio = () => {
          if (userPaused) return;
          tryPlay();
          document.removeEventListener("pointerdown", unlockAudio);
          document.removeEventListener("keydown", unlockAudio);
        };
        document.addEventListener("pointerdown", unlockAudio, { once: true });
        document.addEventListener("keydown", unlockAudio, { once: true });
      }
    });
  } else {
    updateButton(false);
  }

  musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      userPaused = false;
      tryPlay();
    } else {
      userPaused = true;
      bgMusic.pause();
      updateButton(false);
      sessionStorage.setItem("bgm_playing", "false");
    }
  });

  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("bgm_time", String(bgMusic.currentTime));
  });
}