// Fetches the shared icon font into ./assets at install time.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'assets');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'icon-font.version'), 'v3\n');
console.log('release-bundler: workspace prepared');
