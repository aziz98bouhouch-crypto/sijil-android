/* لعبة «صانع القرار» — محاكاة استراتيجية: 10 مستويات × 3 قرارات،
   4 مؤشرات حيوية (سيادة/اقتصاد/مجتمع/مجال). مؤشر ≤ 0 = انهيار. */
import { LEVELS, Choice } from "./strategyLevels";
import { icon } from "./icons";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const INDICATORS = [
  { k: "سياسة", icon: "🏛️", label: "السيادة والاستقرار السياسي" },
  { k: "اقتصاد", icon: "📈", label: "التوازن الاقتصادي" },
  { k: "مجتمع", icon: "👥", label: "التماسك الاجتماعي والديمغرافي" },
  { k: "مجال", icon: "🗺️", label: "التحكم المجالي والبيئي" },
];

const DELTA_TXT = ["سياسة", "اقتصاد", "مجتمع", "مجال"];
const CH_NAMES = ["القرار الاستراتيجي المتكامل", "قرار أحادي الجانب", "قرار متردد كلاسيكي", "قرار كارثي"];

function saveScore(score: number) {
  try {
    const m = JSON.parse(localStorage.getItem("marhadi-game-scores") ?? "{}") as Record<string, number>;
    m.strategy = Math.max(m.strategy ?? 0, score);
    localStorage.setItem("marhadi-game-scores", JSON.stringify(m));
  } catch {
    /* ignore */
  }
}

function meters(vals: number[]): string {
  return `<div class="smeter-grid">${vals
    .map((v, i) => {
      const ind = INDICATORS[i];
      const pct = Math.max(0, Math.min(100, v));
      const cls = v <= 0 ? "dead" : v >= 70 ? "hi" : v >= 40 ? "mid" : "low";
      const sign = v >= 0 ? "+" : "";
      return `<div class="sind">
        <div class="sind-head"><span>${ind.icon} ${esc(ind.label)}</span><b>${sign}${v}</b></div>
        <div class="sind-bar"><i class="${cls}" style="width:${pct}%"></i></div>
      </div>`;
    })
    .join("")}</div>`;
}

function deltaChips(d: [number, number, number, number]): string {
  return `<div class="sdelta">${d
    .map((v, i) => {
      const sign = v >= 0 ? "+" : "";
      return `<span class="sd ${v >= 0 ? "up" : "down"}">${esc(DELTA_TXT[i])}: ${sign}${v}</span>`;
    })
    .join("")}</div>`;
}

