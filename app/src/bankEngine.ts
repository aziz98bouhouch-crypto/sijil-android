import { CHART_TYPES } from "./guide";

/* محرك بنك الجولات — 9 ألعاب × 100 جولة مؤلَّفة (10 مستويات × 10 جولات)
   كل جولة تُكيَّف آلياً إلى: سؤال اختيار من 4 أو جولة «إجابة نموذجية» ذاتية التقييم */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Entry = [number, string, string, string];
type Bank = Record<string, Entry[]>;

let bankPromise: Promise<Bank> | null = null;
function loadBank(): Promise<Bank> {
  bankPromise ??= fetch("games/bank.json").then((r) => {
    if (!r.ok) throw new Error("bank missing");
    return r.json() as Promise<Bank>;
  });
  return bankPromise;
}

interface Round {
  lines: string[];
  axis: string;
  q: string;
  options?: string[];
  correct?: number;
  ans: string;
  /* جولة سحب وإفلات: عناصر تُرتَّب يدوياً — sol = تسلسل الفهارس الصحيح */
  sort?: { items: { id: number; t: string }[]; sol: number[] };
}

interface Key {
  sub: string;
  q: string;
  key: string;
}

const AR = ["أ", "ب", "ج", "د", "هـ"];
const sample = <T,>(a: T[], n: number, exclude: (x: T) => boolean = () => false): T[] => {
  const pool = a.filter((x) => !exclude(x));
  const out: T[] = [];
  const used = new Set<number>();
  while (out.length < n && used.size < pool.length) {
    const i = Math.floor(Math.random() * pool.length);
    if (used.has(i)) continue;
    used.add(i);
    out.push(pool[i]);
  }
  return out;
};
const shuf = <T,>(a: T[]): T[] => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const clip = (s: string, n = 110) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s);
const paras = (s: string) =>
  s
    .split("\n")
    .filter(Boolean)
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

/* ---------- استخراج المفتاح according لنمط كل لعبة ---------- */

function keySpecific(kind: string, _chal: string, ans: string): Key | null {
  const t = ans;
  const grab = (re: RegExp) => {
    const m = t.match(re);
    return m ? m[1].trim() : null;
  };
  switch (kind) {
    case "geoclue": {
      const k = t.split(":")[0].split("•")[0].split(".")[0].trim();
      return k.length >= 3 && k.length <= 90 ? { sub: "name", q: "مَن أنا؟ — اختر الإجابة الصحيحة", key: k } : null;
    }
    case "links": {
      let m = grab(/الرابط (?:الخفي|السببي|المنهجي):\s*([^.•\n]+)/);
      if (m) return { sub: "link", q: "ما الرابط المنهجي (القاسم/العلاقة)؟", key: clip(m, 100) };
      m = grab(/الدخيل:\s*([^.•\n]+)/);
      if (m) return { sub: "dakheel", q: "ما العنصر الدخيل الذي لا ينتمي إلى المجموعة؟", key: clip(m, 60) };
      return null;
    }
    case "mapx": {
      const m = grab(/دلالة الرمز:\s*([^•\n]+)/) ?? grab(/الدلالة:\s*([^•\n]+)/);
      return m ? { sub: "meaning", q: "ما دلالة هذا الرمز أو المعطى في الخريطة؟", key: clip(m, 90) } : null;
    }
    case "lie": {
      const ty = grab(/نوعية (?:الوثيقة|الدعامة):\s*([^•\n]+)/);
      if (ty) return { sub: "type", q: "ما نوعية الوثيقة أو الدعامة المقدمة؟", key: clip(ty, 80) };
      const idea = t.match(/(الفكرة الأساس|النقد التاريخي|التحليل الجغرافي|التعريف):\s*([^•\n]+)/);
      if (idea) return { sub: "idea", q: `ما ${idea[1]}؟`, key: clip(idea[2].trim(), 110) };
      return null;
    }
    case "chrono": {
      const ph = grab(/تسمية المرحلة:\s*([^.•\n]+)/);
      if (ph) return { sub: "phase", q: "ما التسمية التاريخية الصحيحة لهذه المرحلة؟", key: ph.trim() };
      const dk = grab(/الدخيل:\s*([^.•\n]+)/);
      if (dk) return { sub: "dakheel", q: "ما العنصر الدخيل؟", key: clip(dk, 60) };
      return null;
    }
    case "chart": {
      const m = grab(/(?:المبيان|التمثيل) الأنسب:\s*([^•.\n]+)/) ?? grab(/النوع:\s*(مبيان[^•.\n]+)/);
      if (!m) return null;
      const name = m.replace(/[()]/g, "").replace(/الأنسب/g, "").trim();
      const types = CHART_TYPES.map((c) => c.type);
      const best = types
        .map((t2, i) => ({ i, t: t2, ok: name.includes(t2) || t2.includes(name) }))
        .filter((x) => x.ok)
        .sort((a, b) => b.t.length - a.t.length)[0];
      return best ? { sub: "charttype", q: "", key: String(best.i) } : null;
    }
    default:
      return null;
  }
}

