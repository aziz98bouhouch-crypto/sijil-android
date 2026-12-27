const {app,BrowserWindow,Menu,shell,ipcMain,dialog,nativeImage,Tray,Notification,session}=require('electron');
const path=require('path');
const fs=require('fs');
const http=require('http');
const os=require('os');
const dnsP=require('dns').promises;
const crypto=require('crypto');
const {execFile}=require('child_process');

app.setPath('userData', path.join(app.getPath('appData'), 'sijil-taqyim-pro'));

// Windows: Chromium يوقف إنتاج الإطارات ويبطئ المدخلات عندما يظنّ النافذة مغطاة
// (CalculateNativeWinOcclusion). يظهر ذلك كـ«تعطل خانات الإدخال والاختيار» بعد حذف كبير،
// ولا يُشفى إلا بإخفاء النافذة وإظهارها. هذه المفاتيح تُبقي الرسم والمدخلات عاملين دائمًا.
const _df=app.commandLine.getSwitchValue('disable-features');
app.commandLine.appendSwitch('disable-features', _df?(_df+',CalculateNativeWinOcclusion'):'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');
app.commandLine.appendSwitch('disable-renderer-backgrounding');

const gotTheLock=app.requestSingleInstanceLock();
if(!gotTheLock){ app.quit(); }

let win=null;

// ===== إذن الكاميرا (ناسخ رمز QR) =====
// getUserMedia لا يعمل في Electron بلا معالِج إذن: الفحص المسبق يسبق الطلب،
// وعلى Windows يصل الطلب بقائمة أنواع فارغة، فيُرفض بصمت بلا أي رسالة.
function ownPageUrl(url){
  const u=String(url||'');
  return /^file:\/\//i.test(u)||/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:[/?#]|$)/i.test(u);
}
function installMediaPermissions(){
  try{
    const ses=session.defaultSession;
    ses.setPermissionRequestHandler((wc,permission,callback,details)=>{
      if(permission!=='media')return callback(true);
      let url='';try{url=wc&&wc.getURL?wc.getURL():'';}catch(e){}
      const types=(details&&details.mediaTypes)||[];
      /* display-capture (شاشة/نافذة/تبويب) لا يخصّ الكاميرا: يُرفض */
      if(types.length&&types.every(t=>t!=='video'&&t!=='audio'))return callback(false);
      const origin=details&&details.securityOrigin;
      callback(ownPageUrl(url)||ownPageUrl(origin));
    });
    ses.setPermissionCheckHandler((wc,permission,origin,details)=>{
      if(permission!=='media')return true;
      const t=details&&details.mediaType;
      if(t&&t!=='video'&&t!=='audio')return false;
      let url='';try{url=wc&&wc.getURL?wc.getURL():'';}catch(e){}
      return ownPageUrl(url)||ownPageUrl(origin);
    });
  }catch(e){}
}


function createWindow(){
  const iconPath=path.join(__dirname,'build','icon.ico');
  win=new BrowserWindow({
    width:1360,
    height:860,
    minWidth:980,
    minHeight:640,
    show:false,
    autoHideMenuBar:true,
    backgroundColor:'#0f172a',
    icon:fs.existsSync(iconPath)?iconPath:undefined,
    webPreferences:{
      contextIsolation:true,
      nodeIntegration:false,
      sandbox:true,
      preload:path.join(__dirname,'preload.js'),
      spellcheck:false
    }
  });
  try{win.webContents.setBackgroundThrottling(false);}catch(e){}
  win.loadFile('index.html');
  win.once('ready-to-show',()=>win.show());
  win.webContents.setWindowOpenHandler(({url})=>{
    if(/^https?:/i.test(url))shell.openExternal(url);
    return {action:'deny'};
  });
  win.on('close',(e)=>{ try{ if(tray&&!quitRequested){ e.preventDefault(); win.hide(); } }catch(e2){} });
  win.on('closed',()=>{win=null;});
}

Menu.setApplicationMenu(null);

