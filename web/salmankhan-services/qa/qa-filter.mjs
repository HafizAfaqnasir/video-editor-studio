import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true });
const pg = await b.newPage(); await pg.setViewport({width:1440,height:900});
await pg.goto('http://127.0.0.1:8010/work.html',{waitUntil:'load'});
for (const k of ['cpl','reach','return','all']) {
  await pg.click(`.filters [data-filter="${k}"]`); await new Promise(r=>setTimeout(r,300));
  console.log(k, await pg.evaluate(()=>({rowsOn:document.querySelectorAll('.ledger tbody tr:not(.off)').length, casesOn:[...document.querySelectorAll('.case')].filter(c=>c.offsetParent).length, status:document.getElementById('filter-status').textContent})));
}
await pg.goto('http://127.0.0.1:8010/contact.html',{waitUntil:'load'});
await pg.type('#f-name','Test'); await pg.type('#f-email','test@example.test');
await pg.evaluate(()=>{ window.__href=null; const d=Object.getOwnPropertyDescriptor(Location.prototype,'href'); });
const done = await pg.evaluate(()=>{ const f=document.getElementById('brief-form'); f.addEventListener('submit',e=>{},{once:true}); return !!f; });
console.log('form present', done);
await b.close();
