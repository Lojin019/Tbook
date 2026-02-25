// ===== بيانات محافظة الوجه =====
const alwajhData = {
  landmarks: [
    { icon: "🏝️", name: "جزر الوجه", desc: "عشرات الجزر الرائعة المتناثرة في البحر الأحمر قرب الوجه، تُعدّ من أجمل الجزر في المنطقة وتستقطب هواة الاستكشاف البحري." },
    { icon: "🤿", name: "الشعاب المرجانية", desc: "شعاب مرجانية استثنائية تُعدّ من أجمل الشعاب في البحر الأحمر وربما في العالم، وجهة مثالية لهواة الغوص والسنوركل." },
    { icon: "🏖️", name: "شواطئ الوجه", desc: "شواطئ رملية بيضاء ناصعة تمتد على طول الساحل، تتميز بمياهها الصافية الزرقاء وأجوائها الهادئة." },
    { icon: "🏛️", name: "الآثار التاريخية", desc: "تحتضن الوجه مواقع أثرية تاريخية تشهد على عراقة المنطقة وتعاقب الحضارات عليها عبر آلاف السنين." },
    { icon: "🐬", name: "الحياة البحرية", desc: "تزخر مياه الوجه بالحياة البحرية المتنوعة من أسماك ودلافين وسلاحف بحرية، مما يجعلها وجهة فريدة لمحبي الطبيعة." },
    { icon: "🌊", name: "رياضات الماء", desc: "تتوفر في الوجه مرافق متطورة لممارسة رياضات الماء المختلفة كالتزلج على الماء والكايت سيرفينج والتجديف." }
  ],
  tabs: {
    history: {
      title: "تاريخ الوجه",
      content: `<p>تُعدّ محافظة الوجه من المناطق ذات الإرث التاريخي العريق على ساحل البحر الأحمر، وقد كانت محطة مهمة على طرق التجارة البحرية القديمة التي ربطت جنوب الجزيرة العربية بمصر وبلاد الشام.</p>
      <p>تحتضن المنطقة مواقع أثرية تشهد على تعاقب الحضارات عليها، وتُعدّ من المناطق التي تستحق مزيداً من الدراسة والبحث الأثري لاكتشاف كنوزها التاريخية المدفونة.</p>`
    },
    tourism: {
      title: "السياحة في الوجه",
      content: `<p>تُعدّ الوجه وجهة سياحية بحرية متميزة تجمع بين جمال الطبيعة وثراء البيئة البحرية. تستقطب المحافظة هواة الغوص والاستكشاف البحري من مختلف أنحاء العالم.</p>
      <p>أبرز الأنشطة السياحية:</p>
      <ul>
        <li>الغوص في الشعاب المرجانية الاستثنائية</li>
        <li>جولات بحرية لاستكشاف الجزر</li>
        <li>الاستمتاع بالشواطئ الرملية البيضاء</li>
        <li>مشاهدة الحياة البحرية المتنوعة</li>
        <li>ممارسة رياضات الماء المختلفة</li>
        <li>زيارة المواقع الأثرية والتاريخية</li>
      </ul>`
    },
    nature: {
      title: "الطبيعة والبيئة",
      content: `<p>تتميز الوجه بتنوع بيئي استثنائي يجمع بين البيئة الساحلية والبحرية والجبلية. تحتضن مياهها شعاباً مرجانية تُعدّ من أجمل الشعاب في البحر الأحمر.</p>
      <p>تُعدّ الجزر المتناثرة قرب الوجه مواطن طبيعية نادرة للطيور البحرية والسلاحف البحرية وأنواع نادرة من الأسماك، وتستحق الحماية والصون.</p>`
    },
    future: {
      title: "مستقبل الوجه ورؤية 2030",
      content: `<p>مدرجة الوجه ضمن خطط التطوير في رؤية السعودية 2030، وتشهد المحافظة اهتماماً متزايداً بتطوير بنيتها السياحية لتصبح وجهة عالمية بارزة.</p>
      <p>تشمل خطط التطوير:</p>
      <ul>
        <li>تطوير منتجعات سياحية فاخرة على الساحل</li>
        <li>إنشاء مرافق غوص ورياضات بحرية متطورة</li>
        <li>تطوير البنية التحتية والمطار</li>
        <li>حماية الشعاب المرجانية والبيئة البحرية</li>
        <li>إنشاء محميات بحرية طبيعية</li>
      </ul>`
    }
  },
  gallery: [
    { emoji: "🏝️", label: "جزر الوجه", bg: "#f5e8f0" },
    { emoji: "🤿", label: "الغوص في الشعاب", bg: "#e8f0f5" },
    { emoji: "🏖️", label: "شواطئ بيضاء", bg: "#f5f0e8" },
    { emoji: "🐠", label: "الحياة البحرية", bg: "#e8f5f0" },
    { emoji: "🌅", label: "غروب الشمس", bg: "#f5e8e8" },
    { emoji: "🐬", label: "الدلافين", bg: "#e8f0f5" }
  ]
};

function renderLandmarks() {
  const grid = document.getElementById('landmarksGrid');
  if (!grid) return;
  grid.innerHTML = alwajhData.landmarks.map(lm => `<div class="landmark-card"><div class="lm-icon">${lm.icon}</div><div class="lm-body"><h4>${lm.name}</h4><p>${lm.desc}</p></div></div>`).join('');
}
function showTab(key) {
  const content = document.getElementById('tabContent');
  const tab = alwajhData.tabs[key];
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
  grid.innerHTML = alwajhData.gallery.map(item => `<div class="gallery-item"><div class="g-bg" style="background:${item.bg};">${item.emoji}</div><div class="g-label">${item.label}</div></div>`).join('');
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
