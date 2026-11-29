/** عرض صفحات الدليل المنهجي: فهرس، صفحة مجال، واختبار تطبيقي لكل مادة */

import {
  TOPICS,
  SUBJECTS,
  TESTS,
  RUBRIC_3_7,
  GOLDEN_RULES,
  CHART_TYPES,
  CONCEPTS,
  type AnswerSource,
  type DocApplication,
  type GuideScorePart,
  type EssayStage,
  type ModelEssay,
  type GuideSkill,
  type GuideTopic,
} from "./guide";
import { icon } from "./icons";
import { visualHTML, chartThumb, type ChartThumbKind, type VisualKind } from "./visuals";
import { mascotSVG, subjectHeroSVG, ruleIcon, balanceSVG, foldersSVG, chainSVG, essayBuildingSVG, mapSymbolsSVG, docIconStrip, chartDecisionHTML, annotatedChartSVG } from "./guideArt";
import {
  CHART_DIMENSIONS,
  COLUMN_RULES,
  CHART_APPLICATIONS,
  CHART_CHECKLIST,
} from "./chartGuide";

const esc = (s: string) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const subjectName = (subject: string) => (subject === "history" ? "التاريخ" : "الجغرافيا");
const subjectClass = (subject: string) => (subject === "history" ? "hist" : "geo");

/** تسمية مرجعية الإجابة */
const srcLabel: Record<AnswerSource, string> = {
  docs: "من الوثائق حصراً",
  acquired: "من المكتسبات",
  both: "الوثائق + المكتسبات",
};

function skillsHTML(skills: GuideSkill[]): string {
  return `<div class="tablewrap"><table class="mtable skills">
    <thead><tr><th>المهارة / السؤال المنهجي</th><th>الوثائق التي تهمها</th><th>مرجعية الإجابة والضوابط</th></tr></thead>
    <tbody>${skills
      .map(
        (s) => `<tr><th>${esc(s.skill)}</th><td>${esc(s.docs)}</td><td><span class="src src-${s.source}">${esc(
          srcLabel[s.source],
        )}</span>${esc(s.rule)}</td></tr>`,
      )
      .join("")}</tbody></table></div>`;
}

function applicationHTML(app: DocApplication): string {
  return `<p class="muted small">${esc(app.title)}</p>
  <div class="docapp">${app.documents
    .map((d) => `<article class="doc"><b>${esc(d.label)}</b><p>${esc(d.text)}</p></article>`)
    .join("")}</div>
  <h3 class="minihead">الأسئلة وعناصر الإجابة المصححة</h3>
  <div class="qa">${app.questions
    .map(
      (q) => `<details class="qaitem"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`,
    )
    .join("")}</div>`;
}

