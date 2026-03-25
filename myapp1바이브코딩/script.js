/* =====================
   NAVBAR SCROLL
===================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  backTop.classList.toggle('visible', window.scrollY > 500);

  // Animate stats when in view
  checkStats();
});

/* =====================
   HAMBURGER MENU
===================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

/* =====================
   SMOOTH SCROLL
===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =====================
   COUNTER ANIMATION
===================== */
let statsAnimated = false;

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function checkStats() {
  if (statsAnimated) return;
  const statsSection = document.querySelector('.about-stats');
  if (!statsSection) return;

  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    statsAnimated = true;
    document.querySelectorAll('.stat-num').forEach(animateCounter);
  }
}

// Check on load too (in case already in view)
checkStats();

/* =====================
   REVIEW CAROUSEL
===================== */
const track = document.getElementById('reviewsTrack');
const cards = track.querySelectorAll('.review-card');
const dotsContainer = document.getElementById('reviewDots');
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');

let currentReview = 0;
let visibleCount = getVisibleCount();
let totalSlides = Math.ceil(cards.length - visibleCount + 1);

function getVisibleCount() {
  if (window.innerWidth < 600) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

// Build dots
function buildDots() {
  dotsContainer.innerHTML = '';
  visibleCount = getVisibleCount();
  totalSlides = Math.ceil(cards.length - visibleCount + 1);
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === currentReview) dot.classList.add('active');
    dot.addEventListener('click', () => goToReview(i));
    dotsContainer.appendChild(dot);
  }
}

function goToReview(index) {
  currentReview = Math.max(0, Math.min(index, totalSlides - 1));
  const cardWidth = cards[0].offsetWidth + 24; // gap
  track.style.transform = `translateX(-${currentReview * cardWidth}px)`;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentReview);
  });
}

prevBtn.addEventListener('click', () => goToReview(currentReview - 1));
nextBtn.addEventListener('click', () => goToReview(currentReview + 1));

buildDots();

window.addEventListener('resize', () => {
  const newVisible = getVisibleCount();
  if (newVisible !== visibleCount) {
    visibleCount = newVisible;
    currentReview = 0;
    buildDots();
    goToReview(0);
  }
});

// Auto-advance carousel
setInterval(() => {
  goToReview(currentReview >= totalSlides - 1 ? 0 : currentReview + 1);
}, 5000);

/* =====================
   SCROLL REVEAL
===================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Observe all cards and sections
document.querySelectorAll('.room-card, .amenity-item, .review-card, .dir-item, .g-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

/* =====================
   RESERVATION FORM
===================== */
const reserveForm = document.getElementById('reserveForm');
const toast = document.getElementById('toast');

reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation
  const inputs = reserveForm.querySelectorAll('input[required], select');
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      valid = false;
      input.style.borderColor = '#c0392b';
      setTimeout(() => (input.style.borderColor = ''), 2000);
    }
  });

  if (!valid) return;

  // Simulate send
  const btn = reserveForm.querySelector('.btn-submit');
  btn.textContent = '전송 중...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '문의 보내기';
    btn.disabled = false;
    reserveForm.reset();
    showToast();
  }, 1200);
});

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* =====================
   BACK TO TOP
===================== */
const backTop = document.getElementById('backTop');

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =====================
   MAP CLICK
===================== */
document.querySelector('.map-placeholder').addEventListener('click', () => {
  // Opens a map search (in real deployment, use actual coordinates)
  window.open('https://map.naver.com/v5/search/경북 안동시 풍천면 하회리', '_blank');
});

/* =====================
   PARALLAX HERO
===================== */
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  if (window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
}, { passive: true });

/* =====================
   GALLERY LIGHTBOX (simple)
===================== */
const gItems = document.querySelectorAll('.g-item');
const labels = ['봄 — 벚꽃 만개', '여름 — 청량한 계곡', '가을 — 단풍 절경', '겨울 — 설경의 낭만', '솔향 온돌방', '별당 노천탕'];

// Create lightbox elements
const lightbox = document.createElement('div');
lightbox.style.cssText = `
  display:none; position:fixed; inset:0; background:rgba(0,0,0,0.88);
  z-index:9998; align-items:center; justify-content:center; flex-direction:column;
  cursor:zoom-out;
`;
lightbox.innerHTML = `
  <div style="position:relative; max-width:700px; width:90%; border-radius:12px; overflow:hidden;">
    <div id="lbBox" style="width:100%; aspect-ratio:4/3; border-radius:12px;"></div>
    <p id="lbLabel" style="text-align:center; color:rgba(255,255,255,0.85); margin-top:14px; font-size:1rem;"></p>
  </div>
`;
document.body.appendChild(lightbox);

gItems.forEach((item, i) => {
  item.addEventListener('click', () => {
    const lbBox = document.getElementById('lbBox');
    const lbLabel = document.getElementById('lbLabel');
    lbBox.style.background = window.getComputedStyle(item).background;
    lbLabel.textContent = labels[i] || '';
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }
});