/** مستخرج احتياطي عام — يحوّل الجولات الإنتاجية إلى اختيار من 4:
 *  1) «المطلوب: …» → سؤال «ما المطلوب إنجازه؟»
 *  2) أول مقطع «تسمية: قيمة» → سؤال عن التحليل/التصحيح المناظر */
function keyOf(kind: string, chal: string, ans: string): Key | null {
  const specific = keySpecific(kind, chal, ans);
  if (specific) return specific;
  const t = ans;
  const mTask = t.match(/المطلوب:\s*([^.•\n]+)/);
  if (mTask) {
    const key = clip(mTask[1].trim(), 95);
    if (key.length >= 8) return { sub: "task", q: "ما المطلوب إنجازه في هذه الجولة؟", key };
  }
  const mLead = t.match(/(?:^|\n|•)\s*([^\n:•]{2,28}):\s*([\s\S]*?)(?=•|$)/);
  if (mLead) {
    const label = mLead[1].trim();
    const val = mLead[2].replace(/\s+/g, " ").trim();
    if (val.length >= 8 && !/^(الإجابة|الجواب|ملاحظة)/.test(label)) {
      return { sub: "lead:" + label.slice(0, 24), q: `ما ${label} الصحيح لهذه الحالة؟`, key: clip(`${label}: ${val}`, 110) };
    }
  }
  return null;
}

/* ---------- جولات خاصة ---------- */

function chronoOrderRound(e: Entry): Round | null {
  const [, axis, chal, ans] = e;
  if (!/[أبجد]\)/.test(chal) || !/الترتيب:/.test(ans)) return null;
  // عناصر التحدي بمواضع «أ)» «ب)»...
  const marks = [...chal.matchAll(/[أبجد]\)/g)];
  if (marks.length < 3) return null;
  const items = marks.map((m, i) => ({
    l: m[0][0],
    t: chal.slice(m.index! + 2, i + 1 < marks.length ? marks[i + 1].index! : chal.length).trim(),
  }));
  const ord = ans.match(/الترتيب:\s*([^.•\n]+)/);
  if (!ord) return null;
  const letters = ord[1]
    .split("←")
    .map((s) => s.trim().match(/^[أبجد]/)?.[0])
    .filter((x): x is string => !!x);
  const byLetter = new Map(items.map((it) => [it.l, it.t]));
  if (letters.length !== items.length || letters.some((l) => !byLetter.has(l))) return null;
  /* وضع السحب والإفلات: نفس العناصر بترتيب عشوائي + الحل كفهارس */
  const sol = letters.map((l) => items.findIndex((it) => it.l === l));
  const disp = shuf(items.map((it, i) => ({ id: i, t: it.t })));
  const drag: Round = {
    lines: [axis, chal],
    axis,
    ans,
    q: "رتّب الأحداث زمنياً بالسحب والإفلات (من الأقدم إلى الأحدث)",
    sort: { items: disp, sol },
  };
  const mk = (ls: string[]) => ls.map((l, i) => `${i + 1}) ${byLetter.get(l)}`).join("\n");
  const correctTxt = mk(letters);
  const wrongs = new Set<string>();
  let guard = 0;
  const allLetters = items.map((it) => it.l);
  while (wrongs.size < Math.min(3, items.length - 1) && guard++ < 80) {
    const t = mk(shuf(allLetters));
    if (t !== correctTxt) wrongs.add(t);
  }
  const all = shuf([correctTxt, ...wrongs]);
  /* جولات الترتيب تعمل بالسحب والإفلات؛ MCQ يبقى احتياطاً إن تعذّر */
  if (drag.sort) return drag;
  return {
    lines: [axis, chal],
    axis,
    ans,
    q: "ما الترتيب الزمني الصحيح (من الأقدم إلى الأحدث)؟",
    options: all,
    correct: all.indexOf(correctTxt),
  };
}

