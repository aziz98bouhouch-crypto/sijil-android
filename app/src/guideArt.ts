/** رسوم الدليل التعبيرية — SVG flat vector بأسلوب تعليمي موحد */

const esc = (s: string) => s;

/* ---------- الشخصية المرافقة (المرشد) ---------- */
export function mascotSVG(pose: "wave" | "think" | "win" | "point" = "wave"): string {
  const arm =
    pose === "wave"
      ? `<path d="M148 96q14-18 26-30" stroke="#0e9488" stroke-width="7" fill="none" stroke-linecap="round"/>`
      : pose === "point"
        ? `<path d="M148 100l30-14" stroke="#0e9488" stroke-width="7" stroke-linecap="round"/>`
        : pose === "win"
          ? `<path d="M146 92l-8-14M146 92l16-10" stroke="#0e9488" stroke-width="7" stroke-linecap="round"/>`
          : `<path d="M148 104q10 6 18 4" stroke="#0e9488" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const face =
    pose === "think"
      ? `<circle cx="118" cy="66" r="3.4" fill="#1f2937"/><path d="M112 60q6-4 12 0" stroke="#1f2937" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<circle cx="114" cy="64" r="3.4" fill="#1f2937"/><circle cx="128" cy="64" r="3.4" fill="#1f2937"/><path d="M114 76q7 6 14 0" stroke="#1f2937" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 170" class="mascot" role="img" aria-label="المرشد">
  <ellipse cx="100" cy="160" rx="52" ry="8" fill="rgba(14,116,144,.15)"/>
  <path d="M62 158q38-16 76 0l-4 8q-34-14-68 0z" fill="#134e4a"/>
  <rect x="88" y="118" width="24" height="34" rx="8" fill="#0e9488"/>
  <rect x="70" y="86" width="60" height="44" rx="16" fill="#14b8a6"/>
  <path d="M84 100h32" stroke="#ccfbf1" stroke-width="5" stroke-linecap="round"/>
  <path d="M84 112h22" stroke="#ccfbf1" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="56" r="26" fill="#f5c99b"/>
  <path d="M76 50q4-20 24-20t24 20q-10-8-24-8t-24 8z" fill="#1f2937"/>
  <path d="M78 46q-4-14 4-22" stroke="#1f2937" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${face}
  <circle cx="104" cy="46" r="9" fill="none" stroke="#0e9488" stroke-width="4"/>
  <path d="M111 53l10 10" stroke="#0e9488" stroke-width="4" stroke-linecap="round"/>
  <path d="M132 40l16-16M132 40l4-14M132 40l14-6" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
  <path d="M60 92q-14 4-16 18" stroke="#f5c99b" stroke-width="9" fill="none" stroke-linecap="round"/>
  ${arm}
</svg>`;
}

/* ---------- بطل القسم: تاريخ / جغرافيا ---------- */
export function subjectHeroSVG(subject: "history" | "geography"): string {
  if (subject === "history")
    return `<svg viewBox="0 0 320 120" class="subhero" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="320" height="120" fill="url(#hg-h)"/>
  <defs><linearGradient id="hg-h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#7c2d12"/></linearGradient></defs>
  <circle cx="270" cy="30" r="46" fill="none" stroke="rgba(255,217,122,.25)" stroke-width="10"/>
  <path d="M270 8v44M270 52l30 18" stroke="#ffd97a" stroke-width="6" fill="none" stroke-linecap="round"/>
  <rect x="24" y="34" width="86" height="58" rx="8" fill="rgba(255,244,214,.12)" stroke="rgba(255,217,122,.6)" stroke-width="2"/>
  <path d="M38 52h58M38 66h58M38 80h36" stroke="rgba(255,244,214,.7)" stroke-width="4" stroke-linecap="round"/>
  <path d="M150 92c20-30 60-30 80 0" stroke="rgba(255,217,122,.5)" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
  <path d="M186 66l10 12 18-24" stroke="#ffd97a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  return `<svg viewBox="0 0 320 120" class="subhero" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="320" height="120" fill="url(#hg-g)"/>
  <defs><linearGradient id="hg-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#065f46"/><stop offset="1" stop-color="#0284c7"/></linearGradient></defs>
  <circle cx="60" cy="58" r="40" fill="#0284c7" opacity=".8"/>
  <path d="M60 22c10 10 16 22 16 36s-6 26-16 36-16-22-16-36 6-26 16-36z" fill="#a7f3d0" opacity=".8"/>
  <path d="M20 58h80M28 40c14 8 14 28 0 36M92 40c-14 8-14 28 0 36" stroke="#065f46" stroke-width="3" fill="none" opacity=".6"/>
  <g><rect x="180" y="70" width="14" height="34" rx="3" fill="#5eead4"/><rect x="202" y="52" width="14" height="52" rx="3" fill="#38bdf8"/><rect x="224" y="82" width="14" height="22" rx="3" fill="#fbbf24"/></g>
  <path d="M176 62l34-18" stroke="#fff" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/>
  <path d="M262 78c0-12 9-20 20-20s20 8 20 20-9 22-20 22-20-10-20-22z" fill="#ef4444"/><circle cx="282" cy="72" r="6" fill="#fff"/>
</svg>`;
}

/* ---------- أيقونات القواعد الذهبية (duotone) ---------- */
export function ruleIcon(i: number): string {
  const icons = [
    /* 0: تركيبة السياق — أحجية ملتحمة */
    `<svg viewBox="0 0 64 64"><rect x="6" y="20" width="24" height="24" rx="5" fill="#1e3a8a"/><rect x="34" y="20" width="24" height="24" rx="5" fill="#d97706"/><circle cx="18" cy="32" r="5" fill="#fff" opacity=".85"/><path d="M42 30l8-6v16l-8-6" fill="#fff" opacity=".85"/><rect x="14" y="46" width="36" height="10" rx="5" fill="#0e9488"/></svg>`,
    /* 1: سؤال التعريف — دماغ + وثيقة */
    `<svg viewBox="0 0 64 64"><path d="M32 12c-9 0-15 6-15 15 0 5 2 9 5 12v7h20v-7c3-3 5-7 5-12 0-9-6-15-15-15z" fill="#d97706"/><path d="M26 22q6-5 12 0M26 30q6 5 12 0" stroke="#1e3a8a" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="40" y="38" width="18" height="22" rx="3" fill="#1e3a8a"/><path d="M44 44h10M44 49h10M44 54h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    /* 2: الوصف الجغرافي — عدسة تكبير */
    `<svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="16" fill="#065f46"/><circle cx="26" cy="26" r="9" fill="#0284c7"/><path d="M37 37l16 16" stroke="#d97706" stroke-width="7" stroke-linecap="round"/><circle cx="22" cy="22" r="3" fill="#fff" opacity=".8"/><path d="M14 40q-4 8 4 12" stroke="#065f46" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
    /* 3: تنقيط المقال — دائرة منسمة */
    `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#1e3a8a"/><path d="M32 32L32 8A24 24 0 0 1 56 32Z" fill="#0284c7"/><path d="M32 32L56 32A24 24 0 0 1 32 56Z" fill="#d97706" opacity=".85"/><circle cx="32" cy="32" r="5" fill="#fff"/></svg>`,
    /* 4: الاستخراج من الوثيقة — ورقة + قمع */
    `<svg viewBox="0 0 64 64"><rect x="10" y="8" width="30" height="40" rx="4" fill="#f8fafc" stroke="#1e3a8a" stroke-width="3"/><path d="M16 18h18M16 26h18M16 34h12" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><path d="M40 34l12 12-6 2-4-4-4 6-2-4 6-4-6-4z" fill="#d97706"/></svg>`,
  ];
  return icons[i % icons.length];
}

