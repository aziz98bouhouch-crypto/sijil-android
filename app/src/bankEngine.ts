import { CHART_TYPES } from "./guide";
import { isUnlocked, mistakes, recordRound } from "./gameProgress";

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
  /** عناصر ترتيب تفاعلي (بالترتيب الصحيح) — تُعرض مبعثرة وينقرها اللاعب بالتسلسل */
  seq?: string[];
  /** تلميحات متدرجة — كل تلميح يكشف جزءاً من الإجابة ويخفض النقاط */
  hint?: string[];
  /** عناصر تُعرض كبطاقات (لعبة الروابط الخفية) */
  cards?: string[];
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
  return {
    lines: [axis, chal],
    axis,
    ans,
    q: "ما الترتيب الزمني الصحيح (من الأقدم إلى الأحدث)؟",
    options: all,
    correct: all.indexOf(correctTxt),
    seq: letters.map((l) => byLetter.get(l)!),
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
    const r = mcqRound(lines, axis, ans, k, pools[`${kind}|${k.sub}`] ?? []);
    if (kind === "geoclue") r.hint = geoHints(ans);
    return r;
  }
  return { lines, axis, q: "", ans };
}

/** تلميحات «من أنا؟» المتدرجة: الشرح يتكشف على مرحلتين */
function geoHints(ans: string): string[] | undefined {
  const m = ans.match(/^[^:•\n]{2,90}:\s*([\s\S]+)/);
  if (!m) return undefined;
  const expl = m[1].replace(/\s+/g, " ").trim();
  if (expl.length < 30) return undefined;
  const h1 = clip(expl, 110);
  const h2 = clip(expl, expl.length > 200 ? 200 : expl.length);
  return h1 === h2 ? [h1] : [h1, h2];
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

/* ==================== هندسة المقال — ميكانيكيات حسب المستوى ==================== */

const CONNECTORS = [
  "من ناحية أخرى", "غير أن", "ومع ذلك", "ومن ثم", "إلا أن", "بالمقابل", "فضلاً عن",
  "نظراً لـ", "وبالتالي", "لذلك", "لكن", "بل", "لأن", "بسبب", "مما", "لذا", "رغم", "عبر", "بفضل",
];
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** يجد أول أداة ربط حدودها كلمات كاملة داخل النص */
function findConnector(text: string): { before: string; after: string; answer: string } | null {
  for (const c of CONNECTORS) {
    const re = new RegExp(`(?<![\\u0621-\\u064A])${escRe(c)}(?![\\u0621-\\u064A])`);
    const m = text.match(re);
    if (m && m.index! > 10) {
      return { before: text.slice(0, m.index).trim(), after: text.slice(m.index! + c.length).trim(), answer: c };
    }
  }
  return null;
}
/** يستخرج كتل «• الفقرة N (عنوان): وصف» مقاطع ترتيب */
function paragraphBlocks(ans: string): string[] {
  const out: string[] = [];
  const re = /•\s*الفقرة\s*\d+\s*([^:•\n]{0,60}):\s*([^•]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(ans))) {
    const title = m[1].trim();
    const desc = m[2].replace(/\s+/g, " ").trim();
    const t = (title ? `${title}: ${desc}` : desc).trim();
    if (t.length > 15) out.push(t);
  }
  return out;
}

interface EssayParsed {
  slots?: { label: string; text: string }[];
  intro?: string[];
  cloze?: { before: string; after: string; answer: string };
  mcqKey?: string;
  mcqPool?: string[];
  mcqQ?: string;
}

