const tracks = [
  { title: "Neon Skies", artist: "Ari Bloom", duration: "3:24" },
  { title: "Lowlight", artist: "Vera Nova", duration: "4:01" },
  { title: "Still Awake", artist: "Milo Grey", duration: "2:58" },
  { title: "After Hours", artist: "The Coordinates", duration: "3:48" }
];

const authScreen = document.getElementById("auth-screen");
const app = document.getElementById("app");
const player = document.getElementById("player");
const sendCodeBtn = document.getElementById("send-code-btn");
const verifyBtn = document.getElementById("verify-btn");
const emailInput = document.getElementById("google-email");
const codeInput = document.getElementById("verification-code");
const authMessage = document.getElementById("auth-message");
const logoutBtn = document.getElementById("logout-btn");

const trackList = document.getElementById("track-list");
const currentTrack = document.getElementById("current-track");
const currentArtist = document.getElementById("current-artist");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const likeBtn = document.getElementById("like-btn");
const volume = document.getElementById("volume");
const volumeLabel = document.getElementById("volume-label");
const sectionTitle = document.getElementById("section-title");
const navButtons = document.querySelectorAll(".nav-btn");
const featuredBtn = document.getElementById("play-featured");
const themeToggleAuth = document.getElementById("theme-toggle-auth");
const themeToggleApp = document.getElementById("theme-toggle-app");

let generatedCode = "";
let currentIndex = 0;
let isPlaying = false;
let liked = false;

function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("pulse-theme", theme);
}

function toggleTheme() {
  const next = document.body.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("pulse-theme") || "dark";
  setTheme(savedTheme);
}

function renderTracks() {
  trackList.innerHTML = "";
  tracks.forEach((track, index) => {
    const row = document.createElement("div");
    row.className = "track";
    row.innerHTML = `
      <div>
        <p>${track.title}</p>
        <p class="muted">${track.artist}</p>
      </div>
      <div class="track-meta">
        <span class="muted">${track.duration}</span>
        <button data-index="${index}">Play</button>
      </div>
    `;
    trackList.appendChild(row);
  });
}

function setTrack(index) {
  currentIndex = (index + tracks.length) % tracks.length;
  const selected = tracks[currentIndex];
  currentTrack.textContent = selected.title;
  currentArtist.textContent = selected.artist;
}

function updatePlayState(playing) {
  isPlaying = playing;
  playBtn.textContent = isPlaying ? "⏸" : "▶";
}

function showApp() {
  authScreen.classList.add("hidden");
  app.classList.remove("hidden");
  player.classList.remove("hidden");
}

function showAuth() {
  app.classList.add("hidden");
  player.classList.add("hidden");
  authScreen.classList.remove("hidden");
  authMessage.textContent = "";
  codeInput.value = "";
}

function sendCode() {
  const email = emailInput.value.trim().toLowerCase();
  if (!email.endsWith("@gmail.com")) {
    authMessage.textContent = "Use a valid Google account ending in @gmail.com.";
    return;
  }

  generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
  authMessage.textContent = `Verification code sent. Demo code: ${generatedCode}`;
}

function verifyCode() {
  if (!generatedCode) {
    authMessage.textContent = "Send a verification code first.";
    return;
  }

  if (codeInput.value.trim() !== generatedCode) {
    authMessage.textContent = "Incorrect code. Please try again.";
    return;
  }

  authMessage.textContent = "Google verification successful.";
  showApp();
}

sendCodeBtn.addEventListener("click", sendCode);
verifyBtn.addEventListener("click", verifyCode);
logoutBtn.addEventListener("click", showAuth);

themeToggleAuth.addEventListener("click", toggleTheme);
themeToggleApp.addEventListener("click", toggleTheme);

trackList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  setTrack(Number(button.dataset.index));
  updatePlayState(true);
});

playBtn.addEventListener("click", () => {
  if (currentTrack.textContent === "Nothing Playing") {
    setTrack(currentIndex);
  }
  updatePlayState(!isPlaying);
});

prevBtn.addEventListener("click", () => {
  setTrack(currentIndex - 1);
  updatePlayState(true);
});

nextBtn.addEventListener("click", () => {
  setTrack(currentIndex + 1);
  updatePlayState(true);
});

featuredBtn.addEventListener("click", () => {
  setTrack(0);
  updatePlayState(true);
});

likeBtn.addEventListener("click", () => {
  liked = !liked;
  likeBtn.textContent = liked ? "♥" : "♡";
  likeBtn.style.color = liked ? "#ff2d55" : "";
});

volume.addEventListener("input", () => {
  volumeLabel.textContent = `${volume.value}%`;
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    navButtons.forEach((nav) => nav.classList.remove("active"));
    button.classList.add("active");
    sectionTitle.textContent = button.dataset.section;
  });
});

applySavedTheme();
renderTracks();
showAuth();
