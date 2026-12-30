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

/* 5) قراءة رمز QR في المسح الجماعي: تقسيم الصورة ومعالجة التباين */
const qrRegions = load('bsQrRegions');
const regs = qrRegions(1000, 800);
check('QR regions include four corners and center', regs.length === 5 && regs.every(r => r[0] >= 0 && r[1] >= 0 && r[0] + r[2] <= 1000 && r[1] + r[3] <= 800));
check('QR regions cover a small corner code', regs.some(r => r[0] === 0 && r[1] === 0 && r[2] >= 560 && r[3] >= 448) && regs.some(r => r[0] + r[2] >= 1000 && r[1] === 0) && regs.some(r => r[0] === 0 && r[1] + r[3] >= 800));
const qrCtx = {};
vm.createContext(qrCtx);
vm.runInContext(extractFn('bsQrGray') + '\n' + extractFn('bsQrVariant'), qrCtx);
const px = new Uint8ClampedArray(16);
for (let i = 0; i < 4; i++) { const v = i < 2 ? 90 : 180; px.set([v, v, v, 255], i * 4); }
const grayOut = qrCtx.bsQrVariant(px, 4, 2, 'gray');
const otsuOut = qrCtx.bsQrVariant(px, 4, 2, 'otsu');
check('gray variant stretches faded contrast', grayOut[0] < 40 && grayOut[12] > 215 && grayOut[3] === 255);
check('otsu variant binarizes dark and light pixels', otsuOut[0] === 0 && otsuOut[12] === 255);
check('batch scan uses robust QR finder', /var qr=await bsQrFind\(img\)/.test(html));
check('QR finder tries native detector, tiles and deep variants', /bsQrNativeRead\(img\)/.test(html) && /bsQrRegions\(W,H\)/.test(html) && /bsQrCanvasDecode\(full,true\)/.test(html) && /window\.SijilQr=\{decodePixels/.test(html));
check('sheet decoder uses enhanced QR pixel reader', /SijilQr\.decodePixels\(id\.data,300,300,true\)/.test(html));

/* 6) ظهور موارد مواكبتي: مورد بمادة الأستاذ يظهر ولو لم تطابق مواد القسم */
const resMatch = load('portalResMatchesClass');
const clsR = { id: 'c1', levelId: 'l1', branchId: 'b1', trackId: 't1' };
const setR = new Set(['s1']);
const tSetR = new Set(['s2']);
check('resource with class subject is visible', resMatch({ url: 'u', subjectId: 's1', acLevelId: 'l1', branchId: 'b1', trackId: 't1' }, clsR, setR, tSetR) === true);
check('resource with teacher subject is visible even if not in class curriculum', resMatch({ url: 'u', subjectId: 's2', acLevelId: 'l1' }, clsR, setR, tSetR) === true);
check('resource with shared scope is visible to any class', resMatch({ url: 'u', subjectId: 's1' }, clsR, setR, new Set()) === true);
check('resource without url or with foreign subject is hidden', resMatch({ subjectId: 's1' }, clsR, setR, tSetR) === false && resMatch({ url: 'u', subjectId: 's9' }, clsR, setR, tSetR) === false);
check('resource targeted to another level, branch or track is hidden', resMatch({ url: 'u', subjectId: 's1', acLevelId: 'l2' }, clsR, setR, tSetR) === false && resMatch({ url: 'u', subjectId: 's1', branchId: 'b2' }, clsR, setR, tSetR) === false && resMatch({ url: 'u', subjectId: 's1', trackId: 't2' }, clsR, setR, tSetR) === false);
check('track-scoped resource is visible to a class without a track', resMatch({ url: 'u', subjectId: 's1', trackId: 't2' }, { id: 'c0', levelId: 'l1', branchId: 'b1', trackId: '' }, setR, tSetR) === true);
check('portal snapshot uses tolerant resource matcher', /allRes\.filter\(r=>portalResMatchesClass\(r,c,classActive\[c\.id\],_resTeacherSubs\)\)/.test(html));

/* 7) بيانات مواكبتي: مواد الأستاذ والمكررة بالاسم تظهر في النقط والجدول والموارد */
const portalSrc = fs.readFileSync(path.join(__dirname, '..', 'portal-html.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, '..', 'portal-app.js'), 'utf8');
check('portal snapshot treats teacher subjects and same-name duplicates as active', /_tSubjIds\.forEach\(addId\)/.test(html) && /Array\.from\(a\)\.forEach\(addId\)/.test(html) && /_idsByName\[n\]/.test(html));
check('portal grades include subjects regardless of curriculum filter', /subsOut\.push\(\{i:String\(sid\)/.test(html) && !/if\(isGen\|\|isActiveSub\(st\.classId,sid\)\)subsOut\.push/.test(html));
check('portal schedule resolves duplicate subject ids to active subject', /_subjNameById\[_pubActId\]===nm/.test(html));
check('portal level and branch fall back to class names', /lv:\(levelMap\[cr\.levelId\]\|\|\{\}\)\.name\|\|cr\.levelName\|\|''/.test(html) && /br:\(branchMap\[cr\.branchId\]\|\|\{\}\)\.name\|\|cr\.branchName\|\|''/.test(html));
check('student schedule matches active subject by name', /an&&s\.s===an/.test(portalSrc));
check('student meta hides empty branch or level parts', /\[ST\.D\.br,ST\.D\.lv\]\.filter\(Boolean\)\.join/.test(portalSrc));

/* 8) مؤشرات الصفحة الرئيسية موحَّدة مع إحصاءات الدورات المصدرية */
const anDashSrc = extractFn('anDashData');
check('anDashData excludes feedOnly and keeps cycles 1 and 2', /!a\.feedOnly/.test(anDashSrc) && /Number\(a\.cycle\)===1\|\|Number\(a\.cycle\)===2/.test(anDashSrc));
check('anDashData uses gradeFinal per subject like _homeStatsCompute', /actSum20\(b\.act,scoreMap,att,beh,st\.id,c\)/.test(anDashSrc) && /gradeFinal\(null,aa,ea,b\.exam\.length,sub\.id\)/.test(anDashSrc));
check('anDashData weights subjects by class coefficient', /classCoeffFor\(cl\.id,subjList\)/.test(anDashSrc) && /wAvg\+=f\*coeff;wSum\+=coeff/.test(anDashSrc));
check('anDashData counts pass with passFn for average and participation', /passFn\(av\)/.test(anDashSrc) && /passFn\(pav\)/.test(anDashSrc) && !/v20>=PASS/.test(anDashSrc));
check('anDashData measures participation with partScore20 per class average', /partScore20\(st\.id,c,beh\)/.test(anDashSrc) && /const pav=cp\.sum\/cp\.n/.test(anDashSrc) && !/actVal/.test(anDashSrc));
const hscSrc = extractFn('_homeStatsCompute');
check('_homeStatsCompute measures participation with partScore20 per class average', /partScore20\(st\.id,c,behavior\|\|\[\]\)/.test(hscSrc) && /pSum\+=pTot\/pN/.test(hscSrc) && /S\.part\.avg=pCnt\?pSum\/pCnt/.test(hscSrc));
const psSrc = extractFn('partScore20');
check('partScore20 sums only the five requested components', /actFeedCount\('part'/.test(psSrc) && /actFeedCount\('hw'/.test(psSrc) && /actFeedCount\('nbp'/.test(psSrc) && /b\.type!=='positive'/.test(psSrc) && /xpBonusFor\(studentId,'',cycle,behavior\)/.test(psSrc) && !/actSumRaw|attendance|absent|late/.test(psSrc));
const psCtx = { tpForStudent: () => ({ participation: 2, partTimes: 1, homework: 1 }), actFeedCount: (k, s, c) => (c === 1 && s === 's1') ? (k === 'part' ? 2 : k === 'hw' ? 3 : k === 'nbp' ? 1.5 : 0) : 0, xpBonusFor: (s, sub, c) => (c === 1 && s === 's1') ? 0.8 : 0 };
vm.createContext(psCtx);
vm.runInContext(psSrc, psCtx);
const pvA = psCtx.partScore20('s1', 1, [{ studentId: 's1', type: 'positive', points: 1, cycle: 1 }, { studentId: 's1', type: 'negative', points: 5, cycle: 1 }, { studentId: 's2', type: 'positive', points: 2, cycle: 1 }, { studentId: 's1', type: 'positive', points: 4, cycle: 2 }]);
check('partScore20 adds participation + homework + notebook + positive behavior + motivation', Math.abs(pvA - 10.3) < 1e-9);
check('partScore20 returns null for a learner with no participation data', psCtx.partScore20('s9', 1, []) === null);
const psBig = { tpForStudent: () => ({ participation: 5, partTimes: 2, homework: 3 }), actFeedCount: () => 10, xpBonusFor: () => 5 };
vm.createContext(psBig);
vm.runInContext(psSrc, psBig);
check('partScore20 caps at 20', psBig.partScore20('s1', 1, [{ studentId: 's1', type: 'positive', points: 5, cycle: 1 }]) === 20);
check('home cards label participation effective and its components', /card\('المشاركة الفعالة','مشاركة \+ واجبات \+ دفتر \+ سلوك إيجابي \+ تحفيز/.test(html) && /متوسط المشاركة الفعالة/.test(html));
check('home cards and analytics labels use overall average', /التحصيل على المعدل العام/.test(html) && /نسبة النجاح في المعدل العام/.test(html) && /المعدل العام \/20/.test(html));

console.log('OK: ' + passed + ' checks passed');