ipcMain.handle('print-pdf', async (event, html, name, opts)=>{
  let w=null,tmp=null;
  try{
    w=new BrowserWindow({show:false,webPreferences:{sandbox:true,contextIsolation:true}});
    // ملف مؤقت بدل data: URL: وثائق الامتحانات تحمل تنسيقات وصورًا فتُتجاوز حدود عنوان data: فيفشل التحميل
    tmp=path.join(app.getPath('temp'),'sijil-print-'+Date.now()+'.html');
    fs.writeFileSync(tmp,String(html||''),'utf8');
    await w.loadFile(tmp);
    // cssPage=true: احترام @page في الورقة (الهوامش والاتجاه) — يُستعمل لأوراق الامتحانات
    const pdfOpts={printBackground:true,pageSize:'A4'};
    if(opts&&opts.cssPage)pdfOpts.preferCSSPageSize=true;
    const data=await w.webContents.printToPDF(pdfOpts);
    const safeName=String(name||'نموذج_امتحان.pdf').replace(/[\\/:*?"<>|]/g,'_');
    const def=/(?:\.pdf)$/i.test(safeName)?safeName:safeName+'.pdf';
    const r=await dialog.showSaveDialog({defaultPath:def,filters:[{name:'PDF',extensions:['pdf']}]});
    if(r.canceled||!r.filePath)return{ok:false,cancelled:true};
    fs.writeFileSync(r.filePath,data);
    if(win&&win.isMinimized())win.restore();
    return{ok:true,path:r.filePath};
  }catch(e){
    return{ok:false,error:String((e&&e.message)||e)};
  }finally{
    if(w){try{w.destroy()}catch(e){}}
    if(tmp){try{fs.unlinkSync(tmp)}catch(e){}}
  }
});

ipcMain.handle('print-doc', async (event, html)=>{
  let w=null,tmp=null;
  try{
    w=new BrowserWindow({show:false,width:900,height:1200,webPreferences:{sandbox:true,contextIsolation:true}});
    // ملف مؤقت بدل data: URL: الوثائق الكبيرة (تقارير/كشوف) تتجاوز حدود عنوان data: فتفشل الطباعة
    tmp=path.join(app.getPath('temp'),'sijil-printdoc-'+Date.now()+'.html');
    fs.writeFileSync(tmp,String(html||''),'utf8');
    await w.loadFile(tmp);
    // مهلة قصيرة لالتقاط الخطوط والصور قبل.snapshot الطباعة
    await new Promise(r=>setTimeout(r,600));
    const result=await new Promise(resolve=>{
      w.webContents.print({silent:false,printBackground:true,pageSize:'A4'},(ok,reason)=>resolve({ok,reason}));
    });
    return {ok:!!result.ok,reason:result.reason||''};
  }catch(e){
    return {ok:false,error:String((e&&e.message)||e)};
  }finally{
    if(tmp){try{fs.unlinkSync(tmp)}catch(e){}}
    try{if(w)setTimeout(()=>{try{w.destroy()}catch(e){}},800);}catch(e){}
  }
});

ipcMain.handle('pick-backup-dir', async ()=>{
  try{
    const r=await dialog.showOpenDialog({title:'اختر مجلد النسخ الاحتياطي على القرص',properties:['openDirectory','createDirectory']});
    if(r.canceled||!r.filePaths.length)return{ok:false,cancelled:true};
    return{ok:true,path:r.filePaths[0]};
  }catch(e){
    return{ok:false,error:String((e&&e.message)||e)};
  }
});

ipcMain.handle('write-backup-file', (event, dir, payload)=>{
  try{
    if(!dir||typeof dir!=='string'||!fs.existsSync(dir))return{ok:false,error:'مجلد غير موجود'};
    const stamp=new Date();
    const pad=n=>String(n).padStart(2,'0');
    const name='sijil-autobak-'+stamp.getFullYear()+'-'+pad(stamp.getMonth()+1)+'-'+pad(stamp.getDate())+'_'+pad(stamp.getHours())+pad(stamp.getMinutes())+pad(stamp.getSeconds())+'.json';
    const file=path.join(dir,name);
    fs.writeFileSync(file,payload,'utf8');
    const list=fs.readdirSync(dir).filter(f=>/^sijil-autobak-.*\.json$/i.test(f)).sort();
    while(list.length>10){fs.unlinkSync(path.join(dir,list.shift()));}
    return{ok:true,path:file};
  }catch(e){
    return{ok:false,error:String((e&&e.message)||e)};
  }
});

ipcMain.handle('pick-photo-dir', async ()=>{
  try{
    const r=await dialog.showOpenDialog({title:'اختر مجلد حفظ صور إنجازات المتعلمين',properties:['openDirectory','createDirectory']});
    if(r.canceled||!r.filePaths.length)return{ok:false,cancelled:true};
    return{ok:true,path:r.filePaths[0]};
  }catch(e){
    return{ok:false,error:String((e&&e.message)||e)};
  }
});

ipcMain.handle('save-submission-photos', async (event, dir, files)=>{
  try{
    if(!dir||typeof dir!=='string')return{ok:false,error:'لم يُحدد مجلد الحفظ'};
    try{fs.mkdirSync(dir,{recursive:true});}catch(e){}
    if(!fs.existsSync(dir))return{ok:false,error:'مجلد الحفظ غير موجود'};
    if(!Array.isArray(files)||!files.length)return{ok:false,error:'لا توجد صور'};
    const saved=[];
    for(const f of files){
      const m=/^data:image\/([a-z0-9.+-]+);base64,(.+)$/i.exec(String((f&&f.d)||''));
      if(!m)continue;
      const buf=Buffer.from(m[2],'base64');
      if(!buf.length||buf.length>25*1024*1024)continue;
      let name=String((f&&f.name)||'صورة').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').replace(/[. ]+$/,'').slice(0,150)||'صورة';
      if(!/\.[a-z0-9]{2,5}$/i.test(name))name+='.jpg';
      const ext=path.extname(name),base=name.slice(0,name.length-ext.length);
      let file=path.join(dir,name),n=1;
      while(fs.existsSync(file)){n++;file=path.join(dir,base+' ('+n+')'+ext);}
      fs.writeFileSync(file,buf);
      saved.push(file);
    }
    if(!saved.length)return{ok:false,error:'لم تُكتب أي صورة'};
    return{ok:true,saved:saved,count:saved.length};
  }catch(e){
    return{ok:false,error:String((e&&e.message)||e)};
  }
});

// ===== PORTAL (بوابة المتعلمين عن بعد — خادم محلي بلا إنترنت) =====
let portalSrv=null,portalData=null,portalBasePort=8050;
let syncLastPush=null;

function lanIPv4(){
  const out=[];
  try{
    const ifs=os.networkInterfaces();
    for(const k of Object.keys(ifs||{})){
      (ifs[k]||[]).forEach(ifc=>{if(ifc&&ifc.family==='IPv4'&&!ifc.internal)out.push(ifc.address);});
    }
  }catch(e){}
  return out;
}
function lanRank(ip){
  const o=String(ip||'').split('.').map(Number);
  if(o.length!==4||o.some(x=>!(x>=0&&x<=255)))return 4;
  if(o[0]===169&&o[1]===254)return 3;
  if(o[0]===100&&o[1]>=64&&o[1]<=127)return 2;
  if(o[0]===10)return 0;
  if(o[0]===192&&o[1]===168)return 0;
  if(o[0]===172&&o[1]>=16&&o[1]<=31)return 0;
  return 1;
}
function lanIPv4Sorted(){return lanIPv4().slice().sort((a,b)=>lanRank(a)-lanRank(b));}
function portalUrls(port){const urls=['http://127.0.0.1:'+port];lanIPv4Sorted().forEach(a=>urls.push('http://'+a+':'+port));return urls;}

const PORTAL_HTML=require("./portal-html.js");

function sha256HexNode(txt){try{return crypto.createHash('sha256').update(String(txt==null?'':txt)).digest('hex');}catch(e){return '';}}
function ctEq(a,b){if(!a||!b||a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++){r|=a.charCodeAt(i)^b.charCodeAt(i);}return r===0;}
const MAX_AT=6,WIN_AT=60000,THROT_MS=180;
const portalFails=new Map();
function portalLocked(ip){const e=portalFails.get(ip);if(!e)return false;if(Date.now()-e.t>=WIN_AT){portalFails.delete(ip);return false;}return e.n>=MAX_AT;}
function portalHit(ip){const now=Date.now();const e=portalFails.get(ip)||{n:0,t:now};if(now-e.t>=WIN_AT){e.n=0;e.t=now;}e.n++;e.t=now;portalFails.set(ip,e);}
function portalClear(ip){portalFails.delete(ip);}
function sleepMs(n){return new Promise(r=>setTimeout(r,n));}
function secHeaders(res){
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'");
  res.setHeader('Cache-Control','no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Content-Type','text/html; charset=utf-8');
}
function portalDeny(res,ip){portalHit(ip);return res;}

// ===== نسخة الهاتف (تطبيق ويب/PWA يقدّمه نفس الخادم على /app) =====
const APP_ICON_PNG=path.join(__dirname,'build','icon.png');
const VENDOR_DIR=path.join(__dirname,'vendor');
// مكتبات البائع (jsQR / html2pdf) يجب أن تُقدَّم كـ JavaScript، لا كصفحة /app
function serveVendor(res,u){
  let rel=null;
  if(u.indexOf('/app/vendor/')===0)rel=u.slice('/app/vendor/'.length);
  else if(u.indexOf('/vendor/')===0)rel=u.slice('/vendor/'.length);
  if(rel===null)return false;
  try{
    const fp=path.join(VENDOR_DIR,rel.replace(/\\/g,'/').replace(/^\/+/,''));
    if(rel.indexOf('..')<0&&fp.startsWith(VENDOR_DIR)&&fs.existsSync(fp)&&fs.statSync(fp).isFile()){
      const ext=path.extname(fp).toLowerCase();
      const types={'.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.wasm':'application/wasm'};
      res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'public, max-age=86400','Access-Control-Allow-Origin':'*'});
      res.end(fs.readFileSync(fp));return true;
    }
  }catch(e){}
  res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('not found');return true;
}
const appIconCache={};
function appIcon(size){
  if(appIconCache[size])return appIconCache[size];
  try{
    const img=nativeImage.createFromPath(APP_ICON_PNG);
    if(img&&!img.isEmpty()){const b=img.resize({width:size,height:size,quality:'best'}).toPNG();appIconCache[size]=b;return b;}
  }catch(e){}
  return null;
}
function serveAppHtml(res){
  try{
    const html=fs.readFileSync(path.join(__dirname,'index.html'));
    res.writeHead(200,{
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff',
      'Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src *; media-src 'self' data: blob:; frame-src 'self' data: blob:; font-src 'self' data:"
    });
    res.end(html);
  }catch(e){
    res.writeHead(500,{'Content-Type':'text/plain; charset=utf-8'});res.end('cannot load app');
  }
}
function manifestJson(){
  return JSON.stringify({
    name:'المواكبة التربوية الذكية',short_name:'المواكبة',description:'سجل التقويم والتشخيص والدعم التربوي',
    lang:'ar',dir:'rtl',start_url:'/app',scope:'/',display:'standalone',orientation:'any',
    background_color:'#0f172a',theme_color:'#0f172a',
    icons:[
      {src:'/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},
      {src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},
      {src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}
    ]
  });
}
const SW_JS=`const CACHE='sijil-app-v1.0.86';
const ASSETS=['/app','/manifest.webmanifest','/icon-192.png','/icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(r){var cp=r.clone();caches.open(CACHE).then(function(c){c.put('/app',cp);});return r;}).catch(function(){return caches.match('/app');}));
    return;
  }
  if(url.pathname==='/app'||url.pathname==='/manifest.webmanifest'||url.pathname==='/icon-192.png'||url.pathname==='/icon-512.png'){
    e.respondWith(caches.match(req).then(function(r){return r||fetch(req);}));
  }
});`;

let portalBuilding=null;
async function portalDataOrBuild(){
  if(portalData&&portalData.studs&&portalData.studs.length)return portalData;
  if(!win||!win.webContents||win.webContents.isDestroyed())return portalData;
  if(!portalBuilding){
    portalBuilding=win.webContents.executeJavaScript('(typeof buildPortalSnapshot==="function")?buildPortalSnapshot():null')
      .then(d=>{if(d&&d.studs&&d.studs.length)portalData=d;return d;})
      .catch(()=>null)
      .then(d=>{portalBuilding=null;return d;});
  }
  await portalBuilding;
  return portalData;
}
async function portalHandler(req,res){
  const u=(req.url||'/').split('?')[0];
  const ip=(req.socket&&req.socket.remoteAddress)||'?';
  if(u==='/'||u==='/index.html'||u==='/portal'){
    secHeaders(res);
    res.writeHead(200);
    res.end(PORTAL_HTML);
    return;
  }
  if(req.method==='OPTIONS'){
    res.writeHead(204,{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400'});res.end();return;
  }
  if(u==='/api/sync'){
    let data=null;try{data=await rendererSnapshot();}catch(e){}
    res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*'});res.end(JSON.stringify({ok:true,time:new Date().toISOString(),data:data,lastPush:syncLastPush}));return;
  }
  if(u==='/api/sync/import'&&req.method==='POST'){
    let body='';req.on('data',c=>body+=c);req.on('end',async()=>{
      try{
        const j=JSON.parse(body);const data=(j&&j.data)?j.data:j;
        syncData=(j&&j.data)?j:data;syncLastPush=Date.now();
        /* الدفع من الهاتف قد يحمل صورًا (بضعة ميغابايت): يُمرَّر على دفعات بدل حقن
           نصّ واحد ضخم في executeJavaScript، لأن فشل الحقن كان يُبتلع بصمت
           فيبدو الدفع ناجحًا بينما لم يصل شيء إلى قاعدة بيانات الحاسوب. */
        let merged=null;
        try{
          if(data&&win&&win.webContents&&!win.webContents.isDestroyed()){
            const json=JSON.stringify(data);
            const CHUNK=262144;
            await win.webContents.executeJavaScript('window.__syncImportBegin&&window.__syncImportBegin()');
            for(let k=0;k<json.length;k+=CHUNK){
              await win.webContents.executeJavaScript('window.__syncImportChunk&&window.__syncImportChunk('+k+','+JSON.stringify(json.slice(k,k+CHUNK))+')');
            }
            merged=await win.webContents.executeJavaScript('(typeof window.handleSyncImportChunked==="function")?window.handleSyncImportChunked():Promise.resolve({ok:false,error:"no-handler"})');
          }else{
            merged={ok:false,error:'app-window-not-ready'};
          }
        }catch(e){merged={ok:false,error:String((e&&e.message)||e)};}
        res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':'*'});res.end(JSON.stringify({ok:true,merged:merged}));return;
      }catch(e){
        res.writeHead(400,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'});res.end(JSON.stringify({error:'invalid json'}));return;
      }
    });return;
  }
  if(u==='/api/view'){
    const cors={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
    if(portalLocked(ip)){res.writeHead(429,cors);res.end(JSON.stringify({error:'محاولات كثيرة — حاول بعد قليل'}));return;}
    let code='',sec='';
    try{const sp=new URL(req.url,'http://x').searchParams;code=sp.get('code')||'';sec=sp.get('sec')||sp.get('pin')||'';}catch(e){}
    /* لوحات المفاتيح العربية على الهواتف تكتب الأرقام المشرقية وعلامات اتجاه مخفية: تُطبَّع الخانتان قبل المطابقة */
    const lat=s=>String(s).replace(/[\u0660-\u0669\u06F0-\u06F9\uFF10-\uFF19]/g,c=>{const o=c.charCodeAt(0);return String(o-(o>=0xFF10?0xFF10:(o>=0x06F0?0x06F0:0x0660)))}).replace(/[\uFBF1-\uFBF9]/g,c=>String(c.charCodeAt(0)-0xFBF0));
    const unbidi=s=>String(s).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\u206F\u061C\uFEFF]/g,'');
    const nCode=v=>lat(unbidi(v)).replace(/\uFF0F/g,'/').replace(/\s+/g,'').toLowerCase();
    const nSec=v=>lat(unbidi(v)).replace(/[\s\-\u005F.\u00B7\u060C,\u2010-\u2015]/g,'');
    const nc=nCode(code),ns=nSec(sec);
    if(!nc){res.writeHead(400,cors);res.end(JSON.stringify({error:'need_code',message:'أدخل رقم دخولك أولًا'}));return;}
    if(!ns){res.writeHead(400,cors);res.end(JSON.stringify({error:'missing_sec',message:'أدخل الرمز السرّي المطبوع في بطاقتك'}));return;}
    if(ns.length<4){res.writeHead(400,cors);res.end(JSON.stringify({error:'short_sec',message:'الرمز السرّي قصير — هو ١٢ رقمًا في البطاقة'}));return;}
    const pd=await portalDataOrBuild();
    const list=(pd&&pd.studs)?(pd.studs||[]):[];
    const st=list.find(x=>x.code&&nCode(x.code)===nc);
    if(!st){
      portalDeny(res,ip);await sleepMs(THROT_MS);
      res.writeHead(404,cors);res.end(JSON.stringify({error:'not_published',message:'رمز الدخول غير صحيح'}));return;
    }
    if(!st.sec||!ctEq(ns,nSec(String(st.sec)))){
      portalDeny(res,ip);await sleepMs(THROT_MS);
      res.writeHead(404,cors);res.end(JSON.stringify({error:'bad_sec',message:'الرمز غير صحيح'}));return;
    }
    portalClear(ip);
    const safe=Object.assign({},st);delete safe.sec;
    res.writeHead(200,cors);
    res.end(JSON.stringify({meta:pd&&pd.meta?pd.meta:null,student:safe}));
    return;
  }
  /* ===== استلام إنجاز مصوّر من «مواكبتي» =====
     نفس تحقّق الدخول (رمز + رمز سري) قبل قبول أي صورة، ثم يُحال الطلب إلى
     واجهة التطبيق ليُخزَّن «بانتظار اعتماد الأستاذ». لا يمسّ هذا المسار
     دخولَ المتعلمين: لا يُنادى إلا عند ضغط زر الإرسال في صفحته. */
  if(u==='/api/hw/submit'){
    const corsS={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
    if(req.method!=='POST'){res.writeHead(405,corsS);res.end(JSON.stringify({error:'post_only'}));return;}
    if(portalLocked(ip)){res.writeHead(429,corsS);res.end(JSON.stringify({error:'busy'}));return;}
    const MAXB=24*1024*1024;
    let body='',tooBig=false;
    req.on('data',c=>{if(tooBig)return;body+=c;if(body.length>MAXB){tooBig=true;try{req.destroy()}catch(e){}}});
    req.on('end',async()=>{
      if(tooBig){res.writeHead(413,corsS);res.end(JSON.stringify({error:'too_big'}));return;}
      try{
        const j=JSON.parse(body||'{}');
        const lat=v=>String(v==null?'':v).replace(/[\u0660-\u0669\u06F0-\u06F9\uFF10-\uFF19]/g,c=>{const o=c.charCodeAt(0);return String(o-(o>=0xFF10?0xFF10:(o>=0x06F0?0x06F0:0x0660)))}).replace(/[\uFBF1-\uFBF9]/g,c=>String(c.charCodeAt(0)-0xFBF0));
        const unbidi=v=>String(v==null?'':v).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\u206F\u061C\uFEFF]/g,'');
        const nCode=v=>lat(unbidi(v)).replace(/\uFF0F/g,'/').replace(/\s+/g,'').toLowerCase();
        const nSec=v=>lat(unbidi(v)).replace(/[\s\-\u005F.\u00B7\u060C,\u2010-\u2015]/g,'');
        const nc=nCode(j.code),ns=nSec(j.sec);
        if(!nc||ns.length<4){res.writeHead(400,corsS);res.end(JSON.stringify({error:'need_code'}));return;}
        const pd=await portalDataOrBuild();
        const list=(pd&&pd.studs)?(pd.studs||[]):[];
        const st=list.find(x=>x.code&&nCode(x.code)===nc);
        if(!st||!st.sec||!ctEq(ns,nSec(String(st.sec)))){
          portalDeny(res,ip);await sleepMs(THROT_MS);
          res.writeHead(404,corsS);res.end(JSON.stringify({error:'bad_credentials'}));return;
        }
        const imgs=(Array.isArray(j.images)?j.images:[]).filter(d=>typeof d==='string'&&/^data:image\/(jpeg|jpg|png|webp);base64,/.test(d)).slice(0,6);
        if(!imgs.length){res.writeHead(400,corsS);res.end(JSON.stringify({error:'no_images'}));return;}
        let total=0;for(const d of imgs)total+=d.length;
        if(total>20*1024*1024){res.writeHead(413,corsS);res.end(JSON.stringify({error:'too_big'}));return;}
        if(!win||!win.webContents||win.webContents.isDestroyed()){res.writeHead(503,corsS);res.end(JSON.stringify({error:'app_closed'}));return;}
        const payload={code:String(st.code||''),homeworkId:String(j.homeworkId||''),images:imgs,note:String(j.note||'').slice(0,600),source:'lan'};
        const out=await win.webContents.executeJavaScript('(typeof window.handleHwSubmitAsPortal==="function")?window.handleHwSubmitAsPortal('+JSON.stringify(payload)+'):({ok:false,error:"not_ready"})').catch(e=>({ok:false,error:String(e&&e.message||e)}));
        portalClear(ip);
        res.writeHead(out&&out.ok?200:200,corsS);
        res.end(JSON.stringify(out&&out.ok?{ok:true,id:out.id}:{ok:false,error:(out&&out.error)||'rejected'}));
      }catch(e){
        res.writeHead(400,corsS);res.end(JSON.stringify({error:'bad_request'}));
      }
    });return;
  }
  if(u.indexOf('/vendor/')===0||u.indexOf('/app/vendor/')===0){if(serveVendor(res,u))return;}
  if(u==='/app'||u==='/app/'||u.indexOf('/app/')===0){serveAppHtml(res);return;}
  if(u==='/manifest.webmanifest'){res.writeHead(200,{'Content-Type':'application/manifest+json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*'});res.end(manifestJson());return;}
  if(u==='/sw.js'){res.writeHead(200,{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-store','Service-Worker-Allowed':'/'});res.end(SW_JS);return;}
  if(u==='/icon-192.png'||u==='/icon-512.png'){const size=u.indexOf('192')>=0?192:512;const b=appIcon(size);if(b){res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'public, max-age=86400'});res.end(b);}else{res.writeHead(404,{'Content-Type':'text/plain'});res.end('no icon');}return;}
  if(u==='/logo.png'){try{const fp=path.join(__dirname,'build','icon.png');if(fs.existsSync(fp)){res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'public, max-age=86400','Access-Control-Allow-Origin':'*'});res.end(fs.readFileSync(fp));return;}}catch(e){}res.writeHead(404,{'Content-Type':'text/plain'});res.end('no logo');return;}
  if(u==='/jsqr.js'||u==='/vendor/jsqr.js'){try{const fp=path.join(__dirname,'vendor','jsqr.js');if(fs.existsSync(fp)){res.writeHead(200,{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'public, max-age=86400','Access-Control-Allow-Origin':'*'});res.end(fs.readFileSync(fp));return;}}catch(e){}res.writeHead(404,{'Content-Type':'text/plain'});res.end('no jsqr');return;}
  if(u.indexOf('/build/')===0){
    try{
      const base=path.join(__dirname,'build');
      const rel=decodeURIComponent(u.slice('/build/'.length)).replace(/\\/g,'/');
      const fp=path.join(base,rel);
      if(rel.indexOf('..')<0&&fp.startsWith(base)&&fs.existsSync(fp)&&fs.statSync(fp).isFile()){
        const ext=path.extname(fp).toLowerCase();
        const types={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.gif':'image/gif','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.otf':'font/otf','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};
        res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'public, max-age=86400','Access-Control-Allow-Origin':'*'});
        res.end(fs.readFileSync(fp));return;
      }
    }catch(e){}
    res.writeHead(404,{'Content-Type':'text/plain'});res.end('not found');return;
  }
  res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('404');
}

