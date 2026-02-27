// ===== MAIN.JS - Shared Site JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFunFacts();
  highlightActiveNav();
  initAccordions();
  initChecklist();
});

// ===== NAVIGATION =====
function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      }
    });
  }
}

// ===== FUN FACTS =====
function initFunFacts() {
  const factEl = document.getElementById('fun-fact');
  if (!factEl) return;

  const facts = [
    "Bir insanın ömrü boyunca 2 set dişi olur: süt dişleri ve kalıcı dişler!",
    "Diş minesi vücuttaki en sert maddedir!",
    "İnsanlarda 32 tane kalıcı diş bulunur!",
    "Dişler parmak izleri gibi benzersizdir, hiçbir iki diş aynı değildir!",
    "Bir insan hayatı boyunca ortalama 38 gün diş fırçalamaya harcar!",
    "Süt dişleri 6 aylıkken çıkmaya başlar!",
    "Dişler vücudun en sert kısmıdır ama kendi kendini tamir edemez!",
    "Bir filin dişi 3 kilogram ağırlığında olabilir!",
    "Köpek balıklarının hayatları boyunca 30.000'den fazla dişi olur!",
    "Diş macunu 5000 yıl önce icat edilmiştir!"
  ];

  let currentFact = 0;
  factEl.textContent = facts[0];

  setInterval(() => {
    factEl.style.opacity = '0';
    factEl.style.transform = 'translateY(10px)';

    setTimeout(() => {
      currentFact = (currentFact + 1) % facts.length;
      factEl.textContent = facts[currentFact];
      factEl.style.opacity = '1';
      factEl.style.transform = 'translateY(0)';
    }, 400);
  }, 5000);
}

// ===== ACTIVE NAV =====
function highlightActiveNav() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === filename || (filename === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===== ACCORDION =====
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');

      // Close all items in same accordion
      item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('open');
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

// ===== CHECKLIST =====
function initChecklist() {
  document.querySelectorAll('.checklist li').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      const icon = item.querySelector('.check-icon');
      if (icon) {
        icon.textContent = item.classList.contains('checked') ? '✓' : '';
      }
    });
  });
}

// ===== CONFETTI UTILITY =====
function showConfetti() {
  const container = document.createElement('div');
  container.className = 'stars-container';
  document.body.appendChild(container);

  const emojis = ['⭐', '🌟', '✨', '🎉', '🦷', '💫'];

  for (let i = 0; i < 30; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 50 + '%';
    star.style.animationDelay = Math.random() * 1 + 's';
    star.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
    container.appendChild(star);
  }

  setTimeout(() => container.remove(), 3000);
}
