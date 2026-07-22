// ============================================
// PORTFOLIO V2 — JAVASCRIPT
// Sanjay P | Full Stack Developer
// ============================================

// ===== LOADER =====
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.random() * 18;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      initAnimations();
    }, 300);
  }
  loaderFill.style.width = loadProgress + '%';
}, 60);
document.body.style.overflow = 'hidden';

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effects
document.querySelectorAll('a, button, .chip, .int-tag, .skill-pill, .info-card, .cert-row').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    cursor.style.opacity = '0.5';
    cursorFollower.style.width = '50px';
    cursorFollower.style.height = '50px';
    cursorFollower.style.opacity = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.opacity = '1';
    cursorFollower.style.width = '36px';
    cursorFollower.style.height = '36px';
    cursorFollower.style.opacity = '0.6';
  });
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNav();
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
function updateActiveNav() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      const match = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}

// ===== HAMBURGER / MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===== TYPEWRITER =====
const taglineEl = document.getElementById('heroTagline');
const phrases = [
  'Full Stack Developer',
  'B.Tech IT Student',
  'Web Enthusiast',
  'Cloud Explorer',
  'Problem Solver'
];
let phraseIdx = 0, charIdx = 0, isDeleting = false, delay = 110;

function typewrite() {
  const current = phrases[phraseIdx];
  taglineEl.textContent = current.substring(0, charIdx);

  if (!isDeleting) {
    charIdx++;
    if (charIdx > current.length) {
      isDeleting = true;
      delay = 2200;
    } else {
      delay = 90;
    }
  } else {
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    } else {
      delay = 55;
    }
  }
  setTimeout(typewrite, delay);
}

// ===== INIT ANIMATIONS (called after loader) =====
function initAnimations() {
  typewrite();
  setupReveal();
  setupSkillBars();
}

// ===== SCROLL REVEAL =====
function setupReveal() {
  const targets = document.querySelectorAll(
    '.info-card, .skill-group, .proj-card, .cert-row, .interest-card, .clink, .about-text-col > *, .about-cards-col'
  );
  targets.forEach(el => el.classList.add('reveal-up'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
}

// ===== SKILL BARS =====
function setupSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute('data-w');
        setTimeout(() => { entry.target.style.width = w + '%'; }, 200);
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => barObserver.observe(b));
}

// ===== SMOOTH PARALLAX ON HERO PHOTO BLOB =====
const blob = document.querySelector('.photo-blob');
window.addEventListener('mousemove', e => {
  if (!blob) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 16;
  const y = (e.clientY / window.innerHeight - 0.5) * 16;
  blob.style.transform = `translate(${x}px, ${y}px)`;
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitTxt = document.getElementById('submitTxt');
const formOk = document.getElementById('formOk');

form.addEventListener('submit', e => {
  e.preventDefault();
  submitTxt.textContent = 'Sending...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  setTimeout(() => {
    submitTxt.textContent = 'Send Message';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    formOk.style.display = 'block';
    form.reset();
    setTimeout(() => { formOk.style.display = 'none'; }, 5000);
  }, 1500);
});

// ===== RESUME BUTTON CHECK =====
document.querySelectorAll('[download]').forEach(btn => {
  btn.addEventListener('click', e => {
    const href = btn.getAttribute('href');
    if (!href || href.endsWith('resume.pdf')) {
      // Check if file actually exists — if not, show hint
      fetch(href, { method: 'HEAD' })
        .catch(() => {
          e.preventDefault();
          alert('📄 Place your resume PDF in:\nportfolio-v2/assets/resume.pdf\n\nThen the download button will work!');
        });
    }
  });
});

// ===== COPY EMAIL ON CLICK =====
const emailLink = document.getElementById('clEmail');
if (emailLink) {
  emailLink.addEventListener('click', e => {
    navigator.clipboard?.writeText('Sanjayprasanth1905@gmail.com')
      .then(() => {
        const val = emailLink.querySelector('.clink-val');
        const orig = val.textContent;
        val.textContent = '✅ Copied!';
        setTimeout(() => { val.textContent = orig; }, 1800);
      }).catch(() => {});
  });
}

console.log('🚀 Portfolio v2 loaded — Sanjay P | Full Stack Developer');
