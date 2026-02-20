// LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
});

// BURGER
const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav-links");

// Burger nyit/zár
burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Menüpontra kattintáskor zárjon be
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// COOKIE
const cookieBanner = document.getElementById("cookie-banner");
const acceptCookiesBtn = document.getElementById("acceptCookies");
const rejectCookiesBtn = document.getElementById("rejectCookies");
const cookieConsent = localStorage.getItem("cookieConsent") || (localStorage.getItem("cookiesAccepted") === "true" ? "accepted" : null);

if (!cookieConsent && cookieBanner) {
  cookieBanner.style.display = "flex";
}

if (acceptCookiesBtn) {
  acceptCookiesBtn.onclick = () => {
    localStorage.setItem("cookieConsent", "accepted");
    if (cookieBanner) cookieBanner.style.display = "none";
  };
}

if (rejectCookiesBtn) {
  rejectCookiesBtn.onclick = () => {
    localStorage.setItem("cookieConsent", "rejected");
    if (cookieBanner) cookieBanner.style.display = "none";
  };
}

// MODALS
const priceModal=document.getElementById("priceModal");
const bookingModal=document.getElementById("bookingModal");
function openPrices(){priceModal.style.display="flex";}
function closePrices(){priceModal.style.display="none";}
function openBooking(){bookingModal.style.display="flex";}
function closeBooking(){bookingModal.style.display="none";}

// CAROUSEL
const track = document.querySelector('.track');
const viewport = document.querySelector('.viewport');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

let isAnimating = false;
let index = 0;
let itemWidth = 0;
function currentGap() {
  return window.innerWidth <= 768 ? 0 : 32;
}


let originalItems = [];
let clonesBefore = [];
let clonesAfter = [];

/* ================= UTIL ================= */
function visibleCount() {
  const count = Math.floor(viewport.offsetWidth / originalItems[0].offsetWidth);
  return Math.max(1, Math.min(count, originalItems.length));
}

/* ================= CLEAN ================= */
function removeClones() {
  clonesBefore.forEach(c => c.remove());
  clonesAfter.forEach(c => c.remove());
  clonesBefore = [];
  clonesAfter = [];
}

/* ================= CLONES ================= */
function createClones() {
  removeClones();

  const count = visibleCount();

  for (let i = 0; i < count; i++) {
    const before = originalItems[originalItems.length - 1 - i].cloneNode(true);
    const after  = originalItems[i].cloneNode(true);

    before.classList.add('clone');
    after.classList.add('clone');

    track.insertBefore(before, track.firstChild);
    track.appendChild(after);

    clonesBefore.push(before);
    clonesAfter.push(after);
  }

  index = clonesBefore.length;
}

/* ================= SIZE ================= */
function updateSize() {
  itemWidth = originalItems[0].offsetWidth + currentGap();

}

/* ================= MOVE ================= */
function move(animate = true) {
  isAnimating = animate;
  track.style.transition = animate ? 'transform .4s ease' : 'none';
  track.style.transform = `translateX(-${index * itemWidth}px)`;
}

/* ================= INIT ================= */
function initCarousel() {
  originalItems = Array.from(track.querySelectorAll('.item:not(.clone)'));

  if (!originalItems.length) return;

  removeClones();
  createClones();
  updateSize();
  move(false);
}

window.addEventListener('load', initCarousel);
window.addEventListener('resize', initCarousel);

/* ================= CONTROLS ================= */
next.addEventListener('click', () => {
  if (isAnimating) return;
  index++;
  move(true);
});

prev.addEventListener('click', () => {
  if (isAnimating) return;
  index--;
  move(true);
});

/* ================= LOOP FIX ================= */
track.addEventListener('transitionend', () => {
  isAnimating = false;

  const total = originalItems.length;

  if (index < clonesBefore.length) {
    index = total + clonesBefore.length - 1;
    move(false);
  }

  if (index >= total + clonesBefore.length) {
    index = clonesBefore.length;
    move(false);
  }
});

/* ================= LIGHTBOX ================= */
track.addEventListener('click', e => {
  const item = e.target.closest('.item:not(.clone)');
  if (!item) return;

  const img = item.querySelector('img');
  if (!img) return;

  lightboxImg.src = img.src;
  lightbox.style.display = 'flex';
});

closeBtn.onclick = () => lightbox.style.display = 'none';
lightbox.onclick = e => {
  if (e.target === lightbox) lightbox.style.display = 'none';
};
