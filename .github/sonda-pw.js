const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ acceptDownloads: true });
  p.on('request', (r) => { if (!/\.(png|jpg|gif|svg|css|woff2?|ttf|js)(\?|$)/.test(r.url())) console.log('REQ', r.method(), r.url(), (r.postData() || '').slice(0, 600)); });
  await p.goto('https://www.educacion.gob.es/centros/home.do', { waitUntil: 'networkidle' });
  await p.click('text=Cataluña'); await p.waitForLoadState('networkidle');
  await p.click('text=Girona >> nth=-1'); await p.waitForLoadState('networkidle');
  await p.click('button:has-text("Buscar")'); await p.waitForLoadState('networkidle');
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.click('text=Exportar excel')]);
  console.log('DOWNLOAD', d.url(), d.suggestedFilename());
  const f = await d.path(); const XLSX = require('fs').readFileSync(f); console.log('SIZE', XLSX.length, XLSX.slice(0, 4).toString('hex'));
  require('child_process').execSync(`python3 -c "import openpyxl,sys;wb=openpyxl.load_workbook('${f}',read_only=True);ws=wb.active;[print('XROW',r) for i,r in enumerate(ws.iter_rows(values_only=True)) if i<12]" || python3 -c "print(open('${f}','rb').read()[:3000])"`, { stdio: 'inherit' });
  await b.close();
})();