/* ---------- إنفوجرافيك: المقارنة بميزان ---------- */
export function balanceSVG(): string {
  return `<svg viewBox="0 0 300 120" class="infographic">
  <path d="M150 18v78M96 108h108" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>
  <path d="M150 30L70 62h160z" fill="#d97706" opacity=".9"/>
  <path d="M70 62l-14 22a16 10 0 0 0 28 0z" fill="#1e3a8a"/>
  <path d="M230 62l-14 22a16 10 0 0 0 28 0z" fill="#1e3a8a"/>
  <text x="150" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">أوجه التشابه</text>
  <text x="46" y="100" text-anchor="middle" font-size="11" fill="#fff">اختلاف</text>
  <text x="254" y="100" text-anchor="middle" font-size="11" fill="#fff">اختلاف</text>
  <circle cx="150" cy="24" r="7" fill="#d97706"/>
</svg>`;
}

/* ---------- إنفوجرافيك: التصنيف بمجلدات ---------- */
export function foldersSVG(): string {
  const f = (x: number, c: string, label: string) =>
    `<g><rect x="${x}" y="46" width="52" height="40" rx="6" fill="${c}"/><path d="M${x} 46v-10a6 6 0 0 1 6-6h12l6 8h22a6 6 0 0 1 6 6v10" fill="${c}"/><rect x="${x + 8}" y="58" width="36" height="6" rx="3" fill="rgba(255,255,255,.5)"/><text x="${x + 26}" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${label}</text></g>`;
  return `<svg viewBox="0 0 300 110" class="infographic">
  ${f(16, "#1e3a8a", "سياسي")}${f(92, "#d97706", "اقتصادي")}${f(168, "#0e9488", "اجتماعي")}
  <path d="M150 18l-8 10h16z" fill="#065f46"/><text x="150" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">فرز المعطيات</text>
</svg>`;
}

