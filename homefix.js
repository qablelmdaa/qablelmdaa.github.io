/*qkHome*/(function(){
if(!document.getElementById('tb1')||!document.querySelector('.hero'))return;
var EN=localStorage.getItem('qk_lang')==='en';
var css='.hero{padding:34px 16px 96px!important;background:linear-gradient(160deg,#1f3b63 0%,#2a4c7c 100%)!important;position:relative;overflow:hidden}'
+'.hero:before{content:"";position:absolute;width:420px;height:420px;border-radius:50%;background:rgba(232,119,46,.16);top:-190px;inset-inline-start:-120px}'
+'.hero:after{content:"";position:absolute;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.06);bottom:-140px;inset-inline-end:-80px}'
+'.hero h1{position:relative;z-index:1;font-size:30px!important}'
+'.hero-sub{position:relative;z-index:1;text-align:center;opacity:.9;font-size:14px;margin-top:8px}'
+'.qkcard{position:relative;z-index:2;background:#fff;color:#1f3b63;border-radius:18px;box-shadow:0 18px 44px rgba(31,59,99,.22);padding:0 14px 16px;margin:22px auto -78px;max-width:960px}'
+'.qkcard .tabs2{background:none;border-bottom:1px solid #e4dac2;border-radius:0;padding:0;margin:0 -14px 14px;gap:0}'
+'.qkcard .tabs2 button{background:none;color:#7a705a;border-radius:0;padding:15px 6px 13px;font-size:15px;border-bottom:3px solid transparent;box-shadow:none}'
+'.qkcard .tabs2 button.on{background:none;color:#1f3b63;border-bottom-color:#1f3b63;box-shadow:none}'
+'.qkcard .sbar{margin:0;background:#fff;border:1px solid #d9cdb0;border-radius:12px;padding:3px}'
+'.qkcard .sbar input{font-size:17px;padding:12px}'
+'.qkcard .sbar button{display:none}'
+'.qkcard .hint{color:#7a705a;opacity:1;margin:8px 0 0;text-align:start}'
+'.qkrow{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}'
+'.qkrow select{flex:1 1 150px;min-width:0;border:1px solid #d9cdb0;border-radius:12px;background:#fff;padding:13px 12px;font:700 15px Changa;color:#1f3b63}'
+'.qkrow button,.qkgo{flex:1 1 150px;border:0;border-radius:12px;background:#e8772e;color:#fff;font:800 16px Changa;padding:13px 18px;cursor:pointer}'
+'.qkcard .mcf{margin:0}.qkcard .mcf label{color:#7a705a;margin:0 2px 5px}'
+'.qkcard .mcf input,.qkcard .mcf select{border:1px solid #d9cdb0;background:#fff}'
+'.qkgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qkgrid>div:first-child,.qkgrid>div:nth-child(2){grid-column:1/-1}'
+'.qkcard .mcf .go{margin-top:12px}'
+'.hero+.res,.hero~.res{margin-top:0}'
+'.hero~.sec:first-of-type{padding-top:100px}'
+'@media(min-width:900px){.hero{padding:62px 20px 120px!important}.hero h1{font-size:50px!important}.hero-sub{font-size:17px}.qkcard{padding:0 26px 24px;margin-bottom:-96px}.qkcard .tabs2{margin:0 -26px 20px}.qkcard .tabs2 button{font-size:17px;max-width:200px}.qkcard .tabs2{justify-content:center}'
+'.qkrow{flex-wrap:nowrap}.qkrow button{flex:0 0 190px}.qkgrid{grid-template-columns:repeat(5,1fr)}.qkgrid>div:first-child,.qkgrid>div:nth-child(2){grid-column:auto}.hero~.sec:first-of-type{padding-top:120px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var hero=document.querySelector('.hero'),h1=hero.querySelector('h1'),tabs=hero.querySelector('.tabs2'),p1=document.getElementById('p1'),p2=document.getElementById('p2');
var card=document.createElement('div');card.className='qkcard';
var sub=document.createElement('div');sub.className='hero-sub';sub.textContent=EN?'Enter your cash and see which units it covers, or calculate a specific unit.':'اكتب الكاش اللي معاك وشوف الوحدات اللي يغطيها، أو احسب وحدة بعينها.';
h1.after(sub);sub.after(card);card.appendChild(tabs);card.appendChild(p1);card.appendChild(p2);
/* tab 2: lay fields out in a clean row */
var kids=Array.prototype.slice.call(p2.children),grid=document.createElement('div');grid.className='qkgrid';
function pair(l,c){var d=document.createElement('div');d.appendChild(l);d.appendChild(c);return d;}
var lb=p2.querySelectorAll(':scope>label');
grid.appendChild(pair(lb[0],document.getElementById('mCash')));grid.appendChild(pair(lb[1],document.getElementById('mPrice')));
var g2=p2.querySelector('.g2');Array.prototype.slice.call(g2.children).forEach(function(d){grid.appendChild(d);});
grid.appendChild(pair(lb[2],document.getElementById('mPer')));
var go=p2.querySelector('button.go');p2.insertBefore(grid,go);
/* tab 1: functional filters (developer, area) */
var ALL=window.DEVELOPERS.slice();
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
function mk(ph,vals){var s=document.createElement('select');var o=document.createElement('option');o.value='';o.textContent=ph;s.appendChild(o);vals.forEach(function(v){var p=document.createElement('option');p.value=v;p.textContent=v;s.appendChild(p);});return s;}
var sd=mk(EN?'Developer':'المطوّر',ALL.map(function(d){return d.name;}));
var sa=mk(EN?'Area':'المنطقة',uniq(ALL.map(function(d){return d.area;})));
var row=document.createElement('div');row.className='qkrow';row.appendChild(sd);row.appendChild(sa);
var b=document.createElement('button');b.type='button';b.textContent=EN?'Show what it covers':'شوف تجيب إيه';b.onclick=function(){window.devPick();};row.appendChild(b);
p1.querySelector('.sbar').after(row);
var orig=window.devPick;
window.devPick=function(){window.DEVELOPERS=ALL.filter(function(d){return(!sd.value||d.name===sd.value)&&(!sa.value||d.area===sa.value);});if(!window.DEVELOPERS.length){window.DEVELOPERS=ALL.slice();}return orig();};
/* recommended carousel: arrows + horizontal scroll on every width */
var css2='.qkcar{position:relative}.qkcar .row{flex-wrap:nowrap!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;scrollbar-width:none;scroll-behavior:smooth}.qkcar .ucard,.qkcar .dcard{scroll-snap-align:start}'
+'.qkarr{display:none;position:absolute;top:50%;width:42px;height:42px;border-radius:50%;border:0;background:#fff;color:#1f3b63;font-size:22px;box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:pointer;z-index:3;align-items:center;justify-content:center}.qkarr.l{left:6px}.qkarr.r{right:6px}'
+'.hd2{display:flex;justify-content:space-between;align-items:baseline}'
+'.strip{display:flex;align-items:center;justify-content:space-between;gap:14px;background:linear-gradient(100deg,#fbe3cf,#fff3e6);border:1px solid #f1cfb0;border-radius:16px;padding:18px 20px;margin:22px 16px 0}.strip b{display:block;font-family:Lalezar;font-weight:400;font-size:21px;color:#1f3b63}.strip span{font-size:13.5px;color:#7a705a}.strip a{white-space:nowrap;background:#1f3b63;color:#fff;border-radius:10px;padding:10px 16px;font-weight:800;font-size:14px}'
+'@media(min-width:900px){.qkarr{display:flex}.qkcar .ucard,.qkcar .dcard{flex:0 0 calc(33.333% - 11px)!important}.strip{margin:30px 20px 0;padding:24px 28px}.strip b{font-size:26px}.strip span{font-size:15px}}';
var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
function carousel(rowId,title){var r=document.getElementById(rowId);if(!r)return;var sec=r.parentNode;sec.className+=' qkcar';
 var h=sec.querySelector('h2');if(h&&title){var a=h.querySelector('a');h.firstChild.nodeValue=title+' ';}
 ['l','r'].forEach(function(k){var b=document.createElement('button');b.type='button';b.className='qkarr '+k;b.setAttribute('aria-label',k==='l'?'prev':'next');b.textContent=k==='l'?'\u2039':'\u203A';b.style.marginTop='-4px';b.onclick=function(){var w=r.clientWidth*0.8;var rtl=getComputedStyle(r).direction==='rtl';r.scrollBy({left:(k==='r'?1:-1)*w,behavior:'smooth'});};sec.appendChild(b);});}
carousel('unitRow',EN?'Recommended for you':'نرشح لك');
carousel('devRow',null);
/* calculator strip (own content) */
var hs=document.querySelector('.hero~.sec .row[id=unitRow]');var usec=document.getElementById('unitRow')&&document.getElementById('unitRow').parentNode;
if(usec){var st3=document.createElement('div');st3.className='strip';st3.innerHTML=EN?'<div><b>Know the real numbers before you sign</b><span>Free calculators: your cash, rent vs installment, resale units.</span></div><a href="rent.html">Try the calculator</a>':'<div><b>اعرف الأرقام الحقيقية قبل ما تمضي</b><span>حاسبات مجانية: كاشك، الإيجار قصاد القسط، وحدات الريسيل.</span></div><a href="rent.html">جرب الحاسبة</a>';usec.before(st3);}
})();
