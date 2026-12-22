/* اختبارات انحدار بلا تبعيات: تقرأ الدوال من index.html وتشغّلها في vm */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function extractFn(name) {
  const start = html.indexOf('function ' + name + '(');
  if (start < 0) throw new Error('function not found: ' + name);
  let i = html.indexOf('{', start);
  let depth = 0;
  for (; i < html.length; i++) {
    const ch = html[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return html.slice(start, i + 1);
    }
  }
  throw new Error('unclosed function: ' + name);
}

function load(name) {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(extractFn(name), ctx);
  return ctx[name];
}

let passed = 0;
function check(label, cond) {
  if (!cond) throw new Error('FAIL: ' + label);
  passed++;
}

/* 1) مادة النموذج المحفوظ لا تُستبدل بالمادة النشطة */
const resolveSubject = load('exResolveModelSubject');
check('saved subject wins over active subject', resolveSubject('الرياضيات', 'التاريخ والجغرافيا') === 'الرياضيات');
check('active subject fills empty saved subject', resolveSubject('', 'التاريخ والجغرافيا') === 'التاريخ والجغرافيا');
check('blank saved subject is treated as empty', resolveSubject('   ', 'العلوم') === 'العلوم');
check('no active subject keeps saved subject', resolveSubject('الفيزياء', '') === 'الفيزياء');
check('empty both gives empty string', resolveSubject(null, null) === '');
check('renderExams uses exResolveModelSubject and not unconditional overwrite', /exSubject[\s\S]{0,800}exResolveModelSubject/.test(html));

/* 2) ربط أوراق الفرض يقتصر على القسم والفرض والنموذج الصحيح فقط */
const pickSeat = load('exExamSeatRecord');
const good = {
  id: 'seatingExam:cls1:exam1',
  value: { classId: 'cls1', examId: 'exam1', modelId: 'model1', seats: { r1t1s1: 's1' } },
};
const metas = [
  good,
  { id: 'seatingExam:cls2:exam1', value: { classId: 'cls2', examId: 'exam1', modelId: 'model1', seats: { r1t1s1: 's9' } } },
  { id: 'seatingExam:cls1:exam2', value: { classId: 'cls1', examId: 'exam2', modelId: 'model1', seats: { r1t1s1: 's8' } } },
  { id: 'seatingExam:cls1:exam1:x', value: { classId: 'cls1', examId: 'exam1', modelId: 'model1', seats: { r1t1s1: 's7' } } },
  { id: 'seatingExam:cls1:exam1', value: { classId: 'cls1', examId: 'exam1', modelId: 'model2', seats: { r1t1s1: 's6' } } },
  { id: 'seatingExam:cls1:exam1', value: { classId: 'cls2', examId: 'exam1', modelId: 'model1', seats: { r1t1s1: 's5' } } },
  { id: 'seatingExam:cls1:exam1', value: { classId: 'cls1', examId: 'exam2', modelId: 'model1', seats: { r1t1s1: 's4' } } },
  { id: 'seatingExam:cls1:exam1', value: { classId: 'cls1', examId: 'exam1', modelId: 'model1' } },
];
check('matching class/exam/model returns the record', pickSeat(metas, 'cls1', 'exam1', 'model1') === metas[0].value);
check('wrong class returns null', pickSeat(metas, 'cls2', 'exam1', 'model1') !== metas[0].value && pickSeat(metas, 'clsX', 'exam1', 'model1') === null);
check('wrong exam returns null', pickSeat([metas[2]], 'cls1', 'exam1', 'model1') === null);
check('wrong model returns null', pickSeat([metas[4]], 'cls1', 'exam1', 'model1') === null);
check('class mismatch inside matching key returns null', pickSeat([metas[5]], 'cls1', 'exam1', 'model1') === null);
check('exam mismatch inside matching key returns null', pickSeat([metas[6]], 'cls1', 'exam1', 'model1') === null);
check('extra key suffix is ignored', pickSeat([metas[3]], 'cls1', 'exam1', 'model1') === null);
check('missing seats returns null', pickSeat([metas[7]], 'cls1', 'exam1', 'model1') === null);
check('any missing argument returns null', pickSeat(metas, '', 'exam1', 'model1') === null && pickSeat(metas, 'cls1', '', 'model1') === null && pickSeat(metas, 'cls1', 'exam1', '') === null);
check('no records returns null', pickSeat(null, 'cls1', 'exam1', 'model1') === null);
check('exDsGenerate uses exExamSeatRecord with selected exam', /exExamSeatRecord\(metas,cls\.id,exPick,EX\.cur\.id\)/.test(html));

