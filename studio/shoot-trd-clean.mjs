// Full-page captures with fixed/sticky bars removed (they get re-added as overlays in the phone mockup).
import puppeteer from "puppeteer";
const B="https://theraredrop.pk", out=process.argv[2];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const browser=await puppeteer.launch({headless:true});
const page=await browser.newPage();
await page.setViewport({width:430,height:932,isMobile:true,hasTouch:true,deviceScaleFactor:3});
async function go(u){await page.goto(B+u,{waitUntil:"networkidle2",timeout:90000});await wait(1500);
 const h=await page.evaluate(()=>document.body.scrollHeight);for(let y=0;y<h;y+=600){await page.evaluate(y=>scrollTo(0,y),y);await wait(120);}await page.evaluate(()=>scrollTo(0,0));await wait(800);
 await page.evaluate(()=>{for(const e of document.querySelectorAll("body *")){const p=getComputedStyle(e).position;if(p==="fixed"||p==="sticky"){if(e.closest("header"))e.style.position="relative";else e.style.display="none";}}
  for(const e of document.querySelectorAll(".whb-clone,.whb-sticky-header-clone"))e.style.display="none";});await wait(400);}
for(const [u,n] of [["/","home"],["/product-category/watches/","watches"],["/product/tissot-prx/","p-prx"],["/send-request/","request"]]){await go(u);await page.screenshot({path:`${out}/${n}-clean.png`,fullPage:true});console.log("ok",n);}
await go("/?add-to-cart=31540");await go("/checkout/");await page.screenshot({path:`${out}/checkout-clean.png`,fullPage:true});
const r=await page.evaluate(()=>{const f=t=>{const e=[...document.querySelectorAll("label,h3,h2,li,div,p")].find(e=>e.textContent.trim().startsWith(t)&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<200);if(!e)return null;const b=e.getBoundingClientRect();return [b.x*3,(b.y+scrollY)*3,b.width*3,b.height*3].map(Math.round)};return {cod:f("Cash On Delivery"),bank:f("Bank Deposit"),summary:f("Summary"),total:f("Total"),payment:f("Payment Method"),first:(()=>{const b=document.querySelector("#billing_first_name").getBoundingClientRect();return [b.x*3,(b.y+scrollY)*3,b.width*3,b.height*3].map(Math.round)})()}});
console.log(JSON.stringify(r));await browser.close();