/* ---------- إنفوجرافيك: سلسلة سببية (استخراج) ---------- */
export function chainSVG(): string {
  const node = (x: number, c: string, t1: string, t2: string) =>
    `<g><rect x="${x}" y="40" width="76" height="52" rx="10" fill="${c}"/><text x="${x + 38}" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${t1}</text><text x="${x + 38}" y="80" text-anchor="middle" font-size="10" fill="rgba(255,255,255,.85)">${t2}</text></g>`;
  return `<svg viewBox="0 0 320 120" class="infographic">
  ${node(8, "#d97706", "العامل", "السبب")}
  <path d="M88 66h16m-6-6 6 6-6 6" stroke="#1e3a8a" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${node(122, "#1e3a8a", "المظهر", "الحدث")}
  <path d="M202 66h16m-6-6 6 6-6 6" stroke="#0e9488" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${node(236, "#0e9488", "الأثر", "النتيجة")}
</svg>`;
}

/* ---------- إنفوجرافيك: عمارة المقال (3 طوابق + سلّم تنقيط) ---------- */
export function essayBuildingSVG(): string {
  return `<svg viewBox="0 0 340 190" class="infographic essay-bld">
  <rect x="200" y="14" width="120" height="164" rx="10" fill="rgba(30,58,138,.08)" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="6 5"/>
  <text x="260" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">سلّم التنقيط</text>
  <rect x="212" y="40" width="96" height="26" rx="6" fill="#1e3a8a"/><text x="260" y="57" text-anchor="middle" font-size="11" fill="#fff">المعرفة 8ن</text>
  <rect x="212" y="72" width="96" height="20" rx="6" fill="#d97706"/><text x="260" y="86" text-anchor="middle" font-size="10" fill="#fff">التصميم 1ن</text>
  <rect x="212" y="98" width="96" height="20" rx="6" fill="#0e9488"/><text x="260" y="112" text-anchor="middle" font-size="10" fill="#fff">لغة + شكل 1ن</text>
  <rect x="16" y="120" width="150" height="52" rx="8" fill="#065f46"/><text x="91" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">الخاتمة — خلاصة وأفق</text><text x="91" y="160" text-anchor="middle" font-size="10" fill="#a7f3d0">استخلاص + امتداد</text>
  <rect x="16" y="66" width="150" height="48" rx="8" fill="#1e3a8a"/><text x="91" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">العرض — محاور وفقرات</text><text x="91" y="106" text-anchor="middle" font-size="10" fill="#bfdbfe">روابط منطقية بين الفقرات</text>
  <rect x="16" y="14" width="150" height="44" rx="8" fill="#d97706"/><text x="91" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">المقدمة — تأطير + إشكال</text><text x="91" y="50" text-anchor="middle" font-size="10" fill="#fde68a">زمن + مكان + تساؤلات</text>
  <path d="M91 14V8M91 172v8" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><path d="M80 8h22M80 180h22" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
</svg>`;
}

/* ---------- خريطة الرموز: مساحي / خطي / نقطي ---------- */
export function mapSymbolsSVG(): string {
  return `<svg viewBox="0 0 320 130" class="infographic">
  <rect x="8" y="14" width="90" height="70" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/><path d="M20 60l18-22 16 12 14-18 12 10v34H20z" fill="#93c5fd"/><text x="53" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">مساحي: تلوين/تهشير</text>
  <g><path d="M150 40c14-16 40-16 54 0" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M204 40l-12-8v16z" fill="#d97706"/><circle cx="150" cy="40" r="6" fill="#1e3a8a"/><circle cx="204" cy="40" r="6" fill="#1e3a8a"/></g><text x="179" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">خطي: أسهم وحدود</text>
  <circle cx="276" cy="48" r="9" fill="#dc2626"/><path d="M276 57v14M270 66l12 0M266 74l20 0" stroke="#065f46" stroke-width="4" stroke-linecap="round"/><text x="276" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">نقطي: مدن/معارك</text>
</svg>`;
}