/* 2b) ترويسة ورقة الفرض: اسم كامل ورقم مسار ومستوى وقسم وصف/طاولة فقط */
const bandCtx = { exEsc: v => String(v == null ? '' : v), exQrSvg: () => '', cstripHtml: () => '' };
vm.createContext(bandCtx);
vm.runInContext(extractFn('exStudentBand'), bandCtx);
const band = bandCtx.exStudentBand({ name: 'سراخي عبد الله', externalId: 'D138135554' }, { name: '2BACLSHF3', levelName: 'الثانية باك' }, 1, { row: 2, table: 1, seatNo: 1, side: 'الأيمن' });
check('band shows full name and isolated code', band.includes('سراخي عبد الله') && band.includes('D138135554') && /unicode-bidi:isolate/.test(band));
check('band shows class and level', band.includes('القسم: 2BACLSHF3') && band.includes('المستوى: الثانية باك'));
check('band shows row, table and seat side', band.includes('الصف 2 — الطاولة 1 — المقعد الأيمن') && !/نقطة بداية|الفرض المعتمد|المادة:/.test(band));
check('band has no exam-title/desc/num extra data', !/الفرض المحروس رقم|الأسئلة:|الوثائق:/.test(band));
const seatFn = load('exSeatInfoFor');
const seat = seatFn({ r2t3s1: 's1' }, 's1');
const seatL = seatFn({ r2t3s2: 's2' }, 's2');
check('seat info returns row, table and side from seat key', seat && seat.row === 2 && seat.table === 3 && seat.side === 'الأيمن' && seatL && seatL.side === 'الأيسر');
check('band shows left seat side', bandCtx.exStudentBand({ name: 'تلميذ' }, { name: 'ق' }, 1, seatL).includes('الصف 2 — الطاولة 3 — المقعد الأيسر'));
check('seat info returns null for unseated student', seatFn({ r2t3s1: 's1' }, 's9') === null);
check('exDsGenerate uses class level only, not model header level', /const levelName=lv\[cls\.levelId\]\|\|cls\.levelName\|\|''/.test(html));

/* 3) تمييز مستوى الثانية باك لترحيل نقط العناية بالدفتر */
const bacCtx = {};
vm.createContext(bacCtx);
vm.runInContext(extractFn('nbNormAr') + '\n' + extractFn('nbIsSecondBac'), bacCtx);
const isBac2 = bacCtx.nbIsSecondBac;
check('الثانية باك is detected', isBac2('الثانية باك', '') === true);
check('الثانية بكالوريا is detected', isBac2('الثانية بكالوريا', '') === true);
check('2BAC class name is detected', isBac2('', '2BACLSHF3') === true);
check('الأولى باك is not detected', isBac2('الأولى باك', '1BAC') === false);
check('الجذوع المشتركة is not detected', isBac2('الجذوع المشتركة', 'TCSF 7') === false);
check('startup calls migrateNotebookPointsBac after freeze', /freezeNotebookPoints\(\)[\s\S]{0,300}migrateNotebookPointsBac\(\)/.test(html));
check('bac migration checks appMeta marker before running', /nbBacPointOneMigration[\s\S]{0,120}done\.value\.done\)return 0/.test(html));
check('bac migration writes appMeta marker after running', /await DB\.put\('appMeta',\{id:MARK,value:\{done:true/.test(html));

/* 4) فضاء إجابة المقال بلا حد أقصى */
const ansMm = load('exAnsMm');
check('answer space has no 300mm upper cap', ansMm(450) === 450 && ansMm('1200') === 1200 && ansMm(5000) === 5000);
check('answer space still treats 0 and blank properly', ansMm(0) === 0 && ansMm('') === null && ansMm(null) === null);
check('answer space number inputs have no 300 max', !/id="exAnsNum"[^>]*max="300"/.test(html) && !/data-k=\\"questions\.'\+i\+'\.ansH\\"[^>]*max="300"/.test(html) && !/id="exAnsNum"[^>]*max=/.test(html));
check('exSyncAnsBar grows slider max with value', /r\.max=Math\.max\(300,g\|\|0\)/.test(html));
check('per-question slider grows max with value', /sl\.max=Math\.max\(300,rv\)/.test(html));

console.log('OK: ' + passed + ' checks passed');
