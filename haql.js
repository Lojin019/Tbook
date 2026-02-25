// ===== بيانات محافظة حقل =====
const haqlData = {
  landmarks: [
    { icon: "🏖️", name: "شواطئ حقل", desc: "شواطئ طبيعية رائعة تمتد على طول ساحل خليج العقبة، تتميز بمياهها الصافية وشعابها المرجانية الاستثنائية." },
    { icon: "🤿", name: "الشعاب المرجانية", desc: "تحتضن مياه خليج العقبة قرب حقل شعاباً مرجانية تُعدّ من أجمل الشعاب في العالم، وجهة مثالية لهواة الغوص." },
    { icon: "🏔️", name: "الجبال والكثبان", desc: "تُحيط بحقل جبال شاهقة وكثبان رملية خلابة تُشكّل مناظر طبيعية استثنائية تستقطب هواة المغامرة والتصوير." },
    { icon: "🏊", name: "مسبح أم عنم الشاطئي", desc: "من أبرز المرافق الترفيهية في حقل، يُتيح للزوار الاستمتاع بتجربة سباحة فريدة بجوار البحر مباشرة." },
    { icon: "🌅", name: "منظر خليج العقبة", desc: "يُتيح موقع حقل على خليج العقبة مناظر بانورامية خلابة تمتد لتشمل سواحل الأردن ومصر وفلسطين." },
    { icon: "🛤️", name: "درب الحج المصري", desc: "مرّت عبر حقل قوافل الحج المصرية تاريخياً، وتحتضن المنطقة آثاراً ومحطات قديمة تروي قصة هذا الطريق العريق." }
  ],
  tabs: {
    history: {
      title: "تاريخ حقل",
      content: `<p>تحظى محافظة حقل بأهمية تاريخية خاصة، إذ ورد ذكرها كمحطة أساسية على درب الحج المصري القديم الذي كانت تسلكه قوافل الحجاج القادمة من مصر وشمال أفريقيا.</p>
      <p>يعود هذا الدور التاريخي لحقل إلى موقعها الاستراتيجي على خليج العقبة، حيث كانت نقطة عبور مهمة بين شبه الجزيرة العربية ومصر والشام.</p>
      <p>تحتضن المنطقة آثاراً ومواقع تاريخية تشهد على هذا الإرث العريق، وتستحق مزيداً من الدراسة والبحث الأثري.</p>`
    },
    tourism: {
      title: "السياحة في حقل",
      content: `<p>تُعدّ حقل وجهة سياحية متميزة تجمع بين السياحة الساحلية والجبلية والتاريخية. تستقطب المحافظة الزوار بشواطئها الرائعة وشعابها المرجانية الاستثنائية.</p>
      <p>أبرز الأنشطة السياحية:</p>
      <ul>
        <li>الغوص والسنوركل في شعاب خليج العقبة</li>
        <li>الاستمتاع بالشواطئ الطبيعية</li>
        <li>التخييم في الجبال والكثبان الرملية</li>
        <li>مشاهدة المناظر البانورامية لخليج العقبة</li>
        <li>زيارة المواقع التاريخية على درب الحج</li>
        <li>ممارسة رياضات الماء المختلفة</li>
      </ul>`
    },
    nature: {
      title: "الطبيعة والجغرافيا",
      content: `<p>تتميز حقل بتنوع جغرافي استثنائي يجمع بين الجبال الشاهقة والكثبان الرملية والشواطئ الساحلية على خليج العقبة. هذا التنوع يجعلها وجهة فريدة لمحبي الطبيعة والمغامرة.</p>
      <p>تُعدّ شعاب خليج العقبة من أجمل الشعاب المرجانية في العالم، وتحتضن مياهه أنواعاً نادرة من الأسماك والكائنات البحرية التي تستقطب هواة الغوص من مختلف أنحاء العالم.</p>`
    },
    location: {
      title: "الموقع الاستراتيجي",
      content: `<p>تتميز حقل بموقعها الاستراتيجي الفريد في أقصى الشمال الغربي من المملكة العربية السعودية، حيث تُطل على ثلاث دول مجاورة هي الأردن شمالاً وفلسطين من الشمال الغربي ومصر عبر خليج العقبة.</p>
      <p>هذا الموقع المتميز يمنح حقل أهمية جيوسياسية واقتصادية بالغة، ويجعلها نقطة تلاقٍ بين ثقافات وحضارات متعددة.</p>
      <p>تبعد حقل عن مدينة العقبة الأردنية نحو 30 كيلومتراً جنوباً، مما يجعلها قريبة من أحد أبرز المنتجعات السياحية في المنطقة.</p>`
    }
  },
  gallery: [
    { emoji: "🏖️", label: "شواطئ خليج العقبة", bg: "#f0e8f5" },
    { emoji: "🤿", label: "الشعاب المرجانية", bg: "#e8f0f5" },
    { emoji: "🏔️", label: "الجبال والكثبان", bg: "#f5f0e8" },
    { emoji: "🌅", label: "غروب الشمس", bg: "#f5e8e8" },
    { emoji: "🗺️", label: "منظر الدول الثلاث", bg: "#e8f5e8" },
    { emoji: "🐠", label: "الحياة البحرية", bg: "#e8f0f5" }
  ]
};

function renderLandmarks() {
  const grid = document.getElementById('landmarksGrid');
  if (!grid) return;
  grid.innerHTML = haqlData.landmarks.map(lm => `<div class="landmark-card"><div class="lm-icon">${lm.icon}</div><div class="lm-body"><h4>${lm.name}</h4><p>${lm.desc}</p></div></div>`).join('');
}
function showTab(key) {
  const content = document.getElementById('tabContent');
  const tab = haqlData.tabs[key];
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
  grid.innerHTML = haqlData.gallery.map(item => `<div class="gallery-item"><div class="g-bg" style="background:${item.bg};">${item.emoji}</div><div class="g-label">${item.label}</div></div>`).join('');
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
