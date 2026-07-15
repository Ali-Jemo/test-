console.log('DEBUG: script.js loaded');

// ===== Carousel & Translations =====
const carousel = document.getElementById('carousel');
const tabsContainer = document.getElementById('carouselTabs');
const detailsEl = document.getElementById('carouselDetails');
const titleEl = document.getElementById('carouselTitle');
const linkEl = document.getElementById('carouselLink');
const descEl = document.getElementById('carouselDesc');
const techEl = document.getElementById('carouselTech');
let current = 0;
let currentLang = 'ar';

const translations = {
  ar: {
    "nav-projects": "المشاريع",
    "nav-capabilities": "الخبرات",
    "nav-team": "الفريق",
    "nav-contact": "اتصل بنا",
    "nav-cta": "تواصل معنا",
    "hero-badge": "صُنع في العراق",
    "hero-title": "نبني<br /><span class=\"accent\">المستقبل</span>",
    "hero-subtitle": "منظومة متكاملة من أدوات الذكاء الاصطناعي، البنية التحتية، والبرمجيات — صُممت في العراق للعالم.",
    "stats-projects": "مشاريع نشطة",
    "stats-rust": "سطر كود رستم",
    "stats-users": "مستخدم",
    "stats-models": "نماذج ذكاء",
    "section-work-label": "أعمالنا",
    "section-work-title": "المنظومة التقنية",
    "section-work-desc": "كل مشروع في عائلة LXDS — من واجهات برمجة التطبيقات إلى أدوات التيرمينال — تم بناؤه بواسطة فريق صغير برؤية طموحة.",
    "section-caps-label": "ماذا نفعل",
    "section-caps-title": "القدرات والخبرات",
    "section-caps-desc": "من برمجة الأنظمة بلغة Rust إلى البنية التحتية الموزعة للذكاء الاصطناعي — التقنيات التي تقف خلف منظومة LXDS.",
    "cap-sys-title": "برمجة الأنظمة",
    "cap-sys-desc": "تطوير أدوات سريعة بلغة Rust للواجهات النصية (TUI)، التشفير، والبحث المتجهي.",
    "cap-ai-title": "خدمات الذكاء الاصطناعي",
    "cap-ai-desc": "بوابات ربط النماذج، والتوجيه الذكي، ومصفوفات توليد الصور.",
    "cap-cloud-title": "البنية التحتية السحابية",
    "cap-cloud-desc": "استضافة وإدارة قواعد البيانات والشبكات الموزعة بشكل مستقر للذكاء الاصطناعي.",
    "cap-bots-title": "منظومة البوتات",
    "cap-bots-desc": "بوتات تليجرام متطورة تخدم ملايين الطلبات لتنزيل الوسائط والبحث الأوتوماتيكي.",
    "cap-img-title": "توليد الصور",
    "cap-img-desc": "منظومة Emaj المكونة من 8 نماذج تغطي توليد الصور، التجسيد ثلاثي الأبعاد، وتوليد الفضاء الافتراضي.",
    "cap-dev-title": "أدوات المطورين",
    "cap-dev-desc": "مساعدين برمجين في التيرمينال، تحليل الكود، ذاكرة الوكيل المتطورة، وتصميم البروتوكولات.",
    "section-team-label": "مؤسس المشروع",
    "section-team-title": "صناع منظومة LXD",
    "section-team-desc": "نبني بنية تحتية متطورة للذكاء الاصطناعي وأدوات المطورين من العراق.",
    "team-role": "المؤسس والمدير التنفيذي — LXD",
    "team-edu-title": "التعليم والشهادات",
    "team-edu-1": "<strong>ماجستير ذكاء اصطناعي</strong> — جامعة تكنولوجيا المعلومات والاتصالات",
    "team-edu-2": "<strong>بكالوريوس هندسة حاسبات</strong> — جامعة بغداد",
    "team-track-title": "مشاريع منجزة وبصمة تقنية",
    "team-track-1": "بناء <strong>منصة LXD API</strong> و<strong>البنية التحتية لـ LXD Host</strong>",
    "team-track-2": "تطوير <strong>عائلة نماذج Emaj لتوليد الصور</strong> ومساعد <strong>Saria AI</strong>",
    "team-track-3": "تطوير <strong>منظومة بوتات SpyingMedia</strong> (أكثر من 13 بوت تخدم ملايين الطلبات)",
    "contact-label": "تواصل",
    "contact-title": "تواصل معنا",
    "contact-desc": "نبني المستقبل من العراق. هل لديك فكرة مشروع، شراكة، أو تريد التحية فقط؟",
    "footer-desc": "منظومة تقنية عراقية لبناء البنية التحتية للذكاء الاصطناعي وأدوات المطورين والحلول الذكية.",
    "footer-platforms": "المنصات",
    "footer-ecosystem": "الإيكو سيستم",
    "footer-links-h": "روابط سريعة",
    "footer-copy": "&copy; 2026 LXDS. All rights reserved.",
    "footer-built": "Built with Rust &amp; copper — from Iraq",
    "visit-website": "زيارة الموقع"
  },
  en: {
    "nav-projects": "Projects",
    "nav-capabilities": "Capabilities",
    "nav-team": "Team",
    "nav-contact": "Contact",
    "nav-cta": "Get in Touch",
    "hero-badge": "Built in Iraq",
    "hero-title": "Build the<br /><span class=\"accent\">Future</span>",
    "hero-subtitle": "An ecosystem of AI tools, infrastructure, and agents — crafted from Iraq for the world.",
    "stats-projects": "Live Projects",
    "stats-rust": "Lines of Rust",
    "stats-users": "Users Served",
    "stats-models": "AI Models",
    "section-work-label": "Our Work",
    "section-work-title": "The Ecosystem",
    "section-work-desc": "Every project in the LXDS family — from AI APIs to terminal tools — built by a small team with a big vision.",
    "section-caps-label": "What We Do",
    "section-caps-title": "Capabilities",
    "section-caps-desc": "From Rust systems programming to distributed AI infrastructure — the stack behind LXDS.",
    "cap-sys-title": "Systems Programming",
    "cap-sys-desc": "High-performance Rust for CLIs, TUIs, encryption, and vector search. 37K+ lines of production Rust.",
    "cap-ai-title": "AI & ML Serving",
    "cap-ai-desc": "API gateways, model routing, image generation pipelines. Serving GLM, Gemini, Claude, and custom models.",
    "cap-cloud-title": "Cloud Infrastructure",
    "cap-cloud-desc": "Hosting, auto-scaling, PostgreSQL, Redis, Docker — reliable infrastructure for bots, APIs, and web services.",
    "cap-bots-title": "Bot Ecosystem",
    "cap-bots-desc": "Telegram bots with millions of interactions. Media downloaders, quizzes, search, and automation agents.",
    "cap-img-title": "Image Generation",
    "cap-img-desc": "8-model Emaj suite covering text-to-image, 3D-aware rendering, upscaling, VR, and CPU-optimized inference.",
    "cap-dev-title": "Dev Tooling",
    "cap-dev-desc": "TUI coding agents, tree-sitter code analysis, persistent agent memory (SQLite L1–L4), and protocol design.",
    "section-team-label": "The Person Behind LXD",
    "section-team-title": "Murtada Mahmoud Jaber",
    "section-team-desc": "Engineer, founder &amp; CEO of LXD — building AI infrastructure, APIs, bots, and developer tools from Iraq.",
    "team-role": "Founder &amp; CEO — LXD",
    "team-edu-title": "Education",
    "team-edu-1": "<strong>M.Sc. Artificial Intelligence</strong> — University of Information Technology",
    "team-edu-2": "<strong>B.Sc. Computer Engineering</strong> — University of Baghdad",
    "team-track-title": "Track Record &amp; Projects",
    "team-track-1": "Built the <strong>LXD API platform</strong> &amp; <strong>LXD Host infrastructure</strong>",
    "team-track-2": "Created the <strong>Emaj image models</strong> suite &amp; <strong>Saria AI assistant</strong>",
    "team-track-3": "Developed the <strong>SpyingMedia bot ecosystem</strong> (13+ bots serving millions of interactions)",
    "contact-label": "Connect",
    "contact-title": "Get in Touch",
    "contact-desc": "Building the future from Iraq. Have a project idea, partnership, or just want to say hello?",
    "footer-desc": "An Iraqi technology ecosystem building AI infrastructure, developer tools, and automation for the next generation.",
    "footer-platforms": "Platforms",
    "footer-ecosystem": "Ecosystem",
    "footer-links-h": "Quick Links",
    "footer-copy": "&copy; 2026 LXDS. All rights reserved.",
    "footer-built": "Built with Rust &amp; copper — from Iraq",
    "visit-website": "Visit Website"
  }
};

