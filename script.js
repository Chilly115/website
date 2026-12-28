
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".main-nav");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
  localStorage.setItem("petalSkyTheme", isDark ? "dark" : "light");
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("petalSkyTheme");
  applyTheme(savedTheme === "dark");
  themeToggle.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark-mode"));
  });
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });
}

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const musicStatus = document.getElementById("musicStatus");
const timeline = document.getElementById("timeline");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");

function formatMusicTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

if (music) {
  music.volume = volumeSlider ? Number(volumeSlider.value) : 0.35;

  
  music.addEventListener("loadedmetadata", () => {
    if (timeline && Number.isFinite(music.duration)) {
      timeline.max = music.duration;
    }
    if (durationDisplay) {
      durationDisplay.textContent = formatMusicTime(music.duration);
    }
  });

 
  music.addEventListener("timeupdate", () => {
    if (timeline && !timeline.matches(":active")) {
      timeline.value = music.currentTime;
    }
    if (currentTimeDisplay) {
      currentTimeDisplay.textContent = formatMusicTime(music.currentTime);
    }
  });

 
  if (timeline) {
    timeline.addEventListener("input", () => {
      if (Number.isFinite(music.duration)) {
        music.currentTime = Number(timeline.value);
        if (currentTimeDisplay) {
          currentTimeDisplay.textContent = formatMusicTime(music.currentTime);
        }
      }
    });
  }

  music.addEventListener("durationchange", () => {
    if (timeline && Number.isFinite(music.duration)) {
      timeline.max = music.duration;
    }
    if (durationDisplay) {
      durationDisplay.textContent = formatMusicTime(music.duration);
    }
  });

  if (musicToggle) {
    musicToggle.addEventListener("click", async () => {
      if (music.paused) {
        try {
          await music.play();
          musicToggle.textContent = "Ⅱ";
          musicToggle.setAttribute("aria-label", "Pause music");
          if (musicStatus) musicStatus.textContent = "Now playing";
        } catch (error) {
          if (musicStatus) musicStatus.textContent = "Add your song at music/song.mp3";
        }
      } else {
        music.pause();
        musicToggle.textContent = "▶";
        musicToggle.setAttribute("aria-label", "Play music");
        if (musicStatus) musicStatus.textContent = "Music paused";
      }
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", () => {
      music.volume = Number(volumeSlider.value);
      if (volumeValue) volumeValue.textContent = `${Math.round(music.volume * 100)}%`;
    });
  }
}
