const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('request', (r) => { if (!/\.(png|jpg|gif|svg|css|woff2?|ttf)(\?|$)/.test(r.url())) console.log('REQ', r.method(), r.url(), (r.postData() || '').slice(0, 300)); });
  await p.goto('https://www.educacion.gob.es/centros/home.do', { waitUntil: 'networkidle' });
  console.log('HTML', (await p.content()).replace(/\s+/g, ' ').slice(0, 6000));
  await p.click('text=Cataluña'); await p.waitForTimeout(5000);
  console.log('URL', p.url());
  console.log('HTML2', (await p.content()).replace(/\s+/g, ' ').slice(0, 8000));
  await b.close();
})();
