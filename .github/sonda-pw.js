const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('request', (r) => { if (!/\.(png|jpg|gif|svg|css|woff2?|ttf|js)(\?|$)/.test(r.url())) console.log('REQ', r.method(), r.url(), (r.postData() || '').slice(0, 600)); });
  p.on('download', (d) => console.log('DOWNLOAD', d.url(), d.suggestedFilename()));
  await p.goto('https://www.educacion.gob.es/centros/home.do', { waitUntil: 'networkidle' });
  await p.click('text=Cataluña'); await p.waitForLoadState('networkidle');
  await p.click('text=Girona >> nth=-1'); await p.waitForLoadState('networkidle');
  const body = (s) => s.replace(/<head>[\s\S]*?<\/head>/, '').replace(/\s+/g, ' ');
  console.log('HTML3', body(await p.content()).slice(0, 9000));
  const btn = await p.$('button[type=submit], input[type=submit], button:has-text("Buscar")');
  if (btn) { await btn.click(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(3000); }
  console.log('URL', p.url());
  console.log('HTML4', body(await p.content()).slice(0, 9000));
  await b.close();
})();
