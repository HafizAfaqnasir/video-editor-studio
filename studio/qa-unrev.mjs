import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true });
for (const p of ['work.html','services.html','index.html']) {
  const pg = await b.newPage(); await pg.setViewport({width:1440,height:900});
  await pg.goto('http://127.0.0.1:8010/'+p,{waitUntil:'load'}); await new Promise(r=>setTimeout(r,1500));
  const H = await pg.evaluate(()=>document.documentElement.scrollHeight);
  for (let y=0;y<H;y+=630){ await pg.evaluate(y=>scrollTo(0,y),y); await new Promise(r=>setTimeout(r,160)); }
  await new Promise(r=>setTimeout(r,1600));
  console.log(p, await pg.evaluate(()=>[...document.querySelectorAll('.reveal:not(.in)')].map(e=>e.className+' @'+Math.round(e.getBoundingClientRect().top+scrollY)+' h'+Math.round(e.offsetHeight)).join(' | ')));
  await pg.close();
}
await b.close();