/** يحوّل جولة المقال الخام إلى ميكانيكية المستوى المقابل */
function parseEssay(e: Entry, pools: { diag: string[]; khatma: string[]; trans: string[] }): EssayParsed {
  const [, , , ans] = e;
  const lvl = Math.ceil(e[0] / 10);
  const p: EssayParsed = {};
  const clean = (s: string) => s.replace(/^[•\s]+/, "").replace(/\s+/g, " ").trim();

  if (lvl === 1) {
    /* خانات تفكيك Topic: أي حقول «• التسمية: القيمة» بعد المطلوب (زمن/مكان/محاور/ظاهرة/مجال…) */
    const fields: { label: string; text: string }[] = [];
    const re = /•\s*([^:•\n]{2,24}):\s*([^•\n]+)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(ans)) && fields.length < 4) {
      const label = clean(m[1]), val = clean(m[2]);
      if (/المطلوب|التصحيح|ملاحظة|الإجابة/.test(label) || val.length < 4) continue;
      if (/محاور|أبعاد|جوانب|عناصر/.test(label)) {
        const axes = val.split(/[؛;]/).map((s) => s.replace(/^\s*\d+[\).：]\s*/, "").trim()).filter((s) => s.length > 3);
        axes.slice(0, 2).forEach((a, i) => fields.push({ label: `المحور ${i + 1}`, text: a }));
      } else {
        fields.push({ label: label.slice(0, 14), text: val });
      }
    }
    if (fields.length >= 3) p.slots = fields.slice(0, 4);
    return p;
  }
  if (lvl === 2) {
    const m = ans.match(/المقدمة المقترحة:\s*([\s\S]+)/);
    if (m) {
      const sents = (m[1].match(/[^؟.!?\n]+[؟.!]?/g) ?? []).map((s) => s.trim()).filter((s) => s.length > 10);
      // تقسيم متوازن إلى ~3-4 مقاطع
      const total = sents.reduce((a, s) => a + s.length, 0);
      const want = Math.min(4, Math.max(3, sents.length));
      const target = total / want;
      const chunks: string[] = [];
      let cur = "";
      for (const s of sents) {
        if (cur && cur.length >= target * 0.75 && chunks.length < want - 1) {
          chunks.push(cur.trim());
          cur = s;
        } else cur += s;
      }
      if (cur.trim()) chunks.push(cur.trim());
      let segs = chunks.filter((c) => c.length > 15).slice(0, 4);
      // احتياط: تقسيم بعددي متساوٍ إن لم تكفِ المقاطع
      if (segs.length < 3 && sents.length >= 3) {
        const g = Math.ceil(sents.length / 3);
        segs = [sents.slice(0, g).join(" "), sents.slice(g, g * 2).join(" "), sents.slice(g * 2).join(" ")].filter((c) => c.length > 15);
      }
      // احتياط أخير: شقّ أطول جملة عند أول فاصلة منطقية
      if (segs.length < 3 && sents.length === 2) {
        const long = sents.reduce((a, s) => (s.length > a.length ? s : a));
        const cut = long.indexOf("،", 30);
        if (cut > 20) {
          const other = sents.find((s) => s !== long)!;
          segs = [long.slice(0, cut).trim(), long.slice(cut).trim(), other].filter((c) => c.length > 15);
        }
      }
      if (segs.length >= 3) p.intro = segs.slice(0, 4);
    }
    return p;
  }
  if (lvl === 3 || lvl === 8 || lvl === 9) {
    /* designing/comparing essays = ترتيب الفقرات المنهجية */
    const blocks = paragraphBlocks(ans);
    if (blocks.length >= 2) p.intro = blocks;
    return p;
  }
  if (lvl === 4) {
    /* روابطtransition: ملء فراغ بأداة الربط، أو اختيار الانتقالة الصحيحة */
    const text = clean(ans.replace(/^["'«»]+|["'«»]+$/g, ""));
    const c = findConnector(text);
    if (c) p.cloze = c;
    else {
      const key = clip(text, 140);
      if (key.length >= 25 && pools.trans.length >= 3)
        (p.mcqKey = key), (p.mcqPool = pools.trans), (p.mcqQ = "ما الانتقالة (الجسر المنهجي) الصحيحة لربط هذين المحورين؟");
    }
    return p;
  }
  if (lvl === 10) {
    /* هيكلة المقال الكامل: مقدمة + محاور العرض + خاتمة بالترتيب */
    const items: string[] = [];
    for (const seg of ans.split("•")) {
      const s = clean(seg);
      if (/^المقدمة/.test(s)) items.push(clip("المقدمة: " + s.replace(/^المقدمة:\s*/, ""), 120));
      else if (/^العرض/.test(s)) {
        const subs = s.replace(/^العرض:\s*/, "").split(/\s*\d+[\).：]\s*/).map((x) => x.trim()).filter((x) => x.length > 8);
        subs.forEach((x, i) => items.push(clip(`العرض ${i + 1}: ${x}`, 120)));
      } else if (/^الخاتمة/.test(s)) items.push(clip("الخاتمة: " + s.replace(/^الخاتمة:\s*/, ""), 120));
    }
    if (items.length >= 3) p.intro = items;
    return p;
  }
  if (lvl === 5) {
    const m = ans.match(/الخاتمة:\s*([\s\S]+)/);
    if (m) {
      const key = clip(clean(m[1]), 120);
      if (key.length >= 20 && pools.khatma.length >= 3)
        (p.mcqKey = key), (p.mcqPool = pools.khatma), (p.mcqQ = "ما الخاتمة المنهجية الصحيحة لهذا الموضوع؟");
    }
    return p;
  }
  if (lvl === 7) {
    const dm = ans.match(/التشخيص:\s*([\s\S]*?)(?=التصحيح|$)/);
    if (dm) {
      const key = clip(clean(dm[1]), 110);
      if (key.length >= 15 && pools.diag.length >= 3)
        (p.mcqKey = key), (p.mcqPool = pools.diag), (p.mcqQ = "ما الخطأ المنهجي في هذا النص؟");
    }
    return p;
  }
  return p;
}

const cleanAns = (s: string) => s.replace(/^[•\s]+/, "").replace(/\s+/g, " ").trim();

function buildEssayPools(entries: Entry[]) {
  const diag: string[] = [];
  const khatma: string[] = [];
  const trans: string[] = [];
  for (const e of entries) {
    if (Math.ceil(e[0] / 10) === 4) {
      const t = clip(cleanAns(e[3].replace(/^["'«»]+|["'«»]+$/g, "")), 140);
      if (t.length >= 25 && !trans.includes(t)) trans.push(t);
    }
    const d = e[3].match(/التشخيص:\s*([\s\S]*?)(?=التصحيح|$)/);
    if (d) {
      const k = clip(d[1].replace(/\s+/g, " ").trim(), 110);
      if (k.length >= 15 && !diag.includes(k)) diag.push(k);
    }
    const k = e[3].match(/الخاتمة:\s*([\s\S]+)/);
    if (k) {
      const t = clip(k[1].replace(/\s+/g, " ").trim(), 120);
      if (t.length >= 20 && !khatma.includes(t)) khatma.push(t);
    }
  }
  return { diag, khatma, trans };
}

/* ----- ميكانيكية 1: سحب وإفلات (نقر للتوافق مع اللمس) ----- */

function essaySlotsGame(stage: HTMLElement, e: Entry, p: EssayParsed, next: () => void, score: () => number, addScore: (n: number) => void) {
  const slots = p.slots!;
  const order = shuf(slots.map((_, i) => i));
  const placed: (number | null)[] = slots.map(() => null);
  let sel: number | null = null;

  const draw = () => {
    stage.innerHTML = shell(
      `<div class="ginfo"><b>المستوى 1 · تفكيك الموضوع — ضع كل عنصر في خانته</b><span>${axisTag(e[1])}${esc(e[1])}</span></div>
       <div class="essay-topic">${paras(e[2])}</div>
       <div class="slot-row">${slots.map((s, i) => `<button class="slot" data-s="${i}"><small>${esc(s.label)}</small><span class="slot-txt">${placed[i] !== null ? esc(slots[placed[i]!].text.slice(0, 60)) + (slots[placed[i]!].text.length > 60 ? "…" : "") : "—"}</span></button>`).join("")}</div>
       <div class="essay-cards">${order.map((si) => `<button class="essay-card ${sel === si ? "sel" : ""} ${placed.includes(si) ? "used" : ""}" data-c="${si}" ${placed.includes(si) ? "disabled" : "draggable=true"}>${esc(slots[si].text)}</button>`).join("")}</div>
       <div class="row" style="justify-content:center"><button class="btn" id="slotsCheck">تحقق</button></div>
       <div class="gscore-line">النقاط: ${score()}</div>`,
      `<span>انقر بطاقة ثم انقر خانتها</span>`
    );
    stage.querySelectorAll<HTMLButtonElement>(".essay-card").forEach((b) => {
      b.addEventListener("click", () => { sel = Number(b.dataset.c); draw(); });
      /* سحب وإفلات (سطح المكتب) — النقر يبقى يعمل على اللمس */
      b.addEventListener("dragstart", (ev) => {
        sel = Number(b.dataset.c);
        ev.dataTransfer?.setData("text/plain", String(sel));
        if (ev.dataTransfer) ev.dataTransfer.effectAllowed = "move";
      });
    });
    stage.querySelectorAll<HTMLButtonElement>(".slot").forEach((b) => {
      b.addEventListener("click", () => {
        const s = Number(b.dataset.s);
        if (sel === null) {
          if (placed[s] !== null) { const ci = placed[s]!; placed[s] = null; sel = ci; draw(); }
          return;
        }
        placed[s] = sel;
        sel = null;
        draw();
      });
      b.addEventListener("dragover", (ev) => { ev.preventDefault(); b.classList.add("drop-hint"); });
      b.addEventListener("dragleave", () => b.classList.remove("drop-hint"));
      b.addEventListener("drop", (ev) => {
        ev.preventDefault();
        b.classList.remove("drop-hint");
        if (sel === null) return;
        placed[Number(b.dataset.s)] = sel;
        sel = null;
        draw();
      });
    });
    document.getElementById("slotsCheck")?.addEventListener("click", () => {
      const ok = slots.every((s, i) => placed[i] !== null && slots[placed[i]!].text === s.text);
      if (ok) {
        addScore(10);
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>أحسنت! التأطير صحيح:</b><br>${slots.map((s) => `<b>${esc(s.label)}:</b> ${esc(s.text)}`).join("<br>")}<br><br>${paras(e[3])}`;
        stage.querySelector(".gbody")!.appendChild(note);
        stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score()}`;
        const nx = document.createElement("button");
        nx.className = "btn"; nx.style.marginTop = "10px"; nx.textContent = "التالي";
        nx.addEventListener("click", next);
        note.appendChild(nx);
      } else {
        stage.querySelectorAll<HTMLButtonElement>(".slot").forEach((b) => {
          const s = Number(b.dataset.s);
          b.classList.toggle("slot-bad", placed[s] === null || slots[placed[s]!].text !== slots[s].text);
        });
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = esc("بعض العناصر في غير مكانها — راجع المحاور الزمنية والمكانية.");
        stage.querySelector(".gbody")!.appendChild(note);
      }
    });
  };
  draw();
}

/* ----- ميكانيكية 2: ترتيب البناء (مقدمة) ----- */

function essaySequenceGame(stage: HTMLElement, e: Entry, p: EssayParsed, next: () => void, score: () => number, addScore: (n: number) => void) {
  const segs = p.intro!;
  const order = shuf(segs.map((_, i) => i));
  const picked: number[] = [];
  let elapsed = 0;
  let timerId = 0;
  const T = 30;

  const finish = (won: boolean) => {
    window.clearInterval(timerId);
    const correctOrder = segs.map((_, i) => i);
    const ok = won && picked.length === segs.length && picked.every((v, i) => v === correctOrder[i]);
    if (ok) addScore(10);
    const note = document.createElement("div");
    note.className = "gfeedback";
    note.innerHTML = `<b>${ok ? "ترتيب مثالي!" : "الترتيب المنهجي الصحيح:"}</b><br>${segs.map((s, i) => `${i + 1}) ${esc(s)}`).join("<br>")}<br><br>${paras(e[3])}`;
    stage.querySelector(".gbody")!.appendChild(note);
    stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score()}`;
    const nx = document.createElement("button");
    nx.className = "btn"; nx.style.marginTop = "10px"; nx.textContent = "التالي";
    nx.addEventListener("click", next);
    note.appendChild(nx);
  };

  const lvlName: Record<number, string> = { 2: "هندسة المقدمة", 3: "تصميم العرض", 4: "الروابط", 8: "هيكلة المقارنة", 9: "بناء الفقرات", 10: "خطة المقال الكاملة" };
  const draw = () => {
    stage.innerHTML = shell(
      `<div class="ginfo"><b>المستوى ${Math.ceil(e[0] / 10)} · ${lvlName[Math.ceil(e[0] / 10)] ?? "ترتيب"} — رتّب المقاطع</b><span>${axisTag(e[1])}${esc(e[1])}</span></div>
       <div class="essay-topic">${paras(e[2])}</div>
       <div class="essay-seq-line">${picked.map((si, i) => `<span class="seq-chip">${i + 1}) ${esc(segs[si].slice(0, 40))}…</span>`).join("")}</div>
       <div class="essay-cards">${order.map((si) => `<button class="essay-card ${picked.includes(si) ? "used" : ""}" data-c="${si}" ${picked.includes(si) ? "disabled" : ""}>${esc(segs[si])}</button>`).join("")}</div>
       <div class="gscore-line">النقاط: ${score()} · <span id="seqTimer">${T - elapsed}ث</span></div>`,
      `<span>انقر المقاطع بالترتيب المنهجي: تأطير ← إشكال ← أسئلة</span>`
    );
    stage.querySelectorAll<HTMLButtonElement>(".essay-card").forEach((b) =>
      b.addEventListener("click", () => {
        picked.push(Number(b.dataset.c));
        if (picked.length === segs.length) { draw(); setTimeout(() => finish(true), 600); return; }
        draw();
      })
    );
  };
  draw();
  timerId = window.setInterval(() => {
    elapsed++;
    const t = document.getElementById("seqTimer");
    if (t) t.textContent = `${Math.max(0, T - elapsed)}ث`;
    if (elapsed >= T) finish(false);
  }, 1000);
}

/* ----- ميكانيكية 3: ملء الفراغ ----- */

function essayClozeGame(stage: HTMLElement, e: Entry, p: EssayParsed, next: () => void, score: () => number, addScore: (n: number) => void) {
  const c = p.cloze!;
  const opts = shuf([c.answer, ...sample(CONNECTORS.filter((x) => x !== c.answer), 2)]);
  let done = false;
  stage.innerHTML = shell(
    `<div class="ginfo"><b>المستوى ${Math.ceil(e[0] / 10)} · ملء الفراغ — اختر أداة الربط الأنسب</b><span>${axisTag(e[1])}${esc(e[1])}</span></div>
     <div class="essay-topic">${paras(e[2])}</div>
     <div class="cloze-sent"><span>${esc(c.before)}</span><b class="cloze-blank">______</b><span>${esc(c.after)}</span></div>
     <div class="chart-opts">${opts.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>
     <div class="gscore-line">النقاط: ${score()}</div>`,
    `<span>أداة الربط تُبنى عليها سلسلة الاستدلال</span>`
  );
  stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((b) => {
    b.addEventListener("click", () => {
      if (done) return;
      done = true;
      const ok = opts[Number(b.dataset.i)] === c.answer;
      if (ok) addScore(10);
      stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((x, i) => {
        if (opts[i] === c.answer) x.classList.add("is-right");
        else if (x === b) x.classList.add("is-wrong");
        x.disabled = true;
      });
      stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score()}`;
      const note = document.createElement("div");
      note.className = "gfeedback";
      note.innerHTML = `<b>${ok ? "أصبت!" : "ليست الأداة الأنسب."}</b> الربط الصحيح: «${esc(c.answer)}»<br><br>${paras(e[3])}`;
      stage.querySelector(".gbody")!.appendChild(note);
      const nx = document.createElement("button");
      nx.className = "btn"; nx.style.marginTop = "10px"; nx.textContent = "التالي";
      nx.addEventListener("click", next);
      note.appendChild(nx);
    });
  });
}

/* ----- محرك هندسة المقال ----- */

async function essayBank(stage: HTMLElement, entries: Entry[], pools: Record<string, string[]>): Promise<void> {
  const ep = buildEssayPools(entries);
  let idx = 0, score = 0, roundStart = 0;
  const next = () => {
    recordRound("essay", entries[idx][0], score - roundStart > 0);
    roundStart = score;
    idx++;
    render();
  };
  const sc = () => score;
  const add = (n: number) => { score += n; };

  /* عرض جولة عامة (MCQ أو تدريب ذاتي) — نفس منطق bankStage */
  const renderGeneric = (e: Entry) => {
    const r = adapt("essay", e, pools);
    const lvl = Math.ceil(e[0] / 10);
    const head = `<div class="ginfo"><b>المستوى ${lvl} · الجولة ${((e[0] - 1) % 10) + 1}/10</b><span>${axisTag(e[1])}${esc(e[1])}</span></div>`;
    const body = paras(r.lines.join("\n"));
    const scoreLine = `<div class="gscore-line">النقاط: ${score}</div>`;
    if (r.options && r.correct !== undefined) {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">${esc(r.q)}</div>
         <div class="chart-opts">${r.options.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o).replace(/\n/g, "<br>")}</button>`).join("")}</div>${scoreLine}`,
        `<span>أجب ثم اضغط «التالي»</span>`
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
          nx.className = "btn"; nx.style.marginTop = "10px";
          nx.textContent = idx + 1 >= entries.length ? "النتيجة" : "التالي";
          nx.addEventListener("click", next);
          note.appendChild(nx);
        });
      });
    } else {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">راجع الجولة ثم أظهر الإجابة النموذجية للتصحيح الذاتي</div>
         <div class="row" style="justify-content:center"><button class="btn ghost" id="reveal">أظهر الإجابة النموذجية</button></div>${scoreLine}`,
        `<span>وضع التدريب الذاتي</span>`
      );
      document.getElementById("reveal")?.addEventListener("click", () => {
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>الإجابة والتصحيح:</b><br>${paras(r.ans)}
          <div class="row" style="margin-top:8px"><button class="btn" id="got">أتقنتها (+10)</button><button class="btn ghost" id="miss">لم أتقن (+0)</button></div>`;
        stage.querySelector(".gbody")!.appendChild(note);
        document.getElementById("got")?.addEventListener("click", () => {
          score += 10;
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
          setTimeout(next, 400);
        });
        document.getElementById("miss")?.addEventListener("click", next);
      });
    }
  };

  /* MCQ من مجمع مخصص (خواتم / تشخيصات) */
  const renderMcqPool = (e: Entry, q: string, key: string, pool: string[]) => {
    const kp = nkey(key);
    const distract = sample(pool.filter((x) => nkey(x) !== kp), 3);
    const all = shuf([key, ...distract]);
    if (all.length < 2) return renderGeneric(e);
    const lvl = Math.ceil(e[0] / 10);
    stage.innerHTML = shell(
      `<div class="ginfo"><b>المستوى ${lvl} · الجولة ${((e[0] - 1) % 10) + 1}/10</b><span>${axisTag(e[1])}${esc(e[1])}</span></div>
       <div class="essay-topic">${paras(e[2])}</div><div class="gq">${esc(q)}</div>
       <div class="chart-opts">${all.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>
       <div class="gscore-line">النقاط: ${score}</div>`,
      `<span>اختر الصياغة المنهجية الصحيحة</span>`
    );
    let answered = false;
    const ki = all.indexOf(key);
    stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = Number(b.dataset.i) === ki;
        if (ok) score += 10;
        stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((x, i) => {
          if (i === ki) x.classList.add("is-right");
          else if (x === b) x.classList.add("is-wrong");
          x.disabled = true;
        });
        stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>${ok ? "أصبت!" : "ليست الإجابة."}</b><br>${paras(e[3])}`;
        stage.querySelector(".gbody")!.appendChild(note);
        const nx = document.createElement("button");
        nx.className = "btn"; nx.style.marginTop = "10px";
        nx.textContent = idx + 1 >= entries.length ? "النتيجة" : "التالي";
        nx.addEventListener("click", next);
        note.appendChild(nx);
      });
    });
  };

  function render() {
    if (idx >= entries.length) {
      saveScore("essay", score);
      stage.innerHTML = shell(bankResult(score, "essay"), "");
      return;
    }
    const e = entries[idx];
    const p = parseEssay(e, ep);
    const lvl = Math.ceil(e[0] / 10);
    if (lvl === 1 && p.slots) return essaySlotsGame(stage, e, p, next, sc, add);
    if (p.intro && (lvl === 2 || lvl === 3 || lvl === 8 || lvl === 9 || lvl === 10)) return essaySequenceGame(stage, e, p, next, sc, add);
    if (lvl === 4 && p.cloze) return essayClozeGame(stage, e, p, next, sc, add);
    if (lvl === 4 && p.mcqKey && p.mcqPool) return renderMcqPool(e, p.mcqQ!, p.mcqKey, p.mcqPool);
    if (lvl === 5 && p.mcqKey && p.mcqPool) return renderMcqPool(e, p.mcqQ!, p.mcqKey, p.mcqPool);
    if (lvl === 7 && p.mcqKey && p.mcqPool) return renderMcqPool(e, p.mcqQ!, p.mcqKey, p.mcqPool);
    renderGeneric(e);
  }
  render();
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
    <p>حصّلت ${score} نقطة.</p>
    <div class="row"><a class="btn" href="#/game/${kind}">خريطة المستويات</a><a class="btn ghost" href="#/games">كل الألعاب</a></div>
  </div>`;
}

