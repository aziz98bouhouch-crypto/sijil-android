/** ألعاب البكالوريا — محرك موحّد فوق بنك الجولات المؤلَّف (900 جولة) */
import { bankStage, examStage, type BankOpts } from "./bankEngine";
import { icon } from "./icons";
import { gameDone, isUnlocked, levelOk, levelStars, mistakes, nextLevel, totalDone, totalOk } from "./gameProgress";

const esc = (s: string) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type GameKind =
  | "chrono" | "lie" | "chart" | "strategy" | "race"
  | "geoclue" | "links" | "essay" | "mapx";

interface GameDef {
  kind: GameKind;
  title: string;
  desc: string;
  ic: string;
}

const GAMES: GameDef[] = [
  { kind: "geoclue", title: "التخمين الجغرافي والتاريخي", desc: "خمّن المجال أو الحدث من وصف تدريجي — 100 جولة", ic: "target" },
  { kind: "essay", title: "هندسة المقال", desc: "تفكيك المواضيع وبناء المقدمات والتصاميم والخواتم — 100 جولة", ic: "pencil" },
  { kind: "lie", title: "محقق الوثائق", desc: "حلّل النصوص والدعامات: النوعية والسياق والفكرة الأساس — 100 جولة", ic: "doc" },
  { kind: "chrono", title: "خط الزمن", desc: "رتّب الأحداث واستمِّ التسميات التاريخية للمراحل — 100 جولة", ic: "clock" },
  { kind: "chart", title: "مختبر المبيانات", desc: "اختر التمثيل المبياني المناسب وضوابط الإنجاز — 100 جولة", ic: "chart" },
  { kind: "strategy", title: "صانع القرار", desc: "حاكِم القرارات التاريخية والسياسات التنموية — 100 جولة", ic: "swords" },
  { kind: "race", title: "سباق المبيانات", desc: "اقرأ المبيانات واحسب المؤشرات وصف الوصف والتفسير — 100 جولة", ic: "chart" },
  { kind: "mapx", title: "فك تشفير الخرائط", desc: "فك الرموز والتوطين وتفسير التنظيم المجالي — 100 جولة", ic: "compass" },
  { kind: "links", title: "الروابط الخفية", desc: "استنبط القاسم المشترك والعلاقات السببية — 100 جولة", ic: "layers" },
];

/* ------------------------------ الإطار ------------------------------ */

