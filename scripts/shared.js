/* ===== SHARED SCRIPTS (All Devices) ===== */

/* Countdown Timer */
const target = new Date('2026-05-09T23:53:00+05:30').getTime();
function tick() {
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('countdown').innerHTML =
      '<div style="font-family: var(--serif); font-style: italic; font-size: 32px; color: var(--crimson);">The day is here ✦</div>';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
tick();
setInterval(tick, 1000);

/* Reveal on Scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .timeline-event').forEach(el => io.observe(el));

/* Navigation */
const nav = document.querySelector('nav');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    nav.style.background = 'rgba(255, 248, 231, 0.95)';
    nav.style.boxShadow = '0 4px 20px rgba(139, 15, 35, 0.08)';
  } else {
    nav.style.background = 'rgba(255, 248, 231, 0.85)';
    nav.style.boxShadow = 'none';
  }
});

mobileMenuBtn.addEventListener('click', () => {
  mobileMenuBtn.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navItems.forEach(item => {
  item.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

/* Share Invite */
function shareInvite() {
  const shareData = {
    title: 'Chaitanya & Mounica Wedding',
    text: '💍 You are invited! Join us for the wedding of Chaitanya & Mounica on 9th May 2026 at Subham Convention, Visakhapatnam & Reception on 11th May 2026 at Vijaya Vedika, Ravulapalem.',
    url: window.location.href
  };
  if (navigator.share) {
    navigator.share(shareData).catch(err => {
      if (err.name !== 'AbortError') fallbackCopy();
    });
  } else {
    fallbackCopy();
  }
}

function fallbackCopy() {
  const url = window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url)
      .then(() => showToast('Link copied!'))
      .catch(() => legacyCopy(url));
  } else {
    legacyCopy(url);
  }
}

function legacyCopy(text) {
  const el = document.createElement('input');
  el.value = text;
  el.setAttribute('readonly', '');
  el.style.cssText = 'position:fixed;top:-100px;left:0;opacity:0;';
  document.body.appendChild(el);
  el.focus(); el.select();
  try { document.execCommand('copy'); showToast('Link copied!'); }
  catch (e) { showToast('Long-press URL to copy'); }
  document.body.removeChild(el);
}

function showToast(msg) {
  const old = document.getElementById('shareToast');
  if (old) old.remove();
  const toast = document.createElement('div');
  toast.id = 'shareToast';
  toast.textContent = '✓ ' + msg;
  toast.style.cssText = [
    'position:fixed', 'bottom:80px', 'left:50%', 'transform:translateX(-50%)',
    'background:rgba(40,8,16,0.92)', 'color:#fff8e7',
    'padding:10px 22px', 'border-radius:30px',
    'font-size:11px', 'font-weight:600', 'letter-spacing:0.15em', 'text-transform:uppercase',
    'box-shadow:0 8px 24px rgba(0,0,0,0.25)', 'z-index:99999',
    'opacity:0', 'transition:opacity 0.3s ease', 'pointer-events:none'
  ].join(';');
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.style.opacity = '1');
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 2500);
}

/* Google Calendar */
function addToGoogleCalendar() {
  const start = "20260509T130000Z";
  const end = "20260509T190000Z";
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Chaitanya+%26+Mounica+Wedding&dates=${start}/${end}&details=Join+us+for+the+wedding+celebration&location=Subham+Convention,+Madurawada,+Visakhapatnam`;
  window.open(url, '_blank');
}

/* Venue Modal */
function openVenueModal() {
  const modal = document.getElementById('venueModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeVenueModal() {
  const modal = document.getElementById('venueModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

document.getElementById('venueModal').addEventListener('click', (e) => {
  if (e.target.id === 'venueModal') {
    closeVenueModal();
  }
});
