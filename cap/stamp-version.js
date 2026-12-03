// Stamp the real app version into index.html before desktop packaging.
// Replaces window.__APP_VERSION__='...' whether it still holds the
// __APP_VERSION_TOKEN__ placeholder or a previously stamped version.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const next = html.replace(/window\.__APP_VERSION__='[^']*'/, "window.__APP_VERSION__='" + pkg.version + "'");
if (next === html) {
  console.warn('stamp-version: __APP_VERSION__ assignment not found, nothing stamped');
} else {
  fs.writeFileSync(file, next);
  console.log('stamped app version ->', pkg.version);
}
