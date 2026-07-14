const fs = require('fs');
const path = require('path');

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const checks = [
  {
    file: 'index.html',
    includes: ['id="loginForm"', 'id="role"', 'app.js'],
  },
  {
    file: 'dashboard.html',
    includes: ['id="culinary-map"', 'leaflet', 'id="recommendations"', 'id="about"'],
  },
  {
    file: 'data-master.html',
    includes: ['data-action="create"', 'id="kulinerModal"', 'id="kulinerForm"', 'app.js'],
  },
  {
    file: 'app.js',
    includes: ['RASA_USERS', 'initLeafletMap', 'renderDataMaster', 'handleLogin'],
  },
  {
    file: 'dashboard.css',
    includes: ['.map-panel', '.modal-backdrop', '.toast'],
  },
];

let failed = 0;

for (const check of checks) {
  const content = read(check.file);
  for (const marker of check.includes) {
    if (!content.includes(marker)) {
      failed += 1;
      console.error(`${check.file} missing ${marker}`);
    }
  }
}

if (failed > 0) {
  process.exit(1);
}

console.log('Static UI smoke checks passed');