function strategyRound(e: Entry): Round | null {
  const [, axis, chal, ans] = e;
  if (!/[أبج]\)/.test(chal)) return null;
  const marks = [...chal.matchAll(/[أبج]\)/g)];
  const items = marks.map((m, i) =>
    chal.slice(m.index! + 2, i + 1 < marks.length ? marks[i + 1].index! : chal.length).trim()
  );
  const dm = ans.match(/القرار المتخذ:\s*\(([أبج])\)/);
  if (items.length < 2 || !dm) return null;
  const correctTxt = items[AR.indexOf(dm[1])];
  if (!correctTxt) return null;
  const distract = sample(items.filter((x) => x !== correctTxt), Math.min(3, items.length - 1));
  const all = shuf([correctTxt, ...distract]);
  return {
    lines: [axis, chal],
    axis,
    ans,
    q: "ما القرار الأنسب الذي كان يجب اتخاذه؟",
    options: all,
    correct: all.indexOf(correctTxt),
  };
}

/* ---------- التكييف الرئيسي ---------- */

const nkey = (s: string) => s.replace(/[ً-ْ]/g, "").replace(/\s+/g, " ").trim().slice(0, 14);

function mcqRound(lines: string[], axis: string, ans: string, k: Key, pool: string[]): Round {
  /* استبعاد المشتتات المطابقة أو شبه المطابقة للمفتاح الصحيح */
  const kp = nkey(k.key);
  const pool2 = pool.filter((p) => nkey(p) !== kp);
  const distract = sample(pool2, 3, (x) => x === k.key);
  const all = shuf([k.key, ...distract]);
  if (all.length < 2) return { lines, axis, q: "", ans };
  return { lines, axis, ans, q: k.q, options: all, correct: all.indexOf(k.key) };
}

function adapt(kind: string, e: Entry, pools: Record<string, string[]>): Round {
  const [, axis, chal, ans] = e;
  const lines = [axis, ...chal.split("\n").filter(Boolean)];

  if (kind === "chrono") {
    const ord = chronoOrderRound(e);
    if (ord) return ord;
  }
  if (kind === "strategy") {
    const st = strategyRound(e);
    if (st) return st;
  }
  const k = keyOf(kind, chal, ans);
  if (k) {
    if (k.sub === "charttype") {
      const types = CHART_TYPES.map((c) => c.type);
      const ci = Number(k.key);
      const opts = shuf(types);
      return {
        lines, axis, ans,
        q: "ما المبيان الأنسب لتمثيل هذه المعطيات؟",
        options: opts,
        correct: opts.indexOf(types[ci]),
      };
    }
    return mcqRound(lines, axis, ans, k, pools[`${kind}|${k.sub}`] ?? []);
  }
  return { lines, axis, q: "", ans };
}

/* ---------- مجمعات المفاتيح ---------- */

