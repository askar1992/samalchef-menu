// Собирает PDF из шаблона print/newyear-2027.html — во всех вариантах.
// Запуск из корня репозитория:  node print/build-pdf.js [папка-для-pdf]
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const VARIANTS = [
  { query: 'theme=red',           label: 'красное' },              // утверждённый
  { query: 'theme=gold',          label: 'золотое' },
  { query: 'theme=red&font=sans', label: 'красное_без_засечек' },
];

(async () => {
  const src = pathToFileURL(path.resolve(__dirname, 'newyear-2027.html')).href;
  const dir = path.resolve(process.argv[2] || __dirname);
  const browser = await chromium.launch();
  for (const { query, label } of VARIANTS) {
    const page = await browser.newPage();
    await page.goto(src + '?' + query, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]');
    await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
    const out = path.join(dir, `Samalchef_Новогоднее_меню_2027_${label}.pdf`);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    await page.close();
    console.log('PDF:', out);
  }
  await browser.close();
})();
