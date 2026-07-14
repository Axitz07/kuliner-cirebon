const fs = require('fs');
const path = require('path');

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const checks = [
  {
    file: 'index.html',
    includes: ['id="loginForm"', 'assets/js/app.js', 'assets/css/style.css', 'Masuk Otomatis'],
    excludes: ['id="role"', 'data-fill-login', 'feature-list'],
  },
  {
    file: 'dashboard.html',
    includes: ['id="culinary-map"', 'leaflet', 'id="recommendations"', 'id="about"', 'id="culture"', 'id="catalogSearch"', 'id="categoryFilter"', 'id="featuredCatalog"', 'site-footer', 'assets/js/app.js'],
    excludes: ['href="#" class="nav-item"'],
  },
  {
    file: 'data-master.html',
    includes: ['data-action="create"', 'id="kulinerModal"', 'id="kulinerForm"', 'assets/js/app.js'],
  },
  {
    file: 'assets/js/app.js',
    includes: ['RASA_USERS', 'CULINARY_DATA_URL', 'loadCulinaryData', 'renderSharedChrome', 'detectUserByCredentials', 'restrictUserNavigation', 'initLeafletMap', 'focusMapLocation', 'renderDashboardCatalog', 'renderDynamicDetail', 'renderDataMaster', 'handleLogin'],
    excludes: ['#role', 'data-fill-login'],
  },
  {
    file: 'data/culinary.json',
    includes: ['"slug": "empal-gentong"', '"locations"', '"cultureNotes"'],
  },
  {
    file: 'detail.html',
    includes: ['id="detailRoot"', 'renderDynamicDetail', 'assets/js/app.js'],
  },
  {
    file: 'assets/css/dashboard.css',
    includes: ['.map-panel', '.catalog-toolbar', '.culture-grid', '.modal-backdrop', '.toast'],
  },
  {
    file: 'assets/css/style.css',
    includes: ['.login-logo-img', '.login-brand-main'],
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
  for (const marker of check.excludes || []) {
    if (content.includes(marker)) {
      failed += 1;
      console.error(`${check.file} should not include ${marker}`);
    }
  }
}

if (failed > 0) {
  process.exit(1);
}

console.log('Static UI smoke checks passed');