export function bindStrategyGame(stage: HTMLElement): void {
  let li = 0, ri = 0, vals = [70, 70, 70, 70], score = 0, collapsed = false;

  const render = () => {
    if (collapsed) {
      stage.innerHTML = `<div class="gscore"></div><div class="gbody">
        <div class="gresult lose"><b>انهيار استراتيجي</b>
        <p>سقط أحد المؤشرات الحيوية إلى الصفر — 'صانع القرار' انتهى. القرار الأخير كان نقطة التحول، لكن القرار الصحيح يبدأ دائماً بالاستراتيجية المتكاملة لا بالحلول الجزئية.</p>
        <div class="row"><button class="btn" id="restart">العب مجدداً</button><a class="btn ghost" href="#/games">كل الألعاب</a></div></div></div>`;
      stage.querySelector("#restart")?.addEventListener("click", () => bindStrategyGame(stage));
      return;
    }
    if (li >= LEVELS.length) {
      const total = vals.reduce((a, b) => a + Math.max(0, b), 0);
      score = Math.max(score, total);
      saveScore(score);
      stage.innerHTML = `<div class="gscore"></div><div class="gbody">
        <div class="gresult win"><b>نجتَ كـ'صانع قرار'</b>
        <p>أنهيت 10 مستويات و30 قراراً مصيرياً. مجموع مؤشراتك النهائية: <b>${total}/400</b>. سُجّلت أفضل نتيجة: <b>${score}</b> نقطة.</p>
        <p class="note">الاستراتيجية المتكاملة (A) كانت دائماً الطريق الوحيد للاستقرار — كل قرار أحادي أو متردد أو كارثي كان يُسقط أحد المؤشرات. هذا هو درس التاريخ: 'القرارات الكبرى لا تُتخذ بالصدفة'.</p>
        <div class="row"><button class="btn" id="restart">العب مجدداً</button><a class="btn ghost" href="#/games">كل الألعاب</a></div></div></div>`;
      stage.querySelector("#restart")?.addEventListener("click", () => bindStrategyGame(stage));
      return;
    }
    const L = LEVELS[li];
    const R = L.rounds[ri];
    const head = `<div class="ginfo"><b>المستوى ${L.n}/10 · الجولة ${ri + 1}/3 — ${esc(L.era)}</b><span>${esc(L.title)}</span></div>`;
    stage.innerHTML = `<div class="gscore"><span>النقاط: ${score} · المؤشرات: ${vals.map((v) => Math.max(0, v)).join("/")}</span></div>
    <div class="gbody">
      ${head}
      <div class="sintro"><b>${esc(R.title)}</b><p>${esc(R.sit)}</p><small>${esc(R.lessons)}</small></div>
      ${meters(vals)}
      <div class="gq">اتخذ قرارك — أي خيار ستختار؟</div>
      <div class="schoices">
        ${R.ch.map((c, i) => `<button class="sch" data-i="${i}"><b class="sch-n">${"أبجد"[i]}</b><span>${esc(c.t)}</span></button>`).join("")}
      </div>
    </div>`;

    stage.querySelectorAll<HTMLButtonElement>(".sch").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.i);
        const c: Choice = R.ch[i];
        const oldVals = [...vals];
        vals = vals.map((v, j) => v + c.d[j]);
        score += Math.max(0, vals.reduce((a, b) => a + b, 0) - Math.max(0, oldVals.reduce((a, b) => a + b, 0)));
        const dead = vals.some((v) => v <= 0);
        stage.querySelectorAll<HTMLButtonElement>(".sch").forEach((x, j) => {
          if (j === i) x.classList.add(i === 0 ? "is-right" : i === 3 ? "is-wrong" : "is-part");
          x.disabled = true;
        });
        const note = document.createElement("div");
        note.className = "gfeedback scol-fb";
        note.innerHTML = `<b>${esc(CH_NAMES[i])}${dead ? " — انهيار!" : ""}</b>
          ${deltaChips(c.d)}
          <p>${esc(c.o)}</p>
          <p class="scol-exam"><b>للموضوع الوطني:</b> اربط هذا القرار بأحد محاور الدروس المرتبطة (${esc(R.lessons)}) — المصطلحات والأرقام والمؤشرات تُدرج في المقال الجغرافي أو التاريخي.</p>
          <button class="btn" id="next" style="margin-top:8px">${dead ? "عرض التقرير" : ri + 1 >= 3 ? "المستوى التالي" : "القرار التالي"}</button>`;
        stage.querySelector(".gbody")!.appendChild(note);
        stage.querySelectorAll(".sind").forEach((_, j) => {
          const v = vals[j];
          const pct = Math.max(0, Math.min(100, v));
          const bar = stage.querySelectorAll<HTMLElement>(".sind .sind-bar i")[j];
          if (bar) {
            bar.style.width = pct + "%";
            bar.className = v <= 0 ? "dead" : v >= 70 ? "hi" : v >= 40 ? "mid" : "low";
          }
        });
        stage.querySelector("#next")?.addEventListener("click", () => {
          if (dead) {
            collapsed = true;
            render();
            return;
          }
          if (ri + 1 >= 3) {
            li++;
            ri = 0;
          } else ri++;
          render();
        });
        if (dead) collapsed = true;
      });
    });
  };

  render();
}
