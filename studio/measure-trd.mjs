// Measure element boxes (document px x3 = screenshot px) on theraredrop.pk mobile pages.
import puppeteer from "puppeteer";
import fs from "node:fs";
const B="https://theraredrop.pk", out=process.argv[2];
const browser=await puppeteer.launch({headless:true});
const page=await browser.newPage();
await page.setViewport({width:430,height:932,isMobile:true,hasTouch:true,deviceScaleFactor:3});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function go(u){await page.goto(B+u,{waitUntil:"networkidle2",timeout:90000});await wait(1500);
 const h=await page.evaluate(()=>document.body.scrollHeight);for(let y=0;y<h;y+=600){await page.evaluate(y=>scrollTo(0,y),y);await wait(120);}await page.evaluate(()=>scrollTo(0,0));await wait(600);}
const find=(sels)=>page.evaluate((sels)=>{const r={};for(const [k,q,txt] of sels){let els=[...document.querySelectorAll(q)];if(txt)els=els.filter(e=>e.textContent.trim().replace(/\s+/g,' ').toLowerCase().startsWith(txt.toLowerCase()));const e=els.find(e=>e.getBoundingClientRect().width>0);if(e){const b=e.getBoundingClientRect();r[k]=[Math.round(b.x*3),Math.round((b.y+scrollY)*3),Math.round(b.width*3),Math.round(b.height*3)];}else r[k]=null;}return r;},sels);
const R={};
await go("/");
R.home=await find([["topdeals","h1,h2,h3,h4,.title,span,div","Today’s Top Deals"],["pillAll","a,li","All"],["pillWatches","a","Watches"],["pillPerfume","a","Perfume"],["brand","h1,h2,h3,h4,span,div","Shop By Brand"],["card1","a[href*='bleu-de-chanel']"],["reviews","h1,h2,h3,h4,span,div","Client Diaries"],["request","h1,h2,h3,h4,span,div","Looking For Something"],["toolbar",".wd-toolbar"],["cartIcon",".wd-header-cart"]]);
await go("/product/tissot-prx/");
R.prx=await find([["price",".price"],["title","h1"],["rating","h1 ~ *, .star-rating"],["addcart","button.single_add_to_cart_button"],["buynow","button,a","Buy Now"],["badges","*","Authenticated"],["reviews","*","Product Reviews"],["cartIcon",".wd-header-cart"]]);
await go("/?add-to-cart=31540");
await go("/checkout/");
R.checkout=await find([["billing","h3,h2","Billing"],["first","#billing_first_name"],["last","#billing_last_name"],["email","#billing_email"],["city","#billing_city"],["street","#billing_address_1"],["phone","#billing_phone"],["payment","h3,h2,h4","Payment"],["cod","label[for*='cod'],li.payment_method_cod"],["bank","li.payment_method_bacs,label[for*='bacs']"],["place","#place_order"]]);
fs.writeFileSync(out,JSON.stringify(R,null,1));console.log(JSON.stringify(R));
await page.screenshot({path:out.replace(".json","-checkout-full.png"),fullPage:true});
await browser.close();
