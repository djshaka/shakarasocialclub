
window.XPAGES = window.XPAGES || [];
(() => {
"use strict";
if (typeof ALL === "undefined" || typeof route !== "function") return;
const XP = window.XPAGES, doc = document;
const q1 = (s, r = doc) => r.querySelector(s), qa = (s, r = doc) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
const hashNow = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
const SVG = d => `<svg class="xp-i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  arr: SVG('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  box: SVG('<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>'),
  swap: SVG('<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>'),
  chat: SVG('<path d="M4 5h16v11H10l-4.5 3.5V16H4z"/>'),
  find: SVG('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')
};
const SITE = "Shakara Social Club", TITLE0 = doc.title;
const EMAIL = "info@shakarasocialclub.com", IG = "https://www.instagram.com/shakara.social.club/";
const MAIL = `<a href="mailto:${EMAIL}">${EMAIL}</a>`, IGA = `<a href="${IG}" target="_blank" rel="noopener">@shakara.social.club</a>`;
const SHADES = new Set(ALL.flatMap(p => p.shades)).size;
const LS_ADD = (typeof TEE_STYLES !== "undefined" && TEE_STYLES.ls) ? TEE_STYLES.ls.add : 10;
const WORD = n => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n);
const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pick = ids => ids.map(id => BY[id]).filter(Boolean);
const picIn = (p, c) => (c && picOf(p, p.styles[0] || "", c) || [p.f])[0];
const OPEN_NIGHTS = NIGHTS.filter(n => !n.sealed);
const setTitle = t => { doc.title = t ? `${t} | ${SITE}` : TITLE0; };
const crumb = list => `<p class="crumb">${list.map(([h, t]) => h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`).join(" / ")}</p>`;
const fan = (imgs, cls) => `<div class="${cls}">${imgs.map((s, k, a) => `<img class="xf${a.length}-${k}" src="${s}" alt="" loading="lazy">`).join("")}</div>`;
const tileA = (href, label, bg, imgs, dot) => `<a class="tile" href="${href}"><span class="ph" style="--bg2:${bg || "var(--tile)"}">${imgs.map((s, k, a) => `<img class="i${a.length}-${k}" src="${s}" alt="" loading="lazy">`).join("")}</span><span class="lb">${dot ? `<i style="background:${dot}"></i>` : ""}${label}</span></a>`;
const hero = (bg, imgs, h1, p, btn) => `<div class="xp-hero" style="--bg2:${bg}">${fan(imgs, "xp-fan")}<div class="cap"><h1>${h1}</h1><p>${p}</p>${btn || ""}</div></div>`;
const newBand = () => `<div class="newband"><h2>New to <em>Shakara?</em></h2><p>Made to order in your size and shade. The list hears about every drop first.</p><a class="pill" href="#/story/new-to-shakara">Start here</a></div>`;
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const items = f => shopItems({...F0, ...f});
const css = doc.createElement("style");
css.id = "xp-css";
css.textContent = `
#xpage{padding-top:calc(var(--hdrH,66px) + 14px);min-height:70vh}
#xpage a:not(.pill):not(.tile):not(.chip):not(.xp-card):not(.xp-topic){color:inherit}
#xpage .big{overflow-wrap:anywhere}
.xp-i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.xp-lead{margin:16px 0 0;max-width:46ch;font-size:18px;line-height:1.5;color:var(--ink2)}
.xp-s{padding-top:clamp(44px,6vw,80px)}
.xp-h2{font:400 clamp(28px,4vw,44px)/1.1 var(--body);letter-spacing:-.03em}
.xp-h2 em,.xp-ct h2 em{font:italic 400 1em/1 var(--display);color:var(--red)}
.xp-sub{margin:8px 0 0;color:var(--ink2);max-width:52ch}
.xp-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.xp-btns .pill.l{background:#fff;color:var(--ink)}
a.tile{text-decoration:none}
a.chip{text-decoration:none}
/* help centre */
.xp-qa3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}
.xp-card{display:flex;align-items:center;gap:16px;min-height:84px;padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:#fff;color:var(--ink);text-decoration:none;transition:border-color .2s,box-shadow .2s}
.xp-card:hover{border-color:var(--ink);box-shadow:0 10px 24px rgba(20,4,5,.08)}
.xp-card .ic{flex:none;width:46px;height:46px;border-radius:50%;background:var(--tile);display:grid;place-items:center}
.xp-card .ic .xp-i{width:22px;height:22px}
.xp-card b{flex:1;font:500 17px/1.3 var(--body)}
.xp-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:22px}
.xp-topics.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.xp-topic{display:grid;grid-template-rows:auto 1fr auto;gap:8px;min-height:168px;padding:22px;border-radius:14px;background:var(--tile);color:var(--ink);text-decoration:none;transition:background .2s}
.xp-topic:hover{background:#EAE1DA}
.xp-topic b{font:500 19px/1.25 var(--body);letter-spacing:-.01em}
.xp-topic span{font-size:15px;color:var(--ink2)}
.xp-topic .xp-i{justify-self:end}
.xp-qa{margin-top:18px;border-top:1px solid var(--line);max-width:880px}
.xp-qa details{border-bottom:1px solid var(--line);scroll-margin-top:calc(var(--hdrH,66px) + 16px)}
.xp-qa summary{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:20px 0;cursor:pointer;list-style:none;font:500 17px/1.35 var(--body)}
.xp-qa summary::-webkit-details-marker{display:none}
.xp-qa summary::after{content:"+";flex:none;font:300 24px/1 var(--body)}
.xp-qa details[open] summary::after{content:"\\2212"}
.xp-qa .a{padding:0 0 22px;max-width:68ch;color:var(--ink2)}
.xp-qa .a p{margin:0 0 10px}.xp-qa .a ul{margin:0 0 10px;padding-left:20px;display:grid;gap:6px}
.xp-band{margin-top:clamp(48px,6vw,80px);padding:clamp(26px,4vw,48px);border-radius:22px;background:var(--ink);color:#fff;display:grid;gap:12px;justify-items:start}
.xp-band h2{font:400 clamp(28px,4vw,44px)/1.1 var(--body);letter-spacing:-.03em}
.xp-band p{margin:0;color:rgba(255,255,255,.8);max-width:52ch}
.xp-band a:not(.pill){color:#fff!important}
@media (max-width:760px){.xp-qa3,.xp-topics,.xp-topics.two{grid-template-columns:1fr}.xp-topic{min-height:0;grid-template-columns:1fr auto;grid-template-rows:auto auto}.xp-topic b{grid-column:1}.xp-topic span{grid-column:1}.xp-topic .xp-i{grid-column:2;grid-row:1/3;align-self:center}}
/* sitemap */
.xp-smg{margin-top:clamp(36px,5vw,64px);padding-top:26px;border-top:1px solid var(--line)}
.xp-smg>h2{margin-bottom:22px}
.xp-smc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px 24px}
.xp-smh{display:inline-flex;align-items:center;gap:8px;font:500 17px/1.3 var(--body);text-decoration:none}
.xp-smh:hover{text-decoration:underline;text-underline-offset:4px}
.xp-smc ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:9px}
.xp-smc ul.c2{display:block;columns:2;column-gap:18px}.xp-smc ul.c2 li{margin-bottom:9px;break-inside:avoid}
.xp-smc li a{font-size:15px;color:var(--ink2)!important;text-decoration:underline;text-underline-offset:3px}
@media (max-width:960px){.xp-smc{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.xp-smc{grid-template-columns:1fr}}
/* bag page */
.xp-bag{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:clamp(24px,4vw,64px);align-items:start;margin-top:28px}
.xp-bl{display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;padding:20px 0;border-bottom:1px solid var(--line)}
.xp-bl:first-child{border-top:1px solid var(--line)}
.xp-bl .ph img{width:120px;aspect-ratio:5/6;object-fit:contain;background:var(--tile);padding:8%}
.xp-r1{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.xp-r1 a{font:500 17px/1.3 var(--body);text-decoration:none}
.xp-r1 a:hover{text-decoration:underline}
.xp-r1 b{flex:none;font:500 16px/1.3 var(--body)}
.xp-meta{margin:6px 0 0;font-size:15px;color:var(--mute)}
.xp-dot{display:inline-block;width:11px;height:11px;margin-right:6px;border-radius:50%;border:1px solid rgba(20,4,5,.2);vertical-align:-1px}
.xp-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:14px}
.xp-acts label{display:flex;align-items:center;gap:8px;font:400 14px/1 var(--body);color:var(--mute)}
.xp-acts select{width:auto;min-height:38px;padding:0 10px;border-radius:8px;font-size:16px} /* 16px: iPhone Safari zooms into smaller fields (site test Dec 30, PHONE-10) */
.xp-acts button{border:0;background:none;padding:6px 0;font:500 14px/1 var(--body);color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.xp-made{margin:12px 0 0;font-size:14px;color:var(--ink2)}
.xp-sum{position:sticky;top:calc(var(--hdrH,66px) + 14px);display:grid;gap:12px;padding:24px;border-radius:18px;background:var(--tile)}
.xp-sum h2{font:400 26px/1.1 var(--body);letter-spacing:-.02em}
.xp-row{display:flex;justify-content:space-between;gap:12px;font-size:15px}
.xp-row span:last-child{text-align:right}
.xp-row.t{padding-top:12px;border-top:1px solid var(--line);font:500 17px/1.3 var(--body)}
.xp-sum .pill{width:100%}
.xp-sum .note{font-size:13px;color:var(--mute)}
.xp-empty{padding:10px 0 0}
@media (max-width:860px){.xp-bag{grid-template-columns:1fr}.xp-sum{position:static}.xp-bl{grid-template-columns:96px minmax(0,1fr);gap:14px}.xp-bl .ph img{width:96px}}
body.pg-x.pg-bag .hdr .cats,body.pg-x.pg-bag #open-search,body.pg-x.pg-bag #menu-btn{display:none!important}
body.pg-x.pg-bag footer .fcols,body.pg-x.pg-bag footer .xp-fl,body.pg-x.pg-bag footer .xp-soc{display:none}
/* search results */
.xp-sform{display:flex;gap:10px;margin-top:22px;max-width:560px}
.xp-sform .sbox{min-height:48px}
.xp-vbar{display:flex;justify-content:flex-end;margin-top:14px;margin-bottom:10px}
.xp-trend{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.xp-trend a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink)!important;text-decoration:none;font:400 15px/1 var(--body)}
.xp-trend a:hover{border-color:var(--ink)}
@media (max-width:760px){.xp-vbar{position:fixed;left:0;right:0;bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:35;justify-content:center;margin:0;pointer-events:none}.xp-vbar .vtog{pointer-events:auto}
  #xp-grid{padding-bottom:90px}.xp-sform .pill{padding:0 18px}}
/* story pages */
.xp-hero{position:relative;min-height:min(74svh,700px);overflow:hidden;color:#fff;background:var(--bg2)}
.xp-hero .xp-fan{position:absolute;top:5%;bottom:0;right:4%;width:56%}
.xp-hero .xp-fan img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 40px 50px rgba(0,0,0,.4))}
.xp-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(rgba(20,4,5,0),rgba(20,4,5,.62));pointer-events:none;z-index:1}
.xp-hero .cap{bottom:clamp(30px,6vh,64px);z-index:3}
.xp-hero .cap h1{font:500 clamp(46px,8vw,100px)/.98 var(--body);letter-spacing:-.045em;text-shadow:0 2px 28px rgba(20,4,5,.45)}
.xp-hero .kick{display:block;margin-bottom:14px;color:var(--gold2)}
.xf2-0{transform:translateX(-18%) scale(.82) rotate(-4deg)}.xf2-1{transform:translateX(18%) scale(.82) rotate(4deg)}
.xf3-0{transform:translateX(-27%) scale(.7) rotate(-6deg)}.xf3-1{transform:scale(.84);z-index:2}.xf3-2{transform:translateX(27%) scale(.7) rotate(6deg)}
@media (max-width:760px){.xp-hero{min-height:620px}.xp-hero .xp-fan{top:12px;bottom:34%;left:0;right:0;width:auto}.xp-hero .cap{bottom:28px}
  .xf3-0{transform:translateX(-24%) scale(.66) rotate(-6deg)}.xf3-2{transform:translateX(24%) scale(.66) rotate(6deg)}}
.xp-ch{display:grid;grid-template-columns:1fr 1fr;align-items:stretch;margin-top:clamp(28px,4vw,56px)}
.xp-ch.rev .xp-art{order:2}
.xp-art{position:relative;min-height:clamp(400px,46vw,660px);overflow:hidden;background:var(--bg2,var(--tile))}
.xp-art img{position:absolute;inset:8%;width:84%;height:84%;object-fit:contain;filter:drop-shadow(0 30px 34px rgba(20,4,5,.35))}
.xp-ct{display:grid;align-content:center;justify-items:start;gap:12px;padding:clamp(24px,5vw,80px)}
.xp-ct h2{font:400 clamp(34px,5vw,62px)/1.04 var(--body);letter-spacing:-.04em}
.xp-ct p{margin:0 0 12px;font-size:18px;color:var(--ink2);max-width:34ch}
@media (max-width:760px){.xp-ch{grid-template-columns:1fr}.xp-ch.rev .xp-art{order:0}.xp-art{min-height:0;aspect-ratio:4/5}.xp-ct{padding:22px var(--side) 4px}}
.xp-two{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(24px,5vw,80px);align-items:start;margin-top:22px}
.xp-two p{margin:0 0 14px;font-size:18px;color:var(--ink2)}
#xpage blockquote{color:var(--red)}
.xp-list{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:10px;font-size:17px}
.xp-list li::before{content:"";display:inline-block;width:18px;height:1px;margin-right:12px;background:var(--gold);vertical-align:middle}
@media (max-width:860px){.xp-two{grid-template-columns:1fr}}
.xp-sealed{margin:clamp(28px,4vw,56px) var(--side) 0;padding:clamp(26px,4vw,48px);border-radius:22px;color:var(--cream);background:radial-gradient(70% 60% at 50% 30%,rgba(227,203,143,.18),transparent),linear-gradient(170deg,#3a0b0f,#140405);display:grid;gap:10px;justify-items:start}
.xp-sealed h2{font:400 clamp(30px,4vw,48px)/1.08 var(--body);letter-spacing:-.03em}
.xp-sealed p{margin:0;color:rgba(243,230,216,.78);max-width:46ch}
.xp-sealed .kick{color:var(--gold2)}
.xp-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
/* legal drafts */
.xp-doc{max-width:760px}
.xp-doc h2{margin:30px 0 8px;font:500 20px/1.3 var(--body)}
.xp-doc p,.xp-doc li{color:var(--ink2)}
.xp-doc ul{padding-left:20px;display:grid;gap:6px}
.xp-draft{display:inline-block;margin:16px 0 0;padding:7px 12px;border-radius:6px;border:1px dashed var(--red);color:var(--red);font:500 13px/1.2 var(--body);letter-spacing:.06em;text-transform:uppercase}
/* footer: 5 fold-outs, plain links, socials, copyright row */
footer .fcol .lnk a{max-width:100%;overflow-wrap:anywhere;color:rgba(255,255,255,.78);font:400 15px/1.4 var(--body);text-decoration:none}
footer .fcol .lnk a:hover{color:#fff;text-decoration:underline}
footer .fcol .lnk p,footer .fcol .lnk blockquote{margin-top:6px}
@media (min-width:861px){footer .fcols.xp5{grid-template-columns:repeat(5,minmax(0,1fr))}}
footer .xp-fl{display:flex;flex-wrap:wrap;align-items:flex-start;gap:14px 28px;margin-top:34px;text-align:left}
footer .xp-fl a,footer .xp-fl button{border:0;background:none;padding:0;color:#fff;font:500 16px/1.3 var(--body);text-decoration:none;cursor:pointer}
footer .xp-fl a:hover,footer .xp-fl button:hover{text-decoration:underline;text-underline-offset:4px}
footer .xp-soc{display:flex;gap:10px;margin-top:24px}
footer .xp-soc a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);color:#fff;font:500 14px/1 var(--body);text-decoration:none}
footer .xp-soc a:hover{background:rgba(255,255,255,.1)}
footer .xp-copy{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:18px;font-size:13px;color:rgba(255,255,255,.6)}
footer .xp-copy a{color:inherit}
@media (max-width:860px){footer .xp-fl{flex-direction:column;gap:16px;margin-top:28px}}
/* bag drawer: the View bag link */
.xp-vb{background:#fff!important;color:var(--ink)!important}
/* product cards on these pages: a long swatch row stays inside its card, so a phone row shows two whole cards */
#xpage .pc,#xpage .pc .info{min-width:0}#xpage .pc .sw{flex-wrap:wrap;row-gap:6px}
@media (max-width:760px){#xpage .pc .info{padding-left:12px;padding-right:12px}#xpage .pc .sw{gap:4px}#xpage .pc .sw i{width:16px;height:16px}}
`;
doc.head.append(css);
const QUICK = [
  {ic: "box", t: "Track my order", href: "#/help/shipping/tracking"},
  {ic: "swap", t: "Start a size swap", href: "#/help/returns/swap"},
  {ic: "chat", t: "Contact us", href: "#/help/contact"}
];
const HELP = [
  {id: "ordering", t: "Ordering", d: "How made to order works, the order window and fixing an order.",
    intro: "Every Shakara Social Club piece is made to order, in your size and your shade. Orders open in windows, and production starts the day a window closes.",
    rel: ["shipping", "payment"], qs: [
      ["how", "How does ordering work?", `<p>Pick a piece, a colour and a size, then add it to your bag. At checkout you pay once for the whole bag on a secure Square checkout page. When the order window closes, each piece is made for you and shipped.</p>`],
      ["window", "What is an order window?", `<p>Each drop takes orders for a set time. Every order placed while the window is open goes into production together, on the day it closes. The Spring Drop launches March 6. The list hears about every window first.</p><p><a href="#rsvp">Get on the list</a></p>`],
      ["made", "What does made to order mean?", `<p>Nothing waits in a warehouse. Your piece is made after you order, in the size and shade you picked. That is why it ships in 3 to 5 weeks, and why we do not take returns for a change of mind.</p>`],
      ["when", "When can I order?", `<p>Checkout opens with the official launch on March 6. Until then you can fill your bag and save pieces. Nothing is charged before checkout opens.</p>`],
      ["fix", "I made a mistake on my order.", `<p>Wrong size or wrong address? Email us at ${MAIL} with your order number before it ships, and we will fix it.</p>`],
      ["account", "Do I need an account?", `<p>No. There are no accounts. Your bag is kept in this browser on this device, so it is still there when you come back.</p><p><a href="#/bag">See your bag</a></p>`]]},
  {id: "shipping", t: "Shipping and delivery", d: "Ship times, US and worldwide shipping, and tracking.",
    intro: "Every piece is made to order. Production starts when the order window closes, and your order is made and shipped within 3 to 5 weeks of that day.",
    rel: ["ordering", "returns"], qs: [
      ["time", "How long until my order ships?", `<p>Please allow 3 to 5 weeks from the day the order window closes for your order to be made and shipped.</p><p>If it will take longer than we said, we email you right away, and you can choose to wait or cancel for a full refund.</p>`],
      ["us", "How much is US shipping?", `<p>US shipping is a flat $7.</p>`],
      ["worldwide", "Do you ship outside the US?", `<p>Yes, we ship worldwide. Shipping is calculated at checkout. Your country may charge duties or taxes when the package arrives; those are set by your country and paid by you.</p>`],
      ["tracking", "How do I track my order?", `<p>You get a tracking email when your order ships. The link in that email shows where it is.</p><p>Cannot find the email? Check your spam folder, then email us at ${MAIL} with your order number.</p>`],
      ["address", "Can I change my shipping address?", `<p>Email us with your order number before it ships, and we will fix it.</p>`]]},
  {id: "returns", t: "Size swaps and returns", d: "One free size swap per order, and how we make it right.",
    intro: "Every piece is made for you, so we do not take returns for a change of mind. If the fit is wrong, you get a free size swap. If something is wrong with the piece, we make it right.",
    rel: ["sizing", "contact"], qs: [
      ["swap", "How does the free size swap work?", `<p>You get one free size swap per order: the same piece in the same colour, in a new size.</p><ul><li>Tell us within 14 days of delivery.</li><li>Send it back unworn and unwashed, with the tags on. You pay the return shipping.</li><li>We ship the new size free as soon as yours arrives.</li></ul>`],
      ["start", "How do I start a size swap?", `<p>Email ${MAIL} with your order number, the piece and the size you want. We answer within 2 business days with the next steps.</p>`],
      ["damaged", "My piece arrived damaged, misprinted or wrong.", `<p>Send us a photo within 14 days of delivery, with your order number. We make it right at no cost to you.</p>`],
      ["change-of-mind", "Can I return a piece if I change my mind?", `<p>No. Each piece is made in your size and shade after you order, so we cannot take it back for a change of mind. Please check the <a href="#/help/sizing">size guide</a> before you order.</p>`],
      ["one-size", "Do caps, the beanie and the tote get a size swap?", `<p>They are one size, so there is no size to swap. If one arrives damaged or wrong, the make-it-right rule covers it.</p>`],
      ["refund", "How much is a refund or credit?", `<p>Any refund or credit is always the amount you paid.</p>`]]},
  {id: "sizing", t: "Sizing and fit", d: "Size ranges, fit notes and what to do between sizes.",
    intro: "Every piece is made in the size you pick. Here is how our sizes run, and what to do when you are between two.",
    rel: ["returns", "ordering"], qs: [
      ["range", "What sizes do you make?", `<ul><li>Women's pieces: XS to XL.</li><li>Unisex pieces: S to 3XL, with a relaxed fit.</li><li>Caps, the beanie and the tote: one size.</li></ul><p>Every size is the same price.</p>`],
      ["between", "I am between two sizes. Which one?", `<p>Take the bigger one for a looser fit.</p>`],
      ["fit", "How do the pieces fit?", `<ul><li>City tees and the Club Basics: a relaxed unisex fit.</li><li>The Club Boxy Tee: boxy, with a dropped shoulder.</li><li>The Pink Script Set: fitted. The zip hoodie is contoured to the waist; the flared pant has a high waist and sits close through the hip and thigh.</li><li>The Studio Set: fitted, with 4-way stretch.</li><li>The rib knit tank, top and culottes: fitted, in a soft stretch rib.</li></ul>`],
      ["guide", "Where is the size guide?", `<p>Every product page has a Size guide link next to the sizes, with the size range for that piece.</p>`],
      ["no-fit", "What if it does not fit?", `<p>You get one free size swap per order. <a href="#/help/returns/swap">See how the size swap works</a>.</p>`]],
    extra: `<div class="xp-btns"><a class="pill" href="#/women">Shop women's</a><a class="pill" href="#/men">Shop men's</a><a class="pill l" href="#/shop">Shop all</a></div>`},
  {id: "payment", t: "Payment and pricing", d: "Secure Square checkout, prices and sales tax.",
    intro: "You pay once for your whole bag on a secure Square checkout page. Nothing is charged until checkout opens March 6.",
    rel: ["ordering", "shipping"], qs: [
      ["how", "How do I pay?", `<p>Checkout opens a secure Square checkout page for your whole bag. Pay with any option Square shows you there. Square emails your receipt.</p>`],
      ["when", "When am I charged?", `<p>Only when you check out. You can fill your bag now; nothing is charged before checkout opens on March 6.</p>`],
      ["tax", "Do you charge sales tax?", `<p>Texas sales tax is added at checkout where the law requires it.</p>`],
      ["sizes", "Does the price change by size?", `<p>No. Every size is the same price. Long sleeve city tees are $${LS_ADD} more than short sleeve.</p>`],
      ["shipping", "What does shipping cost?", `<p>US shipping is a flat $7. Worldwide shipping is calculated at checkout. <a href="#/help/shipping">More about shipping</a>.</p>`],
      ["currency", "What currency are prices in?", `<p>US dollars.</p>`]]},
  {id: "contact", t: "Contact us", d: "Email or Instagram. We answer within 2 business days.",
    intro: "Questions about a drop, sizing, shipping or your order: write to us. Send your order number if you have one. We answer within 2 business days.",
    rel: ["returns", "the-club"], qs: [
      ["email", "Email us", `<p>${MAIL}</p>`],
      ["instagram", "Message us on Instagram", `<p>DM ${IGA}.</p>`],
      ["time", "How fast do you answer?", `<p>Within 2 business days.</p>`],
      ["send", "What should I send?", `<p>Your order number, the piece, and a photo if something is wrong with it.</p>`],
      ["list", "How do I get on the list?", `<p>Use the form at the bottom of the home page, or email us with LIST in the subject.</p><p><a href="#rsvp">Get on the list</a></p>`]]},
  {id: "the-club", t: "The club and the list", d: "What Shakara Social Club is, the nights and the list.",
    intro: "Shakara Social Club is the clothing and social club side of Shakara Entertainment LLC, curated by DJ SHAKA.",
    rel: ["ordering", "contact"], qs: [
      ["what", "What is Shakara Social Club?", `<p>A contemporary social club with a personalized calendar, meaningful hospitality and opportunities to connect. Intentional nights where music, art, hospitality and ambitious people come together, and clothes made to be seen in. Curated by DJ SHAKA.</p><p><a href="#/story/new-to-shakara">New to Shakara? Start here</a></p>`],
      ["word", "What does shakara mean?", `<p><b>shakara</b>, adj. stylish, impressive, worth showing off. To show off, to pose, to arrive like you meant it.</p>`],
      ["list", "What do I get on the list?", `<ul><li>You hear about every drop before the launch.</li><li>Invites the public never sees.</li><li>The calendar of nights, sent to you first.</li></ul><p><a href="#rsvp">Get on the list</a></p>`],
      ["nights", "What are the nights?", `<p>Afrobeats, amapiano, Afrohouse and culture. Rooftops, lounges and long tables. New dates go up as they are booked, and the list hears first.</p><p><a href="#nights">See the calendar</a> or <a href="#/story/nights">shop by occasion</a>.</p>`],
      ["sealed", "What are the sealed series?", `<p>Shakara Airlines, Shakara Yacht Club and The Drink Series are being made now. They stay sealed until the list opens them.</p>`],
      ["launch", "When is the launch?", `<p>The official launch is Saturday, March 6. Checkout opens that day.</p>`]]}
];
const HB = Object.fromEntries(HELP.map(t => [t.id, t]));
const card = c => `<a class="xp-card" href="${c.href}"><span class="ic">${I[c.ic]}</span><b>${c.t}</b>${I.arr}</a>`;
const topicCard = t => `<a class="xp-topic" href="#/help/${t.id}"><b>${t.t}</b><span>${t.d}</span>${I.arr}</a>`;
const contactBand = () => `<div class="xp-band"><p class="kick">Still need help?</p><h2>Write to us.</h2><p>Email ${MAIL} or DM ${IGA} on Instagram, with your order number if you have one. We answer within 2 business days.</p><a class="pill w" href="mailto:${EMAIL}">Email us</a></div>`;
function drawHelpHome(el) {
  setTitle("Help Centre");
  el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], [0, "Help Centre"]])}
    <h1 class="big">Help Centre</h1>
    <p class="xp-lead">Answers about ordering, shipping, size swaps and the club. Every piece is made to order, so most answers start there.</p>
    <section class="xp-s" aria-labelledby="xp-qh"><h2 class="xp-h2" id="xp-qh">Quick help</h2><div class="xp-qa3">${QUICK.map(card).join("")}</div></section>
    <section class="xp-s" aria-labelledby="xp-th"><h2 class="xp-h2" id="xp-th">How can we <em>help?</em></h2><div class="xp-topics">${HELP.map(topicCard).join("")}</div></section>
    ${contactBand()}</div>`;
}
function drawHelpTopic(el, t, qid) {
  setTitle(t.t);
  el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], ["#/help", "Help Centre"], [0, t.t]])}
    <h1 class="big">${t.t}</h1><p class="xp-lead">${t.intro}</p>
    <section class="xp-s" aria-labelledby="xp-qh"><h2 class="xp-h2" id="xp-qh">Quick help</h2><div class="xp-qa3">${QUICK.map(card).join("")}</div></section>
    <section class="xp-s" aria-labelledby="xp-qq"><h2 class="xp-h2" id="xp-qq">Questions</h2>
      <div class="xp-qa">${t.qs.map(([id, q, a]) => `<details id="xq-${id}" data-q="${id}"${id === qid ? " open" : ""}><summary>${q}</summary><div class="a">${a}</div></details>`).join("")}</div>${t.extra || ""}</section>
    <section class="xp-s" aria-labelledby="xp-rel"><h2 class="xp-h2" id="xp-rel">Related topics</h2><div class="xp-topics two">${t.rel.map(id => topicCard(HB[id])).join("")}</div></section>
    ${contactBand()}</div>`;
  if (qid && q1("#xq-" + qid, el)) requestAnimationFrame(() => requestAnimationFrame(() => { const d = q1("#xq-" + qid, el); if (d) d.scrollIntoView({block: "start", behavior: "instant"}); }));
}
XP.push({test: h => /^\/help(\/|$)/.test(h), draw: (h, el) => {
  const [, , id, qid] = h.split("?")[0].split("/"); document.body.classList.remove("pg-bag");
  if (id && HB[id]) drawHelpTopic(el, HB[id], qid); else drawHelpHome(el);
}});
doc.addEventListener("toggle", e => {
  const d = e.target; if (!d || d.tagName !== "DETAILS" || !d.closest("#xpage .xp-qa")) return;
  const m = location.hash.match(/^#\/help\/([\w-]+)/); if (!m) return; const base = "#/help/" + m[1], full = base + "/" + d.dataset.q;
  try { if (d.open && location.hash !== full) history.replaceState(null, "", full); else if (!d.open && location.hash === full) history.replaceState(null, "", base); } catch (err) {}
}, true);
function drawSitemap(el) {
  setTitle("Sitemap");
  const link = (h, t) => `<li><a href="${h}">${t}</a></li>`;
  const col = (h, t, list, cls) => `<div><a class="xp-smh" href="${h}">${t} ${I.arr}</a>${list.length ? `<ul${cls ? ` class="${cls}"` : ""}>${list.join("")}</ul>` : ""}</div>`;
  const side = g => { const gN = g === "women" ? "Women's" : "Men's";
    const cats = SUB.filter(([v]) => v && items({g, cat: v}).length).map(([v, t]) => link(`#/shop?g=${g}&cat=${v}`, t));
    const lines = Object.entries(LINES).filter(([k]) => k !== "week" && k !== "acc" && items({g, line: k}).length).map(([k, v]) => link(`#/shop?g=${g}&line=${k}`, v[0]));
    const cols = SHADE_GROUPS.flatMap(x => x[1]).filter(c => items({g, col: c}).length).map(c => link(`#/shop?g=${g}&col=${c}`, COL[c].n));
    const nights = OPEN_NIGHTS.map(n => link(`#/shop?g=${g}&night=${n.id}`, n.n));
    return `<section class="xp-smg"><h2 class="xp-h2">${gN}</h2><div class="xp-smc">
      ${col(`#/${g}`, `${gN} home`, [link(`#/shop?g=${g}&line=week`, "What's new"), link(`#/shop?g=${g}&max=50`, "Under $50"), link(`#/shop?g=${g}`, `All ${gN.toLowerCase()} clothes`)])}
      ${col(`#/shop?g=${g}`, "Clothes", cats)}
      ${col(`#/shop?g=${g}`, "Collections", lines)}
      ${col("#/story/nights", "Shop by occasion", nights)}
      ${col(`#/colours/${g}`, "Shop by colour", cols, "c2")}</div></section>`; };
  const acc = ALL.filter(p => ["caps", "bags"].includes(p.cat));
  el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], [0, "Sitemap"]])}<h1 class="big">Sitemap</h1>
    <p class="xp-lead">Every page on the site, in one place.</p>
    ${side("women")}${side("men")}
    <section class="xp-smg"><h2 class="xp-h2">Accessories</h2><div class="xp-smc">
      ${col("#/shop?line=acc", "All accessories", [link("#/shop?cat=caps", "Caps"), link("#/shop?cat=bags", "Bags")])}
      ${col("#/shop?line=acc", "Pieces", acc.map(p => link(`#/p/${p.id}`, p.name)))}</div></section>
    <section class="xp-smg"><h2 class="xp-h2">The Spring Drop</h2><div class="xp-smc">
      ${col("#/story/spring-drop", "The Spring Drop", [link("#/shop?line=week", "What's new this week"), link("#/shop", "Shop all"), link("#/shop?max=50", "Under $50")])}
      ${col("#/shop", "Collections", Object.entries(LINES).filter(([k]) => k !== "week").map(([k, v]) => link(`#/shop?line=${k}`, v[0])))}
      ${col("#/story/nights", "Stories", [link("#/story/new-to-shakara", "New to Shakara"), link("#/story/nights", "Shop by occasion"), link("#/story/studio", "The Studio Set"), link("#/story/spring-drop", "The Spring Drop")])}
      ${col("#/colours/women", "Colours", [link("#/colours/women", "Women's colours"), link("#/colours/men", "Men's colours")])}</div></section>
    <section class="xp-smg"><h2 class="xp-h2">Help and the club</h2><div class="xp-smc">
      ${col("#/help", "Help Centre", HELP.map(t => link(`#/help/${t.id}`, t.t)))}
      ${col("#/help/the-club", "The club", [link("#nights", "The calendar"), link("#rsvp", "Get on the list"), link("#highlights", "Sealed series")])}
      ${col("#/legal/privacy", "Legal", [link("#/legal/privacy", "Privacy"), link("#/legal/terms", "Terms"), link("#/legal/accessibility", "Accessibility")])}
      ${col("#/bag", "Your bag", [link("#/bag", "Bag"), link("#/search", "Search")])}</div></section></div>`;
}
XP.push({test: h => /^\/sitemap\/?$/.test(h), draw: (h, el) => { document.body.classList.remove("pg-bag"); drawSitemap(el); }});
const lineHref = x => `#/p/${x.id}?color=${x.col}${x.style ? "&sleeve=" + x.style : ""}`;
function drawBag(el) {
  setTitle("Your bag"); document.body.classList.add("pg-bag");
  const n = bag.reduce((s, x) => s + x.qty, 0), sub = bag.reduce((s, x) => s + priceOf(BY[x.id], x.style) * x.qty, 0);
  const go = q1("#bag-go"), msg = q1("#bag-msg");
  const savedList = [...saved].map(id => BY[id]).filter(Boolean);
  const savedRow = savedList.length ? `<section class="xp-s"><h2 class="xp-h2">Saved for <em>later.</em></h2><div class="prow">${savedList.map(p => pcard(p)).join("")}</div></section>` : "";
  if (!bag.length) {
    el.innerHTML = `<div class="wrap"><h1 class="big">Your bag</h1>
      <div class="xp-empty"><p class="xp-lead">Your bag is empty. Every piece is made to order, in your size and shade.</p>
      <div class="xp-btns"><a class="pill" href="#/shop?line=week">Shop what's new</a></div></div>${savedRow}</div>`;
    return;
  }
  const lines = bag.map((x, k) => { const p = BY[x.id], pic = picOf(p, x.style, x.col) || firstPic(p).pic, each = priceOf(p, x.style);
    return `<div class="xp-bl"><a class="ph" href="${lineHref(x)}" aria-label="${esc(p.name)}"><img src="${pic[0]}" alt=""></a><div>
      <div class="xp-r1"><a href="${lineHref(x)}">${p.name}</a><b>${money(each * x.qty)}</b></div>
      <p class="xp-meta">${p.styles.length ? TEE_STYLES[x.style].n + " · " : ""}<i class="xp-dot" style="background:${COL[x.col].c}"></i>${COL[x.col].n} · Size ${x.size}${x.qty > 1 ? ` · ${money(each)} each` : ""}</p>
      <div class="xp-acts"><label>Qty <select data-xq="${k}" aria-label="Quantity, ${esc(p.name)}">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<option${v === x.qty ? " selected" : ""}>${v}</option>`).join("")}</select></label>
        <button type="button" data-xsave="${k}">Save for later</button><button type="button" data-xrm="${k}">Remove</button></div>
      <p class="xp-made">Made to order. Ships in 3 to 5 weeks.</p></div></div>`; }).join("");
  el.innerHTML = `<div class="wrap"><h1 class="big">Your bag<sup>${count(n, "item", "items")}</sup></h1>
    <div class="xp-bag"><div>${lines}</div>
      <aside class="xp-sum" aria-labelledby="xp-sumh"><h2 id="xp-sumh">Order summary</h2>
        <div class="xp-row"><span>Subtotal</span><span>${money(sub)}</span></div>
        <div class="xp-row"><span>Shipping</span><span>$7 flat in the US<br><small>Worldwide: calculated at checkout</small></span></div>
        <div class="xp-row"><span>Sales tax</span><span>Calculated at checkout</span></div>
        <div class="xp-row t"><span>Estimated total (US)</span><span>${money(sub + 7)}</span></div>
        <button class="pill" type="button" id="xp-checkout"${go && go.disabled ? " disabled" : ""}>${go ? esc(go.textContent) : "Checkout"}</button>
        <p class="note">${msg ? esc(msg.textContent) : ""}</p>
        <p class="note">Every piece is made to order and ships in 3 to 5 weeks. One free size swap per order: <a href="#/help/returns">size swaps and returns</a>. Paying: <a href="#/help/payment">how checkout works</a>.</p>
        <a class="ul" href="#/shop">Continue shopping</a></aside></div>${savedRow}</div>`;
}
XP.push({test: h => /^\/bag\/?$/.test(h), draw: (h, el) => drawBag(el)});
const onBag = () => curPage === "x" && /^\/bag\/?$/.test(hashNow());
const bagList = q1("#bag-list");
if (bagList && "MutationObserver" in window) new MutationObserver(() => { if (onBag()) drawBag(q1("#xpage")); }).observe(bagList, {childList: true});
const searchHash = v => "#/search?q=" + encodeURIComponent(String(v).replace(/[#&?]/g, " ").trim());
const findPieces = raw => { const words = raw.toLowerCase().split(/\s+/).filter(Boolean);
  return ALL.filter(p => { const hay = [p.name, p.eye, p.line, p.cat, ...p.shades.map(c => COL[c].n), ...p.night.map(id => (NIGHTS.find(n => n.id === id) || {}).n || "")].join(" ").toLowerCase(); return words.every(w => hay.includes(w.replace(/s$/, ""))); }); };
const trendWords = () => { const w = qa("#srch-trend button").map(b => b.textContent.trim()).filter(Boolean); return w.length ? w : ["Hoodie", "Tee", "Pink script", "Cap"]; };
let bigView = false;
function drawSearch(h, el) {
  const sp = new URLSearchParams(h.split("?")[1] || ""), raw = (sp.get("q") || sp.get("Ntt") || "").trim().slice(0, 80);
  const hits = raw ? findPieces(raw) : [];
  const low = raw.toLowerCase(), qw = low.split(/\s+/), keys = Object.keys(COL);
  const ck = keys.filter(k => low.includes(COL[k].n.toLowerCase())).sort((a, b) => COL[b].n.length - COL[a].n.length)[0]
    || keys.find(k => !/url\(/.test(COL[k].c) && COL[k].n.toLowerCase().split(/\s+/).some(w => qw.includes(w))) || "";
  const form = `<form class="xp-sform" role="search" action="#"><div class="sbox">${I.find}<input type="search" name="q" value="${esc(raw)}" placeholder="Search" aria-label="Search the shop" autocomplete="off"></div><button class="pill" type="submit">Search</button></form>`;
  const trend = `<p class="fh">Trending</p><div class="xp-trend">${trendWords().map(w => `<a href="${searchHash(w)}">${esc(w)}</a>`).join("")}</div>`;
  const trendRow = (typeof TREND !== "undefined" && TREND.length ? TREND : ALL.slice(0, 8));
  const more = `<section class="xp-s"><div class="head"><h2 class="sh">Trending <em>now.</em></h2></div><div class="prow">${trendRow.map(p => pcard(p)).join("")}</div><a class="pill" href="#/shop" style="margin-top:30px">Shop all</a></section>`;
  setTitle(raw ? `Search: ${raw}` : "Search");
  if (!raw) { el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], [0, "Search"]])}<h1 class="big">Search</h1>${form}${trend}${more}</div>`; return; }
  if (!hits.length) {
    el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], [0, "Search"]])}<h1 class="big">No results for "${esc(raw)}"</h1>
      <p class="xp-lead">Check the spelling, or try a shorter word like tee, hoodie or a colour.</p>${form}${trend}${more}</div>`; return; }
  el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], [0, "Search"]])}<h1 class="big">${esc(raw)}<sup>${count(hits.length, "result", "results")}</sup></h1>
      <div class="xp-vbar"><div class="vtog" role="group" aria-label="View"><span>View</span>
        <button type="button" data-xview="grid" aria-pressed="${!bigView}" aria-label="Small pictures"><svg viewBox="0 0 16 16"><rect x="1" y="1" width="4" height="6"/><rect x="6" y="1" width="4" height="6"/><rect x="11" y="1" width="4" height="6"/><rect x="1" y="9" width="4" height="6"/><rect x="6" y="9" width="4" height="6"/><rect x="11" y="9" width="4" height="6"/></svg></button>
        <button type="button" data-xview="big" aria-pressed="${bigView}" aria-label="Big pictures"><svg viewBox="0 0 16 16"><rect x="1" y="1" width="6.5" height="14"/><rect x="8.5" y="1" width="6.5" height="14"/></svg></button></div></div></div>
    <div class="pgrid${bigView ? " big" : ""}" id="xp-grid">${hits.map(p => pcard(p, ck && p.shades.includes(ck) ? ck : "")).join("")}</div>`;
}
XP.push({test: h => /^\/search(\/?$|\?)/.test(h), draw: (h, el) => { document.body.classList.remove("pg-bag"); drawSearch(h, el); }});
(() => { const more = q1("#bag-more"); if (!more) return; const a = doc.createElement("a"); a.className = "pill xp-vb"; a.href = "#/bag"; a.textContent = "View bag"; more.before(a); })();
function drawNewTo(el) {
  setTitle("New to Shakara");
  const w = pick(["girly", "zip", "pant"]), m = pick(["houston", "ikoyi", "berlin"]);
  el.innerHTML = hero("radial-gradient(80% 70% at 75% 30%,rgba(245,166,200,.28),transparent 65%),linear-gradient(160deg,#5A1418,#2A0A0C 75%)",
      pick(["houston", "rose", "girly"]).map((p, k) => k === 0 ? p.b : p.f), "New to <em>Shakara?</em>", "Clothes made to be seen in. Nights made to be remembered. Here is how it all works.",
      `<a class="pill w" href="#/shop">Start shopping</a>`) + `
    <div class="wrap">
      <section class="xp-s"><h2 class="sh">What the <em>club is.</em></h2>
        <div class="xp-two"><div><p>Shakara Social Club is the clothing and social club side of Shakara Entertainment LLC, curated by DJ SHAKA.</p>
          <p>Intentional nights where music, art, hospitality and ambitious people come together, and clothes made to be seen in at every one of them.</p><a class="ul" href="#/help/the-club">More about the club</a></div>
          <blockquote>Shakara: to show off, to pose, to arrive like you meant it.</blockquote></div></section>
      <section class="xp-s"><h2 class="sh">How made to order <em>works.</em></h2>
        <div class="ticket">
          <div><small>Step 1</small><h3>Pick it.</h3><p>Choose the piece, the shade and your size. ${SHADES} colours across the drop.</p></div>
          <div><small>Step 2</small><h3>We make it.</h3><p>When the order window closes, your piece is made for you. Nothing sits in a warehouse.</p></div>
          <div><small>Step 3</small><h3>It ships.</h3><p>Within 3 to 5 weeks. US shipping is a flat $7; worldwide is calculated at checkout.</p></div></div>
        <div class="xp-btns"><a class="ul" href="#/help/ordering">Ordering questions</a></div></section>
      <section class="xp-s"><h2 class="sh">Find your <em>size.</em></h2>
        <ul class="xp-list"><li>Women's pieces: XS to XL.</li><li>Unisex pieces: S to 3XL, relaxed fit.</li><li>Caps, the beanie and the tote: one size.</li><li>Between two sizes? Take the bigger one for a looser fit.</li></ul>
        <div class="xp-btns"><a class="pill" href="#/help/sizing">Sizing and fit</a><a class="pill l" href="#/help/returns/swap">One free size swap</a></div></section>
      <section class="xp-s"><h2 class="sh">The list has its <em>perks.</em></h2>
        <ul class="xp-list"><li>You hear about every drop before the launch.</li><li>Invites the public never sees.</li><li>The calendar of nights, sent to you first.</li></ul>
        <div class="xp-btns"><a class="pill" href="#rsvp">Get on the list</a></div></section>
      <section class="xp-s"><h2 class="sh">Where to <em>start.</em></h2>
        <div class="tiles" style="--n:3">${tileA("#/women", "Women's", ROOM.blush, w.map(p => p.f))}${tileA("#/men", "Men's", ROOM.pearl, m.map(p => p.b))}${tileA("#/shop", "Shop all", ROOM.cream, pick(["rose", "cap", "boxytee"]).map(p => p.f))}</div>
        <div class="xp-btns"><a class="pill" href="#/women">Shop women's</a><a class="pill" href="#/men">Shop men's</a><a class="pill l" href="#/shop">Shop all</a></div></section>
    </div>`;
}
const NIGHT_WORDS = {
  brunch: ["Brunch.", "Dressed up or dressed down. Pink Cheetah, soft colours and a good tee."],
  sundown: ["Sundown.", "The day party at golden hour. Linen, light layers and open air."],
  run: ["Run Club.", "Miles first, coffee after. Biker shorts, the sports bra and a tank that breathes."],
  club: ["Club Night.", "Afrobeats, amapiano and Afrohouse till late. Leopard, the crop and something fitted. Made to be seen in."],
  pilates: ["Pilates Morning.", "The class, then coffee. The Studio Set in your shade."]
};
function drawNights(el) {
  setTitle("Shop by occasion");
  const used = new Set(), ok = (n, p) => p.g !== "men" && !wOut("women", n.id, p);
  const fill = (out, list) => { for (const x of list) { if (out.length >= 3) break; if (!used.has(x.src) && !out.some(y => y.p === x.p)) { used.add(x.src); out.push(x); } } return out; };
  const leadOf = n => (n.lead || []).map(s => { const [id, c] = s.split("|"), p = BY[id]; if (!p || !p.night.includes(n.id) || !ok(n, p)) return null;
    const src = c ? (p.pics["|" + c] || [])[0] : p.f; return src ? {p, src} : null; }).filter(Boolean);
  const picks = new Map(OPEN_NIGHTS.map(n => [n.id, fill([], leadOf(n))]));
  const piecesFor = n => fill(picks.get(n.id), spin(ALL.filter(p => p.num && p.night.includes(n.id) && ok(n, p)), WEEK % 7)
    .sort((a, b) => (b.g === "women") - (a.g === "women")).map(p => { const pr = nightPrint(p, n.id); return {p, src: pr ? picIn(p, pr) : p.f}; }));
  const firsts = [];
  const chapters = OPEN_NIGHTS.map((n, k) => { const ps = piecesFor(n), [h, line] = NIGHT_WORDS[n.id] || [n.n + ".", ""], total = items({g: "women", night: n.id}).length; if (ps[0]) firsts.push(ps[0].src);
    return `<section class="xp-ch${k % 2 ? " rev" : ""}" aria-label="${n.n}"><div class="xp-art" style="--bg2:${n.bg}">${ps.map((x, i, a) => `<img class="xf${a.length}-${i}" src="${x.src}" alt="${esc(x.p.name)}" loading="lazy">`).join("")}</div>
      <div class="xp-ct"><p class="kick">${n.n} · ${count(total, "piece", "pieces")}</p><h2>${h}</h2><p>${line}</p><div class="xp-btns"><a class="pill" href="#/shop?g=women&night=${n.id}">Shop women's</a><a class="pill l" href="#/shop?g=men&night=${n.id}">Shop men's</a></div></div></section>`; }).join("");
  const sealed = NIGHTS.filter(n => n.sealed).map(n => `<div class="xp-sealed"><p class="kick">Sealed</p><h2>${n.n}</h2><p>${n.sealed}</p><a class="pill w" href="#rsvp">Get on the list</a></div>`).join("");
  el.innerHTML = hero(NIGHTS.find(n => n.id === "club") ? NIGHTS.find(n => n.id === "club").bg : ROOM.wine, firsts.slice(0, 3),
      "Shop by <em>occasion.</em>", `${Cap(WORD(OPEN_NIGHTS.length))} occasions, and what to wear to each.`, `<a class="pill w" href="#/shop?g=women">Shop women's</a>`)
    + chapters + sealed + `<div class="wrap"><section class="xp-s"><h2 class="sh">The <em>calendar.</em></h2><p class="xp-lead">Afrobeats, amapiano, Afrohouse and culture. Rooftops, lounges and long tables. New dates go up as they are booked; the list hears first.</p>
      <div class="xp-btns"><a class="pill" href="#nights">See the calendar</a><a class="pill l" href="#rsvp">Get on the list</a></div></section></div>` + newBand();
}
function drawStudio(el) {
  setTitle("The Studio Set");
  const studio = ALL.filter(LINES.studio[1]), shades = (BY.bra || studio[0]).shades;
  const ch = (k, bg, ps, c, h, p, href, b) => `<section class="xp-ch${k ? " rev" : ""}"><div class="xp-art" style="--bg2:${bg}">${ps.map((q, i, a) => `<img class="xf${a.length}-${i}" src="${picIn(q, c)}" alt="${esc(q.name)}, ${COL[c].n}" loading="lazy">`).join("")}</div>
    <div class="xp-ct"><h2>${h}</h2><p>${p}</p><a class="pill" href="${href}">${b}</a></div></section>`;
  el.innerHTML = hero("radial-gradient(60% 50% at 40% 20%,#fff1f4,transparent),linear-gradient(160deg,#C77B8F,#7A3A4C 85%)", pick(["bra", "halfzip", "shorts"]).map(p => picIn(p, "blush")),
      "The Studio <em>Set.</em>", "Made for the Pilates morning and the brunch after. Every piece in every solid shade.", `<a class="pill w" href="#/shop?line=studio">Shop the Studio Set</a>`)
    + ch(0, "radial-gradient(60% 50% at 40% 20%,#FFE3D2,transparent),linear-gradient(160deg,#F2B48F,#C9643A)", pick(["bra", "shorts", "leggings"]), "tangerine", "Made to move.", "Bra, biker short and legging. 4-way stretch, a wide smooth waistband and a small script.", "#/shop?line=studio&cat=active", "Shop active")
    + ch(1, "radial-gradient(60% 50% at 50% 20%,#FFF1E6,transparent),linear-gradient(160deg,#EBC7A8,#B98563)", pick(["tank", "culotteband", "halfzip"]), "peach", "Then the lounge.", "The rib knit tank and culotte, the cropped half zip and the sweatpant. One shade, top to bottom.", "#/shop?line=studio", "Shop the lounge set")
    + `<div class="wrap"><section class="xp-s"><div class="head"><h2 class="sh">The <em>pieces.</em></h2></div><div class="prow">${studio.map(p => pcard(p)).join("")}</div>
        <a class="pill" href="#/shop?line=studio" style="margin-top:30px">Shop all ${studio.length} pieces</a></section>
      <section class="xp-s"><h2 class="sh">Pick your <em>shade.</em></h2><p class="xp-sub">${shades.length} shades. Tap one to see the whole set in it.</p>
        <div class="xp-chips">${shades.map(c => `<a class="chip" href="#/shop?line=studio&col=${c}"><i style="background:${COL[c].c}"></i>${COL[c].n}</a>`).join("")}</div></section></div>` + newBand();
}
function drawDrop(el) {
  setTitle("The Spring Drop");
  const week = (typeof TREND !== "undefined" && TREND.length ? TREND : ALL.slice(0, 8));
  const lineTile = ([k, [name, fn]]) => { const ps = ALL.filter(fn); if (!ps.length) return "";
    const imgs = (k === "city" ? ps.slice(0, 3).map(p => p.b) : ps.slice(0, k === "pinkset" ? 3 : 2).map(p => p.f));
    const bg = k === "city" ? cityRoom("hollywood") : k === "pinkset" || k === "studio" ? ROOM.blush : k === "acc" ? ROOM.cream : ROOM.pearl;
    return tileA(`#/shop?line=${k}`, `${name}, ${count(ps.length, "piece", "pieces")}`, bg, imgs); };
  el.innerHTML = hero("radial-gradient(70% 60% at 70% 25%,rgba(227,203,143,.3),transparent 65%),linear-gradient(160deg,#8E1B22,#4A0E13 80%)", [BY.rose && BY.rose.f, BY.houston && BY.houston.b, BY.girly && BY.girly.f].filter(Boolean),
      `<span class="kick">Official launch March 6</span>The Spring <em>Drop.</em>`, `${ALL.length} pieces in ${SHADES} colours. Every one made to order, in your size and shade.`, `<a class="pill w" href="#/shop">Shop the drop</a>`) + `
    <div class="wrap">
      <section class="xp-s"><div class="head"><h2 class="sh">What's new <em>this week.</em></h2></div><div class="prow">${week.map(p => pcard(p)).join("")}</div><a class="pill" href="#/shop?line=week" style="margin-top:30px">Shop what's new</a></section>
      <section class="xp-s"><div class="head"><h2 class="sh">The <em>collections.</em></h2></div><div class="tiles" style="--n:4">${Object.entries(LINES).filter(([k]) => k !== "week").map(lineTile).join("")}</div></section>
      <section class="xp-s"><h2 class="sh">Made to order, <em>in your shade.</em></h2>
        <div class="ticket"><div><small>The drop</small><h3>${ALL.length} pieces.</h3><p>Tees, hoodies, jackets, sets, caps and more, for women and men.</p></div>
          <div><small>The colours</small><h3>${SHADES} colours.</h3><p>From Club Black to Hot Pink. Most pieces come in every solid shade.</p></div>
          <div><small>The launch</small><h3>March 6.</h3><p>Checkout opens with the launch. Made for you, shipped within 3 to 5 weeks of the order window closing.</p></div></div></section>
      <section class="xp-s"><div class="head"><h2 class="sh">Shop by <em>side.</em></h2></div>
        <div class="tiles" style="--n:3">${tileA("#/women", "Women's", ROOM.blush, pick(["zip", "girly"]).map(p => p.f))}${tileA("#/men", "Men's", cityRoom("houston"), pick(["dallas", "berlin"]).map(p => p.b))}${tileA("#/colours/women", "Shop by colour", ROOM.pearl, pick(["raglanhoodie"]).map(p => picIn(p, "hotpink")))}</div></section>
    </div>
    <div class="newband"><h2>The list hears <em>first.</em></h2><p>Every drop and every night, to you before anyone else.</p><a class="pill" href="#rsvp">Get on the list</a></div>`;
}
const STORIES = {"new-to-shakara": drawNewTo, nights: drawNights, studio: drawStudio, "spring-drop": drawDrop};
XP.push({test: h => /^\/(story\/(new-to-shakara|nights|studio|spring-drop)|drop)\/?$/.test(h), draw: (h, el) => {
  document.body.classList.remove("pg-bag"); const k = h === "/drop" || h === "/drop/" ? "spring-drop" : h.split("/")[2]; STORIES[k](el); }});
