document.addEventListener('DOMContentLoaded', () => {

  // -----------------------------
  // سوالات (24 تا - ثابت)
  // -----------------------------
  const questions = [
    "سطح تحمل شما در برابر تغییرات ناگهانی چقدر است؟",
    "چقدر توانایی شروع زندگی از صفر را دارید؟",
    "در موقعیت‌های اجتماعی جدید چقدر زود ارتباط می‌گیرید؟",
    "چقدر آماده قبول فرهنگ جدید هستید؟",
    "می‌توانید از خانواده برای مدتی دور باشید؟",
    "سطح مهارت زبان خارجی شما چقدر است؟",
    "توانایی مدیریت استرس‌های مالی را دارید؟",
    "توانایی کار تیمی در محیط‌های جدید را دارید؟",
    "چقدر ادامه تحصیل یا مهارت‌آموزی را دوست دارید؟",
    "تاب‌آوری شما در محیط‌های ناشناخته چقدر است؟",
    "به زمان‌بندی‌ها و قوانین چقدر پایبندید؟",
    "ریسک‌پذیری شما چقدر است؟",
    "در حل مسئله چقدر سریع و خلاق هستید؟",
    "توانایی زندگی در کشور سرد یا گرم را دارید؟",
    "چقدر پیگیر رسیدن به اهداف شخصی هستید؟",
    "در محیط چندفرهنگی چقدر راحت هستید؟",
    "توانایی پس‌انداز مالی دارید؟",
    "چقدر از تجربه‌های جدید استقبال می‌کنید؟",
    "قادر به سازگاری سریع با شرایط کاری جدید هستید؟",
    "به رشد شغلی چقدر اهمیت می‌دهید؟",
    "دوست دارم مهاجرت بلندمدت داشته باشم یا موقت؟",
    "در زمان فشار چقدر منطقی تصمیم می‌گیرید؟",
    "چقدر برای آینده برنامه دارید؟",
    "توانایی یادگیری سریع دارید؟"
  ];

  // -----------------------------
  // دیتای کشورها (قابل توسعه)
  // sample = شاخص کلی محبوبیت/فرصت (ثابت)
  // -----------------------------
  const countryData = [
    {code:'DE', name:'آلمان', flag:'🇩🇪', reason:'اقتصاد قوی و فرصت‌های شغلی', sample:78},
    {code:'CA', name:'کانادا', flag:'🇨🇦', reason:'کیفیت زندگی بالا و مسیرهای مهاجرتی مشخص', sample:80},
    {code:'AU', name:'استرالیا', flag:'🇦🇺', reason:'کیفیت زندگی و نیاز به نیروی کار', sample:79},
    {code:'GB', name:'انگلیس', flag:'🇬🇧', reason:'فرصت‌های تحصیلی و بازار کار بین‌المللی', sample:74},
    {code:'US', name:'ایالات متحده', flag:'🇺🇸', reason:'فرصت‌های شغلی و اکوسیستم نوآوری', sample:75},
    {code:'ES', name:'اسپانیا', flag:'🇪🇸', reason:'هزینه زندگی مناسب‌تر و مسیر ورود نرم‌تر', sample:66},
    {code:'FR', name:'فرانسه', flag:'🇫🇷', reason:'فرصت‌های تحصیلی و فرهنگی', sample:68},
    {code:'AE', name:'دبی / امارات', flag:'🇦🇪', reason:'بازار کار منطقه‌ای و رشد اقتصادی', sample:71},
    {code:'TR', name:'ترکیه', flag:'🇹🇷', reason:'نزدیکی فرهنگی و گزینه اقتصادی‌تر', sample:60},
    {code:'HU', name:'مجارستان', flag:'🇭🇺', reason:'گزینه اقتصادی برای تحصیل و شروع', sample:62}
  ];

  // -----------------------------
  // عناصر صفحه
  // -----------------------------
  const questionsEl = document.getElementById('testForm');
  const countryGrid = document.getElementById('countryGrid');
  const resultEl = document.getElementById('result');
  const submitBtn = document.getElementById('submit');
  const resetBtn = document.getElementById('reset');

  // -----------------------------
  // ابزارهای کمکی
  // -----------------------------
  function clamp(n, min, max){
    return Math.max(min, Math.min(max, n));
  }

  function scrollToResult(){
    resultEl.scrollIntoView({behavior:'smooth', block:'start'});
  }

  // -----------------------------
  // نمایش کشورهای محبوب بالا (۶ تا)
  // -----------------------------
  function renderCountryPreview(){
    if(!countryGrid) return;

    countryGrid.innerHTML = '';
    countryData.slice(0,6).forEach(c=>{
      const div = document.createElement('div');
      div.className = 'country-card';

      div.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px; justify-content:center;">
          <div class="flag" style="font-size:40px">${c.flag}</div>
          <div>
            <h3>${c.name}</h3>
            <div class="muted" style="font-size:13px">${c.reason}</div>
          </div>
        </div>
      `;

      countryGrid.appendChild(div);
    });
  }
  renderCountryPreview();

  // -----------------------------
  // ساخت سوالات
  // -----------------------------
  function buildQuiz(){
    if(!questionsEl) return;

    questionsEl.innerHTML = '';
    questions.forEach((q,i)=>{
      const qWrap = document.createElement('div');
      qWrap.className = 'question';

      qWrap.innerHTML = `
        <h3>${i+1}. ${q}</h3>
        <div class="options" role="radiogroup" aria-label="گزینه‌ها">
          <label class="option-label"><input type="radio" name="q${i}" value="5"> کاملاً موافقم</label>
          <label class="option-label"><input type="radio" name="q${i}" value="4"> موافقم</label>
          <label class="option-label"><input type="radio" name="q${i}" value="3"> نظری ندارم</label>
          <label class="option-label"><input type="radio" name="q${i}" value="2"> مخالفم</label>
          <label class="option-label"><input type="radio" name="q${i}" value="1"> کاملاً مخالفم</label>
        </div>
      `;

      questionsEl.appendChild(qWrap);
    });
  }
  buildQuiz();

  // -----------------------------
  // محاسبه امتیاز کل (درصد از 100)
  // (همون کدی که خودت گفتی باید ثابت بمونه)
  // -----------------------------
  function calculateTotalPct(){
    let total = 0;

    for (let i = 0; i < questions.length; i++) {
      const inputEl = document.querySelector('input[name="q' + i + '"]:checked');
      let val = Number(inputEl.value);

      // معکوس کردن سوالات N (17 تا 20) = index 16 تا 19
      if (i >= 16 && i <= 19) {
        val = 6 - val;
      }

      total += val;
    }

    const pct = Math.round((total / (questions.length * 5)) * 100);
    return pct;
  }

  // -----------------------------
  // وضعیت آمادگی مهاجرت
  // -----------------------------
  function getReadinessText(pct){
    if (pct >= 85) {
      return 'آمادگی بسیار بالا — شما تقریباً آماده مهاجرت هستید و می‌توانید روی فرصت‌های بین‌المللی تمرکز کنید.';
    } else if (pct >= 70) {
      return 'آمادگی بالا — نقاط قوت خوبی دارید اما روی چند مهارت کلیدی باید کار کنید.';
    } else if (pct >= 50) {
      return 'آمادگی متوسط — نیاز به آماده‌سازی بیشتر دارید تا مهاجرت موفقی داشته باشید.';
    } else {
      return 'آمادگی کم — بهتر است قبل از مهاجرت روی مهارت‌ها و تجربه‌های بین‌فرهنگی بیشتر کار کنید.';
    }
  }

  // -----------------------------
  // ساخت تحلیل نمونه (جملات مثل: زبان ضعیف‌تر...)
  // چون این تست اطلاعات واقعی زبان/مالی نداره،
  // تحلیل‌ها "پیشنهادی و منطقی" هستند.
  // -----------------------------
  function getSmartFeedback(pct){
    if(pct >= 85){
      return [
        "زبان شما در سطح خوبی قرار دارد و با کمی تمرین می‌توانید به سطح استانداردهای مهاجرتی برسید.",
        "سازگاری فرهنگی شما بسیار بالاست و احتمال شوک فرهنگی برای شما کم است.",
        "از نظر ذهنی آماده هستید؛ فقط مسیر مهاجرت را دقیق و مرحله‌ای برنامه‌ریزی کنید."
      ];
    }
    if(pct >= 70){
      return [
        "زبان شما کمی ضعیف‌تر از حد استاندارد است، اما سازگاری فرهنگی عالی است.",
        "پیشنهاد می‌شود روی مهارت‌های مالی و مدیریت هزینه تمرکز بیشتری داشته باشید.",
        "اگر رزومه یا مهارت تخصصی را تقویت کنید، شانس موفقیت شما بالا می‌رود."
      ];
    }
    if(pct >= 50){
      return [
        "سازگاری شما متوسط است؛ بهتر است قبل از مهاجرت تجربه محیط‌های جدید را بیشتر کنید.",
        "زبان شما نیاز به تقویت دارد تا در کشور مقصد دچار محدودیت نشوید.",
        "پیشنهاد می‌شود ابتدا هدف مهاجرت (تحصیل/کار) را دقیق انتخاب کنید."
      ];
    }
    return [
      "زبان شما فعلاً ضعیف‌تر از حد استاندارد است و باید جدی روی آن کار کنید.",
      "سازگاری فرهنگی شما نیاز به تمرین دارد؛ تجربه تعامل با افراد چندفرهنگی کمک می‌کند.",
      "پیشنهاد می‌شود فعلاً روی ساختن مسیر مالی و شغلی پایدار تمرکز کنید."
    ];
  }

  // -----------------------------
  // امتیازدهی کشورها (منطقی‌تر)
  // -----------------------------
  function scoreCountry(country, pct){

    // نویز کم برای طبیعی شدن (نه شانسی)
    const noise = (Math.random() * 4) - 2; // -2 تا +2

    // وزن‌دهی: شخصیت/آمادگی (pct) مهم‌تر از محبوبیت
    let raw = (0.65 * pct) + (0.35 * country.sample) + noise;

    // محدودسازی
    raw = clamp(raw, 40, 98);

    return Math.round(raw);
  }

  // -----------------------------
  // فاصله‌دار کردن درصدها (نمایشی)
  // رتبه‌بندی تغییر نمی‌کند
  // -----------------------------
  function spreadScores(sorted){
    if(sorted.length === 0) return sorted;

    const minGap = 6;      // فاصله حداقل
    const maxTop = 96;     // سقف کشور اول
    const minBottom = 48;  // کف کشور آخر

    // کشور اول
    sorted[0].score = clamp(sorted[0].score, 70, maxTop);

    for(let i=1;i<sorted.length;i++){
      const prev = sorted[i-1].score;
      let target = prev - minGap;
      let real = sorted[i].score;

      // ترکیب: فاصله‌دار + کمی واقعی
      let mixed = Math.round((target * 0.7) + (real * 0.3));

      mixed = clamp(mixed, minBottom, prev - 3);

      sorted[i].score = mixed;
    }

    return sorted;
  }

  // -----------------------------
  // ساخت خروجی نتیجه
  // -----------------------------
  function renderResult(pct){

    const readiness = getReadinessText(pct);
    const feedbacks = getSmartFeedback(pct);

    // امتیازدهی به همه کشورها
    let scored = countryData.map(c=>{
      return {...c, score: scoreCountry(c, pct)};
    });

    // مرتب‌سازی
    scored.sort((a,b)=>b.score - a.score);

    // 6 پیشنهاد برتر (نه فقط 3 تا)
    let picks = scored.slice(0,6);

    // فاصله‌دار کردن امتیازها
    picks = spreadScores(picks);

    // خروجی HTML
    resultEl.innerHTML = `
      <div style="text-align:center; margin:20px 0;">
        <h2>نتیجه شما</h2>

        <p style="font-size:18px;">
          امتیاز کل: <strong>${pct}</strong> از 100
        </p>

        <div id="doughnut" style="width:150px; height:150px; margin:15px auto;"></div>

        <p style="max-width:700px; margin:10px auto; line-height:1.8;">
          وضعیت آمادگی مهاجرت: <strong>${readiness}</strong>
        </p>

        <div style="
          max-width:820px;
          margin:20px auto;
          text-align:right;
          background:#ffffff;
          border:1px solid rgba(6,30,80,0.06);
          border-radius:14px;
          padding:16px 18px;
          box-shadow:0 10px 25px rgba(6,40,80,0.06);
        ">
          <h3 style="margin-top:0; text-align:center;">تحلیل کوتاه</h3>
          <ul style="line-height:2; margin:0; padding-right:20px;">
            ${feedbacks.map(t=>`<li>${t}</li>`).join('')}
          </ul>
        </div>

        <h3 style="margin-top:30px;">۶ کشور پیشنهادی برای شما</h3>

        <div style="
          display:grid;
          grid-template-columns:repeat(3, minmax(0, 1fr));
          gap:16px;
          max-width:900px;
          margin:18px auto;
        ">

          ${picks.map(p => `
            <div style="
              text-align:center;
              padding:14px 12px;
              border:1px solid rgba(6,30,80,0.08);
              border-radius:14px;
              background:#fafcff;
              box-shadow:0 10px 22px rgba(6,40,80,0.06);
            ">
              <div style="font-size:52px; margin-bottom:6px;">${p.flag}</div>
              <div style="font-weight:900; font-size:18px;">${p.name}</div>
              <div style="font-size:13px; color:#4a6472; margin-top:6px; line-height:1.6;">
                ${p.reason}
              </div>
              <div style="
                margin-top:10px;
                font-size:13px;
                color:#073146;
                background:#e6f3ff;
                display:inline-block;
                padding:6px 10px;
                border-radius:10px;
                font-weight:800;
              ">
                سازگاری: ${p.score}%
              </div>
            </div>
          `).join('')}

        </div>
      </div>
    `;

    drawDoughnut(document.getElementById('doughnut'), pct);
    scrollToResult();
  }

  // -----------------------------
  // رسم نمودار دایره‌ای
  // -----------------------------
  function drawDoughnut(containerEl, percent){
    if(!containerEl) return;

    containerEl.innerHTML = '';

    const radius = 20, stroke = 6;
    const ns = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 50 50');
    svg.setAttribute('width','150');
    svg.setAttribute('height','150');

    const bg = document.createElementNS(ns,'circle');
    bg.setAttribute('cx',25);
    bg.setAttribute('cy',25);
    bg.setAttribute('r',radius);
    bg.setAttribute('fill','none');
    bg.setAttribute('stroke','#e6f3ff');
    bg.setAttribute('stroke-width',stroke);
    svg.appendChild(bg);

    const arc = document.createElementNS(ns,'circle');
    arc.setAttribute('cx',25);
    arc.setAttribute('cy',25);
    arc.setAttribute('r',radius);
    arc.setAttribute('fill','none');
    arc.setAttribute('stroke','#4c9aff');
    arc.setAttribute('stroke-width',stroke);
    arc.setAttribute('stroke-linecap','round');

    const totalLen = 2 * Math.PI * radius;
    const dash = (percent/100) * totalLen;

    arc.setAttribute('stroke-dasharray', `${dash} ${totalLen - dash}`);
    arc.setAttribute('transform','rotate(-90 25 25)');
    svg.appendChild(arc);

    const text = document.createElementNS(ns,'text');
    text.setAttribute('x',25);
    text.setAttribute('y',30);
    text.setAttribute('text-anchor','middle');
    text.setAttribute('font-size','6');
    text.setAttribute('fill','#063a73');
    text.textContent = percent + '%';
    svg.appendChild(text);

    containerEl.appendChild(svg);
  }

  // -----------------------------
  // کلیک مشاهده نتیجه
  // -----------------------------
  if(submitBtn){
    submitBtn.addEventListener('click', (e)=>{
      e.preventDefault();

      // چک پاسخ‌ها
      for(let i=0;i<questions.length;i++){
        if(!document.querySelector(`input[name="q${i}"]:checked`)){
          alert('لطفاً به همهٔ سوالات پاسخ دهید.');
          return;
        }
      }

      const pct = calculateTotalPct();
      renderResult(pct);
    });
  }

  // -----------------------------
  // بازنشانی
  // -----------------------------
  if(resetBtn){
    resetBtn.addEventListener('click', (e)=>{
      e.preventDefault();

      // پاک کردن انتخاب‌ها
      const checked = document.querySelectorAll('input[type="radio"]:checked');
      checked.forEach(r => r.checked = false);

      // پاک کردن نتیجه
      if(resultEl) resultEl.innerHTML = '';

      // اسکرول به بالا
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
  }

});