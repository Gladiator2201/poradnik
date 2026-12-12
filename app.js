(function(){
'use strict';
var SECS = window.SECTIONS, PROGS = window.PROGS;
var norm = function(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l'); };
function el(tag, cls, text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
var SYN = {
 kolor:['color','lumetri','balans','barwa','nasycenie','temperatura','biel'], szum:['noise','denoise','ziarno','grain','odszumianie'],
 ziarn:['grain','noise','szum'], eksport:['export','kodek','bitrate','h264','render','zapis'], przeplot:['interlace','interlaced','deinterlace','field','pola','dione'],
 stabiliz:['warp','galareta','jelly','drzenie','wobble'], galaret:['jelly','wobble','warp','subspace','rolling'], drzen:['shake','jitter','stabilizacja'],
 jasn:['exposure','ekspozycja','kontrast','brightness'], ostro:['sharpen','focus','deblur'], halo:['dehalo','obwodki','aureola'], dzwiek:['audio','volume','glosnosc'],
 skal:['scale','rozmiar','rozdzielczosc'], rozdziel:['resolution','720p','1280','skalowanie','output'], tni:['razor','cut','trim','przycinanie'], ciec:['razor','cut','trim'],
 klatk:['frame','fps','interpol'], przycin:['trim','crop','kadr'], kadr:['crop','framing'], data:['stempel','timestamp'], menu:['menu']
};
function groups(q){
 var toks = norm(q).split(/[^a-z0-9]+/).filter(Boolean);
 return toks.map(function(t){
  var stem = t.length>=6 ? t.slice(0,t.length-2) : (t.length==5 ? t.slice(0,4) : t);
  var g=[stem];
  Object.keys(SYN).forEach(function(k){ if(t.indexOf(k)===0 || k.indexOf(t)===0 && t.length>=3){ SYN[k].forEach(function(s){ g.push(norm(s)); }); } });
  return g;
 });
}
var ALL=[]; // flat items
SECS.forEach(function(sec){ sec.items.forEach(function(it,i){ it.sec=sec; it.n=i+1; it._lab=norm(it.label); it._kw=norm(it.kw+' '+it.cat); it._txt=norm(it.what+' '+it.when+' '+it.set+' '+sec.title); ALL.push(it); }); });
function search(q, prog){
 var gs = groups(q); if(!gs.length) return [];
 var out=[];
 ALL.forEach(function(it){
  if(prog && prog!=='all' && it.sec.prog!==prog) return;
  var score=0, ok=true;
  gs.forEach(function(g){
   var s=0;
   g.forEach(function(w,wi){ var m = wi===0?1:0.6; if(it._lab.indexOf(w)>=0) s=Math.max(s,10*m); else if(it._kw.indexOf(w)>=0) s=Math.max(s,6*m); else if(it._txt.indexOf(w)>=0) s=Math.max(s,2*m); });
   if(!s) ok=false; score+=s;
  });
  if(ok) out.push({it:it,score:score+(it.box?0.5:0)});
 });
 out.sort(function(a,b){return b.score-a.score;});
 return out.map(function(o){return o.it;});
}
// ---- rendering
var main=document.getElementById('main'), tabsEl=document.getElementById('tabs');
var curProg=null, bubble=null, pinnedId=null;
var order=['st','pr','tv'];
var secEls={}, itemEls={}, hsEls={};
function closeBubble(){ if(bubble){ bubble.remove(); bubble=null; } pinnedId=null; }
function openBubble(it, pin){
 var hs=hsEls[it.id]; if(!hs) return;
 if(bubble){ bubble.remove(); bubble=null; }
 var wrap=hs.parentNode;
 var b=el('div','bubble'); b.setAttribute('role','dialog');
 var x=el('button','x','✕'); x.type='button'; x.setAttribute('aria-label','Zamknij'); x.onclick=function(e){e.stopPropagation(); closeBubble();};
 b.appendChild(x); b.appendChild(el('h4',null,it.n+'. '+it.label));
 var p1=el('p'); p1.appendChild(el('b',null,'Co to robi: ')); p1.appendChild(document.createTextNode(it.what)); b.appendChild(p1);
 if(it.when){ var p2=el('p'); p2.appendChild(el('b',null,'Kiedy użyć: ')); p2.appendChild(document.createTextNode(it.when)); b.appendChild(p2); }
 if(it.set && it.set.trim()){ var p3=el('p'); p3.appendChild(el('b',null,'Ustawienie dla Ciebie: ')); p3.appendChild(document.createTextNode(it.set)); b.appendChild(p3); }
 if(it.approx) b.appendChild(el('p','warn','Położenie ramki na obrazku jest orientacyjne.'));
 b.style.visibility='hidden'; wrap.appendChild(b);
 var W=wrap.clientWidth, H=wrap.clientHeight, bw=Math.min(430,W-16); b.style.width=bw+'px';
 var hl=hs.offsetLeft, ht=hs.offsetTop, hw=hs.offsetWidth, hh=hs.offsetHeight, bh=b.offsetHeight;
 var left=Math.max(8,Math.min(W-bw-8, hl+hw/2-bw/2));
 var below = (ht+hh+14+bh<=H) || (ht-bh-14<0);
 b.style.left=left+'px'; b.style.top=(below? (ht+hh+14) : (ht-bh-14))+'px';
 b.classList.add(below?'below':'above');
 b.style.setProperty('--ax', Math.max(20,Math.min(bw-20, hl+hw/2-left))+'px');
 b.style.visibility='visible'; bubble=b; bubble._id=it.id;
 if(pin) pinnedId=it.id;
}
function buildItem(sec,it){
 var c=el('div','card'); c.id='c-'+it.id;
 var h=el('button','h'); h.type='button'; h.setAttribute('aria-expanded','false');
 h.appendChild(el('span','num'+(it.box?'':' t'),String(it.n)));
 var t=el('span'); t.appendChild(document.createTextNode(it.label)); t.appendChild(el('span','cat',it.cat+(it.box?'':' · tylko opis')+(it.approx&&it.box?' · położenie orientacyjne':''))); h.appendChild(t);
 h.onclick=function(){ var o=c.classList.toggle('open'); h.setAttribute('aria-expanded',o?'true':'false'); };
 c.appendChild(h);
 var b=el('div','body');
 var p1=el('p'); p1.appendChild(el('b',null,'Co to robi: ')); p1.appendChild(document.createTextNode(it.what)); b.appendChild(p1);
 if(it.when){ var p2=el('p'); p2.appendChild(el('b',null,'Kiedy użyć: ')); p2.appendChild(document.createTextNode(it.when)); b.appendChild(p2); }
 if(it.set && it.set.trim()){ var p3=el('p'); p3.appendChild(el('b',null,'Ustawienie dla Ciebie: ')); p3.appendChild(document.createTextNode(it.set)); b.appendChild(p3); }
 if(it.box){ var s=el('button','show','Pokaż na obrazku ↑'); s.type='button'; s.onclick=function(){ jumpTo(it); }; b.appendChild(s); }
 c.appendChild(b); itemEls[it.id]=c; return c;
}
function buildSection(sec){
 var s=document.createElement('section'); s.className='sec'; s.id='s-'+sec.id;
 s.appendChild(el('h2',null,sec.title));
 s.appendChild(el('p','intro',sec.intro));
 if(sec.img){
  if(sec.img.kind==='schemat') s.appendChild(el('span','kind','To jest schemat narysowany na potrzeby poradnika, nie zrzut z programu'));
  var wrap=el('div','imgwrap'); if(sec.img.maxw) wrap.style.maxWidth=sec.img.maxw+'px';
  var im=document.createElement('img'); im.src=sec.img.src; im.width=sec.img.w; im.height=sec.img.h; im.loading='lazy'; im.alt=sec.title;
  wrap.appendChild(im);
  sec.items.forEach(function(it){
   if(!it.box) return;
   var b=document.createElement('button'); b.type='button'; b.className='hs'+(it.approx?' approx':'');
   b.style.left=it.box[0]+'%'; b.style.top=it.box[1]+'%'; b.style.width=it.box[2]+'%'; b.style.height=it.box[3]+'%';
   b.setAttribute('aria-label',it.n+'. '+it.label);
   b.appendChild(el('span','n',String(it.n)));
   b.addEventListener('pointerenter',function(e){ if(e.pointerType==='mouse' && !pinnedId) openBubble(it,false); });
   b.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse' && !pinnedId) closeBubble(); });
   b.addEventListener('click',function(e){ e.stopPropagation(); if(pinnedId===it.id){ closeBubble(); } else { openBubble(it,true); } });
   hsEls[it.id]=b; wrap.appendChild(b);
  });
  s.appendChild(wrap);
  s.appendChild(el('div','credit',sec.img.credit||''));
 }
 var list=el('div','items'); sec.items.forEach(function(it){ list.appendChild(buildItem(sec,it)); }); s.appendChild(list);
 secEls[sec.id]=s; return s;
}
var progEls={};
order.forEach(function(p){
 var d=el('div','prog'); d.id='p-'+p;
 var nav=el('div','secnav');
 SECS.filter(function(s){return s.prog===p;}).forEach(function(sec){
  var b=el('button','secbtn',sec.title.replace(/^(Premiere|Topaz Video): /,'')); b.type='button';
  b.onclick=function(){ secEls[sec.id].scrollIntoView({behavior:'smooth',block:'start'}); };
  nav.appendChild(b);
 });
 d.appendChild(nav);
 SECS.filter(function(s){return s.prog===p;}).forEach(function(sec){ d.appendChild(buildSection(sec)); });
 main.appendChild(d); progEls[p]=d;
});
order.forEach(function(p){
 var b=el('button','tab',PROGS[p]); b.type='button'; b.setAttribute('role','tab'); b.dataset.p=p;
 b.onclick=function(){ setProg(p,true); }; tabsEl.appendChild(b);
});
function setProg(p,scroll){
 curProg=p; closeBubble();
 order.forEach(function(k){ progEls[k].classList.toggle('on',k===p); });
 Array.prototype.forEach.call(tabsEl.children,function(b){ b.setAttribute('aria-selected',b.dataset.p===p?'true':'false'); });
 if(scroll){ progEls[p].scrollIntoView({behavior:'smooth',block:'start'}); }
}
function jumpTo(it){
 setProg(it.sec.prog,false);
 var card=itemEls[it.id];
 card.classList.add('open'); card.firstChild.setAttribute('aria-expanded','true');
 var target = it.box ? hsEls[it.id] : card;
 setTimeout(function(){
  target.scrollIntoView({behavior:'smooth',block:'center'});
  if(it.box){
   setTimeout(function(){ openBubble(it,true); target.classList.add('pulse'); setTimeout(function(){target.classList.remove('pulse');},3200); },450);
  } else { card.classList.add('flash'); setTimeout(function(){card.classList.remove('flash');},3200); }
 },30);
}
document.addEventListener('click',function(e){ if(bubble && !bubble.contains(e.target)) closeBubble(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeBubble(); } });
// ---- search UI
var q=document.getElementById('q'), resEl=document.getElementById('results'), pf=document.getElementById('pf'), pfSel='all';
[['all','Wszędzie'],['st','Stabilizacja'],['pr','Premiere'],['tv','Topaz Video']].forEach(function(x){
 var b=el('button','chip',x[1]); b.type='button'; b.setAttribute('aria-pressed',x[0]==='all'?'true':'false'); b.dataset.p=x[0];
 b.onclick=function(){ pfSel=x[0]; Array.prototype.forEach.call(pf.children,function(c){ c.setAttribute('aria-pressed',c.dataset.p===pfSel?'true':'false'); }); runSearch(); };
 pf.appendChild(b);
});
function runSearch(){
 var v=q.value.trim(); resEl.innerHTML='';
 if(!v){ resEl.hidden=true; return; }
 var r=search(v,pfSel); resEl.hidden=false;
 if(!r.length){ resEl.appendChild(el('div','none','Nic nie znaleziono. Spróbuj innego słowa, np. „kolor”, „szum”, „eksport”.')); return; }
 r.slice(0,40).forEach(function(it){
  var b=el('button',null,it.n+'. '+it.label); b.type='button';
  b.appendChild(el('small',null,PROGS[it.sec.prog]+' › '+it.sec.title.replace(/^(Premiere|Topaz Video): /,'')+(it.box?'':' · tylko opis')));
  b.onclick=function(){ resEl.hidden=true; jumpTo(it); };
  resEl.appendChild(b);
 });
 if(r.length>40) resEl.appendChild(el('div','none','…i jeszcze '+(r.length-40)+'. Dopisz słowo, aby zawęzić.'));
}
q.addEventListener('input',runSearch);
q.addEventListener('keydown',function(e){ if(e.key==='Enter'){ var r=search(q.value,pfSel); if(r.length){ resEl.hidden=true; jumpTo(r[0]); } } if(e.key==='Escape'){ q.value=''; runSearch(); } });
document.getElementById('qclear').onclick=function(){ q.value=''; runSearch(); q.focus(); };
// ---- about
var nb={};
SECS.forEach(function(s){ var n=s.items.filter(function(i){return i.box;}).length; nb[s.prog]=(nb[s.prog]||0)+n; });
var about=document.getElementById('about');
about.innerHTML='';
about.appendChild(el('h2',null,'O poradniku, wersjach i źródłach'));
var ul=el('ul');
[
 'Liczba ramek na obrazkach: Stabilizacja – '+(nb.st||0)+', Premiere – '+(nb.pr||0)+', Topaz Video – '+(nb.tv||0)+'. Wszystkich pozycji z opisem (także bez obrazka): '+ALL.length+'.',
 'Premiere: opisy z dokumentacji Adobe (helpx.adobe.com). Zrzuty pochodzą z oficjalnych wpisów Adobe Community o Premiere 27.0 (okna: obszar roboczy, Properties, Effect Controls, Effects, Color mode). Strony pomocy Adobe nie dały się pobrać jako obrazy (zwróciły kod 403), więc okno eksportu to schemat narysowany według opisu z dokumentacji, a menu opisałem tekstem.',
 'Premiere 27.0 (z 10 listopada 2026) zastąpiło panel Lumetri Color trybem Color i panelem Properties. W starszych wersjach (26.x i wcześniejszych) jest klasyczny panel Lumetri Color — opisy suwaków pasują do obu.',
 'Topaz Video: opisy z dokumentacji docs.topazlabs.com, zrzuty stamtąd. Dokumentacja Topaz mówi, że Video AI 7.1.5 to ostatnia wersja starej aplikacji, a nowy program nazywa się „Topaz Video”. Wersję 7.1.6 potwierdzają tylko strony trzecie, więc układ u Ciebie może się nieco różnić od zrzutów.',
 'Ramki z przerywaną linią i dopiskiem „położenie orientacyjne” oznaczają miejsca, gdzie nie byłem pewien dokładnego położenia na obrazku.',
 'Wartości oznaczone jako „moja propozycja” lub „praktyka” to punkty startowe, nie dane z dokumentacji. Zawsze sprawdzaj na krótkim fragmencie.'
].forEach(function(t){ ul.appendChild(el('li',null,t)); });
about.appendChild(ul);
// ---- start
setProg('st',false);
var hash=(location.hash||'').replace('#','');
if(hash && progEls[hash]) setProg(hash,false);
function setTop(){ document.documentElement.style.setProperty('--topH','20px'); }
setTop();
})();