function applyLanguage(lang) {
  currentLang = lang;
  document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (key.startsWith('stats-') || key.startsWith('team-edu-') || key.startsWith('team-track-')) {
        if (key.startsWith('stats-')) el.textContent = translations[lang][key];
        else el.innerHTML = translations[lang][key];
      } else el.innerHTML = translations[lang][key];
    }
  });
  const switchBtn = document.getElementById('langSwitchBtn');
  if (switchBtn) switchBtn.textContent = lang === 'ar' ? 'EN' : 'العربية';
  renderTabs();
  renderDetails(current);
  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  window.projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';
    if (typeof window.revealObserver !== 'undefined') window.revealObserver.observe(card);
    card.innerHTML = `
      <div class="p-visual" style="background:${p.image ? '#070707' : p.visualGrad}; padding: ${p.image ? '0' : '16px 20px'}; align-items: ${p.image ? 'stretch' : 'flex-end'}; justify-content: center; overflow: hidden; position: relative;">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" />` : p.id}
      </div>
      <div class="p-body">
        <h3>${currentLang === 'ar' ? p.name_ar : p.name}</h3>
        <p>${currentLang === 'ar' ? p.desc_ar : p.desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initCarousel() {
  carousel.innerHTML = '';
  window.projects.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'carousel-card';
    card.setAttribute('data-index', idx);
    let visualContent = '';
    if (p.image) {
      visualContent = `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:${p.imagePos || 'center'};opacity:0.85;" />`;
    } else {
      visualContent = `<span style="position:relative;z-index:1;">${p.visual}</span>`;
    }
    card.innerHTML = `
      <div class="card-visual" style="background:${p.image ? '#070707' : p.visualGrad}">
        ${visualContent}
        <span class="overlay-label">${p.id}</span>
      </div>
    `;
    card.addEventListener('click', () => { if (parseInt(card.getAttribute('data-pos'), 10) !== 0) goCarousel(parseInt(card.getAttribute('data-pos'), 10)); });
    carousel.appendChild(card);
  });
}

