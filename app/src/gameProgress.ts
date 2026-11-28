/** تقدّم الألعاب — لكل لعبة: الجولات المرئية/المُتقنة/الأخطاء + فتح المستويات */

export interface GameProg {
  seen: number[]; // كل جولة أُنجزت مرة على الأقل
  ok: number[];   // جولات أُجيبت بشكل صحيح ( EVER )
  bad: number[];  // جولات أخيرة خاطئة (حقيبة الأخطاء)
}

const KEY = "marhadi-game-progress:v1";

export type ProgMap = Record<string, GameProg>;

export function loadProg(): ProgMap {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as ProgMap;
  } catch {
    return {};
  }
}

function saveProg(m: ProgMap) {
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* ignore */
  }
}

const empty = (): GameProg => ({ seen: [], ok: [], bad: [] });
const prog = (m: ProgMap, kind: string): GameProg => (m[kind] ??= empty());

/** تسجيل نتيجة جولة: n = رقم الجولة (1-100)، ok = صحيحة */
export function recordRound(kind: string, n: number, ok: boolean) {
  const m = loadProg();
  const g = prog(m, kind);
  if (!g.seen.includes(n)) g.seen.push(n);
  if (ok) {
    if (!g.ok.includes(n)) g.ok.push(n);
    g.bad = g.bad.filter((x) => x !== n);
  } else if (!g.bad.includes(n)) {
    g.bad.push(n);
  }
  saveProg(m);
}

/** عدد الجولات المتقنة داخل مستوى معين (1-10) */
export function levelOk(kind: string, lvl: number): number {
  const g = loadProg()[kind];
  if (!g) return 0;
  const lo = (lvl - 1) * 10 + 1, hi = lvl * 10;
  return g.ok.filter((n) => n >= lo && n <= hi).length;
}

/** هل المستوى مفتوح؟ — الأول مفتوح، والباقي يتطلب 7/10 متقنة في المستوى السابق */
export function isUnlocked(kind: string, lvl: number): boolean {
  if (lvl <= 1) return true;
  return levelOk(kind, lvl - 1) >= 7;
}

/** أول مستوى مقفل (لزر «استئناف») */
export function nextLevel(kind: string): number {
  for (let l = 1; l <= 10; l++) if (!isUnlocked(kind, l)) return l;
  return 11;
}

export function mistakes(kind: string): number[] {
  return loadProg()[kind]?.bad ?? [];
}

export function gameDone(kind: string): number {
  return loadProg()[kind]?.seen.length ?? 0;
}

/** إجمالي الجولات المنجزة على كل الألعاب (من 900) */
export function totalDone(): number {
  return Object.values(loadProg()).reduce((s, g) => s + g.seen.length, 0);
}

export function totalOk(): number {
  return Object.values(loadProg()).reduce((s, g) => s + g.ok.length, 0);
}

/**  المستوى = عدد الجولات المتقنة (0-10) */
export function levelStars(kind: string, lvl: number): number {
  return levelOk(kind, lvl);
}