/* ---------- شريط أيقونات الوثائق (مضيء/باهت حسب المهارة) ---------- */
export function docIconStrip(active: string[]): string {
  const docs = [
    { id: "text", label: "نص", icon: `<rect x="8" y="6" width="48" height="52" rx="6" fill="currentColor"/><path d="M16 18h32M16 28h32M16 38h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    { id: "table", label: "جدول", icon: `<rect x="8" y="6" width="48" height="52" rx="6" fill="currentColor"/><path d="M8 22h48M8 38h48M24 6v52M40 6v52" stroke="#fff" stroke-width="3"/>` },
    { id: "chart", label: "مبيان", icon: `<rect x="8" y="6" width="48" height="52" rx="6" fill="currentColor"/><path d="M18 44v-14M30 44V24M42 44V32" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` },
    { id: "map", label: "خريطة", icon: `<rect x="8" y="6" width="48" height="52" rx="6" fill="currentColor"/><path d="M14 18l14-5 14 5 12-4v34l-12 5-14-5-14 5z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` },
    { id: "image", label: "صورة", icon: `<rect x="8" y="6" width="48" height="52" rx="6" fill="currentColor"/><rect x="15" y="14" width="34" height="30" rx="4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="26" cy="24" r="4" fill="#fff"/><path d="M17 40l10-10 8 8 7-7 10 10" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` },
  ];
  return `<div class="docstrip">${docs
    .map(
      (d) =>
        `<span class="docic ${active.includes(d.id) ? "on" : ""}" title="${d.label}"><svg viewBox="0 0 64 64" width="34" height="34">${d.icon}</svg><small>${d.label}</small></span>`,
    )
    .join("")}</div>`;
}

/* ---------- شجرة قرار المبيان ---------- */
export function chartDecisionHTML(): string {
  return `<div class="chartlab">
  <div class="clab-row">
    <div class="clab-q"><b>1) كم عنصراً تقارن؟</b>
      <div class="clab-opts" data-q="elem">
        <button class="clab-opt" data-v="one">عنصر واحد</button>
        <button class="clab-opt" data-v="many">عدة عناصر</button>
      </div></div>
    <div class="clab-q"><b>2) ما علاقة الزمن؟</b>
      <div class="clab-opts" data-q="time">
        <button class="clab-opt" data-v="series">سنوات متتالية</button>
        <button class="clab-opt" data-v="single">سنة واحدة</button>
        <button class="clab-opt" data-v="scattered">سنوات متباعدة</button>
      </div></div>
    <div class="clab-q"><b>3) كم مجالاً جغرافياً؟</b>
      <div class="clab-opts" data-q="place">
        <button class="clab-opt" data-v="one">مجال واحد</button>
        <button class="clab-opt" data-v="many">عدة مجالات</button>
      </div></div>
  </div>
  <div class="clab-out" id="clabOut"><p class="muted small">اختر إجابة كل سؤال ليظهر المبيان الأنسب.</p></div>
</div>`;
}

/* ---------- تشريح مبيان: نقاط تفاعلية ---------- */
export function annotatedChartSVG(): string {
  const dot = (x: number, y: number, n: number) =>
    `<g class="hotspot" data-tip="${["عنوان المبيان: الموضوع + المكان + الزمن","المفتاح: دلالة كل لون أو رمز","المقياس: الوحدات والدرجات على المحورين","المصدر: يُكتب خارج إطار الرسم"]}[n - 1]}"><circle cx="${x}" cy="${y}" r="13" fill="#d97706" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${n}</text></g>`;
  return `<svg viewBox="0 0 340 220" class="infographic annotated">
  <rect x="20" y="14" width="300" height="196" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="30" y="26" width="280" height="18" rx="5" fill="#1e3a8a"/>
  <text x="170" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">نموذج: تطور الظاهرة (العنصر × الزمن × المكان)</text>
  ${dot(150, 35, 1)}
  <rect x="252" y="52" width="46" height="34" rx="5" fill="#f8fafc" stroke="#cbd5e1"/><rect x="258" y="58" width="10" height="10" fill="#0e9488"/><text x="272" y="67" font-size="8" fill="#334155">سلسلة 1</text><rect x="258" y="72" width="10" height="10" fill="#0284c7"/><text x="272" y="81" font-size="8" fill="#334155">سلسلة 2</text>
  ${dot(280, 69, 2)}
  <line x1="46" y1="176" x2="46" y2="104" stroke="#64748b" stroke-width="2"/>
  <line x1="46" y1="176" x2="310" y2="176" stroke="#64748b" stroke-width="2"/>
  ${[46, 102, 158, 214, 270].map((x, i) => `<rect x="${x + 8}" y="${150 - i * 16}" width="16" height="${24 + i * 16}" rx="3" fill="#0e9488"/><rect x="${x + 26}" y="${142 - i * 14}" width="16" height="${32 + i * 14}" rx="3" fill="#0284c7" opacity=".85"/>`).join("")}
  <text x="178" y="196" text-anchor="middle" font-size="9" fill="#64748b">السنوات ←</text>
  <text x="34" y="140" font-size="8" fill="#64748b" transform="rotate(-90 34 140)">القيم ←</text>
  ${dot(46, 120, 3)}
  <text x="170" y="212" text-anchor="middle" font-size="9" fill="#64748b">المصدر: الرسم مؤلف للتوضيح</text>
</svg>`;
}
