// ===== بيانات محافظة تيماء =====
const taymaData = {
  landmarks: [
    { icon: "🏛️", name: "قصر الحمراء", desc: "قصر أثري تاريخي يُعدّ من أبرز المعالم في تيماء، يعكس روعة العمارة القديمة ويحكي قصة الحضارات التي تعاقبت على المنطقة." },
    { icon: "🏰", name: "قصر الأبلق", desc: "قصر أثري قديم يُعدّ من المعالم التاريخية البارزة في تيماء، ويُشكّل جزءاً من الإرث الحضاري الغني للمنطقة." },
    { icon: "📜", name: "النقوش الثمودية والآرامية", desc: "نقوش أثرية نادرة تعود إلى آلاف السنين، تُعدّ من أثمن الوثائق التاريخية التي تروي قصة الحضارات القديمة في شبه الجزيرة العربية." },
    { icon: "🌊", name: "هاداج الخيل (بئر تيماء)", desc: "بئر تاريخية عريقة تُعدّ من أقدم الآبار في المنطقة، ارتبطت بالحياة اليومية للسكان عبر آلاف السنين وتحمل قيمة تاريخية استثنائية." },
    { icon: "🏺", name: "المتحف الأثري", desc: "يحتضن المتحف مجموعة نادرة من المقتنيات الأثرية المكتشفة في تيماء، تُعدّ شاهداً حياً على الحضارات المتعاقبة على المنطقة." },
    { icon: "🗿", name: "مواقع العصر الحجري", desc: "مواقع أثرية تعود إلى العصر الحجري الجديد قبل 12 ألف عام، تُعدّ من أقدم الشواهد على الوجود البشري في شبه الجزيرة العربية." }
  ],
  tabs: {
    history: {
      title: "تاريخ تيماء العريق",
      content: `<p>تُعدّ تيماء من أقدم المواطن البشرية في شبه الجزيرة العربية، إذ تشير أقدم آثارها إلى العصر الحجري الجديد الذي يعود تاريخه إلى ما قبل 12 ألف عام تقريباً.</p>
      <p>استوطنها العرب القدماء من الثموديين والعماليق، وتذكرها المصادر التاريخية القديمة بوصفها مركزاً حضارياً مهماً. كما أقام فيها الملك البابلي نبونيد لفترة من الزمن في القرن السادس قبل الميلاد.</p>
      <p>تحتضن تيماء نقوشاً ثمودية وآرامية ونبطية وبابلية وآشورية، مما يجعلها موقعاً أثرياً عالمياً فريداً يستقطب علماء الآثار من مختلف أنحاء العالم.</p>`
    },
    archaeology: {
      title: "الاكتشافات الأثرية",
      content: `<p>تُعدّ تيماء من أغنى المواقع الأثرية في شبه الجزيرة العربية، وتشهد حملات تنقيب مستمرة تكشف عن كنوز حضارية نادرة.</p>
      <p>أبرز الاكتشافات الأثرية:</p>
      <ul>
        <li>نقوش ثمودية وآرامية ونبطية تعود لآلاف السنين</li>
        <li>آثار من الحضارة البابلية والآشورية</li>
        <li>مواقع سكنية من العصر الحجري الجديد</li>
        <li>قصور وأبراج تاريخية متعددة</li>
        <li>مقتنيات فخارية ومعدنية نادرة</li>
        <li>بقايا نظام ري قديم متطور</li>
      </ul>`
    },
    civilizations: {
      title: "الحضارات المتعاقبة",
      content: `<p>شهدت تيماء تعاقب حضارات إنسانية متعددة على مدى آلاف السنين، مما يجعلها موقعاً فريداً لدراسة تاريخ الحضارة الإنسانية في شبه الجزيرة العربية.</p>
      <p>أبرز الحضارات التي مرّت بتيماء:</p>
      <ul>
        <li>سكان العصر الحجري الجديد (قبل 12,000 سنة)</li>
        <li>العرب القدماء: الثموديون والعماليق</li>
        <li>الحضارة البابلية (القرن السادس ق.م)</li>
        <li>الحضارة الآشورية</li>
        <li>الأنباط والآراميون</li>
        <li>الحضارة الإسلامية</li>
      </ul>`
    },
    tourism: {
      title: "السياحة الأثرية في تيماء",
      content: `<p>تُعدّ تيماء وجهة سياحية أثرية استثنائية تستقطب المهتمين بالتاريخ والآثار من مختلف أنحاء العالم. تجمع المحافظة بين السياحة الأثرية والطبيعة الصحراوية الخلابة.</p>
      <p>أبرز الأنشطة السياحية:</p>
      <ul>
        <li>زيارة المواقع الأثرية والقصور التاريخية</li>
        <li>استكشاف النقوش القديمة</li>
        <li>زيارة المتحف الأثري</li>
        <li>جولات في الصحراء والطبيعة</li>
        <li>التصوير الفوتوغرافي للمناظر الأثرية</li>
        <li>المشاركة في البعثات الأثرية</li>
      </ul>`
    }
  },
  gallery: [
    { emoji: "🏛️", label: "قصر الحمراء", bg: "#f5e8e8" },
    { emoji: "📜", label: "النقوش القديمة", bg: "#f5f0e8" },
    { emoji: "🏺", label: "المقتنيات الأثرية", bg: "#e8f0f5" },
    { emoji: "🗿", label: "مواقع العصر الحجري", bg: "#f0e8f5" },
    { emoji: "🌅", label: "غروب الصحراء", bg: "#f5e8e8" },
    { emoji: "🏰", label: "قصر الأبلق", bg: "#e8f5e8" }
  ]
};

function renderLandmarks() {
  const grid = document.getElementById('landmarksGrid');
  if (!grid) return;
  grid.innerHTML = taymaData.landmarks.map(lm => `<div class="landmark-card"><div class="lm-icon">${lm.icon}</div><div class="lm-body"><h4>${lm.name}</h4><p>${lm.desc}</p></div></div>`).join('');
}
function showTab(key) {
  const content = document.getElementById('tabContent');
  const tab = taymaData.tabs[key];
  if (!tab || !content) return;
  content.innerHTML = `<div class="tab-pane"><h3>${tab.title}</h3>${tab.content}</div>`;
}
function bindTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showTab(btn.dataset.tab);
    });
  });
}
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = taymaData.gallery.map(item => `<div class="gallery-item"><div class="g-bg" style="background:${item.bg};">${item.emoji}</div><div class="g-label">${item.label}</div></div>`).join('');
}
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const step = target / (2000 / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString('ar-SA');
  }, 16);
}
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.landmark-card, .info-card, .gallery-item, .overview-text').forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(30px)'; el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
  const counterEl = document.getElementById('counter-pop');
  if (counterEl) { const obs = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) animateCounter(counterEl); }); }); obs.observe(counterEl); }
}
document.addEventListener('DOMContentLoaded', () => { renderLandmarks(); showTab('history'); bindTabs(); renderGallery(); observeElements(); });