function scoringHTML(parts: GuideScorePart[]): string {
  return `<div class="scoregrid">${parts
    .map(
      (p) => `<div class="scorecard"><div class="scorehead"><b>${esc(p.part)}</b><span>${esc(
        p.points,
      )}</span></div><ul class="bullets">${p.criteria.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>`,
    )
    .join("")}</div>`;
}

function structureHTML(rows: EssayStage[]): string {
  return `<div class="tablewrap"><table class="mtable"><thead><tr><th>المرحلة</th><th>في التاريخ</th><th>في الجغرافيا</th></tr></thead>
  <tbody>${rows
    .map(
      (r) => `<tr><th>${esc(r.stage)}</th><td>${esc(r.history)}</td><td>${esc(r.geography)}</td></tr>`,
    )
    .join("")}</tbody></table></div>`;
}

function modelHTML(m: ModelEssay): string {
  return `<p class="ex-prompt">${esc(m.prompt)}</p>
  <details class="solution"><summary>اعرض النموذج المصحح كاملاً</summary>
  <div class="row"><button class="btn ghost colorize" type="button">${icon("palette")} وضع التلوين البيداغوجي</button>
  <span class="muted small">أزرق: مفاهيم · أخضر: روابط · أصفر: شواهد وأرقام</span></div>
  <div class="modelessay">${m.sections
    .map((s) => `<p><b>${esc(s.label)}:</b> ${esc(s.text)}</p>`)
    .join("")}</div></details>`;
}

const chartThumbFor = (type: string): ChartThumbKind =>
  type.includes("نصف")
    ? "half"
    : type.includes("دائري")
      ? "pie"
      : type.includes("مزدوج")
        ? "grouped"
        : type.includes("منحنى")
          ? "curve"
          : "bar";

function chartTypesHTML(): string {
  return `<div class="tablewrap"><table class="mtable charttypes"><thead><tr><th>نوع المبيان</th><th>متى يُستعمل؟</th><th>الضوابط</th></tr></thead>
  <tbody>${CHART_TYPES.map(
    (c) => `<tr><th><span class="cthumb">${chartThumb(chartThumbFor(c.type))}</span>${esc(c.type)}</th><td>${esc(c.when)}</td><td>${esc(c.rules)}</td></tr>`,
  ).join("")}</tbody></table></div>`;
}

function conceptsHTML(subject: GuideTopic["subject"]): string {
  const rows = CONCEPTS.filter((c) => c.subject === subject);
  return `<div class="tablewrap"><table class="mtable"><thead><tr><th>المفهوم / المصطلح</th><th>التعريف الدقيق وفق الإطار المرجعي</th></tr></thead>
  <tbody>${rows.map((c) => `<tr><th>${esc(c.term)}</th><td>${esc(c.def)}</td></tr>`).join("")}</tbody></table></div>`;
}

function card(t: GuideTopic): string {
  return `<a class="gcard" href="#/guide/${t.id}">
    <span class="gicon">${icon(t.icon)}</span>
    <b>${esc(t.title)}</b>
    <small>${esc(t.tagline)}</small>
    <span class="gmore">افتح الصفحة ←</span>
  </a>`;
}

export function guideIndexView(): string {
  return `<div class="guide-hero">
    ${mascotSVG("wave")}
    <div class="guide-hero-txt">
      <h1 class="page">دليلك المنهجي للباكالوريا</h1>
      <p class="lead">كل ما تحتاجه للتفوق في piled'الوثائق والمقال والمبيانات — بطريقة مرئية تفاعلية.</p>
      <div class="guide-search"><span class="gsearch-ic">${icon("search")}</span>
        <input id="guideSearch" type="search" placeholder="ابحث: السياق، التعريف، الأعمدة، المقالة…" autocomplete="off">
      </div>
      <div class="guide-chips">${["السياق", "التعريف", "المقارنة", "الأعمدة", "المقالة", "التوطين"].map((c) => `<button class="gchip" data-q="${c}">${c}</button>`).join("")}</div>
    </div>
  </div>
  <nav class="guidenav">
    <button class="gnav-link" data-target="gsec-rules">القواعد الذهبية</button>
    <button class="gnav-link" data-target="gsec-history">التاريخ</button>
    <button class="gnav-link" data-target="gsec-geography">الجغرافيا</button>
    <button class="gnav-link" data-target="gsec-tools">الأدوات التفاعلية</button>
    <button class="gnav-link" data-target="gsec-rubric">شبكة التنقيط</button>
  </nav>
  <section class="panel goldpanel" id="gsec-rules">
    <h2>${icon("alert")} القواعد الذهبية —Earn نقاط بلا عناء</h2>
    <div class="goldscroll">${GOLDEN_RULES.map(
      (r, i) => `<div class="goldcard"><span class="goldic">${ruleIcon(i)}</span><b>${esc(r.title)}</b><p>${esc(r.text)}</p></div>`,
    ).join("")}</div>
  </section>
  ${SUBJECTS.map((s) => {
    const topics = TOPICS.filter((t) => t.subject === s.id);
    return `<div class="subj-band ${s.id}" id="gsec-${s.id}">${subjectHeroSVG(s.id === "history" ? "history" : "geography")}<h2 class="sec">${esc(s.name)}</h2></div>
      <div class="guide-grid">${topics.map(card).join("")}</div>
      ${s.id === "geography" ? `<div class="guide-grid maps-teaser"><a class="gcard mapcard" href="#/maps"><span class="gicon">${icon("target")}</span><b>تمارين التوطين التفاعلي</b><small>خمس خرائط: اضغط على المجال الصحيح ويصحح لك الخطأ فوراً.</small><span class="gmore">افتح الخرائط ←</span></a></div>` : ""}
      <div class="row"><a class="btn" href="#/guide/test/${s.id}">${icon("check")} اختبار تطبيقي في ${esc(s.name)}</a></div>`;
  }).join("")}
  <section class="panel toolslib" id="gsec-tools">
    <h2>${icon("target")} مكتبة الأدوات التفاعلية</h2>
    <p class="muted small">إنفوجرافيك وشجرا قرار ونماذج ملوّنة — افتح ما تحتاجه فقط.</p>
    <details class="toolitem">
      <summary><b>${icon("chart")} مختبر المبيانات — شجرة القرار</b><span class="toolhint">3 أسئلة ← نوع المبيان</span></summary>
      ${chartDecisionHTML()}
      <p class="muted small">ثلاثة أسئلة تحدد الشكل الصحيح: عنصر واحد أم عدة؟ سنة أم سلسلة؟ مجال واحد أم متعدد؟</p>
    </details>
    <details class="toolitem">
      <summary><b>${icon("pencil")} عمارة المقال — 3 طوابق و10 نقط</b><span class="toolhint">المقدمة 1 ← العرض 7 ← الخاتمة 1</span></summary>
      ${essayBuildingSVG()}
      <p class="muted small">التفاصيل في <a href="#/guide/hist-essay">هندسة المقال تاريخياً</a> و<a href="#/guide/geo-essay">جغرافياً</a>.</p>
    </details>
    <details class="toolitem">
      <summary><b>${icon("doc")} خريطة المهارات والوثائق</b><span class="toolhint">مهارة ↔ نوع الوثيقة</span></summary>
      ${docIconStrip(["text", "table", "chart", "map", "image"])}
      <div class="row" style="margin-top:10px"><a class="btn ghost" href="#/guide/hist-doc">مهارات التاريخ</a><a class="btn ghost" href="#/guide/geo-doc">مهارات الجغرافيا</a></div>
    </details>
    <details class="toolitem bad">
      <summary><b>${icon("alert")} أخطاء شائعة يجب تجنبها</b><span class="toolhint">5 أخطاء قاتلة</span></summary>
      ${mascotSVG("point").replace('class="mascot"', 'class="mascot mini"')}
      <ul class="bullets bad"><li>إغفال عنصر من عناصر السياق في جملة واحدة مفيدة.</li><li>الإجابة عن سؤال التعريف من الذاكرة بدل المكتسبات والوثيقة.</li><li>إقحام معلومات خارج الوثيقة في أسئلة الاستخراج.</li><li>الوصف الجغرافي في نقاط مبعثرة بدل فقرة متدرجة بالأرقام.</li><li>إهمال التصميم اللغوي والشكلي في المقال.</li></ul>
    </details>
  </section>
  <section class="panel" id="gsec-rubric">
    <h2>${icon("chart")} شبكة تنقيط الاشتغال على الوثائق 3 + 7</h2>
    <div class="tablewrap"><table class="mtable"><thead><tr><th>المحور</th><th>النقط</th><th>في التاريخ</th><th>في الجغرافيا</th></tr></thead>
    <tbody>${RUBRIC_3_7.map(
      (r) =>
        `<tr><th>${esc(r.axis)}</th><td class="c"><b>${r.points}</b></td><td>${esc(r.history)}</td><td>${esc(r.geography)}</td></tr>`,
    ).join("")}</tbody></table></div>
    <p class="muted small">الشبكة خاصة بأسئلة الوثائق؛ للمقال شبكة 8 + 2 نقطة (تصميم 1، لغة 0.5، شكل 0.5). <a href="#/guide/hist-essay">اطّلع على شبكة المقال</a>.</p>
  </section>`;
}

function exercisesHTML(t: GuideTopic): string {
  return t.exercises
    .map(
      (ex) => `<div class="qbox" data-answer="${ex.answer}" data-explain="${esc(ex.explain)}">
        <p class="qstem">${esc(ex.q)}</p>
        <div class="qopts">${ex.options
          .map((o, i) => `<button class="qopt" data-i="${i}">${esc(o)}</button>`)
          .join("")}</div>
        <p class="qfb" hidden></p>
      </div>`,
    )
    .join("");
}

function chartDimensionsHTML(): string {
  return `<div class="dim-grid">${CHART_DIMENSIONS.map(
    (d, i) => `<div class="dim-card"><span class="dim-n">${i + 1}</span><b>${esc(
      d.key,
    )}</b><p>${esc(d.question)}</p><small>${esc(d.detail)}</small></div>`,
  ).join("")}</div>`;
}

const colThumbFor = (kind: string, shape: string): ChartThumbKind => {
  const s = kind + " " + shape;
  if (s.includes("اتجاهين")) return "diverging";
  if (s.includes("متصلة") || s.includes("مدرج")) return "hist";
  if (s.includes("متراكبة")) return "stacked";
  if (s.includes("مركبة") || s.includes("متجمعة")) return "grouped";
  return "sep";
};

function columnRulesHTML(): string {
  return `<div class="tablewrap"><table class="mtable colrules"><thead><tr><th>تركيبة الجدول (عنصر / مكان / زمن)</th><th>نوع المبيان الأنسب</th><th>التمثيل الهندسي</th></tr></thead>
  <tbody>${COLUMN_RULES.map(
    (r) => `<tr><th>${esc(r.case)}</th><td><span class="cthumb">${chartThumb(colThumbFor(r.kind, r.shape))}</span><span class="src src-both">${esc(r.kind)}</span></td><td>${esc(r.shape)}</td></tr>`,
  ).join("")}</tbody></table></div>`;
}

function chartApplicationsHTML(): string {
  return `<div class="chartapps">${CHART_APPLICATIONS.map(
    (a, i) => `<details class="chartapp"${i === 0 ? " open" : ""}>
      <summary><span class="src src-acquired">${esc(a.type)}</span><b>${esc(a.title)}</b></summary>
      <div class="tablewrap"><table class="mtable chart-table"><thead><tr>${a.headers
        .map((h) => `<th>${esc(h)}</th>`)
        .join("")}</tr></thead><tbody>${a.rows
        .map(
          (row) =>
            `<tr>${row.map((c, j) => (j === 0 ? `<th>${esc(c)}</th>` : `<td class="c">${esc(c)}</td>`)).join("")}</tr>`,
        )
        .join("")}</tbody></table></div>
      <p class="chart-reason"><b>التعليل المنهجي:</b> ${esc(a.reason)}</p>
      <p class="chart-desc"><b>الوصف الجغرافي (عام ← جزئي في فقرة):</b> ${esc(a.description)}</p>
    </details>`,
  ).join("")}</div>`;
}

function chartChecklistHTML(): string {
  return `<div class="tablewrap"><table class="mtable"><thead><tr><th>العنصر</th><th>المواصفات المطلوبة</th></tr></thead>
  <tbody>${CHART_CHECKLIST.map(
    (c) => `<tr><th>${esc(c.item)}</th><td>${esc(c.spec)}</td></tr>`,
  ).join("")}</tbody></table></div>`;
}

export function guideTopicView(id: string): string {
  const topic = TOPICS.find((t) => t.id === id);
  if (!topic) {
    return `<div class="note">هذا المجال غير موجود. <a href="#/guide">رجوع إلى الدليل</a></div>`;
  }
  const siblings = TOPICS.filter((t) => t.subject === topic.subject);
  const idx = siblings.findIndex((t) => t.id === topic.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;

  const visual: VisualKind | null =
    topic.visual ??
    (topic.id.endsWith("-doc") ? "doc" : topic.id.endsWith("-essay") ? "essay" : null);
  const isCharts = topic.id === "geo-bar" || topic.id === "geo-pie" || topic.id === "geo-curve";

  return `<a class="back" href="#/guide">${icon("arrow")} الدليل المنهجي</a>
  <div class="ghead">
    <span class="tag ${subjectClass(topic.subject)}">${subjectName(topic.subject)}</span>
    <h1 class="page">${esc(topic.title)}</h1>
  </div>
  <section class="panel">
    <h2>${icon(topic.icon)} خطوات الاشتغال</h2>
    <div class="steps">${topic.steps
      .map((s) => `<div class="step"><b>${esc(s.title)}</b><p>${esc(s.text)}</p></div>`)
      .join("")}</div>
  </section>
  ${visual ? `<section class="panel"><h2>${icon("chart")} صورة توضيحية</h2>${visualHTML(visual)}</section>` : ""}
  ${isCharts ? `<section class="panel"><h2>${icon("chart")} اختر المبيان المناسب — شجرة القرار</h2>${chartDecisionHTML()}<p class="muted small">ثم راجع <a href="#/guide/geo-bar">جدول اختيار شكل الأعمدة</a>.</p></section>
  <section class="panel"><h2>${icon("target")} تشريح المبيان — اضغط على الأرقام</h2>${annotatedChartSVG()}<p class="hotspot-tip muted small" id="hotspotTip">اضغط على النقاط البرتقالية لقراءة وظيفة كل عنصر.</p></section>` : ""}
  ${topic.id === "hist-doc" || topic.id === "geo-doc"
    ? `<section class="panel"><h2>${icon("doc")} خريطة المهارات — وثيقة ↔ مهارة</h2>
        ${docIconStrip(["text", "table", "chart", "map", "image"])}
        <div class="info-grid">
          <div class="info-item"><span class="inf-art">${balanceSVG()}</span><b>المقارنة</b><small>أوجه التشابه في الوسط — الاختلافات على الجانبين.</small></div>
          <div class="info-item"><span class="inf-art">${foldersSVG()}</span><b>التصنيف</b><small>فرز المعطيات في مجلدات: سياسي / اقتصادي / اجتماعي.</small></div>
          <div class="info-item"><span class="inf-art">${chainSVG()}</span><b>الاستخراج</b><small>عامل ← مظهر ← أثر: ثلاث حلقات سببية.</small></div>
        </div>
      </section>` : ""}
  ${topic.id === "hist-essay" || topic.id === "geo-essay"
    ? `<section class="panel"><h2>${icon("pencil")} عمارة المقال</h2>${essayBuildingSVG()}<p class="muted small">افتح أي نموذج أدناه وفعّل «وضع التلوين» لرؤية ترميز المفاهيم والروابط والشواهد.</p></section>` : ""}
  ${topic.id === "geo-map"
    ? `<section class="panel"><h2>${icon("target")} تشريح الخريطة — ثلاثة أنواع رموز</h2>${mapSymbolsSVG()}</section>` : ""}
  ${isCharts ? `<section class="panel"><h2>${icon("chart")} اختر المبيان المناسب</h2>${chartTypesHTML()}</section>` : ""}
  ${topic.id === "geo-bar"
    ? `<section class="panel"><h2>${icon("target")} القاعدة الذهبية: ثلاثة أبعاد قبل الرسم</h2>
        ${chartDimensionsHTML()}
      </section>
      <section class="panel"><h2>${icon("chart")} جدول اختيار شكل الأعمدة</h2>${columnRulesHTML()}</section>
      <section class="panel"><h2>${icon("bookOpen")} تطبيقات نموذجية مرسومة ومصححة</h2>${chartApplicationsHTML()}</section>
      <section class="panel"><h2>${icon("check")} شبكة القبول والتنقيط</h2>${chartChecklistHTML()}</section>`
    : ""}
  ${topic.skills
    ? `<section class="panel"><h2>${icon("doc")} جدول المهارات ومرجعية الإجابة</h2>
    ${skillsHTML(topic.skills)}</section>`
    : ""}
  ${topic.application
    ? `<section class="panel"><h2>${icon("check")} تطبيق مصحح على الوثائق</h2>${applicationHTML(topic.application)}</section>`
    : ""}
  ${topic.scoring
    ? `<section class="panel"><h2>${icon("target")} شبكة تنقيط الموضوع المقالي (10 نقط)</h2>${scoringHTML(
        topic.scoring,
      )}</section>`
    : ""}
  ${topic.structure
    ? `<section class="panel"><h2>${icon("pencil")} خطوات التحرير: التاريخ والجغرافيا</h2>${structureHTML(
        topic.structure,
      )}</section>`
    : ""}
  ${topic.model
    ? `<section class="panel example"><h2>${icon("spark")} ${esc(topic.model.title)}</h2>${modelHTML(
        topic.model,
      )}</section>`
    : ""}
  <section class="panel example">
    <h2>${icon("spark")} ${esc(topic.example.title)}</h2>
    <p class="ex-prompt">${esc(topic.example.prompt)}</p>
    <details class="solution">
      <summary>اعرض الحل النموذجي</summary>
      <p>${esc(topic.example.solution)}</p>
    </details>
    ${topic.id === "geo-map" ? `<div class="row"><a class="btn" href="#/maps">${icon("target")} ابدأ تمارين التوطين التفاعلي</a></div>` : ""}
  </section>
  <section class="panel">
    <h2>${icon("pencil")} تمرين تطبيقي</h2>
    ${exercisesHTML(topic)}
  </section>
  <section class="panel">
    <h2>${icon("alert")} أخطاء شائعة</h2>
    <ul class="bullets bad">${topic.pitfalls.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </section>
  ${topic.id === "hist-doc" || topic.id === "geo-doc"
    ? `<section class="panel"><h2>${icon("doc")} مسرد المفاهيم لسؤال التعريف</h2>
    ${conceptsHTML(topic.subject)}</section>`
    : ""}
  <div class="row gnav">
    ${prev ? `<a class="btn ghost" href="#/guide/${prev.id}">${icon("arrow")} ${esc(prev.title)}</a>` : ""}
    ${next ? `<a class="btn ghost" href="#/guide/${next.id}">${esc(next.title)} ${icon("arrow")}</a>` : ""}
  </div>`;
}

export function guideTestView(subject: string): string {
  const key = subject === "geography" ? "geography" : "history";
  const test = TESTS[key];
  return `<a class="back" href="#/guide">${icon("arrow")} الدليل المنهجي</a>
  <span class="tag ${subjectClass(key)}">${subjectName(key)}</span>
  <h1 class="page">${esc(test.title)}</h1>
  <div id="test">
    ${test.questions
      .map(
        (q, i) => `<div class="tq" data-answer="${q.answer}" data-explain="${esc(q.explain)}">
          <p class="qstem"><b>${i + 1}.</b> ${esc(q.q)}</p>
          <div class="qopts">${q.options
            .map((o, j) => `<button class="qopt topt" data-q="${i}" data-i="${j}">${esc(o)}</button>`)
            .join("")}</div>
          <p class="texp" hidden></p>
        </div>`,
      )
      .join("")}
  </div>
  <div class="row"><button class="btn" id="checktest">${icon("check")} صحح الاختبار</button>
    <a class="btn ghost" href="#/guide/test/${key === "history" ? "geography" : "history"}">اختبار المادة الأخرى</a></div>
  <div id="testresult" class="testresult" hidden></div>`;
}

export function bindGuide(): void {
  /* شريط التنقل: تمرير ناعم دون تغيير هاش الراوتر */
  document.querySelectorAll<HTMLElement>(".gnav-link").forEach((b) =>
    b.addEventListener("click", () => {
      const t = document.getElementById(b.dataset.target ?? "");
      t?.scrollIntoView({ behavior: "smooth", block: "start" });
    }),
  );

  /* بحث الفهرس + الشرائح */
  const search = document.getElementById("guideSearch") as HTMLInputElement | null;
  const filter = (q: string) => {
    document.querySelectorAll<HTMLElement>(".guide-grid .gcard").forEach((c) => {
      c.style.display = !q || c.textContent!.includes(q) ? "" : "none";
    });
  };
  search?.addEventListener("input", () => filter(search.value.trim()));
  document.querySelectorAll<HTMLElement>(".gchip").forEach((b) =>
    b.addEventListener("click", () => {
      if (search) search.value = b.dataset.q ?? "";
      filter(search?.value ?? "");
      search?.focus();
    }),
  );

  /* شجرة قرار المبيان */
  const lab = document.querySelector(".chartlab");
  if (lab) {
    const picks: Record<string, string> = {};
    const out = lab.querySelector<HTMLElement>("#clabOut");
    const decide = () => {
      const { elem, time, place } = picks;
      if (!elem || !time || !place || !out) return;
      const share = elem === "one" && time !== "scattered" && place === "many";
      const kind: ChartThumbKind =
        time === "series"
          ? elem === "many" || place === "many"
            ? "grouped"
            : "curve"
          : share
            ? "pie"
            : time === "scattered"
              ? "curve"
              : elem === "many" && place === "many"
                ? "grouped"
                : elem === "many" || place === "many"
                  ? "grouped"
                  : "sep";
      const name =
        kind === "pie" ? "قطاعي" : kind === "curve" ? "منحنى" : kind === "grouped" ? "أعمدة مركبة" : "أعمدة منفصلة";
      out.innerHTML = `<div class="clab-result"><span class="cthumb">${chartThumb(kind)}</span><div><b>المبيان الأنسب: ${name}</b><p class="muted small">${elem === "one" && time !== "scattered" && place === "many" ? "حصة عنصر واحد عبر مجالات متعددة = توزيع → قطاعات." : time === "series" ? "تطور عبر الزمن = منحنى أو أعمدة متسلسلة." : "قارن التوزيع قبل اختيار الشكل."}</p></div></div>`;
    };
    lab.querySelectorAll<HTMLElement>(".clab-opt").forEach((b) =>
      b.addEventListener("click", () => {
        const q = b.closest<HTMLElement>(".clab-opts")!.dataset.q!;
        picks[q] = b.dataset.v ?? "";
        lab.querySelectorAll(`.clab-opts[data-q="${q}"] .clab-opt`).forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        decide();
      }),
    );
  }

  /* تلوين المقال البيداغوجي */
  document.querySelectorAll<HTMLElement>(".modelessay").forEach((me) => {
    const btn = me.closest(".solution")?.querySelector<HTMLElement>(".colorize");
    let colored = false;
    btn?.addEventListener("click", () => {
      if (!colored) {
        const html = me.innerHTML;
        const conns = /(علاوة على ذلك|في المقابل|من ناحية أخرى|نتيجة لذلك|وبالتالي|غير أن|ومع ذلك|إضافة إلى|فضلا عن|أخيرا|أخيراً|إذن|لذلك|بالتالي|كذلك|كما|بينما|إذ|لأن|بسبب|مما|وهو ما|وهي ما)/g;
        const nums = /(\d+[٠-٩]?[\d٠-٩]*\s?(%|٪|نقطة|سنة|قرن|عقد|مليون|مليار)?)/g;
        let body = html
          .replace(conns, '<span class="hl-link">$1</span>')
          .replace(nums, '<span class="hl-ev">$1</span>');
        /* تلوين المفاهيم والمصطلحات المرجعية بالأزرق */
        const terms = [...new Set(CONCEPTS.map((c) => c.term).filter((t) => t.length > 3))]
          .sort((a, b) => b.length - a.length);
        for (const t of terms.slice(0, 120)) {
          const re = new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
          body = body.replace(re, `<span class="hl-concept">${t}</span>`);
        }
        me.innerHTML = body;
        colored = true;
      }
      me.classList.toggle("colored");
      btn.textContent = me.classList.contains("colored") ? "إخفاء التلوين" : "وضع التلوين البيداغوجي";
    });
  });

  document.querySelectorAll<HTMLElement>(".qbox").forEach((box) => {
    const opts = [...box.querySelectorAll<HTMLButtonElement>(".qopt")];
    opts.forEach((btn) =>
      btn.addEventListener("click", () => {
        if (box.classList.contains("done")) return;
        box.classList.add("done");
        const correct = Number(box.dataset.answer);
        const chosen = Number(btn.dataset.i);
        opts.forEach((b, i) => {
          b.disabled = true;
          if (i === correct) b.classList.add("good");
        });
        if (chosen !== correct) btn.classList.add("bad");
        const fb = box.querySelector<HTMLElement>(".qfb");
        if (fb) {
          fb.hidden = false;
          fb.textContent = (chosen === correct ? "إجابة صحيحة. " : "إجابة غير صحيحة. ") + (box.dataset.explain ?? "");
        }
      }),
    );
  });

  /* نقاط التشريح التفاعلية */
  const tip = document.getElementById("hotspotTip");
  document.querySelectorAll<SVGElement>(".hotspot").forEach((h) =>
    h.addEventListener("click", () => {
      if (tip) tip.textContent = h.dataset.tip ?? "";
      document.querySelectorAll(".hotspot").forEach((x) => x.classList.remove("on"));
      h.classList.add("on");
    }),
  );

  const test = document.getElementById("test");
  if (!test) return;
  const picked = new Map<number, number>();
  test.querySelectorAll<HTMLButtonElement>(".topt").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (test.classList.contains("checked")) return;
      const q = Number(btn.dataset.q);
      picked.set(q, Number(btn.dataset.i));
      test.querySelectorAll(`.topt[data-q="${q}"]`).forEach((b) => b.classList.remove("picked"));
      btn.classList.add("picked");
    });
  });

  document.getElementById("checktest")?.addEventListener("click", () => {
    if (test.classList.contains("checked")) return;
    test.classList.add("checked");
    let score = 0;
    const qs = [...test.querySelectorAll<HTMLElement>(".tq")];
    qs.forEach((el, idx) => {
      const ans = Number(el.dataset.answer);
      const pick = picked.get(idx);
      if (pick === ans) score++;
      el.querySelectorAll<HTMLButtonElement>(".topt").forEach((b, i) => {
        b.disabled = true;
        if (i === ans) b.classList.add("good");
        if (pick === i && pick !== ans) b.classList.add("bad");
      });
      const exp = el.querySelector<HTMLElement>(".texp");
      if (exp) {
        exp.hidden = false;
        exp.textContent = (pick === ans ? "✔ " : "✘ ") + (el.dataset.explain ?? "");
      }
    });
    const res = document.getElementById("testresult");
    if (res) {
      const pct = Math.round((score / qs.length) * 100);
      res.hidden = false;
      res.className = "testresult " + (pct >= 80 ? "ok" : pct >= 50 ? "mid" : "low");
      res.textContent = `النتيجة: ${score} من ${qs.length} (${pct}%). ${
        pct >= 80 ? "ممتاز، واصل." : pct >= 50 ? "مقبول، راجع الأسئلة الخاطئة." : "أعد قراءة صفحات الدليل ثم أعد الاختبار."
      }`;
    }
  });
}
