// ===== بيانات محافظة أملج =====
const amlajData = {
  landmarks: [
    { icon: "🏛️", name: "موقع الحوراء الأثري", desc: "موقع أثري يُعدّ من أشهر مدن وموانئ الجزيرة العربية قديماً، تطمر بعض آثاره تحت الرمال وتنتظر الكشف والاستكشاف." },
    { icon: "🥭", name: "مزارع المانجو", desc: "تشتهر أملج بمزارع المانجو التي تُنتج من أجود أنواع المانجو في المملكة، أبرزها مزرعة المحمدية التي تستقطب الزوار موسمياً." },
    { icon: "🏖️", name: "شاطئ رأس الشبعان", desc: "شاطئ بكر رائع تحيط به أشجار النخيل والرمال البيضاء، يُعدّ من أجمل الشواطئ الطبيعية في منطقة تبوك." },
    { icon: "🏖️", name: "شاطئ الدقم", desc: "شاطئ ساحر يتميز بمياهه الصافية ورماله الناعمة، وجهة مفضلة للعائلات والمصطافين طوال العام." },
    { icon: "🏰", name: "قصر الإمارة القديم", desc: "قصر تاريخي يعكس طراز العمارة التقليدية في المنطقة، ويُعدّ شاهداً على تاريخ أملج وحضارتها العريقة." },
    { icon: "🏛️", name: "متحف المناخة التراثي", desc: "متحف يعرض التراث والحضارة المحلية لأملج، ويحتضن مقتنيات تاريخية تروي قصة المنطقة عبر العصور." }
  ],
  tabs: {
    history: {
      title: "تاريخ أملج العريق",
      content: `<p>تُعدّ أملج من المناطق ذات الإرث التاريخي العميق، إذ يحتضن موقع الحوراء الأثري الذي كان من أشهر مدن وموانئ الجزيرة العربية قديماً، وكان يُعرف أيضاً باسم "ليكي كومي" في المصادر اليونانية القديمة.</p>
      <p>تشير الدراسات الأثرية إلى أن المنطقة كانت مركزاً تجارياً مهماً على طرق التجارة البحرية القديمة، وتحتضن آثاراً من حضارات متعددة لا تزال تنتظر الكشف الكامل.</p>`
    },
    tourism: {
      title: "السياحة في أملج",
      content: `<p>تُعدّ أملج وجهة سياحية متكاملة تجمع بين السياحة الساحلية والتراثية والزراعية. تستقطب المحافظة الزوار بشواطئها البكر ومزارع المانجو الشهيرة.</p>
      <p>أبرز الأنشطة السياحية:</p>
      <ul>
        <li>زيارة مزارع المانجو في موسم الحصاد</li>
        <li>الاستمتاع بشاطئ رأس الشبعان والدقم</li>
        <li>استكشاف موقع الحوراء الأثري</li>
        <li>زيارة متحف المناخة التراثي</li>
        <li>الغوص وممارسة الرياضات البحرية</li>
        <li>جولات بحرية لاستكشاف الجزر</li>
      </ul>`
    },
    agriculture: {
      title: "الزراعة والمانجو",
      content: `<p>تشتهر أملج بزراعة المانجو التي تُعدّ من أجود أنواع المانجو في المملكة العربية السعودية. تنتشر مزارع المانجو على طول الساحل وتُنتج كميات كبيرة تُصدَّر إلى مختلف مناطق المملكة.</p>
      <p>أبرز مزارع المانجو في أملج:</p>
      <ul>
        <li>مزرعة المحمدية — من أشهر مزارع المانجو</li>
        <li>مزارع النخيل المنتشرة على الشواطئ</li>
        <li>مزارع الفواكه الاستوائية المتنوعة</li>
      </ul>
      <p>يُعدّ موسم المانجو في أملج (يونيو-أغسطس) من أبرز المواسم السياحية التي تستقطب الزوار من مختلف أنحاء المملكة.</p>`
    },
    nature: {
      title: "الطبيعة والبيئة",
      content: `<p>تتميز أملج بتنوع بيئي رائع يجمع بين الساحل والبحر والمزارع الخضراء. تحتضن المحافظة شواطئ بكر لم تمسها يد الإنسان بعد، وتُعدّ من أجمل الشواطئ الطبيعية في منطقة تبوك.</p>
      <p>تتوفر في المنطقة جزر متناثرة في البحر الأحمر تُشكّل مواطن طبيعية للطيور البحرية والحياة البرية، وتُعدّ محمية طبيعية غير رسمية تستحق الحماية والصون.</p>`
    }
  },
  gallery: [
    { emoji: "🥭", label: "مزارع المانجو", bg: "#f5f0e8" },
    { emoji: "🏖️", label: "شاطئ رأس الشبعان", bg: "#e8f5f0" },
    { emoji: "🏛️", name: "موقع الحوراء", bg: "#f5e8e8" },
    { emoji: "🌴", label: "النخيل على الساحل", bg: "#e8f5e8" },
    { emoji: "🏰", label: "قصر الإمارة", bg: "#f0e8f5" },
    { emoji: "🌊", label: "شاطئ الدقم", bg: "#e8f0f5" }
  ]
};

function renderLandmarks() {
  const grid = document.getElementById('landmarksGrid');
  if (!grid) return;
  grid.innerHTML = amlajData.landmarks.map(lm => `<div class="landmark-card"><div class="lm-icon">${lm.icon}</div><div class="lm-body"><h4>${lm.name}</h4><p>${lm.desc}</p></div></div>`).join('');
}
function showTab(key) {
  const content = document.getElementById('tabContent');
  const tab = amlajData.tabs[key];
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
  grid.innerHTML = amlajData.gallery.map(item => `<div class="gallery-item"><div class="g-bg" style="background:${item.bg};">${item.emoji}</div><div class="g-label">${item.label || item.name || ''}</div></div>`).join('');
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