const LEGAL = {
  privacy: ["Privacy", "What Shakara Social Club (Shakara Entertainment LLC) collects, and how it is used.", [
    ["What we collect", "<p>When you join the list or RSVP: your first name, your email, and your phone number if you give it. When you email or message us: what you send. When you order: your name, shipping address, email and what you bought.</p>"],
    ["Payments", "<p>Checkout runs on Square. Square handles your card details; we never see or keep your full card number.</p>"],
    ["Your bag", "<p>Your bag and saved pieces are kept in your own browser on your device. They are not sent to us until you check out.</p>"],
    ["How we use it", "<p>To make and ship your order, to answer your questions, and to send the club news and invites you asked for.</p>"],
    ["What we never do", "<p>We never sell your info.</p>"],
    ["Your choices", `<p>Every email has a one-click unsubscribe. To see, change or delete what we hold about you, email ${MAIL}.</p>`]]],
  terms: ["Terms", "The terms for ordering from Shakara Social Club.", [
    ["Made to order", "<p>Every piece is made for you after you order. Orders open in windows. Production starts when a window closes, and orders ship within 3 to 5 weeks of that day.</p>"],
    ["Prices and payment", "<p>Prices are in US dollars, and every size costs the same. You pay at checkout on Square. Texas sales tax is added where the law requires it. US shipping is a flat $7; worldwide shipping is calculated at checkout.</p>"],
    ["Delays", "<p>If an order will take longer than we said, we email you, and you can choose to wait or cancel for a full refund.</p>"],
    ["Size swaps and returns", `<p>One free size swap per order, and we make it right if a piece arrives damaged, misprinted or wrong. No returns for a change of mind. <a href="#/help/returns">Read the full rules</a>.</p>`],
    ["Our designs", "<p>The Shakara name, script, designs and pictures on this site belong to Shakara Entertainment LLC. Please do not copy them.</p>"],
    ["Changes", "<p>We may update these terms. The date at the top shows the last change.</p>"]]],
  accessibility: ["Accessibility", "Everyone should be able to browse and order from this site.", [
    ["What we do", "<ul><li>Pages are built to work with a keyboard, with a visible focus ring.</li><li>Pieces have text names, and buttons have labels for screen readers.</li><li>When your device asks for less motion, the intro and the moving parts switch off.</li><li>Text and buttons are sized to read and tap on a phone.</li></ul>"],
    ["Need help?", `<p>If something does not work for you, email ${MAIL}. We will help you place your order and fix the page.</p>`]]]
};
XP.push({test: h => /^\/legal\/(privacy|terms|accessibility)\/?$/.test(h), draw: (h, el) => {
  document.body.classList.remove("pg-bag"); const [t, lead, parts] = LEGAL[h.split("/")[2]]; setTitle(t);
  el.innerHTML = `<div class="wrap">${crumb([["#/", "Home"], ["#/sitemap", "Legal"], [0, t]])}<h1 class="big">${t}</h1>
    <p class="xp-draft">Draft for review. Not final.</p><div class="xp-doc"><p class="xp-lead">${lead}</p>${parts.map(([h2, body]) => `<h2>${h2}</h2>${body}`).join("")}
    <p class="note" style="margin-top:30px">Draft, December 30, 2026. Questions: ${MAIL}.</p></div></div>`;
}});
(() => {
  const ft = q1("footer"), cols = ft && q1(".fcols", ft); if (!cols || ft.dataset.xp) return; ft.dataset.xp = "1";
  const fb = q1("#fb-open2");
  const clubCol = qa(".fcol", cols).find(d => !q1(".lnk", d) && /club/i.test((q1("summary", d) || {}).textContent || ""));
  const clubBits = clubCol ? qa(":scope > div > blockquote", clubCol) : [];
  const L = (h, t, ext) => `<a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
  const fold = (id, t, links) => `<details class="fcol"${id ? ` id="${id}"` : ""}><summary>${t}</summary><div class="lnk">${links.join("")}</div></details>`;
  cols.innerHTML = [
    fold("help", "Help", [L("#/help", "Help Centre"), ...HELP.map(t => L(`#/help/${t.id}`, t.t))]),
    fold("", "Shop", [L("#/women", "Women's"), L("#/men", "Men's"), L("#/story/spring-drop", "The Spring Drop"), L("#/colours/women", "Colours"), L("#/shop?max=50", "Under $50"), L("#/shop?line=acc", "Accessories"), L("#/sitemap", "Sitemap")]),
    fold("xp-about", "About", [L("#/story/new-to-shakara", "New to Shakara"), L("#/story/nights", "Shop by occasion"), L("#/story/studio", "The Studio Set"), L("#/help/the-club", "The club")]),
    fold("", "Legal", [L("#/legal/privacy", "Privacy"), L("#/legal/terms", "Terms"), L("#/legal/accessibility", "Accessibility")]),
    fold("", "Contact", [L(`mailto:${EMAIL}`, EMAIL.replace("@", "@<wbr>")), L(IG, "Instagram", 1), `<p>We answer within 2 business days.</p>`, L("#/help/contact", "All the ways to reach us")])
  ].join("");
  cols.classList.add("xp5");
  const about = q1("#xp-about .lnk", cols); clubBits.forEach(n => about.append(n));
  const fl = doc.createElement("div"); fl.className = "xp-fl";
  fl.innerHTML = `${L("#rsvp", "Get on the list")}${L("#/story/new-to-shakara", "New to Shakara")}${L("#/sitemap", "Sitemap")}${L("#/bag", "Your bag")}`;
  if (fb) fl.append(fb);
  const soc = doc.createElement("div"); soc.className = "xp-soc"; soc.innerHTML = L(IG, "Instagram", 1);
  cols.after(fl); fl.after(soc);
  const copy = doc.createElement("div"); copy.className = "xp-copy";
  copy.innerHTML = `<span>&copy; ${new Date().getFullYear()} Shakara Entertainment LLC</span>${L("#/legal/privacy", "Privacy")}${L("#/legal/terms", "Terms")}${L("#/legal/accessibility", "Accessibility")}${L("#/sitemap", "Sitemap")}`;
  (q1(".fbot", ft) || soc).after(copy);
  const wide = matchMedia("(min-width: 861px)");
  qa(".fcol", cols).forEach(d => { d.open = wide.matches; q1("summary", d).addEventListener("click", e => { if (wide.matches) e.preventDefault(); }); });
})();
doc.addEventListener("click", e => {
  const t = e.target;
  const rm = t.closest("#xpage [data-xrm]");
  if (rm) { bag.splice(+rm.dataset.xrm, 1); saveBag(); renderBag(); return; }
  const sv = t.closest("#xpage [data-xsave]");
  if (sv) { const k = +sv.dataset.xsave, x = bag[k]; if (!x) return; saved.add(x.id); (typeof savedStore !== "undefined" ? savedStore.set : v => ss.set("ssc-saved", v))(JSON.stringify([...saved]));
    qa(`[data-heart="${x.id}"]`).forEach(h => h.setAttribute("aria-pressed", "true")); bag.splice(k, 1); saveBag(); renderBag(); toast("Saved for later."); return; }
  if (t.closest("#xp-checkout")) { const go = q1("#bag-go"); if (go && !go.disabled) go.click(); return; }
  const vt = t.closest("#xpage [data-xview]");
  if (vt) { bigView = vt.dataset.xview === "big"; const g = q1("#xp-grid"); if (g) g.classList.toggle("big", bigView); qa("#xpage [data-xview]").forEach(b => b.setAttribute("aria-pressed", String(b === vt))); return; }
  const a = t.closest('#xpage a[href^="#/"], footer a[href^="#/"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(true); }
});
doc.addEventListener("change", e => { const s = e.target.closest && e.target.closest("#xpage select[data-xq]"); if (!s) return; const x = bag[+s.dataset.xq]; if (!x) return;
  x.qty = Math.min(10, Math.max(1, parseInt(s.value, 10) || 1)); saveBag(); renderBag(); });
doc.addEventListener("submit", e => { const f = e.target.closest && e.target.closest(".xp-sform"); if (!f) return; e.preventDefault(); const v = q1("input", f).value.trim(); if (v) location.hash = searchHash(v); });
const xpage = q1("#xpage");
if (xpage && "MutationObserver" in window) new MutationObserver(() => { if (xpage.classList.contains("off")) { if (typeof nameTab !== "function") setTitle(""); document.body.classList.remove("pg-bag"); } }) .observe(xpage, {attributes: true, attributeFilter: ["class"]});
if (XP.some(x => x.test(hashNow()))) route(true);
})();
