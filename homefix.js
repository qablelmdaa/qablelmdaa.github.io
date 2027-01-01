/*qkHome*/(function(){
  if(!document.getElementById('tb1')||!document.querySelector('.hero'))return;
  var EN=localStorage.getItem('qk_lang')==='en';
  function wire(){
    var ALL=(window.DEVELOPERS||[]).slice();
    var sd=document.getElementById('qkdev'),sa=document.getElementById('qkarea'),b=document.getElementById('qkgo');
    if(typeof window.devPick==='function'&&sd&&sa){
      var orig=window.devPick;
      window.devPick=function(){
        window.DEVELOPERS=ALL.filter(function(d){return (!sd.value||d.name===sd.value)&&(!sa.value||d.area===sa.value);});
        if(!window.DEVELOPERS.length){window.DEVELOPERS=ALL.slice();}
        return orig();
      };
      if(b)b.onclick=function(){window.devPick();};
    }
    var ov=document.getElementById('qfOv');
    if(ov){
      var o=document.getElementById('qfOpen'),x=document.getElementById('qfX'),go=document.getElementById('qfGo');
      if(o)o.onclick=function(){ov.className='qfov on';};
      if(x)x.onclick=function(){ov.className='qfov';};
      ov.addEventListener('click',function(e){if(e.target===ov)ov.className='qfov';});
      if(go)go.onclick=function(){
        var n=(document.getElementById('qfName')||{}).value||'',
            phEl=document.getElementById('qfPh'),
            ph=(typeof normPhone==='function')?normPhone(phEl?phEl.value:''):(phEl?phEl.value.replace(/[^0-9+]/g,''):''),
            u=((document.getElementById('qfU')||{}).value||'').trim();
        n=n.trim();
        if(!n||!ph){
          var m=document.getElementById('qfMsg');
          if(m)m.textContent=EN?'Enter your name and a valid mobile number.':'اكتب اسمك وموبايل صحيح.';
          return;
        }
        if(typeof postLead==='function')postLead(n,ph,'طلب تمويل | '+(u||'غير محدد'),'تمويل');
        var f=document.getElementById('qfF'),ok=document.getElementById('qfOk');
        if(f)f.style.display='none';
        if(ok)ok.style.display='block';
      };
    }
  }
  function enTexts(){
    if(!EN)return;
    var sub=document.querySelector('.hero-sub');
    if(sub)sub.textContent='Enter your cash and see which units it covers, or calculate a specific unit.';
    var sd=document.getElementById('qkdev'),sa=document.getElementById('qkarea'),b=document.getElementById('qkgo');
    if(sd&&sd.options[0])sd.options[0].textContent='Developer';
    if(sa&&sa.options[0])sa.options[0].textContent='Area';
    if(b)b.textContent='Show what it covers';
    var st=document.getElementById('finance');
    if(st){var bb=st.querySelector('b'),sp=st.querySelector('span'),ob=document.getElementById('qfOpen');
      if(bb)bb.textContent='Real estate financing';
      if(sp)sp.textContent='Move in now, pay later. Leave your details and we will get back to you.';
      if(ob)ob.textContent='Ask about financing';}
    var q=document.getElementById('qfOv');
    if(q){var h=q.querySelector('h3'),p=q.querySelector('p');
      if(h)h.textContent='Financing request';
      if(p)p.textContent='Leave your details and we will call you.';
      var f1=document.getElementById('qfName'),f2=document.getElementById('qfPh'),f3=document.getElementById('qfU'),g=document.getElementById('qfGo'),ok2=document.getElementById('qfOk');
      if(f1)f1.placeholder='Name';
      if(f2)f2.placeholder='Mobile 01xxxxxxxxx';
      if(f3)f3.placeholder='Unit or budget (e.g. Alex West 3 bedrooms)';
      if(g)g.textContent='Send';
      if(ok2)ok2.textContent='Received. We will get back to you soon.';}
    var mc=document.getElementById('qkmapcard');
    if(mc){var mb=mc.querySelector('b'),ms=mc.querySelector('span');
      if(mb)mb.textContent='Maps';
      if(ms)ms.textContent='All projects on a satellite map';}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',wire);}else{wire();}
  window.addEventListener('load',enTexts);
})();

(function () {
  function go() {
    var h = location.hash;
    if (h === "#calc") {
      try {
        if (typeof window.tab === "function") { window.tab(2); }
        else { var b = document.getElementById("tb2"); if (b) b.click(); }
      } catch (e) {}
      var c = document.getElementById("calc");
      if (c) setTimeout(function () { c.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
    } else if (h === "#finance") {
      var s = document.getElementById("finance");
      if (s) s.scrollIntoView({ behavior: "smooth", block: "center" });
      var o = document.getElementById("qfOpen");
      if (o) setTimeout(function () { o.click(); }, 400);
    }
  }
  window.addEventListener("hashchange", go);
  setTimeout(go, 300);
})();

/* WhatsApp button inside the "cash covers nothing" message */
(function () {
  var EN = localStorage.getItem("qk_lang") === "en";
  var out = document.getElementById("devOut");
  if (!out) return;
  var busy = false;
  function fix() {
    if (busy) return;
    var n = out.querySelector(".pv-note");
    if (!n || out.querySelector(".rc") || n.querySelector(".qkwa")) return;
    if (/بحسبلك|\.\.\.|…|calculating/i.test(n.textContent) || !/بيغطي|cover/i.test(n.textContent) || /المقدم|راجع|down payment|check/i.test(n.textContent)) return;
    var cash = (document.getElementById("devCash").value || "").replace(/[^0-9]/g, "");
    var msg = "أهلاً، الكاش اللي معايا " + (cash ? Number(cash).toLocaleString("en-US") + " جنيه" : "") + " ومفيش وحدة بيغطيها في الحاسبة. ممكن تقترحلي بدائل؟";
    busy = true;
    var a = document.createElement("a");
    a.className = "qkwa";
    a.target = "_blank";
    a.rel = "noopener";
    a.href = "https://wa.me/201035296292?text=" + encodeURIComponent(msg);
    a.textContent = "\u2706 " + (EN ? "Chat on WhatsApp" : "كلمنا واتساب");
    var w = document.createElement("div");
    w.className = "qkwabox";
    w.appendChild(a);
    n.appendChild(w);
    busy = false;
  }
  new MutationObserver(fix).observe(out, { childList: true, subtree: true, characterData: true });
})();

/*qkHash*/ (function () {
  try {
    var id = (location.hash || "").slice(1);
    if (!id || id === "top") return;
    function go() { var t = document.getElementById(id); if (t) { try { t.scrollIntoView({ block: "start" }); } catch (e) {} } }
    setTimeout(go, 350);
    setTimeout(go, 1100);
  } catch (e) {}
})();