function updateCarousel() {
  const total = window.projects.length;
  document.querySelectorAll('.carousel-card').forEach((card, idx) => {
    let pos = idx - current;
    if (pos < -Math.floor(total / 2)) pos += total;
    if (pos > Math.floor(total / 2)) pos -= total;
    card.setAttribute('data-pos', pos);
  });
  renderDetails(current);
  tabsContainer.querySelectorAll('.carousel-tab-btn').forEach((btn, idx) => btn.classList.toggle('active', idx === current));
}

function renderTabs() {
  tabsContainer.innerHTML = '';
  window.projects.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.className = 'carousel-tab-btn';
    if (idx === current) btn.classList.add('active');
    btn.textContent = currentLang === 'ar' ? p.name_ar : p.name;
    btn.addEventListener('click', () => { current = idx; updateCarousel(); resetAutoRotate(); });
    tabsContainer.appendChild(btn);
  });
}

function renderDetails(activeIndex) {
  const p = window.projects[activeIndex];
  detailsEl.style.opacity = '0';
  detailsEl.style.transform = 'translateY(8px)';
  setTimeout(() => {
    titleEl.textContent = currentLang === 'ar' ? (p.name_ar || p.name) : p.name;
    descEl.textContent = currentLang === 'ar' ? (p.tagline_ar || p.tagline) : p.tagline;
    techEl.innerHTML = p.tech.map(t => `<span>${t}</span>`).join('');
    if (p.domain || p.repo) {
      linkEl.href = p.domain ? ('https://' + p.domain) : ('https://github.com/' + p.repo);
      linkEl.style.display = 'inline-flex';
    } else {
      linkEl.style.display = 'none';
    }
    detailsEl.style.opacity = '1';
    detailsEl.style.transform = 'translateY(0)';
  }, 180);
}

function goCarousel(dir) {
  current = (current + dir + window.projects.length) % window.projects.length;
  updateCarousel();
  resetAutoRotate();
}

window.revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

// ===== Animated counters =====
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1500;
      const startTime = performance.now();
      function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(animate);
      }
      requestAnimationFrame(animate);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
// ===== Auto-rotate carousel =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let autoTimer;
function startAutoRotate() {
  if (prefersReducedMotion) return;
  autoTimer = setInterval(() => goCarousel(1), 4000);
}
function resetAutoRotate() {
  clearInterval(autoTimer);
  startAutoRotate();
}

carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
carousel.addEventListener('mouseleave', startAutoRotate);
document.addEventListener('visibilitychange', () => {
  clearInterval(autoTimer);
  if (!document.hidden) startAutoRotate();
});
startAutoRotate();
document.getElementById('carouselPrev').addEventListener('click', () => goCarousel(-1));
document.getElementById('carouselNext').addEventListener('click', () => goCarousel(1));
window.addEventListener('load', () => {
  renderTabs();
  initCarousel();
  renderGrid();
  applyLanguage('ar');
});
// ===== Hamburger =====
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    document.getElementById('navLinks').classList.toggle('open');
  });
}
document.querySelectorAll('#navLinks a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    document.getElementById('navLinks').classList.remove('open');
  });
});
// ===== Nav scroll + progress =====
const nav = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const ambientGlow = document.getElementById('ambientGlow');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  nav.classList.toggle('scrolled', scrollY > 60);
  scrollProgress.style.transform = `scaleX(${scrollY / docHeight})`;
  ambientGlow.style.opacity = Math.max(0, 0.6 - (scrollY / 800));
});
// Safety net: reveal all sections even if IntersectionObserver fails
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
}, 1500);

const langSwitchBtn = document.getElementById('langSwitchBtn');
if (langSwitchBtn) {
  langSwitchBtn.addEventListener('click', () => applyLanguage(currentLang === 'ar' ? 'en' : 'ar'));
}
