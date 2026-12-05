/* قبل الإمضا - تتبع الزيارات. بيسجل الصفحات والضغطات ووقت التواجد. مفيش اسم ولا رقم ولا نص بيتسجل. */
(function(){
try{
var EP='https://script.google.com/macros/s/AKfycbwHwmLuTc-gAAjhSCxmLfN_naURJxnZD0YycWnDLSqjKSP6cLZYzySdrupqpJtM8fo83A/exec';
var q=location.search;
if(q.indexOf('noanalytics=1')>-1){try{localStorage.setItem('qe_off','1');}catch(e){}}
if(q.indexOf('noanalytics=0')>-1){try{localStorage.removeItem('qe_off');}catch(e){}}
try{if(localStorage.getItem('qe_off'))return;}catch(e){}
/* فلتر بوتات ومعاينات اللينك: مش زوار */
var UA=navigator.userAgent||'';
var BOT=/bot|crawl|spider|preview|headless|phantom|slurp|facebookexternalhit|whatsapp|telegram|slack|discord|embedly|pinterest|linkedinbot|twitterbot|googlebot|bingbot|yandex|baidu|duckduck|ahrefs|semrush|mj12|petalbot|python-requests|curl|wget|axios|go-http|java\/|okhttp|libwww|uptime|pingdom|gtmetrix|lighthouse|chrome-lighthouse/i;
if(!UA||BOT.test(UA))return;
if(navigator.webdriver&&q.indexOf('qetest=1')<0)return;
if(document.visibilityState==='prerender')return;
var STORE_OK=1;try{localStorage.setItem('qe_t','1');localStorage.removeItem('qe_t');}catch(e){STORE_OK=0;}
if(!STORE_OK)return;
var SESSION_MS=30*60*1000; /* جلسة جديدة بعد 30 دقيقة سكون */
var isnew=0,vid=localStorage.getItem('qe_vid');
if(!vid){vid='v'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);localStorage.setItem('qe_vid',vid);isnew=1;}
var now=Date.now(),sid=null,last=0;
try{last=+sessionStorage.getItem('qe_sid_t')||0;sid=sessionStorage.getItem('qe_sid');}catch(e){}
if(!sid||!last||(now-last)>SESSION_MS){sid='s'+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);try{sessionStorage.setItem('qe_sid',sid);}catch(e){}}
try{sessionStorage.setItem('qe_sid_t',String(now));}catch(e){}
var ua=UA,br=/SamsungBrowser/.test(ua)?'Samsung':/Edg/.test(ua)?'Edge':/Chrome/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':'أخرى';
var os=/Android/.test(ua)?'Android':/iPhone|iPad/.test(ua)?'iOS':/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'Mac':'أخرى';
var dev=(innerWidth<768?'موبايل':'ديسكتوب')+' '+os+' '+br;
var lang=document.documentElement.lang||navigator.language||'';
var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:'';}catch(e){}
var us=(q.match(/utm_source=([^&]+)/)||[])[1];
var src=us||(ref&&ref.indexOf(location.hostname)<0?ref:'')||'مباشر';
var page=location.pathname.replace(/index\.html$/,'')||'/';
var act=0,maxs=0,vis=!document.hidden,seen=0,focused={},ended=false;
function mk(ev,det){return {vid:vid,sid:sid,ev:ev,page:page,det:det||'',act:act,scr:maxs,dev:dev,lang:lang,src:src,isnew:isnew};}
function send(list){var body=JSON.stringify({events:list});
 try{if(navigator.sendBeacon&&navigator.sendBeacon(EP,new Blob([body],{type:'text/plain;charset=UTF-8'})))return;}catch(e){}
 try{fetch(EP,{method:'POST',mode:'no-cors',body:body,keepalive:true});}catch(e){}}
function ev(n,d){try{sessionStorage.setItem('qe_sid_t',String(Date.now()));}catch(e){}send([mk(n,d)]);}
/* صفحة واحدة = pageview واحد، حتى لو الصفحة عملت reload سريع */
(function(){
 var sig=page+'|'+(document.title||'');
 try{var p=JSON.parse(sessionStorage.getItem('qe_pv')||'null');
   if(p&&p.s===sig&&(Date.now()-p.t)<8000)return;
   sessionStorage.setItem('qe_pv',JSON.stringify({s:sig,t:Date.now()}));}catch(e){}
 ev('pageview',(document.title||'').slice(0,60)+(ref?' | من '+ref:''));
})();
setInterval(function(){if(!document.hidden){act++;
 if(act===15||act===60||act===180)ev('alive','');}},1000);
function sc(){var h=document.documentElement.scrollHeight-innerHeight;if(h>0){var p=Math.round(scrollY/h*100);if(p>maxs)maxs=p;}}
function leave(){if(ended)return;ended=true;sc();ev('leave','');}
document.addEventListener('visibilitychange',function(){if(document.hidden)leave();});
addEventListener('pagehide',leave);
function lab(el){var id=el.id?'#'+el.id:'';var t=el.tagName?el.tagName.toLowerCase():'';var c=(typeof el.className==='string'&&el.className)?'.'+el.className.split(/\s+/)[0]:'';return (id||t+c).slice(0,40);}
function pth(h){try{var u=new URL(h,location.href);return u.origin===location.origin?u.pathname.replace(/index\.html$/,'')||'/':'';}catch(e){return '';}}
document.addEventListener('click',function(e){
 var el=e.target.closest&&e.target.closest('a,button,[onclick],.tab,.tile,.card,label,select');
 if(!el)return;var h=el.getAttribute('href')||'',n='click',d=lab(el);
 if(/wa\.me|whatsapp/i.test(h)){n='whatsapp_click';d=el.id?'#'+el.id:'wa';}
 else if(/^tel:/.test(h)){n='call_click';d=el.id?'#'+el.id:'tel';}
 else if(h&&h.charAt(0)!=='#'&&h.indexOf('javascript')<0){var p=pth(h);if(p)d+=' -> '+p;}
 ev(n,d);
},true);
document.addEventListener('focusin',function(e){var el=e.target;if(!el||!/INPUT|SELECT|TEXTAREA/.test(el.tagName))return;
 var k=el.id||el.name||'';if(!k||focused[k])return;focused[k]=1;ev('field',k.slice(0,40));},true);
function wrap(n,evn,fn){var f=window[n];if(typeof f!=='function'||f.__qe)return false;
 var w=function(){try{ev(evn,fn?fn(arguments):'');}catch(e){}return f.apply(this,arguments);};w.__qe=1;window[n]=w;return true;}
var tries=0,iv=setInterval(function(){tries++;
 wrap('postLead','lead_submit',function(a){return 'attempt | '+String(a[3]||'').slice(0,40);});
 wrap('serverCalc','calc_run',null);
 if(tries>20)clearInterval(iv);},500);
}catch(e){}
})();