function bestScores(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem("marhadi-game-scores") ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

export function gamesIndexView(): string {
  const scores = bestScores();
  const done = totalDone(), ok = totalOk();
  const pct = Math.round((done / 900) * 100);
  return `<div class="page-head"><div><h1>الألعاب والتحديات</h1><p class="lead">تعلّم بمنهجية اللعب: 9 ألعاب × 100 جولة مؤلَّفة (10 مستويات لكل لعبة)</p></div></div>
  <div class="progress-card">
    <div class="progress-top"><b>تقدّمك في الألعاب</b><span>${done} / 900 جولة · ${ok} متقنة (${pct}%)</span></div>
    <div class="progress-bar"><i style="width:${pct}%"></i></div>
  </div>
  <div class="grid">
    ${GAMES.map((g) => {
      const best = scores[g.kind];
      const d = gameDone(g.kind), bad = mistakes(g.kind).length;
      const stars = Array.from({ length: 10 }, (_, i) => levelStars(g.kind, i + 1)).reduce((a, b) => a + b, 0);
      return `<a class="gcard" href="#/game/${g.kind}">
        <span class="gcard-ic">${icon(g.ic)}</span>
        <b>${g.title}</b><p>${g.desc}</p>
        <span class="gcard-meta">${d}/100 جولة${bad ? ` · <b class="bad">${bad} خطأ</b>` : ""}${best ? ` · أفضل: ${best}` : ""}</span>
        <span class="gcard-meta gold">${stars} ★ متقنة</span>
        <span class="gcard-go">خريطة المستويات ${icon("arrow")}</span>
      </a>`;
    }).join("")}
  </div>
  ${(() => {
    const bad = GAMES.map((g) => ({ g, n: mistakes(g.kind).length })).filter((x) => x.n > 0);
    return bad.length
      ? `<div class="mistakes-strip"><b>حقيبة الأخطاء:</b>${bad.map((x) => `<a class="chip bad-chip" href="#/game/${x.g.kind}/review">${x.g.title} (${x.n})</a>`).join("")}</div>`
      : "";
  })()}
  <div class="exam-banner">
    <div><b>محاكاة الامتحان الوطني</b><p>9 جولات — واحدة من كل لعبة — في 15 دقيقة لتقييم جاهزيتك الشاملة.</p></div>
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <a class="btn" href="#/exam">${icon("bolt")} ابدأ المحاكاة</a>
      <a class="btn ghost" href="#/guide" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.3)">${icon("book")} البطاقات المنهجية</a>
    </div>
  </div>
  <div class="note">كل لعبة = 10 مستويات × 10 جولات مؤلَّفة وفق الأطر المرجعية — يتفتح كل مستوى بعد إتقان 7 جولات في المستوى السابق، والأخطاء تُحفظ في حقيبة المراجعة.</div>`;
}

export function examView(): string {
  return `<div class="page-head"><div><h1>محاكاة الامتحان الوطني</h1><p class="lead">9 أسئلة — جولة عشوائية واحدة من كل لعبة — مؤقت 15 دقيقة</p></div></div>
  <section class="game-stage" id="examStage"><div class="game-loading">جارٍ تحضير الامتحان…</div></section>`;
}

export function bindExam(): void {
  const stage = document.getElementById("examStage");
  if (stage) void examStage(stage);
}

function gameArt(kind: string): string {
  const scenes: Record<string, string> = {
    chrono: `<circle cx="120" cy="70" r="34" fill="none" stroke="#ffd97a" stroke-width="5"/><path d="M120 52v18l13 8" stroke="#ffd97a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="120" cy="70" r="4" fill="#ffd97a"/><path d="M40 118h160" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-dasharray="8 7"/>`,
    lie: `<rect x="70" y="30" width="100" height="80" rx="8" fill="rgba(255,244,214,.14)" stroke="rgba(255,244,214,.5)" stroke-width="2"/><path d="M88 52h64M88 66h64M88 80h40" stroke="rgba(255,244,214,.6)" stroke-width="4" stroke-linecap="round"/><circle cx="140" cy="98" r="12" fill="#f0655a"/><path d="M136 98l3 3 5-6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    chart: `<path d="M40 110V60M80 110V40M120 110V75M160 110V55" stroke="#5eead4" stroke-width="9" stroke-linecap="round"/><path d="M40 118h130" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`,
    strategy: `<path d="M60 60l14 14 26-30" stroke="#6ee7a0" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M140 60l-14 14-26-30" stroke="#f87171" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="100" r="16" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.4)" stroke-width="2"/>`,
    race: `<polyline points="40,105 70,95 95,98 120,80 145,60 170,45" fill="none" stroke="#5eead4" stroke-width="5" stroke-linecap="round"/><circle cx="170" cy="45" r="8" fill="#ffd97a"/><path d="M40 118h135" stroke="rgba(255,255,255,.3)" stroke-width="3"/>`,
    geoclue: `<circle cx="100" cy="70" r="42" fill="none" stroke="#5eead4" stroke-width="4"/><circle cx="100" cy="70" r="26" fill="none" stroke="rgba(94,234,212,.4)" stroke-width="3"/><circle cx="100" cy="70" r="10" fill="#ffd97a"/><path d="M100 16v12M100 112v12M46 70h12M142 70h12" stroke="#5eead4" stroke-width="4" stroke-linecap="round"/>`,
    links: `<g fill="none" stroke="#ffd97a" stroke-width="3"><rect x="52" y="45" width="34" height="26" rx="6"/><rect x="82" y="75" width="34" height="26" rx="6"/><rect x="120" y="45" width="34" height="26" rx="6"/><rect x="140" y="105" width="30" height="22" rx="6"/></g><path d="M86 58h14M116 58c10 0 10 17 22 17M99 88l12 12M134 71v18" stroke="rgba(255,255,255,.5)" stroke-width="2.5" stroke-dasharray="5 4"/>`,
    essay: `<rect x="55" y="35" width="90" height="95" rx="8" fill="rgba(255,244,214,.1)" stroke="rgba(255,244,214,.45)" stroke-width="2"/><path d="M70 55h60M70 70h60M70 85h42M70 100h52M70 112h30" stroke="rgba(255,244,214,.55)" stroke-width="3.5" stroke-linecap="round"/><path d="M120 105l10 10 18-22" stroke="#6ee7a0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    mapx: `<path d="M45 55l22-12 28 8 25-15 20 18-8 30-25 12-28-6-22 14z" fill="rgba(94,234,212,.15)" stroke="#5eead4" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="70" r="9" fill="#ffd97a"/><circle cx="130" cy="62" r="9" fill="#f87171"/><path d="M80 70l50-8" stroke="rgba(255,255,255,.6)" stroke-width="2.5" stroke-dasharray="5 4"/>`,
  };
  /* صور فوتوغرافية حرة محلية للألعاب المتوفرة — SVG احتياطي للبقية */
  const PHOTOS = new Set(["chrono", "lie", "mapx"]);
  if (PHOTOS.has(kind))
    return `<img class="game-art" src="games/${kind}.jpg" alt="" loading="lazy" onerror="this.outerHTML='';this.parentElement?.classList.add('no-art')"/>`;
  return `<svg class="game-art" viewBox="0 0 200 140" aria-hidden="true"><defs><linearGradient id="ga-${kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(14,116,144,.55)"/><stop offset="1" stop-color="rgba(8,74,110,.35)"/></linearGradient></defs><rect width="200" height="140" rx="18" fill="url(#ga-${kind})"/>${scenes[kind] ?? scenes.chart}</svg>`;
}

const LVL_NAMES = ["التأسيس", "المفاهيم الأولى", "الربط الأول", "التعمق", "التركيب", "التحليل", "المقارنة", "الإنتاج", "التركيب العالي", "تحدي الباكالوريا"];
const TIPS: Record<string, string> = {
  geoclue: "استخرج من الوصف: الإطار الزمني، المجال المكاني، والظاهرة المحورية قبل التخمين.",
  essay: "قاعدة المقال: مقدمة (تأطير + إشكال) ← عرض (محاور مرتبة) ← خاتمة (خلاصة + أفق).",
  lie: "افحص الوثيقة: النوعية ← التاريخ والأطراف ← الفكرة الأساس ← هل فيها خطأ مقصود؟",
  chrono: "ثبّت كل حدث بتاريخ أو مرحلة قبل ترتيبه؛ الدخيل عادة خارج الحقبة الزمنية.",
  chart: "القاعدة: سلسلة زمنية ← منحنى، مقارنة قيم ← أعمدة، بنية 100% ← دائري.",
  strategy: "قيّم القرار بالنتائج لا بالنية: vs البعيد المدى، ومكاسب Elite مقابل كلفة الشعب.",
  race: "اقرأ المبيان: حدد الوحدة والمقياس أولاً، ثم استخرج القيمة القصوى والدنيا.",
  mapx: "افصل الرمز عن دلالته: الشكل (سهم/تظليل/نقطة) يحدد نوع المعلومة لا محتواها.",
  links: "ابحث عن القاسم المشترك: أجيال، أحداث، فضاءات، أو نتائج — لا عن التشابه السطحي.",
};

/** خريطة المستويات — المستويات تُفتح بعد 7/10 جولات متقنة في السابق */
function levelMapView(g: GameDef): string {
  const kind = g.kind;
  const nl = nextLevel(kind);
  const bad = mistakes(kind).length;
  const done = gameDone(kind);
  const levels = Array.from({ length: 10 }, (_, i) => i + 1)
    .map((l) => {
      const un = isUnlocked(kind, l);
      const st = levelStars(kind, l);
      const cls = !un ? "lvl locked" : st >= 7 ? "lvl done" : st > 0 ? "lvl prog" : "lvl";
      const badge = un ? (st > 0 ? `${st}/10 ★` : "جديد") : "🔒";
      return un
        ? `<a class="lvl ${cls}" href="#/game/${kind}/${l}"><b>${l}</b><span>${LVL_NAMES[l - 1]}</span><i>${badge}</i></a>`
        : `<div class="lvl locked"><b>${l}</b><span>${LVL_NAMES[l - 1]}</span><i>🔒</i></div>`;
    })
    .join("");
  return `<a class="back" href="#/games">${icon("arrow")} الألعاب</a>
  <div class="page-head"><div><h1>${g.title}</h1><p class="lead">${g.desc}</p></div>${gameArt(kind)}</div>
  <div class="progress-card">
    <div class="progress-top"><b>تقدّمك في هذه اللعبة</b><span>${done}/100 جولة${bad ? ` · ${bad} في حقيبة الأخطاء` : ""}</span></div>
    <div class="progress-bar"><i style="width:${done}%"></i></div>
  </div>
  <div class="lvl-actions">
    ${nl <= 10 ? `<a class="btn" href="#/game/${kind}/${nl}">${icon("bolt")} استأنف — المستوى ${nl}</a>` : `<span class="btn ghost" style="pointer-events:none">أتممت كل المستويات</span>`}
    <a class="btn ghost" href="#/game/${kind}/random">${icon("refresh")} تحدٍّ عشوائي (10 جولات)</a>
    ${kind !== "essay" ? `<a class="btn ghost" href="#/game/${kind}/speed">${icon("bolt")} تحدٍّ سريع (45ث/جولة)</a>` : ""}
    <a class="btn ghost" href="#/game/${kind}/review">${icon("doc")} حقيبة الأخطاء${bad ? ` (${bad})` : ""}</a>
    ${kind === "mapx" ? `<a class="btn ghost" href="#/maps">${icon("target")} تمارين التوطين على الخريطة</a>` : ""}
  </div>
  <div class="lvl-grid">${levels}</div>
  <div class="note tip-card"><b>بطاقة المنهجية:</b> ${TIPS[kind] ?? ""}</div>`;
}

export function gameView(kind: string, sub = ""): string {
  const g = GAMES.find((x) => x.kind === kind);
  if (!g) return `<div class="note">لعبة غير موجودة. <a href="#/games">الألعاب</a></div>`;
  if (!sub) return levelMapView(g);
  const title = sub === "random" ? "تحدٍّ عشوائي" : sub === "speed" ? "التحدي السريع" : sub === "review" ? "حقيبة الأخطاء" : `المستوى ${sub}`;
  return `<a class="back" href="#/game/${kind}">${icon("arrow")} ${g.title}</a>
  <div class="page-head"><div><h1>${g.title}</h1><p class="lead">${title} — ${g.desc}</p></div>${gameArt(kind)}</div>
  <section class="game-stage" id="gameStage"><div class="game-loading">جارٍ تحميل جولات اللعبة…</div></section>`;
}

/* ------------------------------ الموزع ------------------------------ */

export function bindGames(kind: string, sub = ""): void {
  const stage = document.getElementById("gameStage");
  if (!stage) return;
  const opts: BankOpts = /^\d+$/.test(sub)
    ? { level: Number(sub) }
    : sub === "random"
      ? { random: true }
      : sub === "speed"
        ? { random: true, speed: true }
        : sub === "review"
          ? { review: true }
          : {};
  void bankStage(stage, kind, opts);
}