function buildPools(bank: Bank): Record<string, string[]> {
  const pools: Record<string, string[]> = {};
  for (const [kind, entries] of Object.entries(bank)) {
    for (const e of entries) {
      const k = keyOf(kind, e[2], e[3]);
      if (!k || k.sub === "charttype") continue;
      const p = (pools[`${kind}|${k.sub}`] ??= []);
      if (!p.includes(k.key)) p.push(k.key);
    }
  }
  return pools;
}

/* ---------- العرض ---------- */

function shell(inner: string, score: string): string {
  return `<div class="gscore">${score}</div><div class="gbody">${inner}</div>`;
}

function saveScore(kind: string, score: number) {
  try {
    const m = JSON.parse(localStorage.getItem("marhadi-game-scores") ?? "{}") as Record<string, number>;
    m[kind] = Math.max(m[kind] ?? 0, score);
    localStorage.setItem("marhadi-game-scores", JSON.stringify(m));
  } catch {
    /* ignore */
  }
}

function bankResult(score: number, kind: string): string {
  const ok = score >= 700;
  return `<div class="gresult ${ok ? "win" : "lose"}">
    <b>${ok ? "أحسنت!" : "حاول مجدداً"}</b>
    <p>حصّلت ${score} نقطة في 100 جولة عبر 10 مستويات.</p>
    <div class="row"><a class="btn" href="#/games/${kind}">العب مجدداً</a><a class="btn ghost" href="#/games">كل الألعاب</a></div>
  </div>`;
}

