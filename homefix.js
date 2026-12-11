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
var card=document.createElement('div');card.className='qkcard';card.id='calc';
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
/* financing banner + short lead form (own wording, no bank claims) */
var css2='.strip{display:flex;align-items:center;justify-content:space-between;gap:14px;background:linear-gradient(100deg,#fbe3cf,#fff3e6);border:1px solid #f1cfb0;border-radius:16px;padding:18px 20px;margin:22px 16px 0}.strip b{display:block;font-family:Lalezar;font-weight:400;font-size:21px;color:#1f3b63}.strip span{font-size:13.5px;color:#7a705a}.strip button{white-space:nowrap;background:#1f3b63;color:#fff;border:0;border-radius:10px;padding:11px 18px;font:800 14px Changa;cursor:pointer}'
+'.qfov{position:fixed;inset:0;background:rgba(20,32,52,.55);z-index:60;display:none;align-items:center;justify-content:center;padding:16px}.qfov.on{display:flex}.qfm{background:#fff;border-radius:20px;max-width:440px;width:100%;padding:22px 18px;color:#1f3b63;position:relative}.qfm h3{font-family:Lalezar;font-weight:400;font-size:23px;margin-bottom:4px}.qfm p{font-size:13.5px;color:#7a705a;margin-bottom:12px}.qfm input{width:100%;border:1px solid #d9cdb0;border-radius:12px;padding:13px 14px;font:700 16px Changa;color:#1f3b63;margin-top:9px;background:#fff}.qfm .go{width:100%;margin-top:14px;border:0;border-radius:12px;background:#e8772e;color:#fff;font:800 16px Changa;padding:13px;cursor:pointer}.qfm .x{position:absolute;top:8px;inset-inline-end:12px;border:0;background:none;font-size:26px;color:#7a705a;cursor:pointer}.qfm .msg{margin-top:10px;font-weight:700;font-size:14px;color:#c0392b}.qfm .ok{display:none;text-align:center;padding:14px 0;font-weight:800;color:#157a40}'
+'@media(min-width:900px){.strip{margin:30px 20px 0;padding:24px 28px}.strip b{font-size:26px}.strip span{font-size:15px}}';
var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
var T=EN?{b:'Real estate financing',s:'Move in now, pay later. Leave your details and we will get back to you.',btn:'Ask about financing',h:'Financing request',p:'Leave your details and we will call you.',n:'Name',ph:'Mobile 01xxxxxxxxx',u:'Unit or budget (e.g. Alex West 3 bedrooms)',go:'Send',e1:'Enter your name and a valid mobile number.',ok:'Received. We will get back to you soon.'}:{b:'تمويل عقاري',s:'ادخل وحدتك دلوقتي وادفع بعدين. سيب بياناتك ونرجعلك.',btn:'اسأل عن التمويل',h:'طلب تمويل',p:'سيب بياناتك ونتصل بيك.',n:'الاسم',ph:'الموبايل 01xxxxxxxxx',u:'الوحدة أو الميزانية (مثال: أليكس ويست 3 غرف)',go:'ابعت',e1:'اكتب اسمك وموبايل صحيح.',ok:'وصلنا، هنرجعلك قريب.'};
var usec=document.getElementById('unitRow')&&document.getElementById('unitRow').parentNode;
if(usec){var st3=document.createElement('div');st3.className='strip';st3.id='finance';st3.innerHTML='<div><b>'+T.b+'</b><span>'+T.s+'</span></div><button type="button" id="qfOpen">'+T.btn+'</button>';usec.before(st3);
var ov=document.createElement('div');ov.className='qfov';ov.id='qfOv';ov.innerHTML='<div class="qfm"><button class="x" type="button" id="qfX">\u00d7</button><div id="qfF"><h3>'+T.h+'</h3><p>'+T.p+'</p><input id="qfName" placeholder="'+T.n+'" autocomplete="name"><input id="qfPh" type="tel" inputmode="tel" placeholder="'+T.ph+'"><input id="qfU" placeholder="'+T.u+'"><button class="go" type="button" id="qfGo">'+T.go+'</button><div class="msg" id="qfMsg"></div></div><div class="ok" id="qfOk">'+T.ok+'</div></div>';document.body.appendChild(ov);
document.getElementById('qfOpen').onclick=function(){ov.className='qfov on';};
document.getElementById('qfX').onclick=function(){ov.className='qfov';};
ov.addEventListener('click',function(e){if(e.target===ov)ov.className='qfov';});
document.getElementById('qfGo').onclick=function(){var n=document.getElementById('qfName').value.trim(),ph=normPhone(document.getElementById('qfPh').value),u=document.getElementById('qfU').value.trim();
 if(!n||!ph){document.getElementById('qfMsg').textContent=T.e1;return;}
 postLead(n,ph,'طلب تمويل | '+(u||'غير محدد'),'تمويل');
 document.getElementById('qfF').style.display='none';document.getElementById('qfOk').style.display='block';};}
})();