/** معاينة SVG مبسطة لنوع المبيان المختار */
function chartPreview(name: string): string {
  const W = 220, H = 120;
  const ax = `<path d="M30 ${H - 14}h${W - 45}" stroke="rgba(255,255,255,.4)" stroke-width="2"/><path d="M30 14v${H - 30}" stroke="rgba(255,255,255,.4)" stroke-width="2"/>`;
  if (/منحنى/.test(name))
    return `<svg class="chart-prev" viewBox="0 0 ${W} ${H}">${ax}<polyline points="45,95 80,80 115,85 150,55 185,40" fill="none" stroke="#5eead4" stroke-width="4" stroke-linecap="round"/><circle cx="185" cy="40" r="5" fill="#ffd97a"/></svg>`;
  if (/مزدوجة|مقارنة/.test(name))
    return `<svg class="chart-prev" viewBox="0 0 ${W} ${H}">${ax}<rect x="55" y="55" width="16" height="45" rx="3" fill="#5eead4"/><rect x="75" y="40" width="16" height="60" rx="3" fill="#f87171"/><rect x="115" y="65" width="16" height="35" rx="3" fill="#5eead4"/><rect x="135" y="50" width="16" height="50" rx="3" fill="#f87171"/><rect x="175" y="45" width="16" height="55" rx="3" fill="#5eead4"/><rect x="195" y="70" width="16" height="30" rx="3" fill="#f87171"/></svg>`;
  if (/أعمدة|أعمدة/.test(name))
    return `<svg class="chart-prev" viewBox="0 0 ${W} ${H}">${ax}<rect x="55" y="60" width="20" height="40" rx="3" fill="#5eead4"/><rect x="90" y="40" width="20" height="60" rx="3" fill="#5eead4"/><rect x="125" y="75" width="20" height="25" rx="3" fill="#5eead4"/><rect x="160" y="50" width="20" height="50" rx="3" fill="#5eead4"/></svg>`;
  if (/قطاعي|دائري|نسب|توزيع/.test(name))
    return `<svg class="chart-prev" viewBox="0 0 ${W} ${H}"><circle cx="110" cy="62" r="42" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="16"/><path d="M110 62L110 20A42 42 0 0 1 148 84Z" fill="#5eead4"/><path d="M110 62L148 84A42 42 0 0 1 78 100Z" fill="#f87171"/><path d="M110 62L78 100A42 42 0 0 1 110 20Z" fill="#ffd97a"/></svg>`;
  return "";
}

