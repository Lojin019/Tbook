// ===== بيانات محافظة ضباء =====
const dhubaData = {
  landmarks: [
    {
      icon: "🏰",
      name: "قلعة الملك عبدالعزيز",
      desc: "بُنيت عام 1352هـ/1933م لتكون مقراً للحكم في المنطقة، وتُعدّ رمزاً لبداية عهد جديد في ضباء وشاهداً على تاريخها الحديث."
    },
    {
      icon: "🏰",
      name: "قلعة الأزلم",
      desc: "من أهم المعالم الأثرية في ضباء، تقع جنوب المدينة ويرجع تاريخ بنائها إلى عصر المماليك، وتُعدّ المعلم الأثري الوحيد الباقي من هذا العصر."
    },
    {
      icon: "⚓",
      name: "ميناء ضباء",
      desc: "ميناء تجاري وصيدي مهم على البحر الأحمر، يُعدّ من أبرز الموانئ في منطقة تبوك ويشهد حركة تجارية وصيدية نشطة على مدار العام."
    },
    {
      icon: "🏖️",
      name: "شواطئ ضباء",
      desc: "شواطئ رملية بيضاء ناصعة تُعدّ من أجمل شواطئ البحر الأحمر، تتميز بمياهها الصافية وشعابها المرجانية الرائعة."
    },
    {
      icon: "🐠",
      name: "الشعاب المرجانية",
      desc: "تحتضن مياه ضباء شعاباً مرجانية استثنائية تُعدّ من أجمل الشعاب في البحر الأحمر، وجهة مثالية لهواة الغوص والسنوركل."
    },
    {
      icon: "🌅",
      name: "كورنيش ضباء",
      desc: "كورنيش ساحلي جميل يمتد على طول الشاطئ، يوفر للزوار تجربة رائعة للاستمتاع بغروب الشمس على البحر الأحمر."
    }
  ],
  tabs: {
    history: {
      title: "تاريخ ضباء العريق",
      content: `
        <p>تُعدّ ضباء من أقدم المدن الساحلية على البحر الأحمر، وقد كانت محطة أساسية على طريق الحج المصري القديم الذي كان يمر عبر الساحل الغربي لشبه الجزيرة العربية.</p>
        <p>ازدهرت ضباء في العهد السعودي حين أُنشئت فيها المشاريع التنموية الكبرى، وبُنيت قلعة الملك عبدالعزيز عام 1352هـ لتكون مقراً للحكم في المنطقة.</p>
        <p>تمتلك المدينة إرثاً تجارياً عريقاً يرتبط بتجارة اللؤلؤ والأسماك والبضائع التي كانت تمر عبر ميناؤها الاستراتيجي على البحر الأحمر.</p>
      `
    },
    tourism: {
      title: "السياحة في ضباء",
      content: `
        <p>تُعدّ ضباء وجهة سياحية ساحلية متميزة تستقطب محبي البحر والطبيعة والتاريخ. تُعرف بلقب "درة البحر الأحمر" لما تتمتع به من شواطئ فائقة الجمال.</p>
        <p>أبرز الأنشطة السياحية:</p>
        <ul>
          <li>الغوص والسنوركل في الشعاب المرجانية</li>
          <li>زيارة قلعة الملك عبدالعزيز وقلعة الأزلم</li>
          <li>صيد الأسماك الترفيهي</li>
          <li>الاستمتاع بالشواطئ الرملية البيضاء</li>
          <li>جولات بحرية لاستكشاف الجزر المجاورة</li>
          <li>مشاهدة غروب الشمس على الكورنيش</li>
        </ul>
      `
    },
    nature: {
      title: "الطبيعة والبيئة البحرية",
      content: `
        <p>تتميز ضباء بثروة بحرية استثنائية، إذ تحتضن مياهها أنواعاً نادرة من الأسماك والكائنات البحرية، وتُعدّ شعابها المرجانية من أجمل الشعاب في البحر الأحمر.</p>
        <p>تتوفر في المنطقة جزر صغيرة متناثرة في البحر تُشكّل مواطن طبيعية للطيور البحرية والحياة البرية، وتُعدّ وجهة مثالية للرحلات البحرية.</p>
        <p>يتميز المناخ في ضباء بطابعه الساحلي الدافئ الذي يجعلها وجهة مناسبة للزيارة طوال العام، مع اعتدال نسبي في فصل الشتاء.</p>
      `
    },
    economy: {
      title: "الاقتصاد والتجارة",
      content: `
        <p>يرتكز اقتصاد ضباء على عدة قطاعات رئيسية، أبرزها الصيد البحري الذي يُعدّ من أهم مصادر الدخل للسكان، إذ تشتهر المدينة بتنوع أسماكها وجودتها.</p>
        <p>يُسهم الميناء التجاري بدور محوري في الاقتصاد المحلي، كما يشهد قطاع السياحة نمواً متسارعاً في إطار رؤية 2030 التي تُولي اهتماماً كبيراً بتطوير المناطق الساحلية.</p>
        <p>تشهد المحافظة استثمارات متزايدة في قطاعي الفندقة والخدمات السياحية، مما يُعزز مكانتها كوجهة سياحية واعدة على الصعيد الإقليمي والدولي.</p>
      `
    }
  },
  gallery: [
    { emoji: "⚓", label: "ميناء ضباء", bg: "#e8f0f5" },
    { emoji: "🏰", label: "قلعة الملك عبدالعزيز", bg: "#f5f0e8" },
    { emoji: "🏖️", label: "شواطئ ضباء", bg: "#e8f5f0" },
    { emoji: "🐠", label: "الشعاب المرجانية", bg: "#e8f0f5" },
    { emoji: "🌅", label: "غروب الشمس", bg: "#f5e8e8" },
    { emoji: "🐟", label: "الثروة السمكية", bg: "#e8f5e8" }
  ]
};

function renderLandmarks() {
  const grid = document.getElementById('landmarksGrid');
  if (!grid) return;
  grid.innerHTML = dhubaData.landmarks.map(lm => `
    <div class="landmark-card">
      <div class="lm-icon">${lm.icon}</div>
      <div class="lm-body">
        <h4>${lm.name}</h4>
        <p>${lm.desc}</p>
      </div>
    </div>
  `).join('');
}

function showTab(key) {
  const content = document.getElementById('tabContent');
  const tab = dhubaData.tabs[key];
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
  grid.innerHTML = dhubaData.gallery.map(item => `
    <div class="gallery-item">
      <div class="g-bg" style="background:${item.bg};">${item.emoji}</div>
      <div class="g-label">${item.label}</div>
    </div>
  `).join('');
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
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.landmark-card, .info-card, .gallery-item, .overview-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
  const counterEl = document.getElementById('counter-pop');
  if (counterEl) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) animateCounter(counterEl); });
    });
    obs.observe(counterEl);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderLandmarks();
  showTab('history');
  bindTabs();
  renderGallery();
  observeElements();
});