(function(){function go(){var h=location.hash;
 if(h==='#calc'){try{if(typeof window.tab==='function'){window.tab(2);}else{var b=document.getElementById('tb2');if(b)b.click();}}catch(e){}
  var c=document.getElementById('calc');if(c)setTimeout(function(){c.scrollIntoView({behavior:'smooth',block:'center'});},60);}
 else if(h==='#finance'){var s=document.getElementById('finance');if(s)s.scrollIntoView({behavior:'smooth',block:'center'});var o=document.getElementById('qfOpen');if(o)setTimeout(function(){o.click();},400);}}
 window.addEventListener('hashchange',go);setTimeout(go,300);})();

/* WhatsApp button inside the "cash covers nothing" message */
(function(){var EN=localStorage.getItem('qk_lang')==='en';var out=document.getElementById('devOut');if(!out)return;
var css='.qkwa{display:inline-flex;align-items:center;gap:8px;margin-top:12px;background:#25d366;color:#fff!important;border-radius:12px;padding:11px 18px;font:800 15px Changa;text-decoration:none}.qkwabox{display:block}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
var busy=false;
function fix(){if(busy)return;var n=out.querySelector('.pv-note');if(!n||out.querySelector('.rc')||n.querySelector('.qkwa'))return;
 if(/بحسبلك|\.\.\.|…|calculating/i.test(n.textContent)||!/بيغطي|cover/i.test(n.textContent)||/المقدم|راجع|down payment|check/i.test(n.textContent))return;
 var cash=(document.getElementById('devCash').value||'').replace(/[^0-9]/g,'');
 var msg='أهلاً، الكاش اللي معايا '+(cash?Number(cash).toLocaleString('en-US')+' جنيه':'')+' ومفيش وحدة بيغطيها في الحاسبة. ممكن تقترحلي بدائل؟';
 busy=true;var a=document.createElement('a');a.className='qkwa';a.target='_blank';a.rel='noopener';a.href='https://wa.me/201035296292?text='+encodeURIComponent(msg);a.textContent='\u2706 '+(EN?'Chat on WhatsApp':'كلمنا واتساب');
 var w=document.createElement('div');w.className='qkwabox';w.appendChild(a);n.appendChild(w);busy=false;}
new MutationObserver(fix).observe(out,{childList:true,subtree:true,characterData:true});})();

/*qkMapCard*/(function(){try{
if(document.getElementById('qkmapcard'))return;
var dr=document.getElementById('devRow');if(!dr)return;
var sec=dr.closest('.sec');if(!sec)return;
var EN=localStorage.getItem('qk_lang')==='en';
var w=document.createElement('div');w.className='sec';w.id='qkmapcard';
w.innerHTML='<a class="promo" href="map.html" style="background:linear-gradient(135deg,#1f3b63,#2c5083);flex:none;width:100%"><b>'+(EN?'Maps':'الخريطة')+'</b><span>'+(EN?'All projects on a satellite map':'كل المشاريع على خريطة بالقمر الصناعي')+'</span></a>';
sec.parentNode.insertBefore(w,sec.nextSibling);
}catch(e){}})();

/*qkHash*/(function(){try{
var id=(location.hash||'').slice(1); if(!id||id==='top')return;
function go(){var t=document.getElementById(id); if(t){try{t.scrollIntoView({block:'start'});}catch(e){}}}
setTimeout(go,350); setTimeout(go,1100);
}catch(e){}})();