/** خرائط مرجعية حرة (Wikimedia Commons) تُعرض في جولات فك الخرائط حسب الموضوع */
const MAP_REF: [RegExp, string][] = [
  [/المغرب|الدار البيضاء|الرباط|فاس|طنجة|الصحراء|الأطلس|الريف|سوس|الحسيمة|الجبل/, "morocco"],
  [/أفريقيا|إفريقيا|الجزائر|تونس|ليبيا|مصر|النيجر|تشاد|الكونغو|كينيا|إثيوبيا/, "africa"],
  [/أوروبا|فرنسا|ألمانيا|إيطاليا|إسبانيا|بريطانيا|روسيا|هولندا|بلجيكا|النمسا|البرتغال|اليونان|بولونيا/, "europe"],
  [/آسيا|الصين|اليابان|كوريا|الهند|إندونيسيا|سوريا|العراق|إيران|تركيا|باكستان|الفلبين|فيتنام/, "asia"],
  [/أمريكا الجنوبية|البرازيل|الأرجنتين|تشيلي|بيرو|كولومبيا|فنزويلا|أوروغواي/, "southamerica"],
  [/العالم|الكرة الأرضية|القارات|المجال العالمي|المدى العالمي/, "world"],
];
function mapRefImg(text: string): string {
  for (const [re, f] of MAP_REF) if (re.test(text)) return `<img class="map-ref" src="games/maps/${f}.png" alt="خريطة مرجعية" loading="lazy">`;
  return "";
}

