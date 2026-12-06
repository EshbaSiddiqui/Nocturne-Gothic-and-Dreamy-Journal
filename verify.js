// Nocturne Static & Asset Verification Script
// Run locally with: node verify.js
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const jsDir = path.join(__dirname, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js'));

console.log(`Checking ${jsFiles.length} JS files...`);
for (const file of jsFiles) {
  const code = fs.readFileSync(path.join(jsDir, file), 'utf8');
  new vm.Script(code, { filename: file });
}

const stickersCode = fs.readFileSync(path.join(jsDir, 'stickers-data.js'), 'utf8');
const sandbox = {
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} },
  console
};
vm.runInNewContext(stickersCode, sandbox);

if (!Array.isArray(sandbox.window.STICKERS_DATA) || sandbox.window.STICKERS_DATA.length === 0) {
  throw new Error('window.STICKERS_DATA is missing or empty');
}
if (!Array.isArray(sandbox.window.STICKER_CATEGORIES) || sandbox.window.STICKER_CATEGORIES.length === 0) {
  throw new Error('window.STICKER_CATEGORIES is missing or empty');
}

const missingAssets = [];
for (const s of sandbox.window.STICKERS_DATA) {
  if (s.img && !fs.existsSync(path.join(__dirname, s.img))) {
    missingAssets.push(s.img);
  }
}

if (missingAssets.length > 0) {
  throw new Error('Missing sticker assets:\n' + missingAssets.join('\n'));
}

console.log(`All checks passed! Verified ${jsFiles.length} JS modules and ${sandbox.window.STICKERS_DATA.length} stickers.`);
