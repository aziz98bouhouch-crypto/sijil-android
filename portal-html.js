// Single source of truth for the student portal SPA.
// Served by the teacher (main.js) over LAN and bundled as the Android student app's index.html.
// NOTE: this whole document is one JS template literal. Inside it, do NOT use backticks or ${.
module.exports = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0f766e"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="مواكبتي"><meta name="format-detection" content="telephone=no"><link rel="apple-touch-icon" href="logo.png"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="logo.png"><title>مواكبتي</title><style>
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:radial-gradient(1200px 600px at 100% -10%,#dbeafe,transparent),radial-gradient(900px 500px at -10% 20%,#ccfbf1,transparent),#eef2f7;color:#0f172a;min-height:100vh;min-height:100dvh;display:flex;justify-content:center;padding:14px 14px calc(88px + env(safe-area-inset-bottom,0px));-webkit-user-select:none;user-select:none;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}
input,textarea{user-select:text;-webkit-user-select:text}
.wrap{width:100%;max-width:660px;position:relative;z-index:1}
.brand{display:flex;align-items:center;gap:12px;margin:0 0 14px auto;max-width:360px}
.brand .logo{width:52px;height:52px;border-radius:14px;background:#fff;object-fit:contain;box-shadow:0 4px 14px rgba(79,124,255,.28);flex-shrink:0;animation:spfloat 3.2s ease-in-out infinite}
.brand .btext{min-width:0;flex:1}
.brand .bname{font-family:'Sakkal Majalla','Traditional Arabic','Amiri','Noto Naskh Arabic',serif;font-size:36px;font-weight:800;line-height:1;letter-spacing:.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:linear-gradient(135deg,#4f7cff,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.brand small{display:block;color:#64748b;font-size:11px;font-weight:600;margin-top:3px}
.card{background:#fff;border-radius:16px;padding:15px;box-shadow:0 2px 10px rgba(15,23,42,.07);margin-bottom:12px;border:1px solid #eef2f7}
label{display:block;font-weight:600;margin-bottom:6px;font-size:13px}
input,select{width:100%;padding:11px;border:1px solid #cbd5e1;border-radius:11px;font-size:15px;margin-bottom:8px;background:#fff}
button{width:100%;padding:11px;border:0;border-radius:11px;background:#0f766e;color:#fff;font-size:15px;font-weight:600;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;display:inline-flex;align-items:center;justify-content:center;gap:8px}
button.secondary{background:#eef2f7;color:#0f172a}
button svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.row2{display:flex;gap:8px}
.err{color:#dc2626;font-size:13px;margin-top:6px;display:none}
.modes{display:flex;gap:6px;margin-bottom:10px}
.modes button{padding:8px;font-size:12px;background:#eef2f7;color:#334155;border-radius:9px}
.modes button.on{background:#0f766e;color:#fff}
.banner{display:none;font-size:12px;text-align:center;padding:8px;border-radius:11px;margin-bottom:10px;background:#fef3c7;color:#92400e}
.banner.off{display:block}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.kpis.k4{grid-template-columns:repeat(2,1fr)}
.kpi{background:linear-gradient(180deg,#f8fafc,#f1f5f9);border:1px solid #e2e8f0;border-radius:13px;padding:10px;text-align:center}
.kpi b{display:block;font-size:17px}
.kpi span{font-size:10px;color:#475569}
.meta{font-size:12px;color:#334155;margin-bottom:8px;text-align:center}
h3{font-size:13px;color:#0f766e;margin:4px 0 10px;display:flex;align-items:center;gap:6px}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{padding:8px 5px;border-bottom:1px solid #eef2f7;text-align:center}
th{background:#f1f5f9;color:#334155;font-weight:700}
.pass{color:#15803d;font-weight:700}
.fail{color:#dc2626;font-weight:700}
.att{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:12px;text-align:center}
.att b{display:block;font-size:16px;color:#0f172a}
.hwrow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:7px;font-size:13px}
.hwrow.soon{border-color:#f59e0b;background:#fffbeb}
.hwrow.late{border-color:#dc2626;background:#fef2f2}
.hwsub{margin:-3px 0 9px;padding:0 2px}
.hwsub .hwsend{border:1px solid #4f7cff;background:#eef4ff;color:#1d4ed8;font-weight:800;font-size:12px;padding:6px 11px;border-radius:10px;cursor:pointer;font-family:inherit}
.hwsub .hwsend:active{transform:scale(.98)}
.hwsub .hwsend[disabled]{opacity:.55;border-color:#cbd5e1;background:#f1f5f9;color:#475569}
.hwpanel{margin-top:7px;border:1px dashed #94a3b8;border-radius:12px;padding:9px;background:rgba(148,163,184,.07)}
.hwpanel .hint{font-size:11.5px;color:#64748b;margin-bottom:7px;line-height:1.7}
.hwpick{display:inline-flex;align-items:center;gap:7px;border:1px solid #4f7cff;background:#4f7cff;color:#fff;font-weight:800;font-size:12.5px;padding:8px 13px;border-radius:10px;cursor:pointer}
.hwthumbs{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}
.hwthumb{position:relative;width:74px;height:74px;border-radius:9px;overflow:hidden;border:1px solid #cbd5e1}
.hwthumb img{width:100%;height:100%;object-fit:cover;display:block}
.hwthumb button{position:absolute;top:0;left:0;width:20px;height:20px;border:0;border-radius:0 0 7px 0;background:rgba(220,38,38,.92);color:#fff;font-size:12px;line-height:1;cursor:pointer}
.hwnote{width:100%;margin-top:8px;padding:7px 9px;border:1px solid #cbd5e1;border-radius:9px;font-family:inherit;font-size:12.5px;box-sizing:border-box;resize:vertical;min-height:44px}
.hwgo{margin-top:8px}
.hwmsg{margin-top:7px;font-size:12px;font-weight:700}
.hwmsg.ok{color:#15803d}.hwmsg.err{color:#b91c1c}.hwmsg.wait{color:#b45309}
.hwdone{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#15803d;background:#dcfce7;border-radius:9px;padding:5px 10px}
.hwwait{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#b45309;background:#fef3c7;border-radius:9px;padding:5px 10px}
html.dark .hwsub .hwsend{background:#1e3a8a;color:#dbeafe;border-color:#3b82f6}
html.dark .hwpanel{background:rgba(51,65,85,.35);border-color:#475569}
html.dark .hwpick{background:#2563eb;border-color:#2563eb}
html.dark .hwnote{background:#0f172a;color:#e2e8f0;border-color:#334155}
html.dark .hwthumb{border-color:#334155}
.cd{font-size:11px;font-weight:700;white-space:nowrap}
.done{color:#15803d}.pend{color:#b45309}
.none{color:#94a3b8;font-size:13px;text-align:center;padding:10px}
.headrow{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;row-gap:6px}
.nm{font-weight:800;font-size:15px;display:flex;align-items:center;gap:7px}
.nm svg{width:18px;height:18px;stroke:#0f766e;fill:none;stroke-width:2}
.nm .logo{width:32px;height:32px;border-radius:9px;background:#fff;object-fit:contain;box-shadow:0 1px 5px rgba(0,0,0,.16),0 0 0 2px rgba(79,124,255,.22)}
.daysec{margin-bottom:10px}
.daysec .dh{background:linear-gradient(90deg,#0f766e,#0d9488);color:#fff;font-size:12px;font-weight:700;padding:6px 12px;border-radius:10px 10px 0 0}
.slotrow{display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid #eef2f7;font-size:13px}
.slotrow .t{color:#64748b;font-size:12px;direction:ltr}
.lesson{display:flex;align-items:center;gap:12px;padding:11px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:8px;text-decoration:none;color:#0f172a;background:#fff}
.lesson .ic{width:38px;height:38px;border-radius:11px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.lesson .ic svg{width:20px;height:20px;stroke:#0f766e;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lesson b{font-size:13px;display:block}
.lesson small{color:#64748b;font-size:11px}
nav.tabs{position:fixed;bottom:0;left:0;right:0;background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid #e2e8f0;box-shadow:0 -4px 16px rgba(15,23,42,.08);z-index:50;display:flex;max-width:660px;margin:0 auto;padding-bottom:env(safe-area-inset-bottom,0)}
nav.tabs button{border-radius:0;background:none;color:#94a3b8;font-size:10px;font-weight:700;padding:8px 2px;display:flex;flex-direction:column;gap:3px;align-items:center;position:relative}
nav.tabs button svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
nav.tabs button.on{color:#0f766e}
.dot{position:absolute;top:6px;left:26%;width:8px;height:8px;background:#dc2626;border-radius:50%;display:none;border:2px solid #fff}
.page{display:none}.page.on{display:block}
/* ===== سلم المواكبة + سلسلة الالتزام + لعبة المفاهيم ===== */
.lad-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.lad-badge{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:22px;background:#ecfdf5;border:1px solid #99f6e4;flex:0 0 46px}
.lad-name{font-size:15px;font-weight:800;color:#0f172a}
.lad-sub{font-size:11.5px;color:#64748b;line-height:1.6}
.lad-bar{height:12px;border-radius:99px;background:#e2e8f0;overflow:hidden;margin:8px 0 6px}
.lad-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#0f766e,#14b8a6);transition:width .5s ease}
.lad-pts{font-size:11.5px;color:#334155;display:flex;justify-content:space-between;gap:8px}
.lad-mets{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.lad-met{background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:8px;text-align:center}
.lad-met b{display:block;font-size:15px;color:#0f172a}
.lad-met span{font-size:10.5px;color:#64748b}
.lad-hint{font-size:12px;color:#0f766e;background:#ecfdf5;border:1px solid #ccfbf1;border-radius:12px;padding:8px 10px;margin-top:10px;line-height:1.7}
.streak{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px;padding:9px 10px;border-radius:12px;border:1px dashed #fcd34d;background:#fffbeb;font-size:12px;color:#92400e;line-height:1.7}
.streak b{font-size:16px}
.game-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.game-lv{display:flex;gap:6px;flex-wrap:wrap}
.game-lv button{font-size:11.5px;padding:6px 10px;border-radius:99px;border:1px solid #e2e8f0;background:#fff;color:#475569;font-weight:700}
.game-lv button.on{background:#0f766e;border-color:#0f766e;color:#fff}
.game-clock{margin-inline-start:auto;font-weight:800;font-size:14px;color:#0f766e;background:#ecfdf5;border:1px solid #ccfbf1;border-radius:10px;padding:4px 10px;min-width:62px;text-align:center}
.game-clock.low{color:#b91c1c;background:#fef2f2;border-color:#fecaca}
.game-tip{font-size:11.5px;color:#64748b;margin-bottom:8px;line-height:1.7}
.game-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gcol{display:flex;flex-direction:column;gap:8px;min-width:0}
.gcol h4{margin:0 0 2px;font-size:11px;color:#94a3b8;font-weight:700;text-align:center}
.gtile{width:100%;text-align:center;font:inherit;font-size:12px;font-weight:700;line-height:1.5;padding:10px 8px;border-radius:12px;border:1.5px solid #e2e8f0;background:#fff;color:#0f172a;cursor:pointer;transition:transform .12s ease,border-color .15s,background .15s;min-height:52px;display:flex;align-items:center;justify-content:center;overflow-wrap:anywhere}
.gtile:active{transform:scale(.97)}
.gtile.sel{border-color:#0f766e;background:#ecfdf5;color:#0f766e;box-shadow:0 0 0 3px rgba(15,118,110,.12)}
.gtile.ok{border-color:#34d399;background:#ecfdf5;color:#047857;opacity:.6;cursor:default}
.gtile.bad{border-color:#fca5a5;background:#fef2f2;color:#b91c1c;animation:gshake .28s}
@keyframes gshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.game-fb{font-size:12px;line-height:1.7;margin-top:10px;padding:8px 10px;border-radius:12px;background:#f8fafc;border:1px solid #eef2f7;color:#334155;min-height:38px}
.game-fb.ok{background:#ecfdf5;border-color:#ccfbf1;color:#047857}
.game-fb.no{background:#fef2f2;border-color:#fecaca;color:#b91c1c}
.game-res{margin-top:10px;border-radius:14px;border:1px solid #e2e8f0;background:#f8fafc;padding:12px;text-align:center}
.game-res b{font-size:15px;color:#0f172a;display:block;margin-bottom:2px}
.game-res .stars{font-size:22px;letter-spacing:3px;color:#f59e0b;margin:4px 0}
.game-res .gbtns{display:flex;gap:8px;margin-top:10px}
.game-res .gbtns button{flex:1;font-size:12.5px}
.gstats{display:flex;gap:10px;justify-content:center;font-size:11.5px;color:#64748b;margin-top:4px;flex-wrap:wrap}
html.dark .lad-badge{background:#134e4a;border-color:#115e59}
html.dark .lad-name{color:#e2e8f0}
html.dark .lad-bar{background:#334155}
html.dark .lad-met{background:#0f172a;border-color:#334155}
html.dark .lad-met b{color:#e2e8f0}
html.dark .gtile{background:#0f172a;border-color:#334155;color:#e2e8f0}
html.dark .gtile.sel{background:#134e4a;border-color:#14b8a6;color:#5eead4}
html.dark .gtile.ok{background:#064e3b;border-color:#059669;color:#6ee7b7}
html.dark .gtile.bad{background:#4c1d24;border-color:#b91c1c;color:#fca5a5}
html.dark .game-lv button{background:#0f172a;border-color:#334155;color:#cbd5e1}
html.dark .game-lv button.on{background:#0f766e;border-color:#14b8a6;color:#fff}
html.dark .game-clock{background:#134e4a;border-color:#115e59;color:#5eead4}
html.dark .game-fb{background:#0f172a;border-color:#334155;color:#cbd5e1}
html.dark .game-res{background:#0f172a;border-color:#334155}
html.dark .game-res b{color:#e2e8f0}
html.dark .streak{background:#3b2c12;border-color:#78350f;color:#fcd34d}
html.dark .lad-hint{background:#134e4a;border-color:#115e59;color:#5eead4}
.chart{width:100%;height:160px}
.lock{display:inline-flex;align-items:center;gap:4px;font-size:10px;opacity:.9}
.lock svg{width:12px;height:12px;stroke:#fff;fill:none;stroke-width:2}
@media(max-width:440px){.kpis{grid-template-columns:1fr 1fr 1fr}}
#bgSym{position:fixed;inset:0;overflow:hidden;z-index:0;pointer-events:none}
#bgSym span{position:absolute;font-weight:800;line-height:1;will-change:transform;animation:drift linear infinite}
@keyframes drift{0%{transform:translate(0,0) rotate(0deg)}50%{transform:translate(14px,-34px) rotate(180deg)}100%{transform:translate(0,0) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#bgSym span{animation:none}}
@keyframes spinr{to{transform:rotate(360deg)}}
#refreshBtn.spin svg{animation:spinr .8s linear infinite}
#splash{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#4f7cff,#8b5cf6);color:#fff;text-align:center;transition:opacity .5s ease,visibility .5s}
#splash.gone{opacity:0;visibility:hidden;pointer-events:none}
.sp-in{display:flex;flex-direction:column;align-items:center;gap:8px;animation:sppop .7s cubic-bezier(.2,.8,.2,1) both}
.sp-logo{width:96px;height:96px;border-radius:24px;background:#fff;object-fit:contain;box-shadow:0 14px 44px rgba(0,0,0,.3);animation:spfloat 2.6s ease-in-out infinite}
.sp-name{font-family:'Sakkal Majalla','Traditional Arabic','Amiri','Noto Naskh Arabic',serif;font-size:34px;font-weight:800;letter-spacing:.5px;margin-top:4px}
.sp-tag{font-size:12px;opacity:.85}
.sp-bar{margin-top:12px;width:130px;height:4px;border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden}
.sp-bar i{display:block;height:100%;width:40%;border-radius:99px;background:#fff;animation:spbar 1.1s ease-in-out infinite}
@keyframes sppop{0%{transform:scale(.82);opacity:0}100%{transform:scale(1);opacity:1}}
@keyframes spfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes spbar{0%{transform:translateX(-130%)}100%{transform:translateX(330%)}}
@media(prefers-reduced-motion:reduce){.sp-in,.sp-logo,.sp-bar i,.brand .logo{animation:none}}
.sub1{display:grid;gap:7px;margin:2px 0 10px}
.sub1 .sr{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;font-size:13px;background:#fff}
.sub1 .sr b{font-size:17px}
.beh{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.beh div{background:linear-gradient(180deg,#f8fafc,#f1f5f9);border:1px solid #e2e8f0;border-radius:13px;padding:9px 6px;text-align:center}
.beh b{display:block;font-size:19px;color:#dc2626}
.beh b.pos{color:#15803d}
.beh span{font-size:10.5px;color:#475569}
.wcard{border-radius:14px;padding:12px 14px;margin-bottom:12px;border:1px solid #fde68a;background:linear-gradient(180deg,#fffbeb,#fef3c7);color:#78350f}
.wcard.t2{border-color:#fecaca;background:linear-gradient(180deg,#fff1f2,#fee2e2);color:#7f1d1d}
.wtitle{font-weight:800;font-size:14px;margin-bottom:6px}
.wmsg{font-size:13px;line-height:1.75}
.ww{font-size:12px;margin-top:7px;opacity:.88;font-weight:600}
.wfoot{font-size:11px;margin-top:8px;opacity:.75}
.wstats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
.wstats div{background:rgba(255,255,255,.6);border:1px solid rgba(0,0,0,.05);border-radius:10px;padding:7px 4px;text-align:center}
.wstats b{display:block;font-size:16px}
.wstats b.neg{color:#dc2626}
.wstats span{font-size:10px}
.wsteps{margin:8px 0 0;padding-inline-start:18px;font-size:12.5px;line-height:1.9}
.suprow{display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:7px}
.suprow .ty{font-size:10px;font-weight:800;padding:3px 9px;border-radius:99px;flex-shrink:0}
.suprow .ty.sp{background:#ccfbf1;color:#0f766e}
.suprow .ty.ca{background:#fef3c7;color:#92400e}
.suprow b{font-size:13px;display:block}
.suprow small{color:#64748b;font-size:11px}
.dg{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7;font-size:12.5px}
.dg b{text-align:right;max-width:56%;font-weight:700;color:#0f172a}
.evbar{display:flex;align-items:flex-end;gap:3px;height:104px;margin:8px 0 2px}
.evbar i{flex:1 1 0;min-width:5px;background:linear-gradient(180deg,#14b8a6,#0f766e);border-radius:4px 4px 0 0;display:block}
.evbar i.zero{background:#e2e8f0}
.evnote{font-size:11.5px;color:#475569;margin-top:7px;line-height:1.7}
.trend{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;padding:5px 11px;border-radius:99px;margin-bottom:4px}
.trend.up{background:#dcfce7;color:#15803d}
.trend.down{background:#fee2e2;color:#b91c1c}
.trend.flat{background:#eef2f7;color:#475569}
.kpi b.pass{color:#15803d}
.fresh{display:none;font-size:11px;text-align:center;margin-top:4px;color:#64748b}
.fresh.on{display:block}
.fresh.warn{background:#fef3c7;color:#92400e;border-radius:9px;padding:6px 8px;font-weight:700}
.atbar{display:flex;flex-wrap:wrap;gap:3px;margin-top:10px}
.atbar i{width:14px;height:14px;border-radius:4px;background:#e2e8f0;display:block}
.atbar i.act{background:linear-gradient(135deg,#14b8a6,#0f766e)}
.atbar i.abs{background:#dc2626}
.atnote{font-size:11.5px;color:#475569;margin-top:6px}
.vbest{display:flex;gap:7px;margin-top:10px}
.vbest>div{flex:1;background:#f8fafc;border:1px solid #e2e8f0;border-radius:11px;padding:7px 4px;text-align:center}
.vbest b{display:block;font-size:16px}
.vbest span{font-size:10px;color:#475569}
.vbest .hi b{color:#15803d}
.vbest .lo b{color:#dc2626}
.updn{font-weight:800;font-size:11px;margin-inline-start:6px}
.updn.u{color:#15803d}
.updn.d{color:#dc2626}
.updn.f{color:#94a3b8}
.hwsum{display:none;font-size:12px;font-weight:700;padding:8px 10px;border-radius:11px;margin-bottom:9px;background:#f1f5f9;color:#334155}
.hwsum.on{display:block}
.hwsum.warn{background:#fef2f2;color:#b91c1c}
.hwsum.good{background:#dcfce7;color:#15803d}
.copybtn{width:100%;margin-top:8px}
@media(max-width:440px){.vbest b{font-size:15px}}
#printHead{display:none}
.rankline{text-align:center;margin:0 0 10px}
#celebrateReplay{display:none;width:auto;margin:0 auto 10px;padding:7px 14px;font-size:12px}
#celebrateReplay.on{display:inline-flex}
.celebrate{position:fixed;inset:0;z-index:9000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.62);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}
.celebrate.on{display:flex}
.celebrate-card{position:relative;width:min(100%,380px);max-height:calc(100dvh - 40px);overflow:auto;background:linear-gradient(180deg,#fff,#f0fdfa);border:1px solid rgba(255,255,255,.8);border-radius:26px;padding:22px 20px 20px;text-align:center;box-shadow:0 24px 70px rgba(15,23,42,.35);animation:celebratePop .45s cubic-bezier(.2,.9,.25,1.15) both}
.celebrate-x{position:absolute;top:10px;inset-inline-end:10px;width:34px;height:34px;padding:0;border-radius:50%;background:#e2e8f0;color:#334155;font-size:22px;line-height:1}
.celebrate-character{width:170px;height:155px;margin:0 auto 2px;animation:celebrateFloat 2.4s ease-in-out infinite}
.celebrate-character svg{width:100%;height:100%;overflow:visible}
.celebrate-card h2{display:block;margin:4px 0 8px;color:#0f766e;font-size:24px;line-height:1.35}
.celebrate-card p{color:#334155;font-size:15px;line-height:1.9;margin:0 0 12px}
.celebrate-reasons{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0 0 16px}
.celebrate-reasons span{padding:5px 10px;border-radius:99px;background:#ccfbf1;color:#0f766e;font-size:11px;font-weight:800}
.celebrate.tier-3 .celebrate-card{background:linear-gradient(180deg,#fffbeb,#ecfdf5)}
.celebrate.tier-3 .celebrate-card h2{color:#b45309}
.celebrate.tier-2 .celebrate-card{background:linear-gradient(180deg,#eff6ff,#f0fdfa)}
html.dark .celebrate-card{background:linear-gradient(180deg,#1e293b,#0f172a);border-color:#334155}
html.dark .celebrate-card p{color:#cbd5e1}
html.dark .celebrate-card h2{color:#5eead4}
html.dark .celebrate-reasons span{background:#134e4a;color:#99f6e4}
@keyframes celebratePop{0%{transform:scale(.78) translateY(22px);opacity:0}100%{transform:scale(1) translateY(0);opacity:1}}
@keyframes celebrateFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-7px) rotate(1deg)}}
@media(max-height:700px){.celebrate-card{padding:12px 16px 14px}.celebrate-character{width:126px;height:112px}.celebrate-card h2{font-size:22px;margin:2px 0 6px}.celebrate-card p{font-size:14px;line-height:1.7;margin-bottom:9px}.celebrate-reasons{margin-bottom:10px}}
@media(prefers-reduced-motion:reduce){.celebrate-card,.celebrate-character{animation:none}}
.note{border-inline-start:4px solid #f59e0b;background:#fffbeb}
.printbtn{margin-top:10px}
#dot-hw{min-width:16px;height:16px;padding:0 4px;border-radius:99px;font-size:9px;font-weight:800;color:#fff;align-items:center;justify-content:center;line-height:1;top:4px;left:20%}
.todaybdg{background:rgba(255,255,255,.28);padding:1px 8px;border-radius:99px;font-size:10px;margin-inline-start:6px}
.daysec.today .dh{background:linear-gradient(90deg,#b45309,#f59e0b)}
.slotrow.now{background:#ecfdf5;border-inline-start:3px solid #0f766e}
.slotrow.next{background:#fffbeb;border-inline-start:3px solid #f59e0b}
.slotbdg{font-size:10px;font-weight:700;padding:1px 7px;border-radius:99px;background:#0f766e;color:#fff;margin-inline-start:6px}
.slotrow.next .slotbdg{background:#f59e0b}
html.dark body{background:radial-gradient(1200px 600px at 100% -10%,#1e293b,transparent),radial-gradient(900px 500px at -10% 20%,#134e4a,transparent),#0f172a;color:#e2e8f0}
html.dark .card{background:#1e293b;border-color:#334155;box-shadow:0 2px 10px rgba(0,0,0,.4)}
html.dark input,html.dark select,html.dark textarea{background:#0f172a;border-color:#475569;color:#e2e8f0}
html.dark button.secondary{background:#334155;color:#e2e8f0}
html.dark label{color:#cbd5e1}
html.dark th{background:#334155;color:#cbd5e1}
html.dark td{border-color:#334155}
html.dark .kpi{background:#0f172a;border-color:#334155}
html.dark .kpi span{color:#94a3b8}
html.dark .meta{color:#cbd5e1}
html.dark h3{color:#5eead4}
html.dark .nm{color:#e2e8f0}
html.dark .att b{color:#e2e8f0}
html.dark .hwrow{border-color:#334155;background:#0f172a}
html.dark .hwrow.soon{background:#422006;border-color:#f59e0b}
html.dark .hwrow.late{background:#450a0a;border-color:#dc2626}
html.dark .hwsum{background:#334155;color:#cbd5e1}
html.dark .hwsum.warn{background:#450a0a;color:#fca5a5}
html.dark .hwsum.good{background:#052e16;color:#86efac}
html.dark .slotrow{border-color:#334155}
html.dark .slotrow .t{color:#94a3b8}
html.dark .slotrow.now{background:#052e16}
html.dark .slotrow.next{background:#422006}
html.dark .sub1 .sr{background:#0f172a;border-color:#334155}
html.dark .beh div{background:#0f172a;border-color:#334155}
html.dark .beh span{color:#94a3b8}
html.dark .wcard{background:linear-gradient(180deg,#451a03,#451a03);border-color:#92400e;color:#fcd34d}
html.dark .wcard.t2{background:linear-gradient(180deg,#450a0a,#450a0a);border-color:#991b1b;color:#fca5a5}
html.dark .wstats div{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.08)}
html.dark .suprow{border-color:#334155}
html.dark .suprow small{color:#94a3b8}
html.dark .lesson{background:#0f172a;border-color:#334155;color:#e2e8f0}
html.dark .lesson small{color:#94a3b8}
html.dark .lesson .ic{background:#334155}
html.dark .evnote{color:#94a3b8}
html.dark .dg{border-color:#334155}
html.dark .dg b{color:#e2e8f0}
html.dark .fresh{color:#94a3b8}
html.dark .vbest>div{background:#0f172a;border-color:#334155}
html.dark .vbest span{color:#94a3b8}
html.dark .atbar i{background:#334155}
html.dark .none{color:#64748b}
html.dark .brand small{color:#94a3b8}
html.dark nav.tabs{background:rgba(15,23,42,.92);border-color:#334155}
html.dark .note{background:#422006;border-color:#f59e0b}
html.dark .trend.flat{background:#334155;color:#cbd5e1}
@media print{
body{background:#fff!important;padding:0!important;display:block!important;color:#000!important}
#splash,#bgSym,nav.tabs,#auth,.banner,#diagBox,.fresh,.lock,button,.printbtn,.celebrate{display:none!important}
.wrap{max-width:100%!important;width:100%!important}
.page{display:none!important}
#pg-grades{display:block!important}
.card{box-shadow:none!important;border:1px solid #bbb!important;break-inside:avoid;margin-bottom:10px}
#printHead{display:block!important;text-align:center;margin-bottom:12px}
#printHead .ph-inst{font-size:14px;font-weight:700}
#printHead .ph-title{font-size:20px;font-weight:800;margin:4px 0}
#printHead .ph-name{font-size:15px;font-weight:700}
#printHead .ph-meta{font-size:12px;color:#333;margin-top:2px}
.brand{margin:0 auto 10px}
th{background:#eee!important;color:#000!important}
td{border-color:#999!important}
.kpi{background:#f5f5f5!important;border-color:#999!important}
a{color:#000!important;text-decoration:none}
}
/* ===== واجهة 2026: ترويسة بنفسجية + بطاقات داثرية ===== */
body{background:#f3f0fb}
.appbar{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#4c1d95,#7c3aed);color:#fff;border-radius:0 0 24px 24px;padding:12px 14px 14px;margin:-14px -14px 12px;box-shadow:0 10px 24px rgba(76,29,149,.22)}
.ab-brand{display:flex;align-items:center;gap:8px;min-width:0}
.ab-logo{width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,.18);padding:3px;object-fit:contain;flex:none}
.ab-name{font-weight:800;font-size:15px;line-height:1.15;white-space:nowrap}
.ab-tag{flex:1;text-align:center;font-size:11.5px;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ab-bell{width:32px;height:32px;min-width:32px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);color:#fff;padding:0}
.ab-bell svg{width:17px;height:17px}
.ab-pro{font-size:8.5px;font-weight:800;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.45);border-radius:5px;padding:1px 4px;margin-inline-start:4px;vertical-align:middle}
.idcard{background:#fff;border-radius:20px;padding:14px;box-shadow:0 6px 18px rgba(20,16,38,.07);border:1px solid #efeaf9;margin-bottom:12px}
.idtop{display:flex;align-items:center;gap:10px}
.idava{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:800;font-size:18px;color:#fff;background:linear-gradient(135deg,#6d28d9,#a78bfa)}
.idinfo{min-width:0;flex:1}
.idname{font-weight:800;font-size:15px;color:#141026}
.idmeta{font-size:11.5px;color:#6b6784;margin-top:2px}
.idacts{display:flex;gap:6px;margin-top:10px}
.idacts button{flex:1;font-size:12px;font-weight:700;padding:8px 4px;border-radius:12px;background:#f5f2fc;color:#4c1d95;border:1px solid #e9e3f8}
.idacts button svg{width:15px;height:15px}
.gaugecard{background:#fff;border-radius:22px;padding:16px;text-align:center;box-shadow:0 6px 20px rgba(20,16,38,.07);border:1px solid #efeaf9;margin-bottom:12px}
.ring{--p:0;width:172px;height:172px;border-radius:50%;margin:2px auto 8px;display:grid;place-items:center;background:conic-gradient(from -90deg,#6d28d9 calc(var(--p)*1%),#ece8f7 0);position:relative}
.ring::after{content:"";position:absolute;inset:14px;border-radius:50%;background:#fff}
.ring-in{position:relative;z-index:1;display:grid;gap:2px}
.ring-in b{font-size:30px;font-weight:800;color:#141026;line-height:1}
.ring-in small{font-size:11px;color:#6b6784}
.ringline{font-size:12px;color:#6b6784;margin-bottom:8px}
.ghostbtn{width:100%;background:#f5f2fc;color:#4c1d95;border:1px solid #e9e3f8;border-radius:14px;font-weight:700;font-size:13px;padding:11px;margin-top:6px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tile{background:#fff;border:1px solid #efeaf9;border-radius:16px;padding:12px 10px;text-align:center;box-shadow:0 4px 12px rgba(20,16,38,.05)}
.tile b{display:block;font-size:20px;font-weight:800;color:#141026}
.tile span{font-size:11px;color:#6b6784}
.tile.s1 b{color:#6d28d9}.tile.s2 b{color:#16a34a}.tile.s3 b{color:#d97706}.tile.s4 b{color:#0e7490}
.chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;-webkit-overflow-scrolling:touch}
.chips button{flex:none;width:auto;font-size:12px;font-weight:700;padding:7px 14px;border-radius:12px;background:#f5f2fc;color:#4c1d95;border:1px solid #e9e3f8}
.chips button.on{background:#6d28d9;color:#fff;border-color:#6d28d9}
.lesson{display:flex;gap:10px;align-items:center;padding:10px;border:1px solid #efeaf9;border-radius:14px;margin-bottom:8px;text-decoration:none;color:inherit;background:#fff}
.lesson .ic{width:36px;height:36px;flex:none;border-radius:11px;display:grid;place-items:center;background:#f5f2fc;color:#6d28d9}
.lesson .ic svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2}
.lesson small{display:block;color:#6b6784;font-size:11px;margin-top:2px}
nav.tabs{background:rgba(255,255,255,.96);border-top:1px solid #efeaf9}
nav.tabs button{color:#8b86a3}
nav.tabs button.on{color:#6d28d9}
nav.tabs button.on::before{content:"";position:absolute;top:2px;left:50%;transform:translateX(-50%);width:20px;height:3px;border-radius:0 0 4px 4px;background:#6d28d9}
html.dark body{background:#0f0c1d}
html.dark .idcard,html.dark .gaugecard,html.dark .tile,html.dark .lesson{background:#171233;border-color:#2c2547;color:#eae7f7}
html.dark .ring{background:conic-gradient(from -90deg,#8b5cf6 calc(var(--p)*1%),#2c2547 0)}
html.dark .ring::after{background:#171233}
html.dark .idname,html.dark .ring-in b,html.dark .tile b{color:#eae7f7}
html.dark .idacts button,html.dark .chips button,html.dark .ghostbtn{background:#221a45;border-color:#382f5c;color:#c4b5fd}
.brand{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#4c1d95,#7c3aed);color:#fff;border-radius:0 0 24px 24px;padding:12px 14px 14px;margin:-14px -14px 12px;max-width:none;box-shadow:0 10px 24px rgba(76,29,149,.22)}
.brand .logo{width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,.18);padding:3px;box-shadow:none;animation:none;flex:none}
.brand .bname{font-family:inherit;font-size:15px;font-weight:800;background:none;color:#fff;-webkit-text-fill-color:#fff;-webkit-background-clip:border-box;background-clip:border-box;white-space:nowrap}
h3{color:#4c1d95}
button{background:#6d28d9}
button.secondary{background:#f5f2fc;color:#4c1d95;border:1px solid #e9e3f8}
html.dark button.secondary{background:#221a45;color:#c4b5fd;border-color:#382f5c}
.sub1{gap:0}
.sub1 .sr{border:0;border-bottom:1px dashed #efeaf9;border-radius:0;background:none;padding:9px 2px}
.sub1 .sr:last-child{border-bottom:0}
.sub1 .sr b{font-size:15px}
.daysec .dh{background:linear-gradient(90deg,#4c1d95,#7c3aed)}
.slotrow.now{background:#f5f2fc;font-weight:700}
.slotrow.next{background:#f8f7ff}
.slotbdg{background:#6d28d9;color:#fff;border-radius:7px;padding:1px 6px;font-size:10px}
.beh div{background:#f8f6ff;border-color:#efeaf9}
html.dark .beh div{background:#221a45;border-color:#382f5c}
.brand .bname::after{content:"PRO";font-size:8.5px;font-weight:800;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.45);border-radius:5px;padding:1px 4px;margin-inline-start:5px;vertical-align:middle;-webkit-text-fill-color:#fff}
.brand small{display:none}
.brand select{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:8px;padding:2px 4px;font-size:11px;margin:0;width:auto}
.brand .ab-tag{flex:1;text-align:center;font-size:11.5px;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.brand .ab-bell{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.12);color:#fff;flex:none}
#appWrap>.card:first-child{border-radius:20px;border-color:#efeaf9;box-shadow:0 6px 18px rgba(20,16,38,.07)}
.headrow{flex-wrap:wrap;align-items:center;gap:10px}
.headrow .nm{flex:1;min-width:0;font-size:15px;font-weight:800;gap:10px}
.headrow .nm .logo{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#6d28d9,#a78bfa);padding:9px;box-shadow:none;flex:none}
.headrow>div:last-child{order:3;width:100%;display:flex;gap:6px}
.headrow>div:last-child button{flex:1;width:auto;font-size:12px;font-weight:700;padding:8px 4px;border-radius:12px;background:#f5f2fc;color:#4c1d95;border:1px solid #e9e3f8}
.headrow>div:last-child button svg{width:15px;height:15px}
html.dark .headrow>div:last-child button{background:#221a45;border-color:#382f5c;color:#c4b5fd}
</style><!--SIJIL-BOOT--></head><body><div id="splash" aria-hidden="true"><div class="sp-in"><img class="sp-logo" src="logo.png" alt="" onerror="this.style.display='none'"/><div class="sp-name">مواكبتي</div><div class="sp-tag">سجل التقييم PRO · المواكبة التربوية الذكية</div><div class="sp-bar"><i></i></div></div></div><div id="bgSym" aria-hidden="true"></div><div class="wrap">
<div class="brand"><img class="logo" src="logo.png" alt="شعار مواكبتي" onerror="this.style.display='none'"/><div class="btext"><div class="bname">مواكبتي</div><small>سجل التقييم PRO</small></div><select id="mwkLang" style="width:auto;padding:4px 8px;font-size:12px;border-radius:8px;margin:0;flex-shrink:0" title="Langue / Language"><option value="ar">ع</option><option value="fr">FR</option><option value="en">EN</option></select></div>
<div class="banner" id="banner"></div>
<div class="card" id="auth">
  <label>الرمز الخاص بك</label><input id="pin" type="password" inputmode="numeric" autocomplete="one-time-code" autocorrect="off" spellcheck="false" dir="ltr" placeholder="الأرقام الاثنا عشر المطبوعة في بطاقتك">
  <label>رقم دخولك</label><input id="code" type="text" inputmode="latin" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="مثال: 2025/01">
  <div class="row2"><button onclick="S.login()"><svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>دخول</button><button class="secondary" onclick="S.scan()" title="مسح رمز الربط"><svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></button></div>
  <div class="err" id="err"></div>
  <div class="evnote" id="landHint" style="display:none;margin-top:8px"></div>
  <div class="row2" style="margin-top:4px"><button class="secondary" style="font-size:12px;padding:9px" onclick="S.diag()">فحص الاتصال</button><button class="secondary" style="font-size:12px;padding:9px" onclick="S.forget()">إعادة الربط</button></div>
</div>
<div id="appWrap" style="display:none">
  <div class="card">
    <div class="headrow"><div class="nm"><img class="logo" src="logo.png" alt="شعار مواكبتي" onerror="this.style.display='none'"/><span id="vname"></span></div><div style="display:flex;gap:6px"><button class="secondary" id="themeBtn" style="width:auto;padding:6px 10px;font-size:12px" onclick="S.theme()" title="الوضع الليلي"></button><button class="secondary" id="refreshBtn" style="width:auto;padding:6px 10px;font-size:12px" onclick="S.refresh()" title="جلب آخر البيانات من الأستاذ"><svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>تحديث</button><button class="secondary" style="width:auto;padding:6px 10px;font-size:12px" onclick="S.diag()" title="فحص الاتصال"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><path d="M12 7v6"/><path d="M12 16h.01"/></svg>فحص</button><button class="secondary" style="width:auto;padding:6px 10px;font-size:12px" onclick="S.logout()"><svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>خروج</button></div></div>
    <div class="meta" id="vmeta"></div>
    <div class="fresh" id="vfresh"></div>
  </div>
  <div class="card note" id="vnote" style="display:none"></div>
  <div class="page on" id="pg-grades">
    <div id="printHead"></div>
    <div id="vwarn"></div>
    <div class="card">
      <div class="ring" id="vring"><div class="ring-in"><b id="vavg">—</b><small>المعدل العام</small></div></div>
      <div class="ringline"><b id="vres">—</b> · <span id="vgrade">—</span></div>
      <div class="rankline" id="vrank" style="display:none"></div>
      <button class="secondary" id="celebrateReplay" onclick="S.celebrateReplay()">عرض بطاقة التهنئة</button>
      <h3 id="vattHead">الحضور — آخر 30 يوماً</h3>
      <div class="att"><div><b id="aab">0</b><span>غائب</span></div><div><b id="ala">0</b><span>متأخر</span></div><div><b id="aex">0</b><span>مبرر</span></div><div><b id="apx">0</b><span>حاضر</span></div></div>
      <div class="atbar" id="vattbar"></div><div class="atnote" id="vattnote"></div>
      <div class="atnote" id="vattTrend"></div>
      <button class="secondary printbtn" onclick="S.print()"><svg viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>طباعة كشف النقط / حفظ PDF</button>
    </div>
<div class="card"><h3 id="vsubhead">نتيجتي</h3><div id="vsub1"></div><div id="vbeh"></div><div class="beh" id="vpartnb" style="margin-top:8px"></div>
<div style="overflow-x:auto" id="vsubWrap"><table><thead><tr><th>المادة</th><th>معامل</th><th>نشاط (د1 / د2)</th><th>فرض</th><th>العلامة</th><th>النتيجة</th></tr></thead><tbody id="vsubs"></tbody></table></div>
    </div>
  </div>
  <div class="page" id="pg-hw"><div class="card"><h3>الواجبات المنزلية</h3><div class="hwsum" id="vhwsum"></div><div id="vhw"></div></div></div>
<div class="page" id="pg-sched"><div class="card"><h3>حصيلتي في الحصص</h3><div class="tiles" id="vschedStats"></div></div><div class="card"><h3 id="vschedh">جدول حصصي</h3><div id="vsched"></div></div><div class="card"><h3>حصص الدعم والتعويض</h3><div id="vsup"></div></div></div>
<div class="page" id="pg-evo"><div class="card"><h3 id="vevoh">تطوّر نشاطي في الحصص</h3><div id="vtrend"></div><div class="kpis k4" id="vekpi"></div><div id="vevo"></div><div class="vbest" id="vbest"></div><div id="vedays"></div></div></div>
  <div class="page" id="pg-game"><div class="card" id="ladderCard"></div>
  <div class="card"><h3>تحدي المفاهيم</h3><div class="game-head"><div class="game-lv" id="gLevels"></div><span class="game-clock" id="gClock">0:00</span></div><div class="game-tip">اختر مفهومًا من العمود الأيمن، ثم انقر تعريفه المطابق في العمود الأيسر. بعد كل مطابقة صحيحة يظهر لك تذكير قصير يثبّت المعلومة.</div><div class="game-cols"><div class="gcol"><h4>المفاهيم</h4><div id="gColC"></div></div><div class="gcol"><h4>التعريفات</h4><div id="gColD"></div></div></div><div class="game-fb" id="gFb">اختر مفهومًا للبدء…</div><div id="gRes"></div></div></div>
  <div class="page" id="pg-lessons"><div class="card"><h3>الدروس والموارد</h3><div class="chips" id="lessonChips"></div><div id="vlessons"></div></div></div>
  <div class="page" id="pg-contact"><div class="card"><h3>التواصل مع الأستاذ</h3><div id="contactHint" style="font-size:12px;color:#64748b;margin-bottom:10px"></div><div id="contactForm"><label style="font-size:12px;color:#334155">نص رسالتك</label><textarea id="msgBody" placeholder="اكتب سؤالك أو طلبك للأستاذ هنا…" style="width:100%;min-height:120px;margin:6px 0 12px;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;font:inherit;font-size:14px;line-height:1.6;resize:vertical;box-sizing:border-box"></textarea><button onclick="S.sendMsg()"><svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>إرسال عبر واتساب</button><div style="font-size:11px;color:#94a3b8;margin-top:10px;text-align:center">ستُفتح رسالة واتساب لدى أستاذك تتضمّن اسمك ورقم مسارك وقسمك مع نص رسالتك.</div></div><div id="installApp"></div></div></div>
</div>
<div style="text-align:center;margin:6px 0"><span class="lock" style="color:#64748b"><svg viewBox="0 0 24 24" style="stroke:#64748b"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>تطبيق محمي — عرض بياناتك أنت فقط</span></div>
<div id="diagBox" style="display:none"></div>
</div>
<nav class="tabs" id="tabs" style="display:none">
  <button data-pg="grades" class="on"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><rect x="7" y="11" width="3" height="6" rx="1"/><rect x="12" y="7" width="3" height="10" rx="1"/><rect x="17" y="13" width="3" height="4" rx="1"/></svg>نقطتي</button>
  <button data-pg="hw"><svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12l1.5 1.5L13 11M9 16h6"/></svg>واجباتي<span class="dot" id="dot-hw"></span></button>
  <button data-pg="sched"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>حصصي</button>
  <button data-pg="evo"><svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>تطوّري</button>
  <button data-pg="game"><svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.9 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>اللعب</button>
  <button data-pg="lessons"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>الدروس<span class="dot" id="dot-lessons"></span></button>
  <button data-pg="contact"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>تواصلي</button>
</nav>
<div class="celebrate" id="celebrate" role="dialog" aria-modal="true" aria-labelledby="celebrateTitle" aria-hidden="true">
  <div class="celebrate-card">
    <button class="celebrate-x" onclick="S.celebrateClose()" aria-label="إغلاق التهنئة">×</button>
    <div class="celebrate-character" aria-hidden="true">
      <svg viewBox="0 0 180 160">
        <ellipse cx="90" cy="149" rx="51" ry="7" fill="#0f172a" opacity=".12"/>
        <path d="M57 91Q35 91 29 73M123 91q22 0 28-18" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
        <circle cx="28" cy="69" r="6" fill="#fbbf24"/><circle cx="152" cy="69" r="6" fill="#fbbf24"/>
        <path d="M90 25 108 57 144 62 119 88 124 124 90 107 56 124 61 88 36 62 72 57Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="74" cy="74" rx="5" ry="7" fill="#0f172a"/><ellipse cx="106" cy="74" rx="5" ry="7" fill="#0f172a"/>
        <circle cx="72" cy="71" r="1.7" fill="#fff"/><circle cx="104" cy="71" r="1.7" fill="#fff"/>
        <ellipse cx="64" cy="87" rx="7" ry="4" fill="#f87171" opacity=".55"/><ellipse cx="116" cy="87" rx="7" ry="4" fill="#f87171" opacity=".55"/>
        <path d="M76 88q14 15 28 0" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
        <path d="M53 34h74L90 17Z" fill="#4f7cff" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><path d="M69 39v12q21 12 42 0V39" fill="#2563eb"/>
        <path d="M127 34v20" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round"/><circle cx="127" cy="56" r="5" fill="#8b5cf6"/>
        <path d="M52 118q20-8 38 4 18-12 38-4v27q-20-8-38 3-18-11-38-3Z" fill="#14b8a6" stroke="#0f766e" stroke-width="3" stroke-linejoin="round"/>
        <path d="M90 122v26" stroke="#ccfbf1" stroke-width="2"/><path d="M60 127q13-3 23 2M97 129q10-5 23-2" fill="none" stroke="#ccfbf1" stroke-width="2" stroke-linecap="round"/>
        <circle cx="24" cy="29" r="4" fill="#8b5cf6"/><circle cx="153" cy="25" r="5" fill="#14b8a6"/><path d="m25 111 4 7 7 4-7 4-4 7-4-7-7-4 7-4Z" fill="#4f7cff"/><path d="m151 105 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#f472b6"/>
      </svg>
    </div>
    <h2 id="celebrateTitle"></h2>
    <p id="celebrateMessage"></p>
    <div class="celebrate-reasons" id="celebrateReasons"></div>
    <button id="celebrateDone" onclick="S.celebrateClose()">أواصل الاجتهاد</button>
  </div>
</div>
<script>
var S={};
var D=null,META=null,CFG=null;
var LS='sjc_cfg',LSD='sjc_data',LSS='sjc_session',LSE='sjc_ep';
var _ses=null,_mem={};
function $x(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function showErr(m){var e=$x("err");e.textContent=m;e.style.display="block"}
function hideErr(){$x("err").style.display="none"}
function loadCfg(){try{CFG=JSON.parse(localStorage.getItem(LS)||"{}")||{}}catch(e){CFG={}}CFG.mode=CFG.mode||"auto"}
function saveCfg(){try{localStorage.setItem(LS,JSON.stringify(CFG))}catch(e){}}
function applyBoot(){try{var b=window.__SIJILBOOT;if(!b||typeof b!=="object")return;
  if(!(+b.t)||Date.now()-(+b.t)>432e5)return;
  var u=trimEnd(String(b.u||""));if(!u)return;
  var bare=u.replace(/^https?:\\/\\//i,"").toLowerCase();var here=String(location.href).replace(/^https?:\\/\\//i,"").replace(/[?#].*$/,"").replace(/\\/+$/,"").toLowerCase();
  if(!bare||here!==bare&&here.indexOf(bare+"/")!==0)return;
  var ch=false;
  if(u.slice(0,8)==="https://"){
    if(CFG.pub!==u){CFG.pub=u;ch=true}
    if(CFG.lan!==u){CFG.lan=u;ch=true}
  }else if(!CFG.lan){CFG.lan=u;ch=true}
  if(!CFG.inst&&b.i){CFG.inst=String(b.i);ch=true}
  if(ch){CFG.bootAt=Date.now();saveCfg()}
}catch(e){}}
function banner(t){var b=$x("banner");if(t){b.textContent=t;b.className="banner off";}else{b.className="banner"}}
function paintLandHint(){try{var el=$x("landHint");if(!el)return;var t="";
  if(pubBase())t="الرابط وحده لا يحمل رمزك: لعرض نقطك امسح <b>رمز QR الشخصي</b> المطبوع في بطاقتك بزر المسح أعلاه.";
  else if(!lanBase())t="لم يُضبط الربط بعد: امسح رمز QR الذي أعطاك إياه الأستاذ.";
  if(t){el.innerHTML=t;el.style.display="block"}else{el.innerHTML="";el.style.display="none"}}catch(e){}}
function nowIso(){return new Date().toISOString()}
function sig(d){if(!d)return "";return [d.avg,d.g,(d.subs||[]).length,(d.hw||[]).filter(function(h){return !h.sub}).length,(d.lessons||[]).length,(d.evo||[]).map(function(e){return e.c+":"+e.a}).join("|"),(d.beh?((+d.beh.neg||0)+"/"+((+d.beh.pos||0))):"-"),(d.tr||[]).map(function(x){return x.d+":"+x.v}).join("|"),(d.sup||[]).length,(d.warn?(d.warn.t+"/"+(+d.warn.a||0)):"-"),(d.subs||[]).map(function(x){return (x&&x.eaPoints?x.eaPoints:[]).map(function(e){return (e&&e.v!=null?e.v:"-")+"/"+(e&&e.mx?e.mx:20)}).join(",")}).join("|")].join("_")}
function readCache(code){var k=String(code).toLowerCase(),r=null;try{var m=JSON.parse(localStorage.getItem(LSD)||"{}");r=m[k]||null}catch(e){}return r||_mem[k]||null}
function writeCache(code,obj){var k=String(code).toLowerCase();_mem[k]=obj;try{var m=JSON.parse(localStorage.getItem(LSD)||"{}");m[k]=obj;localStorage.setItem(LSD,JSON.stringify(m))}catch(e){}}
/* لوحات المفاتيح العربية تكتب ٤٨٢٩ و۴۸۲۹ وfullwidth مع علامات اتجاه مخفية: تُطبَّع الخانتان
   كما يطبّعهما المستودع، وإلا اختلفت بصمة rowkey عن المنشورة رغم صحة الرمز عند التلميذ. */
var BIDIo=/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u2069\\u206F\\u061C\\uFEFF]/g;
function latDigits(t){return String(t).replace(/[\\u0660-\\u0669\\u06F0-\\u06F9\\uFF10-\\uFF19]/g,function(c){var o=c.charCodeAt(0);return String(o-(o>=0xFF10?0xFF10:(o>=0x06F0?0x06F0:0x0660)))}).replace(/[\\uFBF1-\\uFBF9]/g,function(c){return String(c.charCodeAt(0)-0xFBF0)})}
function soft(t){return latDigits(String(t).replace(BIDIo,"")).replace(/\\uFF0F/g,"/")}
function nzCode(t){return soft(t).replace(/\\s+/g,"").toLowerCase()}
function nzPin(t){return soft(t).replace(/[\\s\\u002D\\u005F\\u002E\\u00B7\\u060C,\\u2010-\\u2015]/g,"")}
function cleanFields(){try{var p=$x("pin"),c=$x("code");if(p){var n=nzPin(p.value);if(n!==p.value)p.value=n}if(c){var m=soft(c.value);if(m!==c.value)c.value=m}}catch(e){}}
function sha256hex(txt){txt=String(txt==null?"":txt);if(window.crypto&&crypto.subtle&&crypto.subtle.digest){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(txt)).then(function(b){var a=new Uint8Array(b),s="";for(var i=0;i<a.length;i++){s+=(a[i]<16?"0":"")+a[i].toString(16)}return s})}return Promise.resolve("")}
function lanBase(){var b=(CFG.lan||"").trim();if(!b)return "";b=b.replace(/\\/+$/,"");var pb=pubBase();if(pb&&hostOf(b)===hostOf(pb))return "";return b}
function pubBase(){return trimEnd(CFG.pub||"")||trimEnd(typeof MIRROR_BASE==="string"?MIRROR_BASE:"")}
function lanLabel(){return lanBase().slice(0,8)==="https://"?"المستودع المركزي للأستاذ":"خادم الأستاذ على الشبكة المحلية"}
function lanShort(){return lanBase().slice(0,8)==="https://"?"المستودع المركزي":"شبكة الأستاذ"}
function cloudBase(){return String(CFG.su||"").replace(/\\/+$/,"").trim()}
function trimEnd(u){var t=String(u||"").trim();while(t.length&&t.charAt(t.length-1)==="/"){t=t.slice(0,t.length-1)}return t}
var PRIV={"u":"","k":""};
var MIRROR_BASE="";
function privBase(){return trimEnd(CFG.pu||PRIV.u)}
function privKey(){return String(CFG.pk||PRIV.k||"")}
function privUrlOk(u){u=String(u||"");var i=u.indexOf("://");if(i<0)return false;var p=u.slice(0,i);if(p==="https")return true;if(p!=="http")return false;var h=u.slice(i+3).split("/")[0].split(":")[0];return h==="127.0.0.1"||h==="localhost"||h.slice(0,3)==="10."||h.slice(0,8)==="192.168."}
function adoptPriv(m){var p=m&&m.priv;if(!p||typeof p!=="object")return false;var u=trimEnd(p.u),k=String(p.k||"");
  if(!u||!privUrlOk(u)||k.length<20)return false;
  if(CFG.pu&&hostOf(CFG.pu)!==hostOf(u))return false;
  if(CFG.pu===u&&CFG.pk===k)return false;
  CFG.pu=u;CFG.pk=k;saveCfg();return true}
function cloudEps(){var out=[];var pb=privBase(),pk=privKey();if(pb&&pk)out.push({u:pb,k:pk,n:"المستودع الخاص"});var sb=trimEnd(CFG.su);if(sb&&CFG.sk)out.push({u:sb,k:String(CFG.sk),n:"سحابة الأستاذ"});var mb=trimEnd(MIRROR_BASE);if(mb)out.push({u:mb,k:"",n:"النسخة الدائمة",m:1});return out}
function cloudReady(){return cloudEps().length>0}
function hostOf(u){try{return new URL(u).host}catch(e){var t=String(u||""),i=t.indexOf("://");if(i>=0)t=t.slice(i+3);return t.replace(/\\/+$/,"").split("/")[0]}}
var LAN_MS=3500,CLOUD_MS=9000,MIRROR_MS=8000,DEADLAN={net:1,timeout:1,badhost:1};
var WHY={
offline:"لا يوجد اتصال بالإنترنت الآن — ستُعرض آخر بيانات محفوظة",
nohost:"لم يكتمل الربط بعد — امسح رمز QR الذي أعطاك إياه الأستاذ",
nocloud:"لم يُضبط مصدر البيانات. امسح رمز QR مرة واحدة ليُحفظ الربط ويعمل الكود والرمز بعدها بلا كاميرا، أو اطلب من أستاذك تفعيل الدخول العام (src.json).",
nocrypto:"متصفح هذا الهاتف لا يحسب البصمة الآمنة — استخدم الربط المحلي مع الأستاذ",
timeout:"الخادم لم يرد خلال المهلة — الشبكة ضعيفة، أعد المحاولة",
net:"تعذّر الوصول إلى الخادم — تحقّق من الاتصال ثم أعد المحاولة",
busy:"خادم الأستاذ رفض الطلب (كثرة المحاولات) — انتظر قليلًا ثم أعد المحاولة",
badsec:"الرمز الخاص غير مطابق — امسح رمز QR الخاص بك أو راجع أستاذك",
nocode:"أدخل رقم دخولك أولًا — تجده في أعلى بطاقة الرقم التي أعطاك إياها الأستاذ",
nosec:"أدخل الرمز السرّي المكوّن من ١٢ رقمًا والمطبوع في بطاقتك، ثم اضغط دخول",
noenc:"هذا النشر مُشفَّر وهاتفك لا يدعم فكّ التشفير — اطلب من أستاذك نسخة «مواكبتي» المحدَّثة",
nodata:"لا توجد بيانات لرقم دخولك عند الأستاذ — راجعه معه",
notfound:"لا توجد بيانات منشورة لرقمك ورمزك — إمّا أن الأستاذ غيّر رمزك أو لم ينشر بعد",
key:"مفتاح السحابة مرفوض — على الأستاذ إعادة النشر من حسابه",
table:"جدول بيانات البوابة غير موجود لدى الأستاذ — على الأستاذ نشر البيانات",
srv:"خادم السحابة أعطى خطأ مؤقتًا — أعد المحاولة بعد قليل",
http:"خادم الأستاذ أعطى خطأ غير متوقع — أعد المحاولة"};
function readLS(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return (v&&typeof v==="object")?v:d}catch(e){return d}}
function writeLS(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function epState(){var s=readLS(LSE,{});s.good=(s.good==="lan"||s.good==="cloud")?s.good:"";s.lanFail=+s.lanFail||0;s.cloudFail=+s.cloudFail||0;s.note=s.note||"";return s}
function jsonOf(t){try{return JSON.parse(t)}catch(e){return null}}
function timed(u,ms,opt){return new Promise(function(res,rej){
  var ctl=null;try{if(window.AbortController)ctl=new AbortController()}catch(e){}
  var o=opt||{};if(ctl)o.signal=ctl.signal;var settled=false;
  var tmr=setTimeout(function(){if(settled)return;settled=true;try{if(ctl)ctl.abort()}catch(e){}rej("timeout")},ms);
  var hit=function(r){if(settled)return;r.text().then(function(txt){if(settled)return;settled=true;clearTimeout(tmr);res({r:r,txt:txt})},function(){if(settled)return;settled=true;clearTimeout(tmr);rej(navigator.onLine===false?"offline":"net")})};
  var miss=function(){if(settled)return;settled=true;clearTimeout(tmr);rej(navigator.onLine===false?"offline":"net")};
  try{fetch(u,o).then(hit,miss)}catch(e){if(!settled){settled=true;clearTimeout(tmr);rej("badhost")}}
})}
/* تصنيف خطأ /api/view: المستودع الجديد يعطي error صريحًا، وخادم شبكة الأستاذ يعطي
   رسائل عربية — تُقرأ كلها ليحصل التلميذ على السبب الحقيقي بدل «لا توجد بيانات». */
var LANERR={bad_sec:"badsec",not_published:"notfound",missing_sec:"nosec",short_sec:"nosec",need_code:"nocode"};
function lanErrKind(j){
  var e=String((j&&j.error)||""),m=String((j&&j.message)||"");
  if(LANERR[e])return LANERR[e];
  if(e.indexOf("الرمز")>=0||m.indexOf("الرمز")>=0)return "badsec";
  if(e.indexOf("رمز الدخول غير")>=0||m.indexOf("رمز الدخول غير")>=0)return "notfound";
  return "nodata"
}
function attemptLan(code,pin){
  var b=lanBase();if(!b)return Promise.resolve({ok:false,which:"lan",kind:"nohost"});
  var u=b+"/api/view?code="+encodeURIComponent(code)+(pin?("&sec="+encodeURIComponent(pin)):"");
  return timed(u,LAN_MS,{cache:"no-store"}).then(function(x){
    var j=jsonOf(x.txt)||{};
    if(x.r.status===429)return {ok:false,which:"lan",kind:"busy",http:429};
    if(!x.r.ok){
      if(x.r.status===404||x.r.status===400)return {ok:false,which:"lan",kind:lanErrKind(j),http:x.r.status};
      return {ok:false,which:"lan",kind:"http",http:x.r.status}
    }
    if(!j||!(j.student||j.payload))return {ok:false,which:"lan",kind:"nodata"};
    if(j.inst&&!CFG.inst){CFG.inst=String(j.inst).slice(0,200);saveCfg()}
    if(j.student)return {ok:true,which:"lan",j:{meta:j.meta,student:j.student}};
    return unwrapPayload(j.payload,code,pin).then(function(st){
      if(!st||typeof st!=="object")return {ok:false,which:"lan",kind:"notfound"};
      return {ok:true,which:"lan",j:{meta:j.meta,student:st}}
    },function(k){return {ok:false,which:"lan",kind:(String(k)==="noenc"?"nocrypto":"badsec")}})
  },function(k){return {ok:false,which:"lan",kind:String(k||"net")}})
}
var _dk=null,_dkSig="";
function b64ToU8(t){try{var str=atob(String(t||"")),u=new Uint8Array(str.length);for(var i=0;i<str.length;i++)u[i]=str.charCodeAt(i);return u}catch(e){return null}}
function encReady(){return !!(window.crypto&&crypto.subtle&&crypto.subtle.deriveBits&&crypto.subtle.decrypt&&window.TextDecoder&&window.atob)}
function unwrapPayload(pl,code,pin){
  if(!pl||pl.e!==1)return Promise.resolve(pl);
  if(!encReady())return Promise.reject("noenc");
  var salt=b64ToU8(pl.salt),iv=b64ToU8(pl.iv),ct=b64ToU8(pl.ct),iter=parseInt(pl.iter,10)||150000;
  if(!salt||!iv||!ct||salt.length<8||iv.length<8||iter<1000||iter>600000)return Promise.reject("noenc");
  var pass=String(code)+"::"+String(pin||"")+"::"+String(CFG.inst)+"::v1",sig=pass+"|"+String(pl.salt)+"|"+iter;
  var key=_dk&&_dkSig===sig?Promise.resolve(_dk):crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]).then(function(km){
    return crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:iter,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"])
  }).then(function(k){_dk=k;_dkSig=sig;return k});
  return key.then(function(k){return crypto.subtle.decrypt({name:"AES-GCM",iv:iv},k,ct)}).then(function(buf){
    var o=jsonOf(new TextDecoder().decode(buf));if(!o||typeof o!=="object")throw "notfound";return o
  },function(){throw "badsec"})
}
function attemptCloud(code,pin,ep){
  if(!ep)return Promise.resolve({ok:false,which:"cloud",kind:"nocloud"});
  return sha256hex(String(code)+"::"+String(pin||"")+"::"+String(CFG.inst)).then(function(rk){
    if(!rk)throw "nocrypto";
    if(ep.m){
      var mu=ep.u+"/d/"+rk+".json";
      return timed(mu,MIRROR_MS,{cache:"no-store"}).then(function(x){
        if(x.r.status===404)throw "notfound";
        if(!x.r.ok)throw "srv";
        var o=jsonOf(x.txt);if(!o||!o.p)throw "notfound";
        var pl=o.p;if(typeof pl==="string")pl=jsonOf(pl);
        if(!pl)throw "notfound";
        return unwrapPayload(pl,code,pin).then(function(st){if(!st||typeof st!=="object")throw "notfound";return {ok:true,which:"cloud",ep:ep.n,j:{meta:o.m||null,student:st}}})
      })
    }
    var u=ep.u+"/rest/v1/portal_students?select=payload,meta&rowkey=eq."+encodeURIComponent(rk)+"&inst=eq."+encodeURIComponent(CFG.inst);
    return timed(u,CLOUD_MS,{headers:{apikey:ep.k,Authorization:"Bearer "+ep.k,"Content-Type":"application/json"},cache:"no-store"}).then(function(x){
      if(x.r.status===401||x.r.status===403)throw "key";
      if(x.r.status===404)throw "table";
      if(x.r.status>=500)throw "srv";
      if(!x.r.ok)throw "http"+x.r.status;
      var rows=jsonOf(x.txt);
      if(!rows||!rows.length||!rows[0].payload)throw "notfound";
      return unwrapPayload(rows[0].payload,code,pin).then(function(st){if(!st||typeof st!=="object")throw "notfound";return {ok:true,which:"cloud",ep:ep.n,j:{meta:rows[0].meta,student:st}}})
    })
  }).catch(function(k){var s=String(k&&k.message?k.message:k);if(s==="offline"||s==="timeout"||s==="net"||s==="badhost")return {ok:false,which:"cloud",kind:s};if(s.indexOf("TypeError")===0)return {ok:false,which:"cloud",kind:"net"};if(String(s).indexOf("http")===0)return {ok:false,which:"cloud",kind:"srv"};return {ok:false,which:"cloud",kind:(s||"net")}})
}
function prefRank(k){var i=PREF.indexOf(String(k||""));return i<0?PREF.length:i}
function attemptCloudAll(code,pin){
  var eps=cloudEps();
  if(!eps.length)return Promise.resolve({ok:false,which:"cloud",kind:"nocloud"});
  if(eps.length===1)return attemptCloud(code,pin,eps[0]);
  return Promise.all(eps.map(function(e){return attemptCloud(code,pin,e)})).then(function(rs){
    for(var i=0;i<rs.length;i++){if(rs[i].ok)return rs[i]}
    var w=rs[0];for(var j=1;j<rs.length;j++){if(prefRank(rs[j].kind)<prefRank(w.kind))w=rs[j]}
    return w
  })
}
function useEnd(r){var s=epState();if(r.which==="cloud"){try{adoptPriv(r.j&&r.j.meta)}catch(e){}}s.good=r.which;if(r.ep)s.ep=r.ep;s.cloudFail=0;s.at=nowIso();writeLS(LSE,s);return {status:200,j:r.j,via:r.which}}
function lanTally(l){if(!l||l.which!=="lan")return;var s=epState();
  if(l.ok){if(s.lanFail||s.note){s.lanFail=0;s.note="";writeLS(LSE,s)}return}
  if(DEADLAN[l.kind])s.lanFail=(s.lanFail||0)+1;else s.lanFail=0;
  if(s.lanFail>=3&&cloudReady()&&CFG.lan&&!pubBase()){CFG.lan="";saveCfg();s.lanFail=0;s.note="حُذف عنوان الشبكة الداخلية المعطّل — الاعتماد على السحابة حتى تمسح رمز ربط جديدًا"}
  writeLS(LSE,s)}
function giveUp(a,b){
  var s=epState(),by={},lan=(a.which==="lan"?a:b),cloud=(a.which==="cloud"?a:b);
  by[lan.which]=lan.kind;by[cloud.which]=cloud.kind;
  s.at=nowIso();writeLS(LSE,s);
  var off=(navigator.onLine===false)||lan.kind==="offline"||cloud.kind==="offline";
  return Promise.reject({by:by,offline:!!off,lan:lan.kind,cloud:cloud.kind})
}
function fetchPair(code,pin){
  var s=epState(),aL=attemptLan(code,pin),aC=attemptCloudAll(code,pin);
  var first=(s.good==="cloud")?aC:aL,second=(s.good==="cloud")?aL:aC;
  return first.then(function(a){
    if(a.ok){lanTally(a);second.then(lanTally,function(){});return useEnd(a)}
    return second.then(function(b){lanTally(a);lanTally(b);if(b.ok)return useEnd(b);return giveUp(a,b)},function(){return giveUp(a,{ok:false,which:"cloud",kind:"net"})})
  })
}
/* المحاولات بالترتيب: كما كُتب، ثم بلا فراغات، ثم بحروف كبيرة، ثم المطبَّع كاملًا.
   أرقام الدخول تُنشر بحروفها الكبيرة كما هي في البطاقة، ولوحة مفاتيح الهاتف تكتبها صغيرة
   وتكتب ٢٠٢٥ بدل 2025 — وكل شكل يبصم صفًّا مختلفًا. تجربة الأشكال الأربعة تجعل الإدخال اليدوي
   والمسح بالصورة يعملان بلا إعادة نشر ولا إعادة طباعة للبطاقات المطبوعة. */function variants(code,pin){
  var ps=[nzPin(pin),String(pin==null?"":pin)],p2=[],seenP={};
  for(var q=0;q<ps.length;q++){var pv=ps[q];if(pv&&!seenP[pv]){seenP[pv]=1;p2.push(pv)}}
  var raw=String(code==null?"":code),sf=soft(raw);
  var ns=sf.replace(/ /g,"").replace(/　/g,"");
  var cs=[raw,sf,ns,ns.toUpperCase(),nzCode(raw)],cf=[],seenC={};
  for(var w=0;w<cs.length;w++){var cv=cs[w];if(cv&&cv.trim()&&!seenC[cv]){seenC[cv]=1;cf.push(cv)}}
  var out=[];
  for(var k=0;k<p2.length&&out.length<8;k++){
    for(var i=0;i<cf.length&&out.length<8;i++){out.push({c:cf[i],p:p2[k]})}
  }
  if(!out.length)out.push({c:raw,p:String(pin==null?"":pin)});
  return out
}
function fetchData(code,pin){if(window.__srcReady&&!(CFG.su&&CFG.sk)){var _r=window.__srcReady;window.__srcReady=null;return _r.then(function(){return fetchData(code,pin)})}
  var vs=variants(code,pin),err=null;
  function step(i){
    if(i>=vs.length)return Promise.reject(err||{by:{lan:"nodata",cloud:"notfound"}});
    return fetchPair(vs[i].c,vs[i].p).then(function(r){
      if(i>0){try{$x("code").value=vs[i].c;if(vs[i].p)$x("pin").value=vs[i].p}catch(e){}}
      return r
    },function(e){err=e;return step(i+1)})
  }
  return step(0)
}
var PREF=["nocode","nosec","badsec","noenc","key","table","busy","notfound","nocrypto","nodata","nocloud","nohost","offline","timeout","net","srv"];
function why(err){
  if(!err)return WHY.net;
  var b=(err&&err.by)||{},k="";
  if(err.offline&&!b.cloud)return WHY.offline;
  for(var i=0;i<PREF.length;i++){if(b.lan===PREF[i]||b.cloud===PREF[i]){k=PREF[i];break}}
  if(!k)k=b.cloud||b.lan||"";
  if(String(k).indexOf("http")===0)k="srv";
  var m=WHY[k]||WHY.net;
  if(b.cloud==="nocloud"&&b.lan==="nohost")m=WHY.nohost;
  else if(b.cloud==="notfound"&&b.lan==="nodata")m=WHY.notfound+" — وتأكد أن الأستاذ ضغط «تحديث البيانات الآن»";
  else if(b.cloud==="nocloud"&&b.lan==="nodata")m=WHY.nodata;
  else if(b.cloud==="timeout"&&b.lan==="nodata")m=WHY.nodata;
  var nt=epState().note;if(nt)m=m+" ("+nt+")";
  return m
}
function probeLan(){var b=lanBase();if(!b)return Promise.resolve({kind:"nohost",ms:0});var t0=Date.now();
  return timed(b+"/manifest.webmanifest",2500,{cache:"no-store"}).then(function(x){var s=x.r.status;var k=x.r.ok?"ok":(s===401||s===403?"key":(s===404?"nohost":(s===429?"busy":(s>=500?"srv":"http"))));return {kind:k,http:s,ms:Date.now()-t0}},function(k){return {kind:String(k),ms:Date.now()-t0}})
}
function probeCloud(ep){if(!ep)return Promise.resolve({kind:"nocloud",ms:0});var t0=Date.now();
  if(ep.m)return timed(ep.u+"/ping.json",4000,{cache:"no-store"}).then(function(x){return {kind:(x.r.ok?"ok":"srv"),http:x.r.status,ms:Date.now()-t0}},function(k){return {kind:String(k),ms:Date.now()-t0}});
  return timed(ep.u+"/rest/v1/portal_students?select=payload&rowkey=eq."+Array(65).join("0"),4000,{headers:{apikey:ep.k,Authorization:"Bearer "+ep.k},cache:"no-store"}).then(function(x){return {kind:(x.r.ok?"ok":(x.r.status===401||x.r.status===403?"key":(x.r.status===404?"table":"srv"))),http:x.r.status,ms:Date.now()-t0}},function(k){return {kind:String(k),ms:Date.now()-t0}})
}
function probeCloudAll(){var eps=cloudEps();if(!eps.length)return Promise.resolve([{kind:"nocloud",ms:0}]);return Promise.all(eps.map(probeCloud))}
function verdict(r){if(!r)return "غير متاح";if(r.kind==="ok")return "متاح الآن";var w=String(WHY[r.kind]||"");return (w.split(" — ")[0])||"غير متاح"}
S.diag=function(){
  var box=$x("diagBox");
  if(!box){box=document.createElement("div");box.id="diagBox";(document.querySelector(".wrap")||document.body).appendChild(box)}
  box.style.display="block";box.className="card";box.innerHTML="<h3>فحص الاتصال</h3><div style='font-size:12px;color:#64748b'>جارٍ الفحص…</div>";
  var ceps=cloudEps();
  Promise.all([probeLan(),probeCloudAll()]).then(function(rs){
    var s=epState(),cache=readCache(currentCode());
    function line(l,v){return "<div class='dg'><span>"+esc(l)+"</span><b>"+esc(v)+"</b></div>"}
    var cloud=rs[1].map(function(r,i){var e=ceps[i]||{};return (e.n||"السحابة")+": "+verdict(r)}).join(" · ");
    var h="<h3>حالة الاتصال</h3>";
    h+=line(lanLabel(),lanBase()?verdict(rs[0]):(pubBase()?"رابط التطبيق يكفي — لا حاجة لخادم الأستاذ":"لم يُضبط بعد"));
    h+=line("المسار السحابي",cloud||"لم يُضبط بعد — امسح رمز QR الخاص بك من أستاذك");
    h+=line("المسار الذي يعرض بياناتك",s.good==="lan"?lanShort():(s.good==="cloud"?"السحابة":"لم يُحدَّد بعد"));
    h+=line("آخر بيانات محفوظة لديك",cache?("من "+String(cache.at||"").slice(0,16).replace("T"," ")):"لا توجد نسخة بعد");
    if(s.note)h+="<div class='evnote' style='color:#92400e'>"+esc(s.note)+"</div>";
    if(pubBase())h+="<div class='evnote'>أنت متصل بالمستودع المركزي للأستاذ عبر رابط التطبيق، فلا حاجة إلى أي عنوان أو شبكة. لعرض نقطك امسح رمز QR الشخصي المطبوع في بطاقتك بزر المسح أعلى النموذج؛ فإن لم تظهر بياناتك فاضغط «تحديث» ثم اطلب من أستاذك أن ينشر بياناته. لا تشارك رقم دخولك ولا رمزك السرّي مع أي شخص.</div>";
    else h+="<div class='evnote'>لا تحتاج إلى أي رابط أو عنوان خادم: وصولك مضبوط مسبقًا برمزك الخاص. جرّب زر «تحديث» أولًا؛ وإن بقيت كل الأسطر غير متاحة فقرب هاتفك من شبكة الأستاذ أو انتظر نشره لبياناته، ثم أعد الربط بمسح رمز QR الخاص بك من جديد. لا تشارك رقم دخولك ولا رمزك السرّي مع أي شخص.</div>";
    h+="<div class='row2' style='margin-top:8px'><button class='secondary' onclick='S.diag()'>إعادة الفحص</button><button class='secondary' onclick='S.forget()'>إعادة الربط</button></div>";
    h+="<button class='secondary copybtn' onclick='S.copyHelp()'><svg viewBox='0 0 24 24'><rect x='9' y='9' width='12' height='12' rx='2'/><path d='M5 15V5a2 2 0 0 1 2-2h10'/></svg>نسخ رسالة الإصلاح</button>";
    box.innerHTML=h
  })
};
S.forget=function(){
  var box=$x("diagBox");var t=box?box:document.body;
  if(box){box.style.display="block";box.className="card";box.innerHTML="<h3>إعادة الربط</h3><div style='font-size:12px;color:#475569'>سيُحذف عنوان الشبكة ومفتاح السحابة ورمز دخولك المحفوظ من هذا الهاتف. لن تُحذف أي بيانات عند أستاذك.</div><div class='row2' style='margin-top:10px'><button onclick='S.forgetGo()'>تأكيد المسح</button><button class='secondary' onclick='S.diag()'>تراجع</button></div>"}
};
S.forgetGo=function(){try{localStorage.removeItem(LS);localStorage.removeItem(LSE);localStorage.removeItem(LSS)}catch(e){}CFG={mode:"auto"};saveCfg();banner("");S.logout();paintLandHint();toast("مُسِحت إعدادات الربط — امسح رمز QR الخاص بك من جديد")};
var HELP_MSG="مشكلة في تطبيق مواكبتي (بوابة التلميذ):\\n1) اضغط زر «تحديث» في أعلى الصفحة وانتظر بضع ثوانٍ.\\n2) تأكد أن هاتفك متصل بالإنترنت.\\n3) امسح رمز QR الشخصي المطبوع في بطاقتك من زر المسح؛ فهو وحده يحمل رقم دخولك ورمزك السرّي.\\n4) إن بقيت البيانات قديمة فأبلغ أستاذك ليضغط «تحديث البيانات الآن» في برنامجه ثم ينشرها.\\nلا تحتاج إلى شبكة الأستاذ ولا إلى أي عنوان خادم — الرابط العام يكفي. ولا تشارك رقم دخولك ولا رمزك السرّي مع أي شخص.";
S.copyHelp=function(){
 function done(){toast("نُسخت رسالة الإصلاح — أرسلها لوليّك أو لأستاذك")}
 function manual(){try{var ta=document.createElement("textarea");ta.value=HELP_MSG;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:8px;right:8px;top:8px;height:160px;z-index:10001;font-size:12px;padding:10px;border-radius:10px;border:1px solid #cbd5e1";document.body.appendChild(ta);ta.focus();ta.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}if(ok){ta.remove();done();return}toast("اختر النص من المربع ثم انسخه")}catch(e){toast("تعذّر النسخ — انسخ النص يدويًا")}}
 try{if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){navigator.clipboard.writeText(HELP_MSG).then(done,function(){manual()});return}}catch(e){}
 manual()
};
var _lastErr="";
function quietRefresh(silent,code,pin){var c=code||currentCode();if(!c)return Promise.resolve(null);
  var p=(pin==null?currentPin():pin);
  return fetchData(c,p).then(function(x){
    if(!x||x.status!==200||!x.j||!x.j.student)return null;
    var old=JSON.stringify(D);D=x.j.student;META=x.j.meta;
    writeCache(c,{sig:sig(D),meta:META,student:D,at:nowIso()});
    _ses={code:c,pin:p};
    try{localStorage.setItem(LSS,JSON.stringify({code:c,pin:p,mode:CFG.mode}))}catch(e){}
    renderGrades();renderWarn();renderSchedStats();renderHw();renderSched();renderSup();renderEvo();renderLessonChips();renderLessons();renderContact();paintMeta();
    if(!silent){banner("");if(JSON.stringify(D)!==old){paintHwDot();toast("تم — وصلت بيانات جديدة من أستاذك")}else toast("أنت على آخر تحديث — لا توجد مستجدات")}
    else if(JSON.stringify(D)!==old){paintHwDot();notify("تحديث جديد","أضاف الأستاذ مستجدات إلى بوابة نقطتي")}
    return JSON.stringify(D)!==old
  }).catch(function(e){_lastErr=why(e);if(!silent){banner("");toast(why(e))}return null})
}
function fmt16(iso){return String(iso||"").slice(0,16).replace("T"," ")}
function arCount(n,sing,plural,dual){return n===1?sing:(n===2?(dual||(n+" "+plural)):(n>=3&&n<=10?(n+" "+plural):(n+" "+sing)))}
function agoTxt(iso){var t=Date.parse(String(iso||""));if(isNaN(t))return "";var s=Math.floor((Date.now()-t)/1000);if(s<60)return "الآن";var m=Math.floor(s/60);if(m<60)return "منذ "+arCount(m,"دقيقة","دقائق","دقيقتين");var hh=Math.floor(m/60);if(hh<24)return "منذ "+arCount(hh,"ساعة","ساعات","ساعتين");return "منذ "+arCount(Math.floor(hh/24),"يوم","أيام","يومين")}
function renderFresh(){
  var el=$x("vfresh");if(!el)return;
  if(!D){el.className="fresh";el.textContent="";return}
  var c=readCache(currentCode());var loc=c&&c.at?String(c.at):"";var pub=META&&META.updatedAt?String(META.updatedAt):"";
  var base=loc||pub;if(!base){el.className="fresh";el.textContent="";return}
  var oldH=loc?(Date.now()-Date.parse(loc))/3600000:0;
  var txt="آخر تحديث لبياناتك "+fmt16(base)+" ("+agoTxt(base)+")";
  if(oldH>=24){el.className="fresh on warn";el.textContent=txt+" — البيانات أقدم من يوم: اضغط «تحديث»"}
  else{el.className="fresh on";el.textContent=txt}
}
function renderAtt(){
  var bar=$x("vattbar"),nt=$x("vattnote");if(!bar||!nt)return;
  var tr=(D.tr||[]).slice(-30);
  if(!tr.length){bar.innerHTML="";nt.textContent="لم تُسجَّل أي حصة في هذه المدة بعد";return}
  var hasH=false;tr.forEach(function(x){if(x.h!=null)hasH=true});
  var absDays=0,absSess=0,cells="";
  tr.forEach(function(x){var h=(+x.h)||0,v=(+x.v)||0;
    if(h>0){absDays++;absSess+=h;cells+="<i class='abs' title='"+esc(String(x.d))+" · "+arCount(h,"حصة","حصص","حصتين")+" غياب'></i>"}
    else if(v>0){cells+="<i class='act' title='"+esc(String(x.d))+"'></i>"}
    else{cells+="<i title='"+esc(String(x.d))+"'></i>"}});
  bar.innerHTML=cells;
  var a=D.att||{},ab=(+a.ab)||0;
  if(!hasH){nt.textContent="خط لآخر "+arCount(tr.length,"يوم","أيام")+" مسجّلة — أخضر: يوم فيه نشاط. تفصيل الغياب اليومي يحتاج نشرًا جديدًا من أستاذك";return}
  var day=absDays===0?"لا غياب":(absDays===1?"يوم واحد فيه غياب":(absDays===2?"يومان فيهما غياب":arCount(absDays,"يوم","أيام")+" فيها غياب"));
  var sess=absSess===0?"":" ("+(absSess===1?"حصة واحدة":(absSess===2?"حصتان":arCount(absSess,"حصة","حصص")))+")";
  nt.textContent="خط لآخر "+arCount(tr.length,"يوم","أيام")+" مسجّلة: "+day+sess+(ab?(". مجموع حصص الغياب في المدة: "+arCount(ab,"حصة","حصص")):"");
}
function renderWarn(){
  var el=$x("vwarn");if(!el)return;
  var w=D&&D.warn;
  if(!w||!w.t){el.innerHTML="";el.style.display="none";return}
  var nm=esc(String(D.name||"").trim().split(/\s+/)[0]||"");
  var pend=(D.hw||[]).filter(function(h){return !h.sub}).length;
  var att=D.att||{},ab=+(att.ab)||0,la=+(att.la)||0,ex=+(att.ex)||0;
  var beh=D.beh||{},bn=+(beh.neg)||0,bp=+(beh.pos)||0;
  var weak=[];
  if(pend)weak.push("واجبات لم تُسلَّم: "+pend);
  if(ab)weak.push("حصص غياب: "+ab);
  if(la)weak.push("ملاحظة — تأخر: "+la);
  var wn=+(w.n)||0;
  if(wn)weak.push("نقاط سلبية: "+wn);
  if(!wn&&!ab&&!pend){el.innerHTML="";el.style.display="none";return}
  var winDays=(META&&META.days!=null)?+META.days:30;
  var winLbl=winDays?("آخر "+winDays+" يومًا"):"كل السنة";
  var upd=(META&&META.updatedAt)?fmt16(META.updatedAt):"";
  var foot="<div class='wfoot'>"+winLbl+" — "+(upd?("بيانات منشورة في "+upd):"بيانات منشورة")+"</div>";
  var aTxt=(w.a!=null?Number(w.a).toFixed(1):"—");
  var msg,stats="",steps="";
  if(w.t===2){
    msg="أهلاً "+nm+"، نؤمن بقدراتك أكثر مما تتصور، ونتطلع أن نراك في مستوى التميز الذي تستحقه. مجموع أنشطتك المندمجة "+aTxt+"/20 وسُجّلت عليك سلوكيات سلبية مجموعها "+wn+"، تحتاج إلى بذل جهد يومي مضاعف: خصص وقتًا ثابتًا للمراجعة، لا تُسقط واجبًا، التزم بالحصة احترامًا لنفسك وزملائك، وتحدث مع أستاذك عن أي صعوبة — فهو هنا لمساعدتك.";
    steps="<ul class='wsteps'><li>خصص 30 دقيقة يوميًا لمراجعة ما درسناه.</li><li>سلّم واجبك ولو متأخرًا — كل تسليم يُحسب لك.</li><li>احترم وقت الحصة ونفسك: الحضور والالتزام نصف النجاح.</li><li>اسأل أستاذك عن أي نقطة لم تفهمها — السؤال بداية الفهم.</li></ul>";
    var hwTot=(D.hw||[]).length,hwDone=hwTot-pend;
    stats="<div class='wstats'><div><b class='neg'>"+aTxt+"</b><span>أنشطة /20</span></div><div><b class='neg'>"+bn+"</b><span>سلوك سلبي</span></div><div><b class='pos'>"+bp+"</b><span>سلوك إيجابي</span></div><div><b>"+ab+"</b><span>غياب</span></div><div><b>"+la+"</b><span>تأخر</span></div><div><b>"+ex+"</b><span>مبرر</span></div><div><b>"+hwDone+"/"+hwTot+"</b><span>واجب مسلّم</span></div></div>";
  }else{
    msg="أهلاً "+nm+"، ملاحظاتنا مبنية على بيانات موضوعية: مجموع أنشطتك المندمجة "+aTxt+"/20 وسُجّلت عليك سلوكيات سلبية مجموعها "+wn+". أنت قادر على الأفضل — خطط لمراجعة دروسك وإنجاز واجباتك والالتزام بقواعد القسم، فكل جهد تبذله اليوم يبني مستقبلك غدًا.";
  }
  el.innerHTML="<div class='wcard t"+w.t+"'><div class='wtitle'>"+(w.t===2?"⚠️ إنذار تربوي — تستدعي المتابعة":"✉️ رسالة من أستاذك — دافع للتميز")+"</div><div class='wmsg'>"+msg+"</div>"+(weak.length?"<div class='ww'>مواطن تحتاج انتباهك: "+weak.join(" · ")+"</div>":"")+stats+steps+foot+"</div>";
  el.style.display="block";
}
function paintMeta(){var parts=[];if(D.cls)parts.push(D.cls);if(D.br||D.lv)parts.push([D.br,D.lv].filter(Boolean).join(" / "));$x("vmeta").textContent=parts.join(" — ")+(META&&META.updatedAt?(" · حُدِّثت "+fmt16(META.updatedAt)):"");renderFresh();paintNote()}
S.login=function(){cleanFields();var c=$x("code").value.trim();if(!c){showErr(WHY.nocode);return}
  if(!$x("pin").value.trim()){showErr(WHY.nosec);return}
  banner("جارٍ تحميل بياناتك…");
  fetchData(c,$x("pin").value.trim()).then(function(x){
    if(!x||x.status!==200||!x.j||!x.j.student){return Promise.reject({by:{lan:"nodata",cloud:"notfound"}})}
    META=x.j.meta;D=x.j.student;banner("");hideErr();
    var prev=readCache(c);var changed=prev&&prev.sig&&sig(D)!==prev.sig;
    writeCache(c,{sig:sig(D),meta:META,student:D,at:nowIso()});
    _ses={code:c,pin:$x("pin").value.trim()};
    try{localStorage.setItem(LSS,JSON.stringify({code:c,pin:$x("pin").value.trim(),mode:CFG.mode}))}catch(e){}
    show(changed,prev);
  }).catch(function(err){
    var msg=why(err);
    var cached=readCache(c);
    if(cached&&cached.student){D=cached.student;META=cached.meta;banner("⚠ وضع عدم الاتصال — بيانات محفوظة من "+(cached.at||"").slice(0,16).replace("T"," "));_ses={code:c,pin:$x("pin").value.trim()};try{localStorage.setItem(LSS,JSON.stringify({code:c,pin:$x("pin").value.trim(),mode:CFG.mode}))}catch(e){}show(false,cached);showErr(msg+" — عُرضت آخر بيانات محفوظة")}
    else{showErr(msg)}
  })
}
function notify(title,body){try{var C=window.Capacitor;if(C&&C.Plugins&&C.Plugins.LocalNotifications){C.Plugins.LocalNotifications.schedule({notifications:[{id:Math.floor(Date.now())%100000,title:title,body:body}]});return}}catch(e){}try{document.title="• "+title}catch(e){}}
var LST='sjc_theme';
var MOON='<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
var SUN='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
function paintThemeBtn(){var b=$x('themeBtn');if(!b)return;var dark=document.documentElement.classList.contains('dark');b.innerHTML=dark?SUN:MOON;b.title=dark?'الوضع النهاري':'الوضع الليلي'}
function applyTheme(){try{document.documentElement.classList.toggle('dark',localStorage.getItem(LST)==='1')}catch(e){}paintThemeBtn()}
S.theme=function(){var dark=!document.documentElement.classList.contains('dark');try{localStorage.setItem(LST,dark?'1':'0')}catch(e){}document.documentElement.classList.toggle('dark',dark);paintThemeBtn()};
S.print=function(){try{window.print()}catch(e){toast('تعذّر فتح الطباعة في هذا المتصفح')}};
window.addEventListener('beforeprint',function(){document.documentElement.classList.remove('dark')});
window.addEventListener('afterprint',function(){applyTheme()});
function paintPrintHead(){var el=$x('printHead');if(!el)return;if(!D){el.innerHTML='';return}var inst=(META&&META.inst)?String(META.inst):'';var dt=new Date().toLocaleDateString('ar');el.innerHTML="<div class='ph-inst'>"+esc(inst)+"</div><div class='ph-title'>كشف النقط الدراسي</div><div class='ph-name'>"+esc(D.name||'')+"</div><div class='ph-meta'>"+esc(D.cls||'')+(D.lv?(' — '+esc(D.lv)):'')+(D.br?(' / '+esc(D.br)):'')+" · "+esc(dt)+"</div>"}
function paintRank(){var el=$x('vrank');if(!el)return;if(D&&D.rank&&D.rankOf){el.innerHTML="<span class='trend flat'>رتبتك في القسم: <b>"+D.rank+"</b> من "+D.rankOf+"</span>";el.style.display='block'}else{el.innerHTML='';el.style.display='none'}}
function paintPartNb(){var el=$x('vpartnb');if(!el)return;if(D&&(D.part!=null||D.nb!=null)){el.innerHTML="<div><b class='pos'>"+((+D.part)||0)+"</b><span>مشاركاتي المسجّلة</span></div><div><b class='pos'>"+((+D.nb)||0)+"</b><span>العناية بالدفتر</span></div>"}else{el.innerHTML=''}}
function paintNote(){var el=$x('vnote');if(!el)return;var list=[];
if(D&&Object.prototype.toString.call(D.note)==='[object Array]'){for(var i=0;i<D.note.length;i++){var nn=D.note[i];if(nn&&nn.t)list.push({t:String(nn.t),sc:nn.sc||'all'});}}
if(!list.length&&META&&META.note){var lt=String(META.note).trim();if(lt)list.push({t:lt,sc:'all'});}
if(!list.length){el.innerHTML='';el.style.display='none';return;}
var scName={all:'إعلان عام',level:'إعلان المستوى','class':'إعلان القسم'};
var h="<h3>إعلانات الأستاذ</h3>";
for(var j=0;j<list.length;j++){h+="<div style='margin-top:"+(j?"8":"4")+"px'><div style='font-size:11px;font-weight:700;opacity:.75'>"+esc(scName[list[j].sc]||scName.all)+"</div><div style='font-size:13px;line-height:1.8'>"+esc(list[j].t)+"</div></div>";}
el.innerHTML=h;el.style.display='block';}
function hwPend(){return ((D&&D.hw)||[]).filter(function(h){return !h.sub})}
function paintHwDot(){var dot=$x('dot-hw');if(!dot)return;var n=hwPend().length;if(n){dot.textContent=n>9?'9+':String(n);dot.style.display='inline-flex'}else{dot.textContent='';dot.style.display='none'}}
var PDAY=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function slotRange(t){var p=String(t||'').split(/[–-]/);function mn(x){var s=String(x||'').split(':');return (parseInt(s[0],10)||0)*60+(parseInt(s[1],10)||0)}return {a:mn(p[0]),b:(p.length>1&&p[1])?mn(p[1]):mn(p[0])+60}}
S.show=show;
function show(changed,prev){
  $x("auth").style.display="none";$x("appWrap").style.display="block";$x("tabs").style.display="flex";
  $x("vname").textContent=D.name||"متعلم";
  paintMeta();
  renderGrades();renderWarn();renderSchedStats();renderHw();renderSched();renderSup();renderEvo();renderLessonChips();renderLessons();renderContact();renderGame();
  if(changed){var nhw=(D.hw||[]).filter(function(h){return !h.sub}).length;notify("مستجدات في بوابة نقطتي","علامات أو واجبات جديدة — الواجبات المعلّقة: "+nhw);paintHwDot()}
  startPoll();
}
function srow(l,v,cls){return "<div class='sr'><span>"+esc(l)+"</span><b class='"+(cls||"")+"'>"+esc(v)+"</b></div>"}
function actId(){var a=META&&META.act&&META.act.i;return a?String(a):""}
function actName(){var n=META&&META.act&&META.act.n;return n?String(n):""}
function examLines(x){if(!x||!x.eaPoints||!x.eaPoints.length)return "";return x.eaPoints.map(function(e){if(!e)return "";return srow(esc(e.t||"فرض"),(e.v==null?"—":Number(e.v).toFixed(2)+"/"+(e.mx||20)),"")}).join("")}
function aaNum(v){return (v==null||v==="")?"—":Number(v).toFixed(1)}
function aaCell(x){var a=x.aa1,b=x.aa2;if(a==null&&b==null)return aaNum(x.aa);return aaNum(a)+" / "+aaNum(b)}
function aaCycleRows(x){if(x.aa1==null&&x.aa2==null)return "";return srow("الأنشطة — الدورة الأولى",aaNum(x.aa1),"")+srow("الأنشطة — الدورة الثانية",aaNum(x.aa2),"")}
function subPanel(x){return "<div class='sub1'>"+srow("نقطة الأنشطة المندمجة (الدورتان)",(x.aa==null?"—":Number(x.aa).toFixed(1)),"")+aaCycleRows(x)+srow("نقطة الفرض",(x.ea==null?"—":Number(x.ea).toFixed(1)),"")+examLines(x)+srow("العلامة",(x.f==null?"—":Number(x.f).toFixed(2)),(x.f==null?"":(x.p?"pass":"fail")))+srow("النتيجة",(x.p?"ناجح":"راسب"),(x.p?"pass":"fail"))+"</div>"}
function behBlock(){var b=D.beh;if(!b)return "";return "<div class='beh'><div><b>"+((+b.neg)||0)+"</b><span>عدد التقارير السلبية</span></div><div><b class='pos'>"+((+b.pos)||0)+"</b><span>عدد السلوكيات الإيجابية</span></div></div>"}
var LSC='sjc_celebration',_celeKey='';
function celebrationInfo(){
 if(!D)return null;
 var list=Object.prototype.toString.call(D.subs)==='[object Array]'?D.subs:[],exams=[],bestAct=null;
 list.forEach(function(x){
  if(!x)return;
  var av=Number(x.aa);if(x.aa!=null&&isFinite(av)&&av>18&&(!bestAct||av>bestAct.v))bestAct={v:av,s:String(x.s||'المادة')};
  (x.eaPoints||[]).forEach(function(e){var v=Number(e&&e.v);if(e&&e.v!=null&&isFinite(v))exams.push(v)});
 });
 var examsOk=exams.length>0&&exams.every(function(v){return v>10}),passed=D.p===true&&D.avg!=null;
 if(!examsOk&&!passed&&!bestAct)return null;
 var score=Number(D.avg);if(D.avg==null||!isFinite(score))score=bestAct?bestAct.v:Math.min.apply(Math,exams);
 var tier=score>=18?3:(score>=16?2:1),name=String(D.name||'متعلم').trim().split(/\\s+/)[0]||'متعلم';
 var title=tier===3?'تفوق رائع يا '+name+'!':(tier===2?'أحسنت يا '+name+'!':'عمل جميل يا '+name+'!');
 var achieved=[],reasons=[];
 if(passed){achieved.push('نجحت في الدورة بمعدل '+Number(D.avg).toFixed(2)+'/20');reasons.push('النجاح في الدورة')}
 if(examsOk){achieved.push('تجاوزت 10 في جميع الفروض');reasons.push('كل الفروض فوق 10')}
 if(bestAct){achieved.push('حصلت على '+bestAct.v.toFixed(2)+'/20 في أنشطة '+bestAct.s);reasons.push('أنشطة فوق 18')}
 var encouragement=tier===3?'أداؤك استثنائي؛ استمر بهذا التألق، فاجتهادك يصنع الفرق.':(tier===2?'نتيجتك جميلة؛ واصل العمل بنفس الهمة والثقة.':'كل خطوة جيدة تقربك من التفوق؛ واصل الاجتهاد بثقة.');
 return {tier:tier,title:title,message:achieved.join('، و')+'. '+encouragement,reasons:reasons,key:JSON.stringify([D.avg,D.p,exams,bestAct])};
}
function celebrationMap(){try{return JSON.parse(localStorage.getItem(LSC)||'{}')||{}}catch(e){return {}}}
function celebrationSeen(key){var m=celebrationMap(),c=currentCode()||(D&&D.code)||'student';return m[c]===key}
function hideCelebration(mark){
 var overlay=$x('celebrate');if(mark&&_celeKey){try{var m=celebrationMap(),c=currentCode()||(D&&D.code)||'student';m[c]=_celeKey;localStorage.setItem(LSC,JSON.stringify(m))}catch(e){}}
 if(overlay){overlay.classList.remove('on');overlay.setAttribute('aria-hidden','true')}
}
function paintCelebration(force){
 var overlay=$x('celebrate'),replay=$x('celebrateReplay'),info=celebrationInfo();if(!overlay||!replay)return;
 if(!info){_celeKey='';hideCelebration(false);replay.classList.remove('on');return}
 replay.classList.add('on');if(!force&&celebrationSeen(info.key))return;
 if(!force&&overlay.classList.contains('on')&&_celeKey===info.key)return;
 var opening=!overlay.classList.contains('on');_celeKey=info.key;overlay.className='celebrate on tier-'+info.tier;overlay.setAttribute('aria-hidden','false');
 $x('celebrateTitle').textContent=info.title;$x('celebrateMessage').textContent=info.message;
 var box=$x('celebrateReasons');box.innerHTML='';info.reasons.forEach(function(r){var s=document.createElement('span');s.textContent=r;box.appendChild(s)});
 if(opening)setTimeout(function(){try{$x('celebrateDone').focus({preventScroll:true})}catch(e){}},80);
}
S.celebrateReplay=function(){paintCelebration(true)};
S.celebrateClose=function(){hideCelebration(true);try{var b=$x('celebrateReplay');if(b&&b.classList.contains('on'))b.focus()}catch(e){}};
(function bindCelebration(){var overlay=$x('celebrate');if(overlay)overlay.addEventListener('click',function(e){if(e.target===overlay)S.celebrateClose()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&overlay&&overlay.classList.contains('on'))S.celebrateClose()})})();
function renderGrades(){
  $x("vavg").textContent=D.avg==null?"—":Number(D.avg).toFixed(2);
  var r=$x("vres");r.textContent=(D.avg==null)?"—":(D.p?"ناجح":"راسب");r.className=D.p?"pass":"fail";
  $x("vgrade").textContent=D.g||"—";
  var _rg=$x("vring");if(_rg){var _pv=(D.avg==null||!isFinite(Number(D.avg)))?0:Math.max(0,Math.min(100,Number(D.avg)/20*100));_rg.style.setProperty("--p",_pv.toFixed(1))}
  var _av=$x("vava");if(_av){var _nm=String(D.name||"").trim();_av.textContent=(_nm?(_nm.split(/\s+/)[0]||"").charAt(0):"م")||"م"}
  $x("aab").textContent=D.att?(D.att.ab||0):0;$x("ala").textContent=D.att?(D.att.la||0):0;$x("aex").textContent=D.att?(D.att.ex||0):0;$x("apx").textContent=D.att?(D.att.px||0):0;
  var _wh=$x("vattHead");if(_wh){var _wd=(META&&META.days!=null)?+META.days:30;_wh.textContent="الحضور — "+(_wd?("آخر "+_wd+" يومًا"):"كل السنة")}
  var _tw=$x("vattTrend");if(_tw){var _t7=D&&D.wtr;if(_t7&&((+_t7.cur||0)||(+_t7.prev||0))){var _td=+_t7.d||0;_tw.textContent="الاتجاه — 4 أسابيع: "+(_td<0?"▼ تحسّن":(_td>0?"▲ تدهور":"= مستقر"))+" (غياب+نقاط: "+(+_t7.cur||0)+" / "+(+_t7.prev||0)+")"}else _tw.textContent=""}
  var aid=actId(),list=D.subs||[],one=null,i;
  if(aid){for(i=0;i<list.length;i++){if(String(list[i].i||"")===aid){one=list[i];break}}}
  else if(list.length===1)one=list[0];
  $x("vbeh").innerHTML=behBlock();renderAtt();paintRank();paintPartNb();paintPrintHead();paintCelebration(false);
  var wr=$x("vsubWrap"),hd=$x("vsubhead");
  if(one){if(hd)hd.textContent="نتيجتي في "+(one.s||actName()||"المادة");$x("vsub1").innerHTML=subPanel(one);if(wr)wr.style.display="none";return}
  if(hd)hd.textContent="النتائج في المواد (نشاط / فرض / علامة)";
  $x("vsub1").innerHTML="";if(wr)wr.style.display="";
  var s="";list.forEach(function(x){var eps="";if(x.eaPoints&&x.eaPoints.length){eps=x.eaPoints.map(function(e){if(!e)return "";return "<span class='num'>"+esc(e.t||"فرض")+": "+(e.v==null?"—":Number(e.v).toFixed(2)+"/"+(e.mx||20))+"</span>"}).filter(Boolean).join(" • ");}s+="<tr><td>"+esc(x.s)+"</td><td>"+(x.c==null?"—":x.c)+"</td><td>"+aaCell(x)+"</td><td>"+(x.ea==null?"—":Number(x.ea).toFixed(1))+"</td><td class='"+(x.p?"pass":"fail")+"'>"+(x.f==null?"—":Number(x.f).toFixed(2))+"</td><td class='"+(x.p?"pass":"fail")+"'>"+(x.p?"ناجح":"راسب")+"</td></tr>"+(eps?"<tr><td colspan='6' style='text-align:center;font-size:11px;padding:2px 0 6px 0'>"+eps+"</td></tr>":"")});
  $x("vsubs").innerHTML=s||"<tr><td colspan='6' class='none'>لا توجد نتائج بعد</td></tr>";
}
function fmtCd(d){if(!d)return "";var t=new Date(String(d)+"T23:59:59");if(isNaN(t.getTime()))return "";var diff=t-new Date();var day=Math.ceil(diff/86400000);if(diff<0)return {tx:"متأخر "+arCount(Math.abs(day),"يوم","أيام","يومين"),cl:"late"};if(day===0)return {tx:"اليوم",cl:"soon"};return {tx:"باقي "+arCount(day,"يوم","أيام","يومين"),cl:(day<=2?"soon":"")}}
/* ================= إنجاز مصوّر يُرسَل إلى الأستاذ =================
   التلميذ يصوّر تمرينه من هاتفه (بإذن نظام التشغيل) فتُضغط الصورة وتُرسل إلى
   برنامج الأستاذ: عبر خادم القسم على الشبكة المحلية، أو عبر سحابة الأستاذ.
   لا يُسجَّل التسليم ولا تُضاف النقطة إلا بعد اعتماد الأستاذ. */
var HWST='sjc_hwsent';
var HWDRAFT={};            /* مسودات الإرسال في الذاكرة: hwId -> [dataURL,...] */
var HWBUSY={};
function hwSentMap(){return readLS(HWST,{})}
function hwSentOf(id){var m=hwSentMap();return m[String(id)]||null}
function hwSentSet(id,o){var m=hwSentMap();m[String(id)]=o;writeLS(HWST,m)}
function hwSentDrop(id){var m=hwSentMap();delete m[String(id)];writeLS(HWST,m)}
document.addEventListener('click',function(e){try{
  var t=e.target&&e.target.closest?e.target.closest('[data-hwtoggle],[data-hwsubmit],[data-hwrm]'):null;if(!t)return;
  if(t.hasAttribute('data-hwtoggle')){S.hwToggle(t.getAttribute('data-hwtoggle'));return;}
  if(t.hasAttribute('data-hwsubmit')){S.hwSubmit(t.getAttribute('data-hwsubmit'));return;}
  var host=t.closest?t.closest('.hwpanel'):null;if(!host)return;
  var id=String(host.id||'').replace(/^hwp_/,'');if(!id)return;
  S.hwRemove(id,+t.getAttribute('data-hwrm')||0);
}catch(err){}});
document.addEventListener('change',function(e){try{
  var inp=e.target;if(!inp||!inp.getAttribute)return;
  var id=inp.getAttribute('data-hwpick');if(!id)return;
  S.hwPick(id,inp);
}catch(err){}});
function hwCanSend(){try{return !!(lanBase()||(CFG&&CFG.su&&CFG.sk))}catch(e){return false}}
function hwWhy(why){
  var m={busy:"خادم الأستاذ مشغول الآن — أعد المحاولة بعد قليل",
    big:"الصور كبيرة جدًا — صوّر بعدد أقل أو من مسافة أبعد",
    auth:"رمز الدخول أو الرمز السري غير مطابق — أعد الدخول ثم أرسل",
    notable:"لم يُفعّل الأستاذ استلام الإنجازات عبر الإنترنت بعد — أرسل عبر شبكة القسم",
    net:"تعذّر الاتصال — تحقّق من الإنترنت وأعد المحاولة",
    nocloud:"لم يُضبط مصدر الإرسال بعد — امسح رمز QR الذي أعطاك إياه الأستاذ"};
  if(m[why])return m[why];
  if(String(why).slice(0,5)==="cloud")return "تعذّر الإرسال إلى السحابة — أعد المحاولة";
  return "تعذّر الإرسال — أعد المحاولة";
}
function hwCompress(f){
  return new Promise(function(res,rej){
    var done=false,fail=function(e){if(done)return;done=true;rej(e)};
    var readerFallback=function(){
      try{var fr=new FileReader();fr.onload=function(){if(done)return;done=true;res(String(fr.result||""))};fr.onerror=fail;fr.readAsDataURL(f)}catch(e){fail(e)}
    };
    try{
      var url=URL.createObjectURL(f),img=new Image();
      img.onload=function(){
        try{
          var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
          if(!w||!h)return readerFallback();
          var sc=Math.min(1,1280/Math.max(w,h));
          var cw=Math.max(1,Math.round(w*sc)),ch=Math.max(1,Math.round(h*sc));
          var cv=document.createElement("canvas");cv.width=cw;cv.height=ch;
          var cx=cv.getContext("2d");
          if(!cx)return readerFallback();
          cx.fillStyle="#fff";cx.fillRect(0,0,cw,ch);cx.drawImage(img,0,0,cw,ch);
          var d=cv.toDataURL("image/jpeg",0.72);
          if(done)return;done=true;
          try{URL.revokeObjectURL(url)}catch(e){}
          if(!d||d.length<200)return res(String(d||""));
          res(d);
        }catch(e){readerFallback()}
      };
      img.onerror=function(){try{URL.revokeObjectURL(url)}catch(e){}readerFallback()};
      img.src=url;
    }catch(e){readerFallback()}
  });
}
function hwSendVia(hwId,images,note){
  var lan="";
  try{lan=lanBase()}catch(e){}
  var body={code:currentCode(),sec:currentPin(),homeworkId:String(hwId),images:images,note:note||""};
  if(lan){
    return timed(lan+"/api/hw/submit",25000,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),cache:"no-store"}).then(function(x){
      var j=jsonOf(x.txt)||{};
      if(x.r&&(x.r.ok||x.r.status===200)&&j.ok)return {ok:true,path:"lan"};
      if(x.r&&x.r.status===429)return {ok:false,why:"busy"};
      if(x.r&&x.r.status===413)return {ok:false,why:"big"};
      if(x.r&&(x.r.status===400||x.r.status===404))return {ok:false,why:"auth"};
      if(x.r&&x.r.status===503)return {ok:false,why:"net"};
      return {ok:false,why:"net"};
    },function(){return {ok:false,why:"net"}});
  }
  var su="",sk="";
  try{su=trimEnd(CFG.su||"");sk=String(CFG.sk||"")}catch(e){}
  if(!su||!sk)return Promise.resolve({ok:false,why:"nocloud"});
  var inst="";try{inst=String(CFG.inst||"")}catch(e){}
  return sha256hex(String(currentCode())+"::"+String(currentPin())+"::"+inst).then(function(rk){
    var row={inst:inst,rowkey:String(rk||""),code:String((D&&D.code)||currentCode()),homework_id:String(hwId),status:"pending",payload:{homeworkId:String(hwId),images:images,note:note||""}};
    return fetch(su+"/rest/v1/portal_submissions",{method:"POST",headers:{apikey:sk,Authorization:"Bearer "+sk,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(row)}).then(function(r){
      if(r&&(r.ok||r.status===201))return {ok:true,path:"cloud"};
      if(r&&(r.status===404||r.status===400))return {ok:false,why:"notable"};
      return {ok:false,why:"cloud"+(r?r.status:"")};
    },function(){return {ok:false,why:"net"}});
  });
}
S.hwToggle=function(id){
  var box=$x("hwp_"+id);if(!box)return;
  box.style.display=(box.style.display==="none"||!box.style.display)?"block":"none";
  if(box.style.display==="block"){try{var inp=box.querySelector("input[type=file]");if(inp)inp.focus()}catch(e){}}
};
S.hwPick=function(id,input){
  var files=[];try{files=Array.prototype.slice.call(input.files||[])}catch(e){}
  if(!files.length)return;
  var msg=$x("hwm_"+id);
  if(msg){msg.className="hwmsg wait";msg.textContent="جارٍ تجهيز الصور…"}
  var list=HWDRAFT[id]||(HWDRAFT[id]=[]);
  var chain=Promise.resolve();
  files.slice(0,6- list.length > 0 ? 6-list.length : 0).forEach(function(f){
    if(!/^image\\//.test(String(f.type||"image/")))return;
    chain=chain.then(function(){return hwCompress(f)}).then(function(d){if(d)list.push(d)}).catch(function(){});
  });
  chain.then(function(){
    try{input.value=""}catch(e){}
    S.hwPaint(id);
    if(msg){msg.className="";msg.textContent=""}
  });
};
S.hwRemove=function(id,i){
  var list=HWDRAFT[id]||[];list.splice(i,1);HWDRAFT[id]=list;S.hwPaint(id);
};
S.hwPaint=function(id){
  var list=HWDRAFT[id]||[];
  var box=$x("hwt_"+id);if(!box)return;
  box.innerHTML=list.map(function(d,i){return "<div class='hwthumb'><img src='"+d+"' alt=''><button type='button' data-hwrm='"+i+"' title='إزالة'>✕</button></div>"}).join("");
  var go=$x("hwg_"+id);
  if(go){go.disabled=list.length===0;go.textContent=list.length?("📤 إرسال "+list.length+" صورة إلى الأستاذ"):"📤 أرسل الصور أولًا"}
};
S.hwSubmit=function(id){
  if(HWBUSY[id])return;
  var list=(HWDRAFT[id]||[]).slice();
  if(!list.length)return;
  var msg=$x("hwm_"+id);
  var note="";try{var nt=$x("hwn_"+id);note=nt?String(nt.value||"").slice(0,600):""}catch(e){}
  HWBUSY[id]=true;
  var go=$x("hwg_"+id);if(go){go.disabled=true;go.textContent="جارٍ الإرسال…"}
  if(msg){msg.className="hwmsg wait";msg.textContent="جارٍ الإرسال إلى الأستاذ…"}
  hwSendVia(id,list,note).then(function(r){
    HWBUSY[id]=false;
    if(r&&r.ok){
      HWDRAFT[id]=[];
      hwSentSet(id,{at:Date.now(),path:r.path,status:"pending"});
      if(msg){msg.className="hwmsg ok";msg.textContent="وصل إنجازك إلى الأستاذ — يبقى «بانتظار التأكيد» حتى يعتمده ويضيف النقطة."}
      renderHw();
      var m2=$x("hwm_"+id);if(m2){m2.className="hwmsg ok";m2.textContent="وصل إنجازك إلى الأستاذ ✓"}
      try{notify("أُرسل إنجازك","سيؤكّده الأستاذ قريبًا وتُضاف النقطة بعد التأكد من الإنجاز.")}catch(e){}
    }else{
      if(msg){msg.className="hwmsg err";msg.textContent=hwWhy(r&&r.why)}
      var g2=$x("hwg_"+id);if(g2){g2.disabled=false;g2.textContent="📤 إعادة المحاولة"}
    }
  },function(){
    HWBUSY[id]=false;
    if(msg){msg.className="hwmsg err";msg.textContent=hwWhy("net")}
    var g3=$x("hwg_"+id);if(g3){g3.disabled=false;g3.textContent="📤 إعادة المحاولة"}
  });
};
function renderHw(){
  var hw=(D.hw||[]).slice().sort(function(a,b){return String(a.d||"9999").localeCompare(String(b.d||"9999"))});
  var pend=hw.filter(function(h){return !h.sub&&h.st!=="pending"});
  var lateN=0;pend.forEach(function(h){var c=fmtCd(h.d);if(c&&c.cl==="late")lateN++});
  var sum=$x("vhwsum");
  if(sum){
    if(!hw.length){sum.className="hwsum";sum.textContent=""}
    else if(!pend.length){sum.className="hwsum on good";sum.textContent="لا واجب معلّق — كل ما أعلنه الأستاذ مُسلَّم"}
    else{sum.className="hwsum on"+(lateN?" warn":"");sum.textContent="عليك "+arCount(pend.length,"واجب","واجبات","واجبين")+" غير مُسلَّم"+(lateN?(" — منها "+arCount(lateN,"واجب متأخر","واجبات متأخرة","واجبين متأخرين")):"")}
  }
  var canSend=hwCanSend();
  $x("vhw").innerHTML=hw.length?hw.map(function(h){
    var done=(h.st==="done")||(!!h.sub&&h.st!=="pending");
    var waiting=h.st==="pending";
    var local=hwSentOf(h.i);
    var cd=done?{tx:"مسلَّم",cl:""}:fmtCd(h.d);
    var cls=done?"":(cd&&cd.cl?cd.cl:"");
    var out="<div class='hwrow "+cls+"'><div style='flex:1;min-width:0'><b>"+esc(h.t)+"</b><div style='font-size:11px;color:#64748b'>"+esc(h.s)+(h.d?(" · "+esc(h.d)):"")+"</div></div><span class='cd "+(done?"done":"pend")+"'>"+(done?"مسلَّم":esc(cd?cd.tx:"—"))+"</span></div>";
    out+="<div class='hwsub'>";
    if(done)out+="<span class='hwdone'>✓ أنجزته واعتمده الأستاذ</span>";
    else if(waiting)out+="<span class='hwwait'>📷 أُرسل — بانتظار تأكيد الأستاذ وإضافة النقطة</span>";
    else if(local)out+="<span class='hwwait'>📷 أُرسل — بانتظار التأكيد</span><div style='margin-top:6px'><button type='button' class='hwsend' data-hwtoggle='"+h.i+"' style='background:#fff;color:#1d4ed8;font-size:11.5px;padding:4px 9px'>إعادة الإرسال / إضافة صورة</button></div>";
    else if(h.i&&canSend){
      out+="<button type='button' class='hwsend' data-hwtoggle='"+h.i+"'>📷 صوّر تمرينك المنجز وأرسله</button>";
      out+="<div class='hwpanel' id='hwp_"+h.i+"' style='display:none'>";
      out+="<div class='hint'>صوّر ورقة إنجازك بهاتفك (صفحة أو أكثر). يطلب نظام التشغيل إذن الكاميرا أول مرة. لا يُحتسب التسليم ولا تُضاف النقطة إلا بعد أن يتأكد الأستاذ من الإنجاز.</div>";
      out+="<label class='hwpick'>📷 التقاط صورة / اختيار من المعرض<input type='file' accept='image/*' multiple data-hwpick='"+h.i+"' style='display:none'></label>";
      out+="<div class='hwthumbs' id='hwt_"+h.i+"'></div>";
      out+="<textarea class='hwnote' id='hwn_"+h.i+"' rows='2' maxlength='600' placeholder='ملاحظة للأستاذ (اختيارية): ما أنجزته، أو صعوبة واجهتك…'></textarea>";
      out+="<div class='hwgo'><button type='button' class='hwsend' id='hwg_"+h.i+"' data-hwsubmit='"+h.i+"' disabled>📤 أرسل الصور أولًا</button></div>";
      out+="<div class='hwmsg' id='hwm_"+h.i+"'></div>";
      out+="</div>";
    }else if(h.i&&!canSend){
      out+="<span class='hint' style='font-size:11.5px;color:#64748b'>إرسال الإنجاز يحتاج ربطًا بالأستاذ — تحقّق من الشبكة أو أعد مسح رمز QR.</span>";
    }
    out+="</div>";
    return out;
  }).join(""):"<div class='none'>لا توجد واجبات معلنة</div>";
  paintHwDot();
}

function pickSched(sc,aid){
  var an=actName();
  var days=[];sc.forEach(function(day){var filled=(day.slots||[]).filter(function(s){return s.s&&(!aid||String(s.i||"")===aid||(an&&s.s===an))});if(filled.length)days.push({day:day.day,slots:filled})});
  if(!days.length)return "";
  var now=new Date(),todayName=PDAY[now.getDay()],nowMin=now.getHours()*60+now.getMinutes(),todayIdx=now.getDay();
  var nextKey=null;
  for(var add=0;add<7&&!nextKey;add++){var dn=PDAY[(todayIdx+add)%7],dd=null;for(var i=0;i<days.length;i++){if(days[i].day===dn){dd=days[i];break}}if(!dd)continue;
    if(add===0){for(var j=0;j<dd.slots.length;j++){if(slotRange(dd.slots[j].t).a>nowMin){nextKey=dn+'#'+j;break}}}
    else{nextKey=dn+'#0'}}
  var out="";days.forEach(function(d){var isToday=d.day===todayName;out+="<div class='daysec"+(isToday?" today":"")+"'><div class='dh'>"+esc(d.day)+(isToday?" <span class='todaybdg'>اليوم</span>":"")+"</div>";
    d.slots.forEach(function(s,j){var r=slotRange(s.t),cls='',bdg='';if(isToday&&r.a<=nowMin&&nowMin<r.b){cls='now';bdg='الآن'}else if(nextKey===d.day+'#'+j){cls='next';bdg='التالية'}
      out+="<div class='slotrow "+cls+"'><span>"+esc(s.s)+(bdg?" <span class='slotbdg'>"+bdg+"</span>":"")+"</span><span class='t'>"+esc(s.t)+"</span></div>"});
    out+="</div>"});
  return out
}
function renderSched(){
  var aid=actId(),sc=D.sched||[],hd=$x("vschedh"),html=pickSched(sc,aid);
  if(aid){if(hd)hd.textContent="حصص "+(actName()||"المادة");
    /* مادة نشطة معلنة: لا نعرض جدول القسم كاملًا (كان يُظهر مواد غير مادته). */
    if(!html)html="<div class='none'>لا حصة لمادة «"+esc(actName()||"المادة النشطة")+"» في استعمال زمان قسمك</div>"}
  else if(hd)hd.textContent="جدول حصصي";
  $x("vsched").innerHTML=html||"<div class='none'>لم ينشر الأستاذ جدول الحصص بعد</div>";
}
function supRow(x){return "<div class='suprow'><span class='ty "+(x.k==="دعم"?"sp":"ca")+"'>"+esc(x.k||"دعم")+"</span><span><b>"+esc(x.w||"")+(x.t?(" · "+esc(x.t)):"")+"</b><small>"+esc(x.d||"")+(x.n?(" — "+esc(x.n)):"")+"</small></span></div>"}
function renderSup(){
  var el=$x("vsup");if(!el)return;
  var aid=actId(),L=(D.sup||[]).filter(function(x){return !aid||!x.i||String(x.i)===aid});
  var td=new Date().toISOString().slice(0,10);
  var up=L.filter(function(x){return String(x.d||"")>=td}),past=L.filter(function(x){return String(x.d||"")<td}).slice(0,5);
  var h=up.length?up.map(supRow).join(""):"<div class='none'>لا توجد حصص دعم أو تعويض مبرمجة لمادتك حالياً</div>";
  if(past.length)h+="<div class='evnote'>حصص سابقة: "+past.map(function(x){return esc(String(x.d).slice(5))+" ("+esc(x.k||"")+")"}).join(" · ")+"</div>";
  el.innerHTML=h;
}
function renderEvo(){var tr=(D.tr||[]).slice();if(tr.length>=2){renderActTrend(tr);return}renderCycleCurve()}
function renderActTrend(tr){
  var P=0,N=0,M=0,V=0;tr.forEach(function(x){P+=(+x.p)||0;N+=(+x.n)||0;M+=(+x.m)||0;V+=(+x.v)||0});
  var half=Math.floor(tr.length/2),sa=0,sb=0,na=0,nb=0;
  tr.forEach(function(x,i){if(i<half){sa+=(+x.v)||0;na++}else{sb+=(+x.v)||0;nb++}});
  var ma=na?sa/na:0,mb=nb?sb/nb:0,d=0;
  if(ma>0)d=(mb-ma)/ma;else if(mb>0)d=1;
  var cls="flat",lab="نشاطك في وضع مستقر";
  if(d>0.15){cls="up";lab="نشاطك في تصاعد"}else if(d<-0.15){cls="down";lab="نشاطك في تراجع"}
  var hd=$x("vevoh");if(hd)hd.textContent="تطوّر نشاطي في الحصص";
  $x("vtrend").innerHTML="<span class='trend "+cls+"'>"+esc(lab)+" — "+(Math.round(mb*100)/100)+" نقطة في الحصة مؤخراً</span>";
  $x("vekpi").innerHTML="<div class='kpi'><b>"+P+"</b><span>مشاركاتي</span></div><div class='kpi'><b>"+M+"</b><span>سلوك إيجابي</span></div><div class='kpi'><b>"+N+"</b><span>عناية بالدفتر</span></div><div class='kpi'><b>"+(Math.round(V*100)/100)+"</b><span>نقاط نشاطي</span></div>";
  var bd=$x("vbest");
  if(bd){
    var mean=0,hi=null,lo=null;
    tr.forEach(function(x){var v=(+x.v)||0;mean+=v;if(!hi||v>((+hi.v)||0))hi=x;if(!lo||v<((+lo.v)||0))lo=x});
    mean=tr.length?mean/tr.length:0;
    var hiD=((+hi.v)||0)-mean,loD=((+lo.v)||0)-mean;
    bd.innerHTML="<div class='hi'><b>"+((+hi.v)||0).toFixed(1)+"</b><span>أعلى حصة · "+esc(String(hi.d).slice(5))+(hiD>=0?" (+" : " (")+Math.round(hiD*10)/10+")</span></div><div><b>"+(Math.round(mean*10)/10)+"</b><span>معدّل الحصة الواحدة</span></div><div class='lo'><b>"+((+lo.v)||0).toFixed(1)+"</b><span>أضعف حصة · "+esc(String(lo.d).slice(5))+(loD>=0?" (+" : " (")+Math.round(loD*10)/10+")</span></div>";
  }
  var mx=0;tr.forEach(function(x){if(((+x.v)||0)>mx)mx=(+x.v)});if(mx<=0)mx=1;
  $x("vevo").innerHTML="<div class='evbar'>"+tr.map(function(x){var v=(+x.v)||0;var pct=Math.max(3,Math.round((v/mx)*100));return "<i class='"+(v?"":"zero")+"' style='height:"+pct+"%' title='"+esc(String(x.d))+" · "+v+" نقطة"+(x.p?(" · "+x.p+" مشاركة"):"")+(x.a?(" · "+x.a+" حضور"):"")+"'></i>"}).join("")+"</div>";
  var last7=tr.slice(-7);
  $x("vedays").innerHTML="<div class='evnote'>"+last7.map(function(x,i){
    var v=(+x.v)||0,pv=(i>0?((+last7[i-1].v)||0):null),cl="f",ar="—";
    if(pv!=null){if(v>pv+0.05){cl="u";ar="▲"}else if(v<pv-0.05){cl="d";ar="▼"}}
    return "<div class='slotrow'><span>"+esc(String(x.d).slice(5))+(x.p?(" · "+x.p+" مشاركة"):"")+(x.n?(" · عناية بالدفتر"):"")+(x.a?(" · حضور "+x.a):"")+(x.h?(" · "+arCount(x.h,"حصة","حصص","حصتين")+" غياب"):"")+(x.q?(" · "+x.q+" تقرير"):"")+"<span class='updn "+cl+"'>"+ar+"</span></span><b>"+v.toFixed(1)+"</b></div>"}).reverse().join("")+"</div>";
}
function renderCycleCurve(){
  var e=(D.evo||[]),hd=$x("vevoh");if(hd)hd.textContent="تطوّر معدلي (متوسط الدورات)";
  var kp=$x("vekpi");if(kp)kp.innerHTML="";var tv=$x("vtrend");if(tv)tv.innerHTML="";var dy=$x("vedays");if(dy)dy.innerHTML="";var vb=$x("vbest");if(vb)vb.innerHTML="";
  if(!e.length){$x("vevo").innerHTML="<div class='none'>لم يسجّل الأستاذ بعدُ نشاطًا يكفي لرسم منحنك — ستظهر هنا مشاركاتك ونقاطك حصة بحصة</div>";return}
  var W=$x("vevo").clientWidth||320,H=160,pad=28,min=0,max=20;
  var pts=e.map(function(x,i){var X=e.length>1?(pad+i*(W-2*pad)/(e.length-1)):W/2;var Y=H-pad-((x.a-min)/(max-min))*(H-2*pad);return {X:X,Y:Y,a:x.a,c:x.c}});
  var line=pts.map(function(p,i){return (i?"L":"M")+p.X.toFixed(1)+" "+p.Y.toFixed(1)}).join(" ");
  var area="M"+pts[0].X.toFixed(1)+" "+(H-pad)+" "+pts.map(function(p){return "L"+p.X.toFixed(1)+" "+p.Y.toFixed(1)}).join(" ")+" L"+pts[pts.length-1].X.toFixed(1)+" "+(H-pad)+" Z";
  var dots=pts.map(function(p){return "<circle cx='"+p.X.toFixed(1)+"' cy='"+p.Y.toFixed(1)+"' r='4' fill='#0f766e'/><text x='"+p.X.toFixed(1)+"' y='"+(p.Y-9).toFixed(1)+"' font-size='11' text-anchor='middle' fill='#0f172a'>"+Number(p.a).toFixed(2)+"</text><text x='"+p.X.toFixed(1)+"' y='"+(H-8)+"' font-size='10' text-anchor='middle' fill='#64748b'>دورة "+p.c+"</text>"}).join("");
  var grid="<line x1='"+pad+"' y1='"+(H-pad)+"' x2='"+(W-pad)+"' y2='"+(H-pad)+"' stroke='#cbd5e1'/><line x1='"+pad+"' y1='"+pad+"' x2='"+(W-pad)+"' y2='"+pad+"' stroke='#eef2f7'/><text x='"+(pad-4)+"' y='"+(pad+3)+"' font-size='9' text-anchor='end' fill='#94a3b8'>20</text>";
  $x("vevo").innerHTML="<svg class='chart' viewBox='0 0 "+W+" "+H+"'><defs><linearGradient id='ga' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0f766e' stop-opacity='.22'/><stop offset='1' stop-color='#0f766e' stop-opacity='0'/></linearGradient></defs>"+grid+"<path d='"+area+"' fill='url(#ga)'/><path d='"+line+"' fill='none' stroke='#0f766e' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/>"+dots+"</svg>";
}
var TY={video:"<path d='M23 7l-7 5 7 5V7z'/><rect x='1' y='5' width='15' height='14' rx='2'/>",pdf:"<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/>",document:"<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='8' y1='13' x2='16' y2='13'/><line x1='8' y1='17' x2='13' y2='17'/>",link:"<path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/>",activity:"<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>",interactive:"<rect x='2' y='3' width='20' height='14' rx='2'/><line x1='8' y1='21' x2='16' y2='21'/><line x1='12' y1='17' x2='12' y2='21'/>",image:"<rect x='3' y='3' width='18' height='18' rx='2'/><circle cx='8.5' cy='8.5' r='1.5'/><polyline points='21 15 16 10 5 21'/>"};
var _lTy="";
var LT_NAME={video:"فيديو",pdf:"ملخص",document:"وثيقة",link:"رابط",activity:"نشاط",interactive:"تفاعلي",image:"صورة"};
function lessonTypeName(t){t=String(t||"link");return LT_NAME[t]||t}
function renderLessonChips(){
  var box=$x("lessonChips");if(!box)return;
  var L=(D&&D.lessons)||[],seen={};
  L.forEach(function(x){seen[String(x.ty||"link")]=1});
  var keys=Object.keys(seen);
  if(keys.length<2){box.innerHTML="";return}
  var h="<button type='button' data-lty='' class='"+(_lTy?"":"on")+"'>الكل</button>";
  keys.forEach(function(k){h+="<button type='button' data-lty='"+esc(k)+"' class='"+(_lTy===k?"on":"")+"'>"+esc(lessonTypeName(k))+"</button>"});
  box.innerHTML=h;
  box.querySelectorAll("button").forEach(function(b){b.onclick=function(){_lTy=b.getAttribute("data-lty")||"";renderLessonChips();renderLessons();}});
}
function renderLessons(){
  var L=(D.lessons||[]).filter(function(x){return !_lTy||String(x.ty||"link")===_lTy});
  $x("vlessons").innerHTML=L.length?L.map(function(x){return "<a class='lesson' href='"+esc(x.u)+"' target='_blank' rel='noopener'><span class='ic'><svg viewBox='0 0 24 24'>"+(TY[x.ty]||TY.link)+"</svg></span><span><b>"+esc(x.t)+"</b><small>"+esc(x.s)+(x.d?(" · "+esc(x.d)):"")+"</small></span></a>"}).join(""):"<div class='none'>لا توجد دروس منشورة حالياً</div>";
}
function renderSchedStats(){
  var box=$x("vschedStats");if(!box)return;
  var L=(D&&D.subs)||[],aid=actId(),act=null,i;
  for(i=0;i<L.length;i++){if(aid&&String(L[i].i||"")===aid){act=L[i];break}}
  if(!act&&L.length===1)act=L[0];
  var pts=(act&&act.aa!=null)?Number(act.aa).toFixed(2):"—";
  var pos=(D&&D.beh&&isFinite(+D.beh.pos))?(+D.beh.pos):0;
  var nb=(D&&D.nb!=null)?(+D.nb):0,part=(D&&D.part!=null)?(+D.part):0;
  box.innerHTML="<div class='tile s1'><b>"+part+"</b><span>مشاركاتي</span></div>"+
    "<div class='tile s2'><b>"+pos+"</b><span>سلوك إيجابي</span></div>"+
    "<div class='tile s3'><b>"+nb+"</b><span>عناية بالدفتر</span></div>"+
    "<div class='tile s4'><b>"+pts+"</b><span>نقاط نشاطي</span></div>";
}
(function addAppBarFixes(){
  var b=document.querySelector(".brand");if(!b)return;
  var txt=b.querySelector(".btext");
  if(!b.querySelector(".ab-tag")){var t=document.createElement("div");t.className="ab-tag";t.textContent="سجل التقييم";if(txt&&txt.nextSibling)b.insertBefore(t,txt.nextSibling);else b.appendChild(t);}

})();
function renderContact(){
  var hint=$x("contactHint");if(!hint)return;
  var w=META&&META.whats?String(META.whats).replace(/[^0-9]/g,""):"";
  if(w){hint.textContent="أستاذك يستقبل رسائلك عبر واتساب. اكتب رسالتك بالأسفل ثم اضغط «إرسال عبر واتساب».";hint.style.color="#0f766e"}
  else{hint.textContent="لم يُفعّل الأستاذ بعدُ التواصل عبر واتساب — لن تُرسَل أي رسالة حتى يضيف رقمه.";hint.style.color="#94a3b8"}
  var ia=$x("installApp");
  if(ia){ia.innerHTML=(window.Capacitor)?"":"<div style='border-top:1px dashed #e2e8f0;margin-top:12px;padding-top:12px'><a href='https://github.com/aziz98bouhouch-crypto/sijil-android/releases/download/student-latest/mawakibati-release.apk' download='mawakibati.apk' style='display:inline-flex;align-items:center;gap:8px;background:#0f766e;color:#fff;padding:10px 16px;border-radius:12px;font-weight:700;font-size:13px;text-decoration:none'><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/><polyline points='7 10 12 15 17 10'/><line x1='12' y1='15' x2='12' y2='3'/></svg>تحميل تطبيق «مواكبتي» وتثبيته على الهاتف</a><div style='font-size:11px;color:#94a3b8;margin-top:8px'>التثبيت يوفّر إشعارات فورية وتحديثًا تلقائيًا — بعد التثبيت امسح رمز QR الخاص بك ليُربط حسابك تلقائيًا.</div></div>"}
}
S.sendMsg=function(){
  var w=META&&META.whats?String(META.whats).replace(/[^0-9]/g,""):"";
  if(!w){toast("لم يضف الأستاذ رقم واتساب بعد");return}
  var body=$x("msgBody")?String($x("msgBody").value||"").trim():"";
  if(!body){toast("اكتب نص رسالتك أولاً");return}
  var name=(D&&D.name)||"متعلم";
  var code=(D&&D.code)||currentCode()||"—";
  var cls=(D&&D.cls)||"—";
  var parts=["رسالة من تلميذ — بوابة مواكبتي","الاسم: "+name,"رقم المسار: "+code,"القسم: "+cls,"التاريخ: "+new Date().toLocaleString("ar"),"",body];
  var url="https://wa.me/"+w+"?text="+encodeURIComponent(parts.join("\\n"));
  try{var C=window.Capacitor;if(C&&C.Plugins&&C.Plugins.Browser&&C.Plugins.Browser.open){C.Plugins.Browser.open({url:url}).catch(function(){try{window.open(url,"_blank")}catch(e){window.location.href=url}});return}}catch(e){}
  try{var win=window.open(url,"_blank");if(!win)window.location.href=url}catch(e){window.location.href=url}
};
/* ================= سلم المواكبة + سلسلة الالتزام + لعبة المفاهيم =================
   كل الحساب محلي من بيانات البوابة الواردة (D): المعدل، الحضور، الواجبات، النشاط.
   اللعبة لا تؤثر إطلاقًا على نقط الفروض؛ مكافآتها نجوم وأفضل نتيجة محفوظة على الهاتف. */
var LSST='sjc_streak',LSGM='sjc_game';
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsKey(base){var c=(D&&D.code)||currentCode()||'student';return base+'|'+c}
function dayKey(o){o=o||new Date();function p(n){return n<10?'0'+n:''+n}return o.getFullYear()+'-'+p(o.getMonth()+1)+'-'+p(o.getDate())}
function ladderCalc(){
  var avg=(D&&D.avg!=null&&isFinite(Number(D.avg)))?Math.max(0,Math.min(20,Number(D.avg))):null;
  var att=(D&&D.att)||{};var px=+att.px||0,ab=+att.ab||0,la=+att.la||0,ex=+att.ex||0;
  var atT=px+ab+la+ex,attPct=atT?Math.round(((px+la*0.5)/atT)*100):null;
  var hw=(D&&D.hw)||[],hwDone=0,i;
  for(i=0;i<hw.length;i++){if(hw[i]&&(hw[i].sub||hw[i].st==='done'))hwDone++}
  var hwPct=hw.length?Math.round(hwDone/hw.length*100):null;
  var part=(D&&D.part!=null)?(+D.part||0):0,nb=(D&&D.nb!=null)?(+D.nb||0):0;
  var bp=(D&&D.beh)?(+D.beh.pos||0):0,bn=(D&&D.beh)?(+D.beh.neg||0):0;
  var eng=part*0.5+nb*0.5+bp*0.5-bn;if(eng<0)eng=0;if(eng>12)eng=12;
  var pts=(avg==null?0:avg/20*40)+(attPct==null?0:attPct/100*25)+(hwPct==null?0:hwPct/100*20)+eng/12*15;
  return {avg:avg,attPct:attPct,hwPct:hwPct,pts:Math.max(0,Math.min(100,Math.round(pts))),eng:Math.round(eng),hwTotal:hw.length,hwDone:hwDone};
}
var RANKS=[{n:'مستكشف',ic:'🧭'},{n:'مثابر',ic:'🔥'},{n:'رائد',ic:'🏅'}];
function rankOf(p){return p>=75?2:(p>=50?1:0)}
function ladderHint(L){
  var g=[];
  if(L.avg==null)g.push('لم تُسجَّل لك نقطة بعد — أول نقطة تفتح لك سلم المواكبة');
  else if(L.avg<14)g.push('ارفع معدلك ('+L.avg.toFixed(2)+'/20) — كل نقطتين تكسبك نحو 4 نقاط في السلم');
  if(L.hwPct==null)g.push('لم يُعلن بعدُ واجب — سلّم كل واجب يظهر لتكسب 20 نقطة كاملة');
  else if(L.hwPct<100)g.push('بقي '+(L.hwTotal-L.hwDone)+' واجبًا غير مسلَّم — إتمامها يرفع رتبتك فورًا');
  if(L.attPct!=null&&L.attPct<90)g.push('حضورك '+L.attPct+'٪ — كل 10٪ إضافية تكسبك 2.5 نقطة');
  if(L.eng<6)g.push('سجّل مشاركاتك وعناية دفترك — نقط النشاط تكسبك حتى 15 نقطة');
  return g[0]||'واصل: أنت في أعلى رتبة — حافظ على سلسلتك وأرقامك';
}
function streakTick(){
  var st=lsGet(lsKey(LSST),{d:{},b:0});if(!st.d)st.d={};
  var hw=(D&&D.hw)||[],pend=0,i;
  for(i=0;i<hw.length;i++){if(hw[i]&&!hw[i].sub&&hw[i].st!=='done')pend++}
  var k=dayKey();if(!pend)st.d[k]=1;
  var cur=0,d0=new Date();if(!st.d[k])d0.setDate(d0.getDate()-1);
  for(;;){var kk=dayKey(d0);if(!st.d[kk])break;cur++;d0.setDate(d0.getDate()-1);if(cur>4000)break}
  if(cur>(st.b||0))st.b=cur;
  var keys=Object.keys(st.d);if(keys.length>500){keys.sort();for(i=0;i<keys.length-400;i++)delete st.d[keys[i]]}
  lsSet(lsKey(LSST),st);
  return {cur:cur,best:st.b||cur,pend:pend};
}
var GAME_BANK=[
 {n:'سهل',secs:55,pairs:[
  ['الرباط','عاصمة المملكة المغربية','الرباط عاصمة سياسية وإدارية للمملكة.'],
  ['جبال الأطلس','أعلى سلسلة جبلية في المغرب','تمتد الأطلس من الجنوب الغربي إلى الشمال الشرقي.'],
  ['المحيط الأطلسي','مجال مائي يمتد غرب المغرب','يفصل المغرب عن القارتين الأمريكيتين.'],
  ['البحر الأبيض المتوسط','مجال مائي يمتد شمال المغرب','يفصل المغرب عن أوروبا.'],
  ['واد ملوية','نهر يشكّل الحدود الشرقية للمغرب','ملوية أطول وادٍ في المغرب.'],
  ['الصحراء','مجال مناخي حار وجاف في الجنوب','تنخفض فيه التساقطات وترتفع الحرارة.']]},
 {n:'متوسط',secs:65,pairs:[
  ['معاهدة فاس','1912 — فرض الحماية الفرنسية على المغرب','وقّعت في فاس وأدخلت المغرب في الحماية.'],
  ['معركة أنوال','1921 — مقاومة محمد بن عبد الكريم الخطابي','هزيمة عسكرية إسبانية في الريف.'],
  ['استقلال المغرب','1956 — نهاية الحماية','أُعلن الاستقلال بعد حركة وطنية.'],
  ['المسيرة الخضراء','1975 — استرجاع الصحراء','مسيرة سلمية بمشاركة 350 ألف متطوع.'],
  ['الدستور','أسمى قانون في الدولة','يحدد المؤسسات والحقوق والواجبات.'],
  ['مجلس النواب','مؤسسة تشريعية منتخبة','يصوّت على القوانين ويراقب الحكومة.']]},
 {n:'صعب',secs:75,pairs:[
  ['التنمية المستدامة','تلبية حاجيات الحاضر دون إضرار بالمستقبل','توازن بين الاقتصاد والبيئة والمجتمع.'],
  ['الجهوية','تقسيم إداري يمنح الجهات صلاحيات','تقرب القرار من المواطن.'],
  ['الهجرة القروية','الانتقال من البادية إلى المدينة','سببها البحث عن العمل والخدمات.'],
  ['التصحر','تدهور الأراضي الخصبة إلى أراضٍ قاحلة','يزحف على الأطراف الجنوبية للمغرب.'],
  ['الموارد الطبيعية','عناصر تمنحها الطبيعة كالماء والمعادن','تُستغل بعقلانية لأنها محدودة.'],
  ['المبادرة الوطنية للتنمية البشرية','برنامج لمحاربة الفقر والإقصاء','أُطلقت سنة 2005 لتحسين ظروف العيش.']]}
];
var G={lvl:0,sel:{c:null,d:null},left:0,errs:0,rem:0,tid:null,started:false,round:false,over:false};
function gameShuffle(a){var b=a.slice(),i,j,t;for(i=b.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=b[i];b[i]=b[j];b[j]=t}return b}
function gameBest(){return lsGet(lsKey(LSGM),{})}
function paintLevels(){
  var el=$x('gLevels');if(!el)return;var best=gameBest();
  el.innerHTML=GAME_BANK.map(function(B,i){var b=best[i]||{},st=b.stars?(' '+new Array((+b.stars||0)+1).join('★')):'';return '<button type="button" class="'+(i===G.lvl?'on':'')+'" onclick="S.gameStart('+i+')">مستوى '+(i+1)+st+'</button>'}).join('');
}
function paintClock(){
  var el=$x('gClock');if(!el)return;
  var B=GAME_BANK[G.lvl]||{secs:60},left=G.round?G.rem:B.secs;
  var m=Math.floor(left/60),s=left%60;
  el.textContent=m+':'+(s<10?'0'+s:s);
  el.className='game-clock'+(left<=10?' low':'');
}
function gameStart(lvl){
  clearInterval(G.tid);
  lvl=(lvl==null?G.lvl:+lvl)||0;if(lvl<0||lvl>=GAME_BANK.length)lvl=0;
  G.lvl=lvl;G.sel={c:null,d:null};G.errs=0;G.over=false;G.round=true;G.started=false;G.t0=0;
  var B=GAME_BANK[lvl];G.left=B.pairs.length;G.rem=B.secs;
  var cc=gameShuffle(B.pairs.map(function(p,i){return {k:i,t:p[0]}}));
  var dd=gameShuffle(B.pairs.map(function(p,i){return {k:i,t:p[1]}}));
  var tile=function(x){return '<button type="button" class="gtile" data-k="'+x.k+'">'+esc(x.t)+'</button>'};
  var C=$x('gColC'),Dd=$x('gColD');
  if(!C||!Dd)return;
  C.innerHTML=cc.map(tile).join('');Dd.innerHTML=dd.map(tile).join('');
  C.onclick=function(e){gameTap(e,'c')};Dd.onclick=function(e){gameTap(e,'d')};
  $x('gRes').innerHTML='';
  var fb=$x('gFb');if(fb){fb.className='game-fb';fb.textContent='المؤقّت يبدأ عند أول نقرة — رتّب كل الأزواج قبل انتهاء الوقت.'}
  paintLevels();paintClock();
  G.tid=setInterval(gameTick,1000);
}
S.gameStart=function(l){gameStart(l)};
function gameTick(){
  if(!G.round||!G.started)return;
  var pg=$x('pg-game');if(pg&&!pg.classList.contains('on'))return;
  G.rem--;paintClock();
  if(G.rem<=0){G.rem=0;gameEnd(false)}
}
function gameTap(e,side){
  var t=e.target;while(t&&t!==document.body&&!t.classList.contains('gtile'))t=t.parentNode;
  if(!t||!t.classList||!t.classList.contains('gtile'))return;
  if(!G.round||G.over||t.classList.contains('ok'))return;
  if(!G.started){G.started=true;G.t0=Date.now()}
  var k=+t.getAttribute('data-k'),col=$x(side==='c'?'gColC':'gColD');
  var old=col?col.querySelector('.gtile.sel'):null;if(old)old.classList.remove('sel');
  G.sel[side]=k;t.classList.add('sel');
  if(G.sel.c==null||G.sel.d==null)return;
  var c=G.sel.c,dd=G.sel.d,cs=$x('gColC')?$x('gColC').querySelector('.gtile.sel'):null,ds=$x('gColD')?$x('gColD').querySelector('.gtile.sel'):null;
  var fb=$x('gFb');
  if(c===dd){
    if(cs){cs.classList.remove('sel');cs.classList.add('ok')}
    if(ds){ds.classList.remove('sel');ds.classList.add('ok')}
    G.sel={c:null,d:null};G.left--;
    var why=(GAME_BANK[G.lvl].pairs[c]||[])[2]||'';
    if(fb){fb.className='game-fb ok';fb.textContent='✔ صحيح — '+(why||'أحسنت!')}
    if(G.left<=0)gameEnd(true);
  }else{
    G.errs++;
    if(cs){cs.classList.remove('sel');cs.classList.add('bad')}
    if(ds){ds.classList.remove('sel');ds.classList.add('bad')}
    G.sel={c:null,d:null};
    if(fb){fb.className='game-fb no';fb.textContent='✘ ليس التوفيق الصحيح — اقرأ التعريف مرة أخرى ثم أعد المحاولة.'}
    setTimeout(function(){if(cs)cs.classList.remove('bad');if(ds)ds.classList.remove('bad')},620);
  }
}
function gameEnd(won){
  G.over=true;G.round=false;clearInterval(G.tid);
  var B=GAME_BANK[G.lvl],used=G.t0?Math.max(0,Math.round((Date.now()-G.t0)/1000)):Math.max(0,B.secs-G.rem);
  var stars=won?(G.errs<=1?3:(G.errs<=3?2:1)):0;
  var all=gameBest(),b=all[G.lvl]||{stars:0,time:null,plays:0};
  b.plays=(b.plays||0)+1;
  if(won&&(stars>(+b.stars||0)||(stars===+b.stars&&(b.time==null||used<b.time)))){b.stars=stars;b.time=used}
  all[G.lvl]=b;lsSet(lsKey(LSGM),all);
  var nx=G.lvl<GAME_BANK.length-1;
  var starsTxt='';for(var i=0;i<3;i++)starsTxt+=i<stars?'★':'☆';
  var res=$x('gRes');
  if(res)res.innerHTML='<div class="game-res"><b>'+(won?(stars===3?'ممتاز! أتقنت المستوى':'أحسنت! أكملت المستوى'):'انتهى الوقت قبل إتمام كل الأزواج')+'</b><div class="stars">'+starsTxt+'</div><div class="gstats"><span>أخطاء: '+G.errs+'</span><span>الزمن: '+used+' ثانية</span><span>أفضل نتيجة: '+(+b.stars||0)+'★</span></div><div class="gbtns"><button type="button" onclick="S.gameStart('+G.lvl+')">إعادة المستوى</button>'+(nx?'<button type="button" onclick="S.gameStart('+(G.lvl+1)+')">المستوى التالي</button>':'')+'</div></div>';
  paintLevels();paintClock();
  if(won)toast(stars===3?'ثلاث نجوم! أحسنت ⭐⭐⭐':'أحسنت — أكملت مستوى «'+B.n+'»');
}
function renderGame(){
  paintLadder();
  if(!G.round&&!G.over)gameStart(G.lvl||0);
  else{paintLevels();paintClock()}
}
function paintLadder(){
  var box=$x('ladderCard');if(!box)return;
  if(!D){box.innerHTML='';return}
  var L=ladderCalc(),rk=rankOf(L.pts),R=RANKS[rk],NX=RANKS[rk+1],st=streakTick();
  var lo=rk===0?0:(rk===1?50:75),hi=rk===0?50:(rk===1?75:100);
  var pct=rk>=2?100:Math.max(3,Math.min(99,Math.round((L.pts-lo)/(hi-lo)*100)));
  var nextTxt=NX?('تبقّى '+(hi-L.pts)+' نقطة لرتبة '+NX.n):'أنت في أعلى رتبة';
  box.innerHTML='<div class="lad-top"><div class="lad-badge">'+R.ic+'</div><div style="flex:1;min-width:0"><div class="lad-name">رتبتي: '+R.n+'</div><div class="lad-sub">'+L.pts+' من 100 نقطة · '+nextTxt+'</div></div></div>'+
   '<div class="lad-bar"><i style="width:'+pct+'%"></i></div>'+
   '<div class="lad-pts"><span>سلم المواكبة</span><span>'+pct+'٪ نحو '+(NX?NX.n:'القمة')+'</span></div>'+
   '<div class="lad-mets"><div class="lad-met"><b>'+(L.avg==null?'—':L.avg.toFixed(2))+'</b><span>معدلي /20</span></div><div class="lad-met"><b>'+(L.attPct==null?'—':L.attPct+'٪')+'</b><span>حضوري</span></div><div class="lad-met"><b>'+(L.hwPct==null?'—':L.hwPct+'٪')+'</b><span>تسليم الواجبات</span></div></div>'+
   '<div class="lad-hint">💡 '+esc(ladderHint(L))+'</div>'+
   '<div class="streak">🔥 سلسلة الالتزام: <b>' +st.cur+'</b> يوم'+(st.pend?(' · عندك '+arCount(st.pend,'واجب','واجبات','واجبين')+' غير مُسلَّم — سلّمه لتحافظ على سلسلتك'):' · لا واجب معلّق اليوم')+' · أفضل سلسلة: '+st.best+'</div>';
}
S.tab=function(pg){
  document.querySelectorAll("nav.tabs button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-pg")===pg)});
  document.querySelectorAll(".page").forEach(function(p){p.classList.toggle("on",p.id==="pg-"+pg)});
  if(pg==="lessons"){$x("dot-lessons").style.display="none"}
  if(pg==="evo")renderEvo();
  if(pg==="game")renderGame();
};
document.querySelectorAll("nav.tabs button").forEach(function(b){b.onclick=function(){S.tab(b.getAttribute("data-pg"))}});
S.logout=function(){try{G.round=false;G.over=false;clearInterval(G.tid);['gRes','gColC','gColD'].forEach(function(k){var el=$x(k);if(el)el.innerHTML=''});var _lb=$x('ladderCard');if(_lb)_lb.innerHTML=''}catch(e){}hideCelebration(false);_celeKey='';var cr=$x("celebrateReplay");if(cr)cr.classList.remove("on");_dk=null;_dkSig="";_ses=null;try{localStorage.removeItem(LSS)}catch(e){};D=null;$x("appWrap").style.display="none";$x("tabs").style.display="none";$x("auth").style.display="block";banner("")};
var _refreshing=false;
S.refresh=function(){
  var fc=$x("code")?$x("code").value.trim():"",fp=$x("pin")?$x("pin").value.trim():"";
  var c=fc||currentCode();if(!c){toast("أدخل رقم دخولك أولاً");return}
  var p=fp||currentPin();
  if(_refreshing)return;_refreshing=true;
  var btn=$x("refreshBtn");if(btn)btn.classList.add("spin");
  banner("جارٍ التحديث من الأستاذ…");
  quietRefresh(true,c,p).then(function(ch){
    banner("");
    if(ch===null)toast("تعذّر التحديث — "+(_lastErr||"اضغط «فحص الاتصال» لمعرفة السبب"));
    else if(ch){paintHwDot();toast("تم — وصلت بيانات جديدة من أستاذك")}
    else toast("أنت على آخر تحديث — لا توجد مستجدات")
  }).catch(function(){banner("");toast("تعذّر التحديث — "+(_lastErr||"اضغط «فحص الاتصال»"))})
  .then(function(){_refreshing=false;if(btn)btn.classList.remove("spin")});
}
function applyScan(raw){raw=String(raw||"").trim();if(!raw){toast("لم يُعثر على رمز صالح");return}
  var su="",sk="",inst="",code="",sec="",host="",pu="",pk="";
  try{var u=new URL(raw);host=u.protocol+"//"+u.host;var p=u.searchParams;code=p.get("c")||p.get("code")||"";sec=p.get("s")||p.get("pin")||"";su=p.get("su")||"";sk=p.get("sk")||"";inst=p.get("in")||p.get("inst")||"";pu=p.get("pu")||"";pk=p.get("pk")||"";}
  catch(e){host=raw.replace(/\\/+$/,"");code="";sec=""}
  var cloudHost="";if(su){try{var cu=new URL(su);cloudHost=cu.protocol+"//"+cu.host}catch(e){}}
  var pb=pubBase();
  var selfHost=!!(pb&&hostOf(host)===hostOf(pb));
  if(selfHost){CFG.lan="";
  }else if(/^https:\\/\\//i.test(host)){
    if(host!==cloudHost)CFG.lan=host.replace(/\\/+$/,"");else if(!pb)CFG.lan="";
  }else if(/^http:\\/\\//i.test(host)&&host!==cloudHost){
    if(!pb)CFG.lan=host.replace(/\\/+$/,"");
  }else if(cloudHost&&!pb)CFG.lan="";
  if(su)CFG.su=su;if(sk)CFG.sk=sk;if(inst)CFG.inst=inst;
  if(pu&&privUrlOk(pu))CFG.pu=trimEnd(pu);if(pk&&String(pk).length>=20)CFG.pk=String(pk);
  if(!CFG.mode||CFG.mode==="auto")CFG.mode="auto";
  saveCfg();try{localStorage.removeItem(LSE)}catch(e){}
  if(code)$x("code").value=code;
  if(sec)$x("pin").value=sec;
  toast("تم الربط — جارٍ تحميل بياناتك…");
  if($x("code").value.trim())S.login();
}
S.scan=function(){
  try{var C=window.Capacitor;if(C&&C.Plugins&&C.Plugins.BarcodeScanner){var BS=C.Plugins.BarcodeScanner;var rp=BS.checkPermissions?BS.checkPermissions():Promise.resolve({camera:"granted"});rp.then(function(p){return (p&&p.camera==="granted")?Promise.resolve():BS.requestPermissions()}).then(function(){return BS.startScan({formats:["qr_code"]})}).then(function(res){applyScan(res&&res.barcode&&res.barcode.rawValue||"")}).catch(function(){toast("أُلغي المسح أو تعذّر")});return}}catch(e){}
  /* Safari/iPhone لا يعرف BarcodeDetector إطلاقًا: بلا احتياط jsQR يبقى الزر صامتًا. */
  var live=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.isSecureContext!==false));
  if(live){if(detector()){scanCam();return}jsqrReady().then(function(){scanCam()});return}
  if(detector()){S.scanPhoto();return}
  jsqrReady().then(function(ok){if(ok)S.scanPhoto();else toast("تعذّر فتح الكاميرا على هذا الهاتف — أدخل رقم دخولك ورمزك السرّي في الخانتين")});
};
var JSQR_SRC=["/jsqr.js","/vendor/jsqr.js","jsqr.js"],_jsqr=null,_det=null;
function detector(){if(_det!==null)return _det;_det=false;try{if(window.BarcodeDetector)_det=new window.BarcodeDetector({formats:["qr_code"]})}catch(e){_det=false}return _det||null}
function loadJsqr(i){i=i||0;if(window.jsQR)return Promise.resolve(true);if(i>=JSQR_SRC.length)return Promise.resolve(false);
  return new Promise(function(res){var s=document.createElement("script");s.src=JSQR_SRC[i];s.async=true;
    s.onload=function(){res(!!window.jsQR)};s.onerror=function(){loadJsqr(i+1).then(res)};document.head.appendChild(s)})}
function jsqrReady(){if(window.jsQR)return Promise.resolve(true);if(_jsqr)return _jsqr;
  _jsqr=loadJsqr(0).then(function(ok){if(!ok)_jsqr=null;return ok});return _jsqr}
function srcSize(src){return [src.videoWidth||src.naturalWidth||src.width||0,src.videoHeight||src.naturalHeight||src.height||0]}
function frameCanvas(src,sx,sy,sw,sh,cap){
  var sc=Math.min(1,cap/Math.max(sw,sh)),w=Math.max(1,Math.round(sw*sc)),h=Math.max(1,Math.round(sh*sc));
  var cv=document.createElement("canvas");cv.width=w;cv.height=h;
  var ctx=cv.getContext("2d",{willReadFrequently:true});try{ctx.drawImage(src,sx,sy,sw,sh,0,0,w,h)}catch(e){return null}
  return {cv:cv,ctx:ctx}
}
function qrFromSource(src){
  /* الفيديو لا يملك naturalWidth ولا width معبّأ: قراءتهما كانت تعطي 0 فتخرج الدالة قبل أي محاولة فكّ — لهذا كان المسح الحيّ صامتًا دائمًا ولا ينجح إلا التقاط الصورة. */
  var d=detector(),sz=srcSize(src),W=sz[0],H=sz[1];
  if(!W||!H)return Promise.resolve("");
  var full=frameCanvas(src,0,0,W,H,720);
  if(!full)return Promise.resolve("");
  var viaImg=d?d.detect(src).then(function(c){return (c&&c.length)?String(c[0].rawValue||""):""}).catch(function(){return ""}):Promise.resolve("");
  return viaImg.then(function(found){
    if(found)return found;
    function sweep(){
      var list=[full],cw=Math.round(W*0.55),ch=Math.round(H*0.55);
      var cr=cw>60&&ch>60?frameCanvas(src,Math.round((W-cw)/2),Math.round((H-ch)/2),cw,ch,900):null;
      if(cr)list.push(cr);
      for(var i=0;i<list.length;i++){var t=pixels(list[i].cv,list[i].ctx);if(t)return t}
      return ""
    }
    if(window.jsQR)return sweep();
    return jsqrReady().then(function(ok){return ok?sweep():""})
  })
}
function pixels(cv,ctx){
  try{var im=ctx.getImageData(0,0,cv.width,cv.height);var r=window.jsQR(im.data,cv.width,cv.height);return (r&&r.data)?String(r.data||""):""}catch(e){return ""}
}
function scanCam(){
  var v=document.createElement("video");v.setAttribute("playsinline","");v.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:cover;background:#000;z-index:9998";document.body.appendChild(v);
  var bar=document.createElement("div");bar.style.cssText="position:fixed;bottom:24px;left:0;right:0;display:flex;gap:10px;justify-content:center;z-index:9999";
  var st=document.createElement("button");st.textContent="إلغاء المسح";st.style.cssText="width:auto;padding:11px 20px;border-radius:12px;background:#dc2626;color:#fff";
  var ph=document.createElement("button");ph.textContent="التقاط صورة";ph.style.cssText="width:auto;padding:11px 20px;border-radius:12px;background:#0f172a;color:#fff";
  bar.appendChild(ph);bar.appendChild(st);document.body.appendChild(bar);
  var stream,timer,dead=false,busy=false;
  function done(){dead=true;try{if(stream)stream.getTracks().forEach(function(t){t.stop()})}catch(e){}try{if(timer)clearTimeout(timer)}catch(e){}v.remove();bar.remove()}
  st.onclick=done;
  ph.onclick=function(){done();S.scanPhoto()};
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}}}).then(function(s){
    stream=s;v.srcObject=s;var pl=v.play();if(pl&&pl.catch)pl.catch(function(){done();toast("تعذّر تشغيل المعاينة — ستُقرأ البطاقة من صورة");S.scanPhoto()});
    function tick(){if(dead)return;
      if(v.readyState>=2&&!busy){busy=true;qrFromSource(v,"cam").then(function(txt){busy=false;if(dead)return;if(txt){done();applyScan(txt)}})}
      timer=setTimeout(tick,320)}
    tick()
  }).catch(function(){done();toast("تعذّر فتح الكاميرا — ستُقرأ البطاقة من صورة");S.scanPhoto()})
}
S.scanPhoto=function(){
  var inp=document.createElement("input");inp.type="file";inp.accept="image/*";try{inp.setAttribute("capture","environment")}catch(e){}
  inp.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(inp);
  inp.onchange=function(){
    var f=inp.files&&inp.files[0];if(!f){toast("لم تُختر صورة");inp.remove();return}
    toast("جارٍ قراءة الصورة…");
    var url=URL.createObjectURL(f),im=new Image();
    im.onload=function(){qrFromSource(im,"photo").then(function(txt){URL.revokeObjectURL(url);try{inp.remove()}catch(e){}
      if(txt)applyScan(txt);else toast("لم تُقرأ البطاقة من الصورة — قرّب الهاتف وأعد المحاولة أو اكتب الرمزين يدويًا")})};
    im.onerror=function(){URL.revokeObjectURL(url);try{inp.remove()}catch(e){}toast("تعذّر فتح الصورة")};
    im.src=url
  };
  inp.click()
};
function toast(m){var t=document.createElement("div");t.textContent=m;t.style.cssText="position:fixed;bottom:calc(100px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:12px;font-size:13px;z-index:10000;max-width:90%;text-align:center";document.body.appendChild(t);setTimeout(function(){t.remove()},2400)}
var pollT=null,POLL_VIS=120000,POLL_BG=600000;
function startPoll(){if(pollT)clearInterval(pollT);if(!currentCode())return;pollT=setInterval(function(){if(navigator.onLine===false)return;quietRefresh(true)},document.hidden?POLL_BG:POLL_VIS)}
function currentCode(){var c=(_ses&&_ses.code)||"";if(!c)try{c=(JSON.parse(localStorage.getItem(LSS)||"{}").code)||""}catch(e){}return c||((D&&D.code)||"")}
function currentPin(){var p=(_ses&&_ses.pin)||"";if(!p)try{p=(JSON.parse(localStorage.getItem(LSS)||"{}").pin)||""}catch(e){}return p||""}
document.addEventListener("visibilitychange",function(){startPoll();if(!document.hidden&&D)quietRefresh(true)});
window.addEventListener("online",function(){if(D){banner("");quietRefresh(true)}});
window.addEventListener("offline",function(){if(D)banner("⚠ لا اتصال — المعروض آخر بيانات محفوظة")});
(function harden(){try{document.addEventListener("contextmenu",function(e){e.preventDefault()});document.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase();if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&["i","j","c","k"].indexOf(k)>=0)||(e.ctrlKey&&k==="u")||(e.metaKey&&e.altKey&&["i","j","c"].indexOf(k)>=0)){e.preventDefault();return false}});document.addEventListener("selectstart",function(e){var t=e.target&&e.target.tagName;if(t!=="INPUT"&&t!=="TEXTAREA")e.preventDefault()});}catch(e){}})();
(function tidyInputs(){try{["pin","code"].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener("input",cleanFields)})}catch(e){}})();
loadCfg();
var __srcReady=null;window.__srcReady=null;
function srcAdopt(){
  if(window.__srcReady)return window.__srcReady;
  if(CFG.su&&CFG.sk)return Promise.resolve(false);
  window.__srcReady=fetch('src.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
    if(!j)return false;
    // كافية المؤسسة وحدها: بها تُحسب بصمة الرمز والسرّ، فيعمل الدخول اليدوي بلا مسح QR
    var ch=false;
    if(j.su&&j.sk){CFG.su=String(j.su);CFG.sk=String(j.sk);ch=true}
    if(j.in&&!CFG.inst){CFG.inst=String(j.in);ch=true}
    if(ch)saveCfg();
    return ch;
  }).catch(function(){return false});
  return window.__srcReady;
}
try{srcAdopt()}catch(e){}
applyBoot();
applyTheme();
(function boot(){
  try{var sp=new URLSearchParams(location.search);
    var code0=sp.get("c")||sp.get("code")||"";var sec0=sp.get("s")||sp.get("pin")||"";
    var su0=sp.get("su")||"",sk0=sp.get("sk")||"",in0=sp.get("in")||sp.get("inst")||"";
    if(su0||sk0||in0||sp.get("m")||sec0){applyScan(location.href);}
    else if(code0&&!$x("code").value.trim())$x("code").value=code0;
  }catch(e){}
  try{paintLandHint()}catch(e){}
  var ses=null;try{ses=JSON.parse(localStorage.getItem(LSS)||"null")}catch(e){}
  if(ses&&ses.code){_ses={code:ses.code,pin:ses.pin||""};$x("code").value=ses.code;if(ses.pin)$x("pin").value=ses.pin;var cached=readCache(ses.code);if(cached&&cached.student){D=cached.student;META=cached.meta;$x("auth").style.display="none";$x("appWrap").style.display="block";$x("tabs").style.display="flex";show(false,cached);banner("جارٍ التحديث من الخادم…");fetchData(ses.code,ses.pin||($x("pin")?$x("pin").value.trim():"")).then(function(x){if(x&&x.status===200&&x.j&&x.j.student){D=x.j.student;META=x.j.meta;writeCache(ses.code,{sig:sig(D),meta:META,student:D,at:nowIso()});_ses={code:ses.code,pin:ses.pin||($x("pin")?$x("pin").value.trim():"")};banner("");renderGrades();renderSchedStats();renderHw();renderSched();renderSup();renderEvo();renderLessons()}else{banner("تعذّر التحديث — عُرضت البيانات المحفوظة")}}).catch(function(e){banner("⚠ "+why(e)+" — عُرضت بيانات محفوظة من "+((cached.at||"").slice(0,16).replace("T"," ")))})}}
  $x("code").addEventListener("keyup",function(e){if(e.key==="Enter")S.login()});
})();
try{(function(){var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(function(){try{var s=$x("splash");if(!s)return;s.classList.add("gone");setTimeout(function(){try{if(s&&s.parentNode)s.parentNode.removeChild(s)}catch(e){}},600)}catch(e){}},rm?350:1250)})()}catch(e){}
(function bgSymbols(){try{
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var host=document.getElementById("bgSym");if(!host)return;
  var SYM=["π","∑","√","∞","÷","×","±","≈","∫","Δ","θ","α","β","Ω","µ","½","∠","⊥","§","¶","&","?","!","أ","ب","ت","ث","ج","ح","خ","د","ر","س","ع","ف","ق","ك","ل","م","ن","ه","و","ي","A","B","x","y","z","é","à","ç","ñ","♪","♫","∯","✂","🏛","⚔","📜","⌛","🕰","🌍","🗺","🧭","⛰","🌊"];
  var COL=["#4f7cff","#8b5cf6","#0f766e","#e11d48","#f59e0b","#0891b2"];
  for(var i=0;i<30;i++){
    var s=document.createElement("span");
    var ch=SYM[(Math.random()*SYM.length)|0];
    s.textContent=ch;
    s.style.left=(Math.random()*100).toFixed(2)+"%";
    s.style.top=(Math.random()*100).toFixed(2)+"%";
    var em=ch.codePointAt(0)>0x2500;
    s.style.fontSize=((em?30+Math.random()*40:22+Math.random()*54)|0)+"px";
    s.style.color=COL[(Math.random()*COL.length)|0];
    if(em){s.style.filter="drop-shadow(0 2px 6px rgba(15,23,42,.18))";s.style.opacity=(0.14+Math.random()*0.12).toFixed(3);}
    else{s.style.opacity=(0.06+Math.random()*0.07).toFixed(3);}
    s.style.animationDuration=(16+Math.random()*22).toFixed(1)+"s";
    s.style.animationDelay=(-Math.random()*30).toFixed(1)+"s";
    host.appendChild(s);
  }
}catch(e){}})();
(function pwa(){try{
  if(window.Capacitor)return;
  if(!("serviceWorker" in navigator))return;
  if(location.protocol!=="https:")return;
  if(!document.querySelector("link[rel=manifest]"))return;
  // مسارات نسبية: تعمل على /app في خادم المعلّم وعلى صفحة GitHub Pages تحت مجلد فرعي
  navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(function(){})
}catch(e){}})();
</script><script>
/* i18n engine — مواكبتي */
(function(){
var D={
"نقطتي":["Mes notes","My scores"],"واجباتي":["Mes devoirs","My homework"],"حصصي":["Mon emploi du temps","My timetable"],"تطوّري":["Ma progression","My progress"],"اللعب":["Jeu","Game"],"الدروس":["Leçons","Lessons"],"تواصلي":["Contacter le prof","Contact teacher"],"مواكبتي":["Mawakibati","Mawakibati"],"سجل التقييم PRO":["Registre d'évaluation PRO","Evaluation register PRO"],"المواكبة التربوية الذكية":["Accompagnement pédagogique intelligent","Smart pedagogical support"],"تحديث":["Actualiser","Refresh"],"خروج":["Déconnexion","Logout"],"دخول":["Connexion","Login"],"فحص الاتصال":["Vérifier la connexion","Check connection"],"فحص":["Vérifier","Check"],"إعادة الفحص":["Revérifier","Recheck"],"إعادة الربط":["Re-lier","Re-link"],"الرمز":["Code","Code"],"رقم دخولك":["Votre numéro d'accès","Your access number"],"الرمز الخاص بك":["Votre code personnel","Your personal code"],"الرمز السري":["Code secret","Secret code"],"رمز QR":["Code QR","QR code"],"مسح رمز QR":["Scanner le code QR","Scan QR code"],"حالة الاتصال":["État de connexion","Connection status"],"آخر تحديث":["Dernière mise à jour","Last update"],"الآن":["Maintenant","Now"],"دقيقة":["minute","minute"],"دقائق":["minutes","minutes"],"ساعة":["heure","hour"],"ساعات":["heures","hours"],"يوم":["jour","day"],"أيام":["jours","days"],"أمس":["hier","yesterday"],"اليوم":["Aujourd'hui","Today"],"منذ":["il y a","ago"],"المادة":["Matière","Subject"],"المواد":["Matières","Subjects"],"القسم":["Classe","Class"],"المستوى":["Niveau","Level"],"المسار":["Parcours","Track"],"الاسم":["Nom","Name"],"التاريخ":["Date","Date"],"النتيجة":["Résultat","Result"],"النتائج":["Résultats","Results"],"المعدل العام":["Moyenne générale","Overall average"],"التقدير":["Appréciation","Rating"],"معامل":["Coefficient","Coefficient"],"نشاط":["Activité","Activity"],"أنشطة":["Activités","Activities"],"فرض":["Épreuve","Test"],"فروض":["Épreuves","Tests"],"العلامة":["Note","Score"],"العلامات":["Notes","Grades"],"النقطة":["Point","Point"],"النقاط":["Points","Points"],"واجب":["Devoir","Homework"],"واجبات":["Devoirs","Homework"],"واجبات متأخرة":["Devoirs en retard","Late homework"],"واجب متأخر":["Devoir en retard","Late homework"],"مسلَّم":["Rendu","Submitted"],"غير مُسلَّم":["Non rendu","Not submitted"],"مسلّم":["Rendu","Submitted"],"لم يُسلَّم":["Non rendu","Not submitted"],"لم تُسلَّم":["Non rendu","Not submitted"],"حصة":["Séance","Period"],"حصص":["Séances","Periods"],"حضور":["Présence","Attendance"],"حاضر":["Présent","Present"],"غائب":["Absent","Absent"],"غياب":["Absence","Absence"],"متأخر":["En retard","Late"],"تأخر":["Retard","Lateness"],"مبرر":["Motivé","Excused"],"ناجح":["Admis","Pass"],"راسب":["Ajourné","Fail"],"نجاح":["Réussite","Success"],"رسوب":["Échec","Failure"],"متوسط":["Moyen","Average"],"ممتاز":["Excellent","Excellent"],"جيد":["Bien","Good"],"سلوك":["Comportement","Behavior"],"سلوك إيجابي":["Comportement positif","Positive behavior"],"سلوك سلبي":["Comportement négatif","Negative behavior"],"نقاط سلبية":["Points négatifs","Negative points"],"نقاط إيجابية":["Points positifs","Positive points"],"مشاركة":["Participation","Participation"],"المشاركة":["Participation","Participation"],"العناية بالدفتر":["Soin du cahier","Notebook care"],"نشاطي":["Mon activité","My activity"],"نقاط نشاطي":["Mes points d'activité","My activity points"],"معدّل الحصة الواحدة":["Moyenne par séance","Avg per session"],"نقطة الأنشطة المندمجة":["Point des activités intégrées","Integrated activities score"],"معدلي /20":["Ma moyenne /20","My average /20"],"كشف النقط الدراسي":["Relevé des notes","Grade report"],"طباعة كشف النقط / حفظ PDF":["Imprimer le relevé / PDF","Print report / PDF"],"رتبتك في القسم":["Votre rang dans la classe","Your class rank"],"مشاركاتي المسجّلة":["Mes participations enregistrées","My recorded participations"],"معدّل الحصة":["Moyenne de séance","Session average"],"عرض بطاقة التهنئة":["Voir la carte de félicitations","View congratulations card"],"إغلاق التهنئة":["Fermer les félicitations","Close congratulations"],"الواجبات المنزلية":["Devoirs à la maison","Homework"],"حصص الدعم والتعويض":["Séances de soutien et rattrapage","Support & make-up sessions"],"جدول حصصي":["Mon emploi du temps","My timetable"],"تطوّر نشاطي في الحصص":["Évolution de mon activité","My activity trend"],"تحدي المفاهيم":["Défi des concepts","Concepts challenge"],"الدروس والموارد":["Leçons et ressources","Lessons & resources"],"التواصل مع الأستاذ":["Contacter le professeur","Contact teacher"],"نص رسالتك":["Votre message","Your message"],"إرسال عبر واتساب":["Envoyer via WhatsApp","Send via WhatsApp"],"أستاذك يستقبل رسائلك عبر واتساب. اكتب رسالتك بالأسفل ثم اضغط «إرسال عبر واتساب».":["Votre professeur reçoit vos messages via WhatsApp. Écrivez ci-dessous puis appuyez «Envoyer via WhatsApp».","Your teacher receives messages via WhatsApp. Write below then tap «Send via WhatsApp»."],"لم يُفعّل الأستاذ بعدُ التواصل عبر واتساب — لن تُرسَل أي رسالة حتى يضيف رقمه.":["Le professeur n'a pas encore activé WhatsApp — aucun message ne sera envoyé tant qu'il n'ajoute pas son numéro.","Teacher hasn't enabled WhatsApp yet — no message will be sent until he adds his number."],"ستُفتح رسالة واتساب لدى أستاذك تتضمّن اسمك ورقم مسارك وقسمك مع نص رسالتك.":["Un message WhatsApp s'ouvrira chez votre professeur avec votre nom, parcours, classe et message.","A WhatsApp message will open on your teacher's phone with your name, track, class and message."],"إعلانات الأستاذ":["Annonces du professeur","Teacher announcements"],"إعلان عام":["Annonce générale","General announcement"],"إعلان المستوى":["Annonce de niveau","Level announcement"],"إعلان القسم":["Annonce de classe","Class announcement"],"مستجدات في بوابة نقطتي":["Nouveautés dans mon portail","News in my portal"],"جلب آخر البيانات من الأستاذ":["Récupérer les dernières données","Fetch latest data"],"لا توجد نتائج بعد":["Pas encore de résultats","No results yet"],"لا توجد واجبات معلنة":["Aucun devoir annoncé","No homework announced"],"لا توجد دروس منشورة حالياً":["Aucune leçon publiée","No lessons published"],"لا توجد حصص دعم أو تعويض مبرمجة لمادتك حالياً":["Aucune séance de soutien programmée pour votre matière","No support sessions scheduled for your subject"],"لم ينشر الأستاذ جدول الحصص بعد":["Le professeur n'a pas encore publié l'emploi du temps","Teacher hasn't published the timetable yet"],"لم يسجّل الأستاذ بعدُ نشاطًا يكفي لرسم منحنك — ستظهر هنا مشاركاتك ونقاطك حصة بحصة":["Le professeur n'a pas encore enregistré assez d'activités — vos participations apparaîtront séance par séance","Teacher hasn't recorded enough activities yet — your participations will appear session by session"],"الوضع الليلي":["Mode nuit","Dark mode"],"الوضع النهاري":["Mode jour","Light mode"],"وضع عدم الاتصال":["Hors ligne","Offline mode"],"بيانات محفوظة":["Données enregistrées","Saved data"],"آخر بيانات محفوظة لديك":["Vos dernières données enregistrées","Your last saved data"],"تم — وصلت بيانات جديدة من أستاذك":["OK — nouvelles données reçues de votre professeur","Done — new data received from teacher"],"أنت على آخر تحديث — لا توجد مستجدات":["Vous êtes à jour — rien de nouveau","You're up to date — nothing new"],"لا يوجد اتصال بالإنترنت الآن — ستُعرض آخر بيانات محفوظة":["Pas de connexion internet — dernières données enregistrées affichées","No internet — showing last saved data"],"جارٍ تحميل بياناتك…":["Chargement de vos données…","Loading your data…"],"جارٍ الفحص…":["Vérification…","Checking…"],"جارٍ التحديث من الأستاذ…":["Mise à jour depuis le professeur…","Updating from teacher…"],"حالة الاتصال":["État de connexion","Connection status"],"متاح الآن":["Disponible","Available now"],"المستودع المركزي":["Dépôt central","Central repository"],"المستودع الخاص":["Dépôt privé","Private repo"],"سحابة الأستاذ":["Cloud du professeur","Teacher's cloud"],"خادم الأستاذ على الشبكة المحلية":["Serveur du professeur sur le réseau local","Teacher's server on local network"],"شبكة الأستاذ":["Réseau du professeur","Teacher's network"],"المسار السحابي":["Chemin cloud","Cloud path"],"المسار الذي يعرض بياناتك":["Le chemin qui affiche vos données","The path showing your data"],"رابط التطبيق يكفي — لا حاجة لخادم الأستاذ":["Le lien de l'app suffit — pas besoin du serveur","App link is enough — no teacher server needed"],"لم يُضبط بعد":["Pas encore configuré","Not set yet"],"لم يُحدَّد بعد":["Pas encore défini","Not defined yet"],"نسخ رسالة الإصلاح":["Copier le message de réparation","Copy repair message"],"اختر النص من المربع ثم انسخه":["Sélectionnez le texte puis copiez-le","Select the text then copy it"],"تعذّر النسخ — انسخ النص يدويًا":["Copie impossible — copiez manuellement","Copy failed — copy manually"],"نُسخت رسالة الإصلاح — أرسلها لوليّك أو لأستاذك":["Message de réparation copié — envoyez-le à votre parent ou professeur","Repair message copied — send it to parent or teacher"],"سيُحذف عنوان الشبكة ومفتاح السحابة ورمز دخولك المحفوظ من هذا الهاتف. لن تُحذف أي بيانات عند أستاذك.":["L'adresse réseau, la clé cloud et votre code seront supprimés de ce téléphone. Aucune donnée ne sera supprimée chez votre professeur.","Network address, cloud key and your code will be deleted from this phone. No data will be deleted at your teacher's."],"تأكيد المسح":["Confirmer l'effacement","Confirm wipe"],"تراجع":["Annuler","Cancel"],"مسح":["Effacer","Clear"],"مُسِحت إعدادات الربط — امسح رمز QR الخاص بك من جديد":["Paramètres de liaison effacés — rescannez votre code QR","Link settings cleared — rescan your QR code"],"لم يُضبط الربط بعد: امسح رمز QR الذي أعطاك إياه الأستاذ.":["Liaison non configurée : scannez le code QR donné par votre professeur.","Not linked yet: scan the QR code given by your teacher."],"لم يكتمل الربط بعد — امسح رمز QR الذي أعطاك إياه الأستاذ":["Liaison incomplète — scannez le code QR de votre professeur","Link incomplete — scan your teacher's QR code"],"الرمز الخاص غير مطابق — امسح رمز QR الخاص بك أو راجع أستاذك":["Code personnel incorrect — rescannez votre QR ou voyez votre professeur","Personal code mismatch — rescan your QR or ask teacher"],"أدخل رقم دخولك أولًا — تجده في أعلى بطاقة الرقم التي أعطاك إياها الأستاذ":["Entrez d'abord votre numéro — il est en haut de la carte remise par votre professeur","Enter your number first — it's at the top of the card your teacher gave you"],"أدخل رقم دخولك أولاً":["Entrez d'abord votre numéro","Enter your number first"],"أدخل الرمز السرّي المكوّن من ١٢ رقمًا والمطبوع في بطاقتك، ثم اضغط دخول":["Entrez le code secret de 12 chiffres imprimé sur votre carte, puis connexion","Enter the 12-digit secret code printed on your card, then login"],"لا توجد بيانات لرقم دخولك عند الأستاذ — راجعه معه":["Aucune donnée pour votre numéro — vérifiez avec votre professeur","No data for your number — check with your teacher"],"لا توجد بيانات منشورة لرقمك ورمزك — إمّا أن الأستاذ غيّر رمزك أو لم ينشر بعد":["Aucune donnée publiée pour votre numéro/code — le professeur a peut-être changé le code ou pas encore publié","No published data for your number/code — teacher may have changed code or not published yet"],"مفتاح السحابة مرفوض — على الأستاذ إعادة النشر من حسابه":["Clé cloud refusée — le professeur doit republier","Cloud key rejected — teacher must republish"],"جدول بيانات البوابة غير موجود لدى الأستاذ — على الأستاذ نشر البيانات":["Table de données du portail absente — le professeur doit publier","Portal data table missing — teacher must publish"],"خادم السحابة أعطى خطأ مؤقتًا — أعد المحاولة بعد قليل":["Le serveur cloud a renvoyé une erreur temporaire — réessayez bientôt","Cloud server returned a temporary error — retry soon"],"خادم الأستاذ أعطى خطأ غير متوقع — أعد المحاولة":["Le serveur du professeur a renvoyé une erreur inattendue — réessayez","Teacher server returned an unexpected error — retry"],"حُذف عنوان الشبكة الداخلية المعطّل — الاعتماد على السحابة حتى تمسح رمز ربط جديدًا":["Adresse réseau interne défaillante supprimée — cloud utilisé jusqu'à un nouveau scan","Disabled LAN address removed — using cloud until you rescan"],"— وتأكد أن الأستاذ ضغط «تحديث البيانات الآن»":["— et vérifiez que le professeur a appuyé «Actualiser les données»","— and make sure teacher pressed «Refresh data now»"],"خادم الأستاذ مشغول الآن — أعد المحاولة بعد قليل":["Serveur occupé — réessayez dans un moment","Server busy — retry in a moment"],"الصور كبيرة جدًا — صوّر بعدد أقل أو من مسافة أبعد":["Images trop lourdes — photographiez moins ou de plus loin","Images too large — take fewer or from farther"],"رمز الدخول أو الرمز السري غير مطابق — أعد الدخول ثم أرسل":["Numéro ou code incorrect — reconnectez-vous puis envoyez","Login number or code wrong — log in again then send"],"لم يُفعّل الأستاذ استلام الإنجازات عبر الإنترنت بعد — أرسل عبر شبكة القسم":["Le professeur n'a pas encore activé la réception en ligne — envoyez via le réseau de la classe","Teacher hasn't enabled online submission yet — send via class network"],"تعذّر الاتصال — تحقّق من الإنترنت وأعد المحاولة":["Connexion impossible — vérifiez internet et réessayez","Connection failed — check internet and retry"],"لم يُضبط مصدر الإرسال بعد — امسح رمز QR الذي أعطاك إياه الأستاذ":["Source d'envoi non configurée — scannez le QR de votre professeur","Send source not set — scan your teacher's QR"],"تعذّر الإرسال إلى السحابة — أعد المحاولة":["Envoi cloud impossible — réessayez","Cloud send failed — retry"],"تعذّر الإرسال — أعد المحاولة":["Envoi impossible — réessayez","Send failed — retry"],"جارٍ تجهيز الصور…":["Préparation des images…","Preparing images…"],"📤 إرسال":["📤 Envoyer","📤 Send"],"صورة إلى الأستاذ":["Image au professeur","Image to teacher"],"جارٍ الإرسال…":["Envoi…","Sending…"],"جارٍ الإرسال إلى الأستاذ…":["Envoi au professeur…","Sending to teacher…"],"وصل إنجازك إلى الأستاذ — يبقى «بانتظار التأكيد» حتى يعتمده ويضيف النقطة.":["Votre travail est arrivé au professeur — «en attente» jusqu'à validation et point.","Your work reached the teacher — «pending» until validated and scored."],"وصل إنجازك إلى الأستاذ ✓":["Votre travail est arrivé ✓","Your work arrived ✓"],"أُرسل إنجازك":["Votre travail a été envoyé","Your work was sent"],"سيؤكّده الأستاذ قريبًا وتُضاف النقطة بعد التأكد من الإنجاز.":["Le professeur le confirmera bientôt et le point sera ajouté.","Teacher will confirm soon and the point will be added."],"لا واجب معلّق — كل ما أعلنه الأستاذ مُسلَّم":["Aucun devoir en attente — tout ce que le professeur a annoncé est rendu","No pending homework — everything announced is submitted"],"عليك":["À faire","To do"],"· لا واجب معلّق اليوم":["· Aucun devoir en attente aujourd'hui","· No homework pending today"],"· عندك":["· Vous avez","· You have"],"· أفضل سلسلة:":["· Meilleure série :","· Best streak:"],"واجبات لم تُسلَّم:":["Devoirs non rendus :","Unsubmitted homework:"],"حصص غياب:":["Séances d'absence :","Absence sessions:"],"تأخر:":["Retards :","Lateness:"],"نقاط سلبية:":["Points négatifs :","Negative points:"],"مسجّلة — أخضر: يوم فيه نشاط. تفصيل الغياب اليومي يحتاج نشرًا جديدًا من أستاذك":["Enregistré — vert : jour avec activité. Le détail quotidien des absences nécessite une nouvelle publication","Recorded — green: day with activity. Daily absence detail needs a new publish"],"لا غياب":["Aucune absence","No absence"],"يوم واحد فيه غياب":["1 jour avec absence","1 day with absence"],"يومان فيهما غياب":["2 jours avec absence","2 days with absence"],"فيها غياب":["avec absence","with absence"],"حصة واحدة":["1 séance","1 session"],"حصتان":["2 séances","2 sessions"],"مسجّلة:":["Enregistrées :","Recorded:"],"مجموع حصص الغياب في المدة:":["Total des séances d'absence sur la période :","Total absence sessions in period:"],"غياب":["Absence","Absence"],"مشاركة":["Participation","Participation"],"مشاركاتي":["Mes participations","My participations"],"عناية بالدفتر":["Soin du cahier","Notebook care"],"نشاطي في وضع مستقر":["Votre activité est stable","Your activity is stable"],"نشاطك في تصاعد":["Votre activité progresse","Your activity is rising"],"نشاطك في وضع مستقر":["Votre activité est stable","Your activity is stable"],"معدّل الحصة الواحدة":["Moyenne par séance","Avg per session"],"تطوّر معدلي (متوسط الدورات)":["Évolution de ma moyenne (moy. sessions)","My average trend (avg sessions)"],"سلم المواكبة":["Échelle d'accompagnement","Support ladder"],"رتبتي:":["Mon rang :","My rank:"],"من 100 نقطة":["sur 100 points","out of 100 points"],"القمة":["Sommet","Top"],"أعلى رتبة":["Meilleur rang","Top rank"],"واصل: أنت في أعلى رتبة — حافظ على سلسلتك وأرقامك":["Continuez : vous êtes au meilleur rang — gardez votre série et vos chiffres","Keep going: you're at top rank — keep your streak and numbers"],"لم تُسجَّل لك نقطة بعد — أول نقطة تفتح لك سلم المواكبة":["Aucun point encore — le premier point ouvre l'échelle d'accompagnement","No points yet — the first point opens the support ladder"],"ارفع معدلك (":["Augmentez votre moyenne (","Raise your average ("],"/20) — كل نقطتين تكسبك نحو 4 نقاط في السلم":["/20) — chaque 2 points rapporte ~4 points sur l'échelle","/20) — every 2 points earns ~4 ladder points"],"لم يُعلن بعدُ واجب — سلّم كل واجب يظهر لتكسب 20 نقطة كاملة":["Aucun devoir annoncé — rendez chaque devoir pour gagner 20 points","No homework announced — submit each for 20 full points"],"بقي":["Il reste","Left"],"واجبًا غير مسلَّم — إتمامها يرفع رتبتك فورًا":["devoir(s) non rendu(s) — les finir monte votre rang","unsubmitted homework — finishing raises your rank"],"حضورك":["Votre présence","Your attendance"],"٪ — كل 10٪ إضافية تكسبك 2.5 نقطة":["% — chaque 10% supplémentaire rapporte 2.5 points","% — every extra 10% earns 2.5 points"],"سجّل مشاركاتك وعناية دفترك — نقط النشاط تكسبك حتى 15 نقطة":["Enregistrez participations et soin du cahier — jusqu'à 15 points d'activité","Record participations & notebook care — up to 15 activity points"],"صعب":["Difficile","Hard"],"سهل":["Facile","Easy"],"مستكشف":["Explorateur","Explorer"],"مثابر":["Persévérant","Perseverant"],"رائد":["Pionnier","Pioneer"],"متوسط":["Moyen","Average"],"تفوق رائع يا":["Excellent travail","Great work"],"عمل جميل يا":["Beau travail","Nice work"],"نجحت في الدورة بمعدل":["Réussi la session avec moyenne","Passed the session with average"],"النجاح في الدورة":["Réussite de la session","Session success"],"تجاوزت 10 في جميع الفروض":["Plus de 10 à toutes les épreuves","Above 10 in all tests"],"كل الفروض فوق 10":["Toutes les épreuves au-dessus de 10","All tests above 10"],"حصلت على":["Vous avez obtenu","You got"],"/20 في أنشطة":["/20 en activités","/20 in activities"],"أنشطة فوق 18":["Activités au-dessus de 18","Activities above 18"],"أداؤك استثنائي؛ استمر بهذا التألق، فاجتهادك يصنع الفرق.":["Performance exceptionnelle ; continuez ainsi, votre travail fait la différence.","Exceptional performance; keep it up, your effort makes the difference."],"نتيجتك جميلة؛ واصل العمل بنفس الهمة والثقة.":["Belle note ; continuez avec le même élan et confiance.","Nice grade; keep the same drive and confidence."],"كل خطوة جيدة تقربك من التفوق؛ واصل الاجتهاد بثقة.":["Chaque bon pas vous rapproche de l'excellence ; continuez.","Every good step brings you closer to excellence; keep going."],"أواصل الاجتهاد":["Je continue d'essayer","I keep trying"],"أهلاً":["Bonjour","Hello"],"مواكبتي — تذكير":["Mawakibati — rappel","Mawakibati — reminder"],"إعلان":["Annonce","Announcement"],"جديد":["Nouveau","New"],"مهم":["Important","Important"],"تنبيه":["Attention","Warning"],"اقرأ المزيد":["Lire la suite","Read more"],"عرض الكل":["Tout voir","View all"],"المزيد":["Plus","More"],"تفاصيل":["Détails","Details"],"إغلاق":["Fermer","Close"],"رجوع":["Retour","Back"],"التالي":["Suivant","Next"],"السابق":["Précédent","Previous"],"ابدأ":["Commencer","Start"],"إعادة":["Recommencer","Restart"],"إعادة المستوى":["Rejouer le niveau","Replay level"],"المستوى التالي":["Niveau suivant","Next level"],"انتهى الوقت":["Temps écoulé","Time's up"],"قبل انتهاء الوقت":["avant la fin du temps","before time runs out"],"ثلاث نجوم":["Trois étoiles","Three stars"],"أحسنت":["Bravo","Well done"],"ممتاز":["Excellent","Excellent"],"تبقّى":["Il reste","Remaining"],"نقطة لرتبة":["point(s) pour le rang","point(s) to rank"],"أخطاء":["Erreurs","Errors"],"الزمن":["Temps","Time"],"ثانية":["seconde","second"],"ثواني":["secondes","seconds"],"أفضل نتيجة":["Meilleur score","Best score"],"✔ صحيح":["✔ Correct","✔ Correct"],"✘ ليس التوفيق الصحيح — اقرأ التعريف مرة أخرى ثم أعد المحاولة.":["✘ Pas la bonne paire — relisez la définition puis réessayez.","✘ Wrong match — reread the definition then retry."],"المفاهيم":["Concepts","Concepts"],"التعريفات":["Définitions","Definitions"],"اختر مفهومًا من العمود الأيمن، ثم انقر تعريفه المطابق في العمود الأيسر. بعد كل مطابقة صحيحة يظهر لك تعريف جديد.":["Choisissez un concept à droite, puis sa définition correspondante à gauche. Après chaque bonne paire, une nouvelle définition apparaît.","Pick a concept on the right, then its matching definition on the left. After each correct match, a new definition appears."],"اختر مفهومًا للبدء…":["Choisissez un concept pour commencer…","Pick a concept to start…"],"المؤقّت يبدأ عند أول نقرة — رتّب كل الأزواج قبل انتهاء الوقت.":["Le chrono démarre au premier clic — associez toutes les paires avant la fin du temps.","Timer starts at first tap — match all pairs before time runs out."],"مستوى":["Niveau","Level"],"نقاط":["points","points"],"نجوم":["étoiles","stars"],"تحدٍ":["Défi","Challenge"],"لعب":["Jouer","Play"],"ابدأ اللعب":["Commencer à jouer","Start playing"],"أعد اللعب":["Rejouer","Replay"],"نتيجتك":["Votre score","Your score"],"رتبتك":["Votre rang","Your rank"],"رتبتي":["Mon rang","My rank"],"مستواي":["Mon niveau","My level"],"نقاطي":["Mes points","My points"],"درجاتي":["Mes notes","My grades"],"واجباتي المعلّقة":["Mes devoirs en attente","My pending homework"],"إعلاناتي":["Mes annonces","My announcements"],"رسائلي":["Mes messages","My messages"],"ملفي":["Mon profil","My profile"],"حسابي":["Mon compte","My account"],"إعداداتي":["Mes paramètres","My settings"],"اللغة":["Langue","Language"],"العربية":["Arabe","Arabic"],"Français":["Français","French"],"English":["English","English"],"مظهر التطبيق":["Apparence","App theme"],"حول التطبيق":["À propos","About"],"الإصدار":["Version","Version"],"حقوق النشر":["Droits d'auteur","Copyright"],"شروط الاستخدام":["Conditions d'utilisation","Terms of use"],"سياسة الخصوصية":["Politique de confidentialité","Privacy policy"],"تواصل معنا":["Contactez-nous","Contact us"],"مساعدة":["Aide","Help"],"دعم":["Support","Support"],"إبلاغ عن مشكلة":["Signaler un problème","Report an issue"],"اقتراح":["Suggestion","Suggestion"],"تقييم التطبيق":["Évaluer l'app","Rate the app"],"مشاركة التطبيق":["Partager l'app","Share the app"],"تثبيت التطبيق":["Installer l'app","Install app"],"تحميل التطبيق":["Télécharger l'app","Download app"],"تحميل تطبيق «مواكبتي» وتثبيته على الهاتف":["Télécharger et installer «Mawakibati» sur le téléphone","Download & install «Mawakibati» on your phone"],"التثبيت يوفّر إشعارات فورية وتحديثًا تلقائيًا — بعد التثبيت امسح رمز QR الخاص بك ليُربط حسابك تلقائيًا":["L'installation offre notifications instantanées et mises à jour auto — après installation, scannez votre QR pour lier votre compte","Installing gives instant notifications & auto-updates — after install, scan your QR to link your account"],"تطبيق محمي — عرض بياناتك أنت فقط":["Application protégée — affiche uniquement vos données","Protected app — shows only your data"],"أنت":["Vous","You"],"أنت على":["Vous êtes","You are"],"أنت في":["Vous êtes","You are"],"أنت الآن":["Vous êtes maintenant","You are now"],"أنت مستعد":["Vous êtes prêt","You're ready"],"أنت جاهز":["Vous êtes prêt","You're ready"],"أنت ممتاز":["Excellent","Excellent"],"أحسنت يا بطل":["Bravo champion","Well done champ"],
};
var LANG='ar';
function rd(){try{return localStorage.getItem('mwkLang')||'ar'}catch(e){return'ar'}}
function tr(ar){if(LANG==='ar'||!ar)return ar;var e=D[ar];if(!e)return ar;return e[LANG==='fr'?0:1]||ar;}
function lookup(t){if(D[t])return{pre:'',key:t};var m=t.match(/^(\s*[^ء-ي\s][^ء-ي]*\s*)([ء-ي][\s\S]*)$/);if(m){var k=m[2].trim();if(D[k])return{pre:m[1],key:k};}return null;}
function skipEl(el){try{return !!(el&&el.closest&&el.closest('script,style,textarea,noscript,[data-no-i18n],[contenteditable="true"]'))}catch(e){return true}}
function fixNode(node){var v=node.nodeValue;if(v==null||!v.trim())return;var p=node.parentNode;if(!p||skipEl(p))return;var orig=node.__i18nOrig;
if(orig==null){if(LANG==='ar')return;var t=v.trim();var L=lookup(t);if(!L)return;orig=t;node.__i18nOrig=orig;node.__i18nFull=v;node.__i18nKey=L.key;node.__i18nPre=L.pre;}
var want;
if(LANG==='ar'){want=node.__i18nFull||v;}
else{var e=D[node.__i18nKey||orig],w=e?(e[LANG==='fr'?0:1]||orig):orig;var full=node.__i18nFull||v;var lead=full.match(/^\s*/)[0],tail=full.match(/\s*$/)[0];want=lead+(node.__i18nPre||'')+w+tail;}
if(node.nodeValue!==want)node.nodeValue=want;}
function fixAttrs(el){if(skipEl(el))return;var st=el.__i18nA;if(!st)st=el.__i18nA={};
['placeholder','title','aria-label','alt'].forEach(function(a){var v=el.getAttribute(a);if(v==null)return;var rec=st[a];
if(rec==null){if(LANG==='ar')return;var t=v.trim();var L=lookup(t);if(!L){st[a]={skip:1};return;}rec={o:v,k:L.key,pre:L.pre};st[a]=rec;}
if(rec.skip)return;
var w=LANG==='ar'?rec.o:((D[rec.k]&&(D[rec.k][LANG==='fr'?0:1]))||rec.k);
if(LANG!=='ar'&&rec.pre)w=rec.pre+w;
if(el.getAttribute(a)!==w)el.setAttribute(a,w);});}
function scan(root){if(!root)return;if(root.nodeType===3){fixNode(root);return;}if(root.nodeType!==1)return;if(skipEl(root))return;fixAttrs(root);var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())fixNode(n);}
function applyAll(){try{scan(document.body)}catch(e){}}
var pending=[],timer=null;
function flush(){timer=null;if(LANG==='ar'){pending=[];return;}var l=pending;pending=[];for(var i=0;i<l.length;i++){try{scan(l[i])}catch(e){}}}
var mo=null;
function arm(){if(mo||!window.MutationObserver)return;mo=new MutationObserver(function(muts){if(LANG==='ar')return;for(var i=0;i<muts.length;i++){var m=muts[i];if(m.type==='attributes'){if(m.target.nodeType===1)pending.push(m.target);}else if(m.type==='characterData'){if(m.target.nodeType===3)pending.push(m.target);}else{for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1||n.nodeType===3)pending.push(n);}}}if(!timer)timer=setTimeout(flush,60);});mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','alt']});}
function setLang(l){l=(l==='fr'||l==='en')?l:'ar';LANG=l;var h=document.documentElement;h.setAttribute('dir',l==='ar'?'rtl':'ltr');h.setAttribute('lang',l==='ar'?'ar':l);
try{localStorage.setItem('mwkLang',l)}catch(e){}
var sel=document.getElementById('mwkLang');if(sel)sel.value=l;
applyAll();arm();}
LANG=rd();
try{document.documentElement.setAttribute('dir',LANG==='ar'?'rtl':'ltr');document.documentElement.setAttribute('lang',LANG==='ar'?'ar':LANG);}catch(e){}
try{applyAll();arm();}catch(e){}
try{var sel=document.getElementById('mwkLang');if(sel){sel.value=LANG;sel.onchange=function(){setLang(this.value);}}}catch(e){}
window.setMwkLang=setLang;
})();
</script>
</body></html>`;
