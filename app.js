const envelopeOverlay = document.getElementById("envelopeOverlay");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const bgSound = document.getElementById("bgSound");
const musicFab = document.getElementById("musicFab");
const heroPhoto = document.getElementById("heroPhoto");

// Destellos dorados en el sobre
const sparklesHost = document.getElementById("sparkles");
for (let i = 0; i < 18; i += 1) {
  const dot = document.createElement("span");
  dot.className = "sparkle";
  dot.style.left = `${(i * 5.8 + 4) % 94}%`;
  dot.style.setProperty("--dur", `${4.8 + (i % 4)}s`);
  dot.style.animationDelay = `${(i % 5) * 0.75}s`;
  sparklesHost.appendChild(dot);
}

function syncAudioIcon() {
  musicFab.textContent = bgSound.paused ? "🔇" : "🔊";
}

openEnvelopeBtn.addEventListener("click", () => {
  envelopeOverlay.classList.add("is-opening");
  bgSound.play().then(syncAudioIcon).catch(syncAudioIcon);
  setTimeout(() => {
    envelopeOverlay.classList.add("is-open");
  }, 380);
});

musicFab.addEventListener("click", () => {
  if (bgSound.paused) bgSound.play().then(syncAudioIcon).catch(syncAudioIcon);
  else {
    bgSound.pause();
    syncAudioIcon();
  }
});

bgSound.addEventListener("play", syncAudioIcon);
bgSound.addEventListener("pause", syncAudioIcon);

// Parallax suave en la foto de portada
window.addEventListener("scroll", () => {
  if (!heroPhoto) return;
  const offset = Math.min(window.scrollY * 0.16, 60);
  heroPhoto.style.setProperty("--parallax", `${offset}px`);
}, { passive: true });

// Fallback limpio si falta alguna foto
document.querySelectorAll(".gallery-thumb img").forEach((img) => {
  const host = img.closest(".gallery-thumb");
  img.addEventListener("error", () => {
    img.style.display = "none";
    if (host) host.classList.add("is-missing");
  });
});

// Lightbox con navegación anterior / siguiente
const thumbs = Array.from(document.querySelectorAll(".gallery-thumb"));
const photoModal = document.getElementById("photoModal");
const photoModalImg = document.getElementById("photoModalImg");
const photoModalCaption = document.getElementById("photoModalCaption");
let currentIndex = 0;

function openPhotoAt(index) {
  currentIndex = (index + thumbs.length) % thumbs.length;
  const btn = thumbs[currentIndex];
  photoModalImg.src = btn.dataset.src;
  photoModalCaption.textContent = btn.dataset.caption || "";
  photoModal.hidden = false;
}

thumbs.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("is-missing")) return;
    openPhotoAt(idx);
  });
});

document.getElementById("prevPhotoBtn").addEventListener("click", () => openPhotoAt(currentIndex - 1));
document.getElementById("nextPhotoBtn").addEventListener("click", () => openPhotoAt(currentIndex + 1));
document.getElementById("closePhotoModal").addEventListener("click", () => { photoModal.hidden = true; });
photoModal.addEventListener("click", (e) => { if (e.target === photoModal) photoModal.hidden = true; });

// Cuenta regresiva: Sábado 09 de enero de 2027, 10:00 AM (Bolivia -04:00)
const targetDate = new Date("2027-01-09T10:00:00-04:00").getTime();
const elDays = document.getElementById("cd-days");
const elHours = document.getElementById("cd-hours");
const elMins = document.getElementById("cd-mins");
const elSecs = document.getElementById("cd-secs");

function updateCountdown() {
  const diff = Math.max(0, targetDate - Date.now());
  elDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
  elHours.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
  elMins.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  elSecs.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Aparición escalonada al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));