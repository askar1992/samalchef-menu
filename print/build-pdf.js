// Собирает PDF из шаблона print/newyear-2027.html.
// Запуск из корня репозитория:  node print/build-pdf.js [путь-к-pdf]
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.resolve(__dirname, 'newyear-2027.html');
  const out = path.resolve(process.argv[2] || path.join(__dirname, 'Samalchef_Новогоднее_меню_2027.pdf'));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'networkidle' });
  await page.waitForSelector('body[data-ready="1"]');
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await browser.close();
  console.log('PDF:', out);
})();