/** وسم نوع المحور: تاريخ (ذهبي) / جغرافيا (أزرق) */
const axisTag = (a: string) => {
  const t = a.startsWith("الجغرافيا") ? "geo" : a.startsWith("التاريخ") ? "hist" : "";
  return t ? `<span class="axis-tag ${t}">${t === "geo" ? "جغرافيا" : "تاريخ"}</span> ` : "";
};

export interface BankOpts {
  level?: number;
  random?: boolean;
  review?: boolean;
  /** وضع التحدي السريع: 45 ثانية لكل جولة */
  speed?: boolean;
}

export async function bankStage(stage: HTMLElement, kind: string, opts: BankOpts = {}): Promise<void> {
  const bank = await loadBank();
  let entries = (bank[kind] ?? []).slice().sort((a, b) => a[0] - b[0]);
  if (opts.review) {
    const bad = new Set(mistakes(kind));
    entries = entries.filter((e) => bad.has(e[0]));
    if (!entries.length) {
      stage.innerHTML = `<div class="note">لا توجد جولات في حقيبة الأخطاء — أحسنت! <a href="#/game/${kind}">خريطة المستويات</a></div>`;
      return;
    }
  } else if (opts.random) {
    const unlocked = entries.filter((e) => isUnlocked(kind, Math.ceil(e[0] / 10)));
    entries = shuf(unlocked.length ? unlocked : entries).slice(0, 10);
  } else if (opts.level) {
    entries = entries.filter((e) => Math.ceil(e[0] / 10) === opts.level);
  }
  if (!entries.length) {
    stage.innerHTML = `<div class="note">لا توجد جولات لهذه اللعبة بعد.</div>`;
    return;
  }
  const pools = buildPools(bank);
  if (kind === "essay") return essayBank(stage, entries, pools);
  const roundNs = entries.map((e) => e[0]);
  const rounds: Round[] = entries.map((e) => {
    const r = adapt(kind, e, pools);
    /* «الروابط الخفية»: عناصر التحدي تُعرض كبطاقات */
    if (kind === "links") {
      const cards = (e[2].match(/[•\-–]\s*([^•\n]+)/g) ?? [])
        .map((s) => s.replace(/^[•\-–]\s*/, "").trim())
        .filter((s) => s.length > 1);
      if (cards.length >= 3) r.cards = cards;
    }
    return r;
  });
  let idx = 0,
    score = 0,
    roundStart = 0,
    timerId = 0;
  const ROUND_T = 45;

  const goNext = () => {
    recordRound(kind, roundNs[idx], score - roundStart > 0);
    roundStart = score;
    idx++;
    render();
  };

  /* مؤقت التحدي السريع — عند الانتهاء تُحسب الجولة خاطئة */
  const armTimer = () => {
    if (!opts.speed || timerId) return;
    let left = ROUND_T;
    timerId = window.setInterval(() => {
      left--;
      const el = document.getElementById("rt");
      if (el) el.textContent = `${Math.max(0, left)}ث`;
      if (left <= 0) {
        window.clearInterval(timerId);
        timerId = 0;
        recordRound(kind, roundNs[idx], false);
        roundStart = score;
        idx++;
        render();
      }
    }, 1000);
  };

  const render = () => {
    window.clearInterval(timerId);
    timerId = 0;
    if (idx >= rounds.length) {
      saveScore(kind, score);
      stage.innerHTML = shell(bankResult(score, kind), "");
      return;
    }
    const r = rounds[idx];
    const rn = roundNs[idx];
    const lvl = Math.ceil(rn / 10);
    const inLvl = ((rn - 1) % 10) + 1;
    const head = `<div class="ginfo"><b>المستوى ${lvl} · الجولة ${inLvl}/10</b><span>${axisTag(r.axis)}${esc(r.axis)}${opts.speed ? ` · ⏱ <b id="rt">${ROUND_T}ث</b>` : ""}</span></div>`;
    const body =
      (kind === "mapx" ? mapRefImg(`${r.axis} ${r.lines.join(" ")}`) : "") +
      (r.cards
        ? `<div class="essay-cards">${r.cards.map((c) => `<div class="essay-card static">${esc(c)}</div>`).join("")}</div>`
        : paras(r.lines.join("\n")));
    const scoreLine = `<div class="gscore-line">النقاط: ${score}</div>`;

    /* ميكانيكية الترتيب التفاعلي (خط الزمن) */
    if (r.seq && r.seq.length >= 3) {
      const seqItems = r.seq;
      const cardOrder = shuf(seqItems.map((_, i) => i));
      const picked: number[] = [];
      let done = false;
      const seqDraw = () => {
        stage.innerHTML = shell(
          `${head}${body}<div class="gq">${esc(r.q || "رتّب العناصر بالنقر عليها بالترتيب الصحيح")}</div>
           <div class="essay-seq-line">${picked.map((si, i) => `<span class="seq-chip">${i + 1}) ${esc(seqItems[si].slice(0, 46))}${seqItems[si].length > 46 ? "…" : ""}</span>`).join("")}</div>
           <div class="essay-cards">${cardOrder.map((si) => `<button class="essay-card ${picked.includes(si) ? "used" : ""}" data-c="${si}" ${picked.includes(si) || done ? "disabled" : ""}>${esc(seqItems[si])}</button>`).join("")}</div>
           <div class="row" style="justify-content:center"><button class="btn ghost" id="seqReset" ${picked.length === 0 ? "disabled" : ""}>إعادة</button></div>
           ${scoreLine}`,
          `<span>انقر البطاقات بالترتيب الصحيح</span>`
        );
        stage.querySelectorAll<HTMLButtonElement>(".essay-card").forEach((b) =>
          b.addEventListener("click", () => {
            if (done) return;
            picked.push(Number(b.dataset.c));
            let finished = false;
            if (picked.length === seqItems.length) {
              done = true;
              finished = true;
            }
            seqDraw();
            if (finished) {
              const ok = picked.every((v, i) => v === i);
              if (ok) score += 10;
              stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
              const note = document.createElement("div");
              note.className = "gfeedback";
              note.innerHTML = `<b>${ok ? "ترتيب مثالي!" : "الترتيب الصحيح:"}</b><br>${seqItems.map((s, i) => `${i + 1}) ${esc(s)}`).join("<br>")}<br><br>${paras(r.ans)}`;
              stage.querySelector(".gbody")!.appendChild(note);
              const nx = document.createElement("button");
              nx.className = "btn"; nx.style.marginTop = "10px";
              nx.textContent = idx + 1 >= rounds.length ? "النتيجة" : "التالي";
              nx.addEventListener("click", goNext);
              note.appendChild(nx);
            }
          })
        );
        document.getElementById("seqReset")?.addEventListener("click", () => { picked.length = 0; seqDraw(); });
      };
      seqDraw();
      armTimer();
      return;
    }

    if (r.options && r.correct !== undefined) {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">${esc(r.q)}</div>
         ${r.hint?.length ? `<div class="row" style="justify-content:center"><button class="btn ghost" id="hintBtn">تلميح (+0 نقاط)</button></div><div id="hintBox"></div>` : ""}
         <div class="chart-opts">${r.options.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o).replace(/\n/g, "<br>")}</button>`).join("")}</div>
         ${scoreLine}`,
        `<span>أجب ثم اضغط «التالي» لعرض التصحيح</span>`
      );
      let answered = false;
      let hintsUsed = 0;
      document.getElementById("hintBtn")?.addEventListener("click", () => {
        if (hintsUsed >= (r.hint?.length ?? 0)) return;
        hintsUsed++;
        const hb = document.getElementById("hintBox");
        if (hb) {
          const d = document.createElement("div");
          d.className = "gfeedback";
          d.innerHTML = `<b>تلميح ${hintsUsed}:</b> ${esc(r.hint![hintsUsed - 1])}`;
          hb.appendChild(d);
        }
      });
      stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((b) => {
        b.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const ok = Number(b.dataset.i) === r.correct;
          const pts = hintsUsed === 0 ? 10 : hintsUsed === 1 ? 7 : 4;
          if (ok) score += pts;
          stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((x, i) => {
            if (i === r.correct) x.classList.add("is-right");
            else if (x === b) x.classList.add("is-wrong");
            x.disabled = true;
          });
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}`;
          const note = document.createElement("div");
          note.className = "gfeedback";
          note.innerHTML = `<b>${ok ? "أصبت!" : "ليست الإجابة."}</b><br>${paras(r.ans)}${kind === "chart" ? chartPreview(r.options![r.correct!]) : ""}`;
          stage.querySelector(".gbody")!.appendChild(note);
          const nx = document.createElement("button");
          nx.className = "btn";
          nx.style.marginTop = "10px";
          nx.textContent = idx + 1 >= rounds.length ? "النتيجة" : "التالي";
          nx.addEventListener("click", goNext);
          note.appendChild(nx);
        });
      });
      armTimer();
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
          setTimeout(goNext, 500);
        });
        document.getElementById("miss")?.addEventListener("click", goNext);
      });
      armTimer();
    }
  };
  render();
}

/* ==================== محاكاة الامتحان — جولة عشوائية من كل لعبة ==================== */

const EXAM_KINDS = ["geoclue", "essay", "lie", "chrono", "chart", "strategy", "race", "mapx", "links"];
const EXAM_MIN = 15;

export async function examStage(stage: HTMLElement): Promise<void> {
  const bank = await loadBank();
  const pools = buildPools(bank);
  /* جولة عشوائية واحدة من كل لعبة — من المستويات المفتوحة فقط */
  const picks: { kind: string; e: Entry; r: Round }[] = [];
  for (const kind of EXAM_KINDS) {
    const entries = (bank[kind] ?? []).filter((e) => isUnlocked(kind, Math.ceil(e[0] / 10)));
    const pool = entries.length ? entries : (bank[kind] ?? []);
    if (!pool.length) continue;
    const e = pool[Math.floor(Math.random() * pool.length)];
    picks.push({ kind, e, r: adapt(kind, e, pools) });
  }
  if (!picks.length) {
    stage.innerHTML = `<div class="note">لا توجد جولات بعد.</div>`;
    return;
  }
  let idx = 0, score = 0, start = Date.now();
  const total = picks.length * 10;

  const render = () => {
    const left = Math.max(0, Math.round(EXAM_MIN * 60 - (Date.now() - start) / 1000));
    if (idx >= picks.length || left <= 0) {
      const acc = Math.round((score / total) * 100);
      const verdict = acc >= 70 ? "جاهز للباكالوريا!" : acc >= 40 ? "تحتاج مراجعة" : "ابدأ من البطاقات المنهجية";
      stage.innerHTML = shell(
        `<div class="gresult ${acc >= 70 ? "win" : "lose"}">
          <b>انتهت المحاكاة — ${verdict}</b>
          <p>${score}/${total} نقطة (${acc}%) في ${EXAM_MIN} دقيقة — جولة واحدة من كل لعبة.</p>
          <div class="row"><a class="btn" href="#/games">إعادة المحاكاة لاحقاً</a><a class="btn ghost" href="#/games">حقيبة الأخطاء</a></div>
        </div>`, ""
      );
      return;
    }
    const { kind, e, r } = picks[idx];
    const head = `<div class="ginfo"><b>سؤال ${idx + 1}/${picks.length} · ${esc(kind)} — متبقٍ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</b><span>${axisTag(r.axis)}${esc(r.axis)}</span></div>`;
    const body = paras(r.lines.join("\n"));
    const scoreLine = `<div class="gscore-line">النقاط: ${score}/${total}</div>`;
    const goNext = () => { idx++; render(); };

    if (r.options && r.correct !== undefined) {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">${esc(r.q)}</div>
         <div class="chart-opts">${r.options.map((o, i) => `<button class="chart-opt" data-i="${i}">${esc(o).replace(/\n/g, "<br>")}</button>`).join("")}</div>${scoreLine}`,
        `<span>وضع الامتحان — لا تلميحات</span>`
      );
      let answered = false;
      stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((b) => {
        b.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const ok = Number(b.dataset.i) === r.correct;
          const pts = ok ? 10 : 0;
          score += pts;
          recordRound(kind, e[0], ok);
          stage.querySelectorAll<HTMLButtonElement>(".chart-opt").forEach((x, i) => {
            if (i === r.correct) x.classList.add("is-right");
            else if (x === b) x.classList.add("is-wrong");
            x.disabled = true;
          });
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}/${total}`;
          const note = document.createElement("div");
          note.className = "gfeedback";
          note.innerHTML = `<b>${ok ? "أصبت!" : "إجابة خاطئة."}</b><br>${paras(r.ans)}`;
          stage.querySelector(".gbody")!.appendChild(note);
          const nx = document.createElement("button");
          nx.className = "btn"; nx.style.marginTop = "10px";
          nx.textContent = idx + 1 >= picks.length ? "النتيجة" : "التالي";
          nx.addEventListener("click", goNext);
          note.appendChild(nx);
        });
      });
    } else {
      stage.innerHTML = shell(
        `${head}${body}<div class="gq">راجع السؤال ثم قيّم نفسك (وضع الامتحان)</div>
         <div class="row" style="justify-content:center"><button class="btn ghost" id="reveal">أظهر الإجابة النموذجية</button></div>${scoreLine}`,
        `<span>تصحيح ذاتي</span>`
      );
      document.getElementById("reveal")?.addEventListener("click", () => {
        const note = document.createElement("div");
        note.className = "gfeedback";
        note.innerHTML = `<b>الإجابة والتصحيح:</b><br>${paras(r.ans)}
          <div class="row" style="margin-top:8px"><button class="btn" id="got">أتقنتها (+10)</button><button class="btn ghost" id="miss">لم أتقن (+0)</button></div>`;
        stage.querySelector(".gbody")!.appendChild(note);
        document.getElementById("got")?.addEventListener("click", () => {
          score += 10;
          recordRound(kind, e[0], true);
          stage.querySelector(".gscore-line")!.textContent = `النقاط: ${score}/${total}`;
          setTimeout(goNext, 400);
        });
        document.getElementById("miss")?.addEventListener("click", () => {
          recordRound(kind, e[0], false);
          goNext();
        });
      });
    }
  };
  render();
}