export async function bankStage(stage: HTMLElement, kind: string): Promise<void> {
  const bank = await loadBank();
  const entries = (bank[kind] ?? []).slice().sort((a, b) => a[0] - b[0]);
  if (!entries.length) {
    stage.innerHTML = `<div class="note">لا توجد جولات لهذه اللعبة بعد.</div>`;
    return;
  }
  const pools = buildPools(bank);
  const rounds: Round[] = entries.map((e) => adapt(kind, e, pools));
  let idx = 0,
    score = 0;

  const render = () => {
    if (idx >= rounds.length) {
      saveScore(kind, score);
      stage.innerHTML = shell(bankResult(score, kind), "");
      return;
    }
    const r = rounds[idx];
    const lvl = Math.floor(idx / 10) + 1;
    const inLvl = (idx % 10) + 1;
    const head = `<div class="ginfo"><b>المستوى ${lvl} · الجولة ${inLvl}/10</b><span>${esc(r.axis)}</span></div>`;
    const body = paras(r.lines.join("\n"));
    const scoreLine = `<div class="gscore-line">النقاط: ${score}</div>`;

    if (r.sort) {
      /* جولة سحب وإفلات: عناصر غير مرتبة — المستخدم يرتبها ثم يتحقق */
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">${esc(r.q)}</div>
         <ol class="sortlist" id="sortList">${r.sort.items
           .map((it) => `<li class="sortitem" draggable="true" data-id="${it.id}"><span class="sortgrip">⠿</span>${esc(it.t)}</li>`)
           .join("")}</ol>
         <div class="row" style="justify-content:center;gap:8px">
           <button class="btn" id="checkSort">تحقق من الترتيب</button>
           <button class="btn ghost" id="shuffleSort">خلط مجدداً</button>
         </div>
         ${scoreLine}`,
        `<span>اسحب العناصر وأفلتها لإعادة ترتيبها</span>`
      );
      const list = stage.querySelector<HTMLOListElement>("#sortList")!;
      let dragId: number | null = null;
      list.querySelectorAll<HTMLLIElement>(".sortitem").forEach((li) => {
        li.addEventListener("dragstart", () => {
          dragId = Number(li.dataset.id);
          li.classList.add("dragging");
        });
        li.addEventListener("dragend", () => {
          li.classList.remove("dragging");
          dragId = null;
        });
        li.addEventListener("dragover", (e) => {
          e.preventDefault();
          const over = (e.target as HTMLElement).closest(".sortitem") as HTMLLIElement | null;
          if (!over || over === li || dragId === null) return;
          const rect = over.getBoundingClientRect();
          const before = e.clientY < rect.top + rect.height / 2;
          over.parentElement!.insertBefore(li, before ? over : over.nextSibling);
        });
      });
      stage.querySelector("#shuffleSort")?.addEventListener("click", () => {
        const items = [...list.children] as HTMLLIElement[];
        for (const it of shuf(items)) list.appendChild(it);
        stage.querySelectorAll(".sortitem").forEach((x) => x.classList.remove("is-right", "is-wrong"));
      });
      stage.querySelector("#checkSort")?.addEventListener("click", () => {
        const order = [...list.children].map((el) => Number((el as HTMLElement).dataset.id));
        const ok = order.length === r.sort!.sol.length && order.every((v, i) => v === r.sort!.sol[i]);
        if (ok) score += 10;
        list.querySelectorAll<HTMLLIElement>(".sortitem").forEach((li) => {
          const pos = order.indexOf(Number(li.dataset.id));
          li.classList.add(pos === r.sort!.sol.indexOf(Number(li.dataset.id)) ? "is-right" : "is-wrong");
          li.draggable = false;
        });
        stage.querySelector("#checkSort")!.setAttribute("disabled", "");
        stage.querySelector("#shuffleSort")!.setAttribute("disabled", "");
        stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>${ok ? "أصبت! ترتيب مثالي." : "الترتيب غير دقيق — راجع الإجابة النموذجية."}</b><br>${paras(r.ans)}`;
        stage.querySelector(".gbody")!.appendChild(note);
        const nx = document.createElement("button");
        nx.className = "btn";
        nx.style.marginTop = "10px";
        nx.textContent = idx + 1 >= rounds.length ? "النتيجة" : "التالي";
        nx.addEventListener("click", () => {
          idx++;
          render();
        });
        note.appendChild(nx);
      });
    } else if (r.options && r.correct !== undefined) {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">${esc(r.q)}</div>
         <div class="chart-opts">${r.options.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o).replace(/\n/g, "<br>")}</button>`).join("")}</div>
         ${scoreLine}`,
        `<span>أجب ثم اضغط «التالي» لعرض التصحيح</span>`
      );
      let answered = false;
      stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((b) => {
        b.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const ok = Number(b.dataset.i) === r.correct;
          if (ok) score += 10;
          stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((x, i) => {
            if (i === r.correct) x.classList.add("is-right");
            else if (x === b) x.classList.add("is-wrong");
            x.disabled = true;
          });
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
          const note = document.createElement("div");
          note.className = "gfeedback";
          note.innerHTML = `<b>${ok ? "أصبت!" : "ليست الإجابة."}</b><br>${paras(r.ans)}`;
          stage.querySelector(".gbody")!.appendChild(note);
          const nx = document.createElement("button");
          nx.className = "btn";
          nx.style.marginTop = "10px";
          nx.textContent = idx + 1 >= rounds.length ? "النتيجة" : "التالي";
          nx.addEventListener("click", () => {
            idx++;
            render();
          });
          note.appendChild(nx);
        });
      });
    } else {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">راجع الجولة ثم أظهر الإجابة النموذجية للتصحيح الذاتي</div>
         <div class="row" style="justify-content:center"><button class="btn ghost" id="reveal">أظهر الإجابة النموذجية</button></div>
         ${scoreLine}`,
        `<span>وضع التدريب الذاتي — قيّم نفسك بصدق</span>`
      );
      document.getElementById("reveal")?.addEventListener("click", () => {
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>الإجابة والتصحيح:</b><br>${paras(r.ans)}
          <div class="row" style="margin-top:8px">
            <button class="btn" id="got">أتقنتها (+10)</button>
            <button class="btn ghost" id="miss">لم أتقن (+0)</button>
          </div>`;
        stage.querySelector(".gbody")!.appendChild(note);
        document.getElementById("got")?.addEventListener("click", () => {
          score += 10;
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
          setTimeout(() => {
            idx++;
            render();
          }, 500);
        });
        document.getElementById("miss")?.addEventListener("click", () => {
          idx++;
          render();
        });
      });
    }
  };
  render();
}