async function portalRun(port){
  for(let p=port;p<port+10&&p<=65535;p++){
    await new Promise((res)=>{
      const srv=http.createServer(portalHandler);
      srv.on('error',()=>{srv.close();res(null);});
      srv.on('listening',()=>{portalSrv=srv;res(null);});
      try{srv.listen(p,'0.0.0.0');}catch(e){try{srv.close()}catch(e2){}res(null);}
    });
    if(portalSrv)return{ok:true,port:p,urls:portalUrls(p)};
  }
  return{ok:false,error:'تعذّر تشغيل الخدمة على المنافذ المتاحة'};
}
function portalStopSync(){if(portalSrv){try{portalSrv.close()}catch(e){}portalSrv=null;}}

function fwCheckNow(){return new Promise(res=>{
  if(process.platform!=='win32')return res({ok:true,present:true,detail:'n/a'});
  execFile('powershell.exe',['-NoProfile','-Command','if(Get-NetFirewallRule -DisplayName "Sijil Portal" -ErrorAction SilentlyContinue){"yes"}else{"no"}'],{timeout:10000,encoding:'utf8'},(err,stdout,stderr)=>{
    const yes=(String(stdout||'').indexOf('yes')>=0);
    res({ok:!err,present:yes,detail:String(stdout||stderr||'').slice(0,80)});
  });
});}
function fwAddElevated(){return new Promise(res=>{
  if(process.platform!=='win32')return res({ok:true,present:true,detail:'n/a'});
  const lo=Math.min(65535,Math.max(1024,parseInt(portalBasePort,10)||8050));
  const hi=Math.min(65535,lo+9);
  const portRange=lo===hi?String(lo):(lo+'-'+hi);
  const log=(os.tmpdir()+'\\sijil_fw_'+Date.now()+'.txt');
  const ps="Start-Process -FilePath cmd -ArgumentList @('/c','netsh advfirewall firewall add rule name=\"Sijil Portal\" dir=in action=allow protocol=TCP localport="+portRange+" enable=yes profile=any > \""+log+"\" 2>&1') -Verb RunAs -Wait -WindowStyle Hidden";
  execFile('powershell.exe',['-NoProfile','-Command',ps],{timeout:60000,encoding:'utf8'},async ()=>{
    const c=await fwCheckNow();
    let tail='';try{tail=fs.readFileSync(log,'utf8').split(/\r?\n/).filter(Boolean).slice(-3).join(' | ').slice(0,120);fs.unlinkSync(log);}catch(eo){}
    res({ok:c.ok,present:c.present,detail:tail});
  });
});}
ipcMain.handle('portal-fw-check',async()=>fwCheckNow());
ipcMain.handle('portal-fw-allow',async()=>fwAddElevated());
ipcMain.handle('portal-start',async(e,payload)=>{
  portalData=(payload&&payload.data)||portalData;
  const port=Math.min(65535,Math.max(1024,parseInt((payload&&payload.port)!=null?payload.port:8050,10)||8050));
  portalBasePort=port;
  portalStopSync();
  const r=await portalRun(port);
  if(r.ok){const fw=await fwCheckNow();return{ok:true,running:true,port:r.port,urls:portalUrls(r.port),fw};}
  return{ok:false,running:false,error:r.error};
});
ipcMain.handle('portal-stop',()=>{portalStopSync();return{ok:true,running:false};});
ipcMain.handle('portal-push',(e,payload)=>{try{portalData=payload||null}catch(eo){}return{ok:true,running:!!portalSrv};});
ipcMain.handle('portal-status',()=>{const port=portalSrv?(portalSrv.address()&&portalSrv.address().port):0;return{running:!!portalSrv,port:port||0,urls:portalSrv?portalUrls(port||8050):[]};});
ipcMain.handle('sha256',(e,txt)=>sha256HexNode(txt));
// ===== تشفير حمولة البوابة لكل متعلم (AES-256-GCM + PBKDF2) =====
const ENC_ITER=150000,ENC_MIN=5000,ENC_MAX=600000;
function encB64Buf(buf){return Buffer.from(buf).toString('base64')}
ipcMain.handle('enc-portal',async(e,job)=>{
  try{
    const pass=String((job&&job.pass)||'');
    if(!pass||pass.length<8)return{error:'nokey'};
    const plain=JSON.stringify((job&&job.plain!=null)?job.plain:null);
    if(!plain||plain.length>4000000)return{error:'tosslarge'};
    let iter=parseInt((job&&job.iter)||ENC_ITER,10);if(!isFinite(iter))iter=ENC_ITER;
    iter=Math.max(ENC_MIN,Math.min(ENC_MAX,iter));
    const salt=crypto.randomBytes(16),iv=crypto.randomBytes(12);
    const key=await new Promise((res,rej)=>crypto.pbkdf2(pass,salt,iter,32,'sha256',(er,k)=>er?rej(er):res(k)));
    if(!key||key.length!==32)return{error:'kdf'};
    const ci=crypto.createCipheriv('aes-256-gcm',key,iv);
    const ct=Buffer.concat([ci.update(plain,'utf8'),ci.final(),ci.getAuthTag()]);
    return{alg:'A256GCM',iter:iter,salt:encB64Buf(salt),iv:encB64Buf(iv),ct:encB64Buf(ct)};
  }catch(x){return{error:String((x&&x.message)||x).slice(0,80)}}
});
ipcMain.handle('net-diag',async(e,u)=>{try{
  const target=String(u||'https://api.github.com');
  let host='';try{host=new URL(target).hostname;}catch(x){host=target.replace(/^https?:\/\//,'').split('/')[0].split(':')[0];}
  const p=await session.defaultSession.resolveProxy(target);
  let dnsState='unknown';
  if(host){try{await dnsP.lookup(host,{ttl:false});dnsState='ok';}catch(x){dnsState='fail';}}
  return{ok:true,proxy:p,dns:dnsState,host:host,healed:proxyHealed,note:proxyHealNote};
}catch(err){return{ok:false,error:String(err&&err.message||err)};}});
/* إجبار إعادة تركيب النافذة (compositor) — يعالج تجمد الرسم بعد عمليات DOM ضخمة
   الذي كان يظهر كـ«تعطل الخانات» ولا يُحل إلا بتصغير النافذة واستعادتها */
function waitFrame(w){
  if(!w||w.isDestroyed())return Promise.resolve(true);
  return w.webContents.executeJavaScript('new Promise(r=>{let d=false;const t=setTimeout(()=>{if(!d)r(false);},200);requestAnimationFrame(()=>{d=true;clearTimeout(t);r(true);});})')
    .then(v=>v===true).catch(()=>false);
}
function nudgeFrame(w){
  try{
    if(!w||w.isDestroyed()||!w.isVisible()||w.isMinimized()||w.isMaximized()||w.isFullScreen())return;
    w.webContents.invalidate();
    /* دفعة بكسريّة واحدة تُجبر Chromium على إنتاج إطار جديد — لا تُطبَّق على نافذة مكبَّرة
       لأن setBounds يفكّ التكبير ويغيّر أبعاد النافذة. */
    const b=w.getBounds();
    w.setBounds(Object.assign({},b,{width:b.width+1}));
    w.setBounds(b);
  }catch(_){}
}
ipcMain.handle('win-repaint',(e)=>{
  try{
    const w=BrowserWindow.fromWebContents(e.sender);
    if(!w||w.isDestroyed())return{ok:false};
    w.webContents.setBackgroundThrottling(false);
    w.webContents.invalidate();
    /* الدفعة الاحتياطية تُشغَّل فقط إن لم يُنتج invalidate إطارًا خلال 200 مللي ثانية. */
    waitFrame(w).then(painted=>{ if(!painted)nudgeFrame(w); });
    return{ok:true};
  }catch(_){}
  return{ok:false};
});


async function rendererSnapshot(){if(!win||!win.webContents||win.webContents.isDestroyed())return null;try{return await win.webContents.executeJavaScript('(typeof window.__syncSnapshot==="function")?window.__syncSnapshot():Promise.resolve(null)');}catch(e){return null;}}

// ===== دفعة 4: درج النظام + تشغيل تلقائي + نسخ احتياطي مجدوّل ومشفّر =====
let tray=null,quitRequested=false,backupTimer=null,lastBackupAt=0;
const BACKUP_INTERVAL_MS=6*3600*1000;   // فحص كل 6 ساعات
const BACKUP_MAX_AGE_H=20;              // نسخ إن مضى على الأحدث أكثر من 20 ساعة
const BACKUP_KEEP=14;

function pad2(n){return String(n).padStart(2,'0');}
function backupsDir(){return path.join(app.getPath('userData'),'backups');}
function getBackupKey(){
  const kp=path.join(app.getPath('userData'),'backup.key');
  try{ if(fs.existsSync(kp)){ const s=fs.readFileSync(kp,'utf8').trim(); if(s&&s.length>=44) return s; } }catch(e){}
  try{ const k=crypto.randomBytes(32).toString('base64'); fs.writeFileSync(kp,k,{mode:0o600}); return k; }catch(e){ return null; }
}
function encryptString(keyB64,plaintext){
  const key=Buffer.from(keyB64,'base64');
  const iv=crypto.randomBytes(12);
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);
  const enc=Buffer.concat([cipher.update(Buffer.from(plaintext,'utf8')),cipher.final()]);
  const tag=cipher.getAuthTag();
  return JSON.stringify({v:1,alg:'aes-256-gcm',iv:iv.toString('base64'),tag:tag.toString('base64'),data:enc.toString('base64')});
}
function pruneBackups(dir,keep){
  try{
    const files=fs.readdirSync(dir).filter(f=>/^sijil-backup_.*\.enc\.json$/.test(f))
      .map(f=>({f,m:fs.statSync(path.join(dir,f)).mtimeMs})).sort((a,b)=>b.m-a.m);
    for(let i=keep;i<files.length;i++){ try{ fs.unlinkSync(path.join(dir,files[i].f)); }catch(e){} }
  }catch(e){}
}
// طابع الدقيقة وحده لا يكفي: نسختان في نفس الدقيقة كانتا تكتبان فوق بعضهما
function backupFilePath(dir,stamp){
  let fp=path.join(dir,'sijil-backup_'+stamp+'.enc.json');
  for(let n=2;n<100&&fs.existsSync(fp);n++) fp=path.join(dir,'sijil-backup_'+stamp+'-'+n+'.enc.json');
  return fp;
}
async function doEncryptedBackup(reason){
  try{
    const key=getBackupKey(); if(!key) return {ok:false,error:'no-key'};
    const data=await rendererSnapshot(); if(!data) return {ok:false,skipped:true};
    const dir=backupsDir(); try{ fs.mkdirSync(dir,{recursive:true}); }catch(e){}
    const ts=new Date();
    const stamp=ts.getFullYear()+'-'+pad2(ts.getMonth()+1)+'-'+pad2(ts.getDate())+'_'+pad2(ts.getHours())+'-'+pad2(ts.getMinutes());
    const payload=encryptString(key,JSON.stringify({createdAt:ts.toISOString(),reason:reason||'scheduled',app:'sijil-taqyim-pro',data}));
    const fp=backupFilePath(dir,stamp);
    fs.writeFileSync(fp,payload,{mode:0o600});
    pruneBackups(dir,BACKUP_KEEP);
    lastBackupAt=Date.now();
    return {ok:true,file:fp};
  }catch(e){ return {ok:false,error:String((e&&e.message)||e)}; }
}
function newestBackupAgeHours(){
  try{
    const dir=backupsDir(); if(!fs.existsSync(dir)) return 1e9;
    const ms=fs.readdirSync(dir).filter(f=>/\.enc\.json$/.test(f)).map(f=>{ try{return fs.statSync(path.join(dir,f)).mtimeMs;}catch(e){return 0;} });
    if(!ms.length) return 1e9;
    return (Date.now()-Math.max.apply(null,ms))/3600000;
  }catch(e){ return 1e9; }
}
// ===== دفعة 41 (#246): واجهة الاسترجاع داخل التطبيق =====
const ENC_BACKUP_RE=/^sijil-backup_[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{2}-[0-9]{2}(-[0-9]{1,2})?\.enc\.json$/;
function isEncBackupName(n){ return typeof n==='string' && ENC_BACKUP_RE.test(n) && n.indexOf('/')<0 && n.indexOf('\\')<0 && n.indexOf('..')<0; }
function hasBackupKey(){
  try{ const kp=path.join(app.getPath('userData'),'backup.key'); if(!fs.existsSync(kp)) return false;
    const s=fs.readFileSync(kp,'utf8').trim(); return !!s && s.length>=44; }catch(e){ return false; }
}
function decryptString(keyB64,boxJson){
  const box=JSON.parse(boxJson);
  if(!box||box.alg!=='aes-256-gcm'||!box.iv||!box.tag||!box.data) throw new Error('ملف ليس بصيغة نسخة مشفّرة معروفة');
  const d=crypto.createDecipheriv('aes-256-gcm',Buffer.from(keyB64,'base64'),Buffer.from(box.iv,'base64'));
  d.setAuthTag(Buffer.from(box.tag,'base64'));
  return Buffer.concat([d.update(Buffer.from(box.data,'base64')),d.final()]).toString('utf8');
}
function readEncBackup(name){
  if(!isEncBackupName(name)) throw new Error('اسم ملف غير صالح');
  if(!hasBackupKey()) throw new Error('لا يوجد مفتاح تشفير على هذا الجهاز — النسخ لا تُفتح بدونه');
  const fp=path.join(backupsDir(),name);
  if(!fs.existsSync(fp)) throw new Error('ملف النسخة غير موجود');
  let box;
  try{ box=JSON.parse(decryptString(getBackupKey(),fs.readFileSync(fp,'utf8'))); }
  catch(x){ const m=String((x&&x.message)||x);
    throw new Error(x instanceof SyntaxError?'ملف ليس بصيغة نسخة مشفّرة معروفة':
      (/Unsupported state|unable to authenticate|tag mismatch|bad decrypt/i.test(m)
        ?'تعذّر فكّ التشفير: النسخة تالفة أو كُتبت بمفتاح جهاز آخر — انقل معها ملف backup.key أو استعمل الجهاز الذي أُنشئت عليه'
        :'تعذّر فكّ التشفير: '+m.slice(0,60))); }
  if(!box||!box.data||typeof box.data!=='object'||Array.isArray(box.data)) throw new Error('النسخة لا تحتوي بيانات');
  return {name:name,path:fp,createdAt:box.createdAt||'',reason:box.reason||'',app:box.app||'',data:box.data};
}
function encBackupCounts(data){
  const out={}; let total=0;
  for(const k of Object.keys(data)){ const v=data[k]; if(Array.isArray(v)){ out[k]=v.length; total+=v.length; } }
  return {stores:out,total:total};
}
ipcMain.handle('backup-list',()=>{ try{
  const dir=backupsDir();
  const items=fs.existsSync(dir)?fs.readdirSync(dir).filter(isEncBackupName).map(f=>{
    try{ const s=fs.statSync(path.join(dir,f)); return{name:f,size:s.size,mtime:s.mtimeMs}; }catch(e){ return{name:f,size:0,mtime:0}; }
  }).sort((a,b)=>b.mtime-a.mtime):[];
  return{ok:true,items:items,hasKey:hasBackupKey(),dir:dir};
}catch(e){ return{ok:false,error:String((e&&e.message)||e)}; } });
ipcMain.handle('backup-peek',(e,name)=>{ try{
  const b=readEncBackup(name); const c=encBackupCounts(b.data);
  return{ok:true,name:name,createdAt:b.createdAt,reason:b.reason,app:b.app,stores:c.stores,total:c.total};
}catch(x){ return{ok:false,error:String((x&&x.message)||x)}; } });
ipcMain.handle('backup-read',(e,name)=>{ try{
  const b=readEncBackup(name);
  return{ok:true,name:name,createdAt:b.createdAt,reason:b.reason,data:b.data};
}catch(x){ return{ok:false,error:String((x&&x.message)||x)}; } });
ipcMain.handle('backup-create',async(e,reason)=>{ try{
  const r=await doEncryptedBackup(String(reason||'manual').slice(0,32));
  return r&&r.ok?{ok:true,name:path.basename(r.file)}:(r&&r.skipped?{ok:false,error:'لا توجد بيانات محفوظة بعد'}:{ok:false,error:(r&&r.error)||'تعذّر إنشاء النسخة'});
}catch(x){ return{ok:false,error:String((x&&x.message)||x)}; } });
ipcMain.handle('backup-open-dir',()=>{ try{ fs.mkdirSync(backupsDir(),{recursive:true}); shell.openPath(backupsDir()); return{ok:true}; }catch(e){ return{ok:false,error:String((e&&e.message)||e)}; } });

function startBackupScheduler(){  (async()=>{ try{ if(newestBackupAgeHours()>BACKUP_MAX_AGE_H){ const r=await doEncryptedBackup('startup'); if(r&&r.ok) notify('نسخة احتياطية مشفّرة','أُنشئت نسخة عند التشغيل'); } }catch(e){} })();
  if(backupTimer) clearInterval(backupTimer);
  backupTimer=setInterval(()=>{ doEncryptedBackup('scheduled'); },BACKUP_INTERVAL_MS);
}
function getAutoLaunch(){ try{ return !!app.getLoginItemSettings().openAtLogin; }catch(e){ return false; } }
function setAutoLaunch(v){ try{ app.setLoginItemSettings({openAtLogin:!!v,arguments:[]}); }catch(e){} }
function notify(title,body){ try{ if(Notification.isSupported()){ const n=new Notification({title:String(title||''),body:String(body||'')}); n.on('click',()=>showWindow()); n.show(); } }catch(e){} }
function trayIcon(){ try{ const i=nativeImage.createFromPath(APP_ICON_PNG); if(i&&!i.isEmpty()) return i.resize({width:16,height:16}); }catch(e){} return nativeImage.createEmpty(); }
function refreshTrayMenu(){ try{ if(tray) tray.setContextMenu(buildTrayMenu()); }catch(e){} }
function buildTrayMenu(){
  const running=!!portalSrv;
  return Menu.buildFromTemplate([
    {label:'فتح التطبيق',click:()=>showWindow()},
    {type:'separator'},
    {label:running?'إيقاف خادم المزامنة':'تشغيل خادم المزامنة',click:async()=>{ try{ if(portalSrv){portalStopSync();}else{await portalRun(portalBasePort);} }catch(e){} refreshTrayMenu(); }},
    {label:'نسخة احتياطية مشفّرة الآن',click:async()=>{ const r=await doEncryptedBackup('manual'); if(r&&r.ok){ notify('تم إنشاء نسخة احتياطية مشفّرة',path.basename(r.file)); } else if(r&&r.skipped){ notify('لا توجد بيانات للنسخ','افتح التطبيق أولًا'); } else { notify('تعذّر إنشاء النسخة الاحتياطية',''); } refreshTrayMenu(); }},
    {label:'البدء تلقائيًا مع النظام',type:'checkbox',checked:getAutoLaunch(),click:(it)=>{ setAutoLaunch(it.checked); }},
    {label:'فتح مجلد النسخ الاحتياطية',click:()=>{ try{ fs.mkdirSync(backupsDir(),{recursive:true}); shell.openPath(backupsDir()); }catch(e){} }},
    {label:'التحقق من التحديثات',click:async()=>{ try{ updSend({status:'checking'}); if(__upd){ await __upd.checkForUpdates(); } }catch(e){} }},
    {type:'separator'},
    {label:'خروج',click:()=>{ quitRequested=true; app.quit(); }}
  ]);
}
function createTray(){ try{ tray=new Tray(trayIcon()); tray.setToolTip('المواكبة التربوية الذكية'); tray.setContextMenu(buildTrayMenu()); tray.on('click',()=>showWindow()); tray.on('double-click',()=>showWindow()); }catch(e){ tray=null; } }
function showWindow(){ try{ if(!win) createWindow(); if(win){ if(win.isMinimized())win.restore(); win.show(); win.focus(); try{win.webContents.setBackgroundThrottling(false);win.webContents.invalidate();}catch(e2){} } }catch(e){} }

let __upd=null,__updState={status:'idle'};
function updSend(payload){ __updState=Object.assign({},__updState,payload||{}); try{ if(win&&win.webContents&&!win.webContents.isDestroyed()) win.webContents.send('updater:status',__updState); }catch(e){} }
function setupAutoUpdater(){
  if(!app.isPackaged) return;
  try{
    const {autoUpdater}=require('electron-updater'); __upd=autoUpdater;
    autoUpdater.logger=null;
    autoUpdater.autoDownload=true;
    autoUpdater.autoInstallOnAppQuit=true;
    autoUpdater.disableWebInstaller=true;
    autoUpdater.on('error',(e)=>{ updSend({status:'error',message:String((e&&e.message)||e)}); });
    autoUpdater.on('checking',()=>{ updSend({status:'checking'}); });
    autoUpdater.on('update-not-available',()=>{ updSend({status:'up-to-date'}); });
    autoUpdater.on('update-available',(info)=>{ const v=info&&info.version; updSend({status:'available',version:v}); notify('توفّر تحديث جديد','جارٍ تنزيل الإصدار '+(v||'')+' تلقائيًا…'); });
    autoUpdater.on('download-progress',(p)=>{ updSend({status:'downloading',percent:Math.round((p&&p.percent)||0)}); });
    autoUpdater.on('update-downloaded',(info)=>{
      const v=info&&info.version; updSend({status:'downloaded',version:v});
      notify('التحديث جاهز للتثبيت','الإصدار '+(v||'')+' — اضغط «إعادة التشغيل الآن» لتثبيته');
      try{
        const opts={type:'info',title:'تحديث جديد جاهز',message:'تم تنزيل التحديث'+((info&&info.version)?(' (الإصدار '+info.version+')'):'')+'. هل تريد إعادة تشغيل التطبيق الآن لتثبيته؟',buttons:['إعادة التشغيل الآن','لاحقًا']};
        dialog.showMessageBox(win&&!win.isDestroyed()?win:undefined,opts).then(r=>{ if(r&&r.response===0){ quitRequested=true; setImmediate(()=>{ try{ autoUpdater.quitAndInstall(false,true); }catch(e){ app.quit(); } }); } }).catch(()=>{});
      }catch(e){}
    });
    setTimeout(()=>{ try{ autoUpdater.checkForUpdates(); }catch(e){} },6000);
  }catch(e){}
}
ipcMain.handle('updater:check',async()=>{ try{ if(!__upd) return {ok:false,dev:true}; const r=await __upd.checkForUpdates(); return {ok:true,state:__updState,version:r&&r.updateInfo&&r.updateInfo.version}; }catch(e){ return {ok:false,error:String(e&&e.message||e)}; } });
ipcMain.handle('updater:install',async()=>{ try{ if(__upd){ quitRequested=true; setImmediate(()=>{ try{ __upd.quitAndInstall(false,true); }catch(e){ app.quit(); } }); } return {ok:true}; }catch(e){ return {ok:false,error:String(e&&e.message||e)}; } });
ipcMain.handle('updater:state',()=>__updState);

// ===== تجاوز الوكيل المعطوب عند الحاجة: يفحص وصول العنوان الحالي، ويحوّل للمباشرة إن عطّلها الوكيل =====
let proxyHealed=false, proxyHealNote='';
async function proxyHeal(target){
  const out={ok:false,changed:false,proxy:'',viaProxy:'',viaDirect:''};
  try{
    const ses=session.defaultSession;
    const url=String(target||'https://api.github.com');
    let p=''; try{ p=String(await ses.resolveProxy(url)||''); }catch(e){ return out; }
    out.proxy=p;
    const m=/^PROXY\s+([\w.-]+):(\d+)/i.exec(p.trim());
    try{ const r=await ses.fetch(url,{method:'GET',cache:'no-store'}); out.viaProxy='http '+((r&&r.status)||0); }
    catch(e){ out.viaProxy=String(e&&e.message||e); }
    if(!m){ out.ok=/^http /.test(out.viaProxy); return out; }
    if(/^net::ERR_(PROXY_|TUNNEL_|CONNECTION_|SOCKS|ADDRESS_)/i.test(out.viaProxy)===false){ out.ok=true; return out; }
    try{
      await ses.setProxy({mode:'direct'});
      try{ await ses.forceReloadProxyConfig(); }catch(e){}
      proxyHealed=true; proxyHealNote='وكيل النظام «'+m[1]+':'+m[2]+'»';
      out.changed=true;
    }catch(e){ out.error=String(e&&e.message||e); return out; }
    try{ const r2=await ses.fetch(url,{method:'GET',cache:'no-store'}); out.viaDirect='http '+((r2&&r2.status)||0); out.ok=true; }
    catch(e2){ out.viaDirect=String(e2&&e2.message||e2); }
    return out;
  }catch(err){ out.error=String(err&&err.message||err); return out; }
}
ipcMain.handle('proxy-heal',(e,u)=>proxyHeal(u));

app.whenReady().then(async()=>{
  if(!gotTheLock) return;
  installMediaPermissions();
  createWindow();
  createTray();
  try{ await portalRun(portalBasePort); }catch(e){}
  startBackupScheduler();
  setupAutoUpdater();
  app.on('second-instance',()=>{ showWindow(); });
  app.on('activate',()=>{ if(BrowserWindow.getAllWindows().length===0)createWindow(); });
});

app.on('window-all-closed',()=>{
  if(tray&&process.platform!=='darwin'){ return; }
  if(process.platform!=='darwin')app.quit();
});

app.on('will-quit',()=>{ try{ if(backupTimer)clearInterval(backupTimer); }catch(e){} portalStopSync(); });