#!/usr/bin/env node
'use strict';
/**
 * سكربت بناء APK لهاتف أندرويد — ينفّذ كل الخطوات بالترتيب الصحيح:
 *
 *   1) نسخ index.html إلى www (مع حقن رقم الإصدار)
 *   2) إنشاء/مزامنة مشروع أندرويد (cap add android أو cap sync)
 *   3) حقن الإضافات الأصلية بالترتيب:
 *        SijilPrint → SijilCamera → SijilUpdater → الأذونات → الأيقونات → التوقيع
 *   4) (اختياري) بناء APK موقّع عبر gradlew
 *
 * الاستخدام:
 *   node build-apk.js           # تجهيز المشروع فقط (بدون بناء)
 *   node build-apk.js --build   # تجهيز + gradlew assembleRelease
 *
 * ملاحظة: التوقيع يتطلب android/keystore.properties — بدونه تُبنى نسخة debug.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const CAP_DIR = __dirname;
const ANDROID_DIR = path.join(CAP_DIR, 'android');
const BUILD = process.argv.includes('--build');

function run(cmd, args, opts) {
  opts = opts || {};
  console.log('\n>>> ' + cmd + ' ' + args.join(' '));
  const r = spawnSync(cmd, args, Object.assign({ cwd: CAP_DIR, stdio: 'inherit', shell: true }, opts));
  if (r.status !== 0) {
    console.error('\nفشل الأمر: ' + cmd + ' ' + args.join(' '));
    process.exit(r.status || 1);
  }
}
function step(name, fn) {
  console.log('\n=== ' + name + ' ===');
  fn();
}

// ---------- 1) نسخ الويب ----------
step('1) نسخ ملفات الويب إلى www', () => run('node', ['copy-web.js']));

// ---------- 2) مشروع أندرويد ----------
const androidExists = fs.existsSync(path.join(ANDROID_DIR, 'settings.gradle'));
step('2) ' + (androidExists ? 'مزامنة مشروع أندرويد الموجود' : 'إنشاء مشروع أندرويد'), () => {
  if (androidExists) run('npx', ['cap', 'sync', 'android']);
  else run('npx', ['cap', 'add', 'android']);
});

// ---------- 3) حقن الإضافات الأصلية ----------
// الترتيب مهم: print يكتب MainActivity، camera/updater يعدّلان تسجيله فوقه.
const injections = [
  ['3a) إضافة SijilPrint (الطباعة — معاينة غير فارغة)', 'add-print-plugin.js'],
  ['3b) إضافة SijilCamera (الكاميرا/QR)', 'add-camera-plugin.js'],
  ['3c) إضافة SijilUpdater (التحديث التلقائي)', 'add-updater-plugin.js'],
  ['3d) إضافة أذونات Manifest', 'add-permissions.js'],
  ['3e) توليد أيقونات أندرويد', 'make-icons.js'],
  ['3f) إعداد التوقيع', 'add-signing.js'],
];
for (const [label, file] of injections) {
  step(label, () => run('node', [file]));
}

// ---------- 4) بناء ----------
const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
const hasKeystore = fs.existsSync(path.join(ANDROID_DIR, 'keystore.properties'));
if (BUILD) {
  step('4) بناء APK', () => {
    if (!hasKeystore) {
      console.warn('تحذير: لا يوجد android/keystore.properties — سيُبنى debug على الأرجح.');
    }
    run(gradlew, ['assembleRelease'], { cwd: ANDROID_DIR });
  });
} else {
  console.log('\n=== اكتمل التجهيز ===');
  console.log('ملفات الويب والإضافات جاهزة في cap/android.');
  if (hasKeystore) {
    console.log('للبناء: cd cap/android && ' + gradlew + ' assembleRelease');
    console.log('أو أعد التشغيل مع --build');
  } else {
    console.log('لتجهيز التوقيع: أنشئ android/keystore.properties ثم أعد التشغيل.');
  }
}
