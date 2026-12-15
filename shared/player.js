/* Έτοιμη Οικογένεια — player «slides με αφήγηση» πάνω σε SCORM 1.2
   Ήχος: audio/<slide-id>.mp3 (αν δεν υπάρχει, εμφανίζεται το κείμενο αφήγησης) */
(function(){
'use strict';

/* ---------- βοηθητικά ---------- */
function h(tag,a){
  var el=document.createElement(tag);
  if(a){for(var k in a){var v=a[k];if(v==null||v===false)continue;
    if(k==='class')el.className=v;else if(k==='html')el.innerHTML=v;else if(k==='text')el.textContent=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);else el.setAttribute(k,v===true?'':v);}}
  for(var i=2;i<arguments.length;i++)add(el,arguments[i]);
  return el;
}
function add(el,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(function(x){add(el,x)});else if(typeof c==='string'||typeof c==='number')el.appendChild(document.createTextNode(c));else el.appendChild(c);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
function qs(s,r){return(r||document).querySelector(s)}
function mmss(s){if(!isFinite(s))return '0:00';s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}

/* ---------- τοπική αποθήκευση (μόνο στον browser) ---------- */
var mem={},PFX='ec_';
var LS={
  get:function(k){try{var v=window.localStorage.getItem(PFX+k);return v===null?(mem[k]||null):v;}catch(e){return mem[k]||null;}},
  set:function(k,v){mem[k]=v;try{window.localStorage.setItem(PFX+k,v);}catch(e){}}
};
var Local={uid:'',
  get:function(k,d){var v=LS.get(this.uid+'_'+k);if(v==null)return d;try{return JSON.parse(v);}catch(e){return d;}},
  set:function(k,v){LS.set(this.uid+'_'+k,JSON.stringify(v));}};

/* ---------- SCORM 1.2 ---------- */
var api=null,on=false,t0=Date.now(),finished=false;
function findAPI(w){var n=0;while(w&&!w.API&&w.parent&&w.parent!==w&&n<12){w=w.parent;n++;}return w&&w.API?w.API:null;}
function fmt(ms){var s=Math.floor(ms/1000),H=Math.floor(s/3600),M=Math.floor(s%3600/60),S2=s%60;function p(n){return(n<10?'0':'')+n;}return(H>9999?9999:H)+':'+p(M)+':'+p(S2);}
var SC={
  init:function(){
    try{api=findAPI(window)||(window.opener?findAPI(window.opener):null);}catch(e){api=null;}
    if(api){try{on=String(api.LMSInitialize(''))==='true';}catch(e){on=false;}}
    if(on){var st=SC.get('cmi.core.lesson_status');if(!st||st==='not attempted'||st==='unknown')SC.set('cmi.core.lesson_status','incomplete');}
    return on;
  },
  get:function(k){if(on){try{return String(api.LMSGetValue(k));}catch(e){return '';}}return '';},
  set:function(k,v){if(on){try{api.LMSSetValue(k,String(v));}catch(e){}}},
  commit:function(){if(on){try{api.LMSCommit('');}catch(e){}}},
  end:function(done){
    if(!on||finished)return;finished=true;
    SC.set('cmi.core.session_time',fmt(Date.now()-t0));
    SC.set('cmi.core.exit',done?'':'suspend');
    SC.commit();try{api.LMSFinish('');}catch(e){}
  }
};

/* ---------- κατάσταση ---------- */
var CFG=null,SL=[],S={done:[],ok:0,tot:0,cur:0,finished:false},seen={};
var U={};  /* στοιχεία του UI */
var pref={cc:null,speed:1,auto:false,narr:true};
function pack(){var d='';for(var i=0;i<SL.length;i++)d+=S.done[i]?'1':'0';return JSON.stringify({d:d,o:S.ok,t:S.tot,f:S.finished?1:0});}
function load(){
  var raw=SC.get('cmi.core.suspend_data')||'';
  if(!raw){var l=Local.get('state',null);if(l)raw=JSON.stringify(l);}
  if(raw){try{var o=JSON.parse(raw);for(var i=0;i<o.d.length&&i<SL.length;i++)S.done[i]=o.d[i]==='1';S.ok=o.o|0;S.tot=o.t|0;S.finished=!!o.f;}catch(e){}}
  var p=Local.get('pref',null);if(p){for(var k in p)pref[k]=p[k];}
}
function save(){
  var p=pack();SC.set('cmi.core.suspend_data',p);SC.set('cmi.core.lesson_location',String(S.cur));SC.commit();
  try{Local.set('state',JSON.parse(p));}catch(e){}
}
function savePref(){Local.set('pref',pref);}
function doneCount(){var n=0;for(var i=0;i<SL.length;i++)if(S.done[i])n++;return n;}
function pct(){return S.tot?Math.round(100*S.ok/S.tot):100;}

/* ---------- μπλοκ ---------- */
var B={};
function ctxFor(i){
  var c={i:i,req:0,got:0,was:!!S.done[i],Local:Local,
    need:function(){c.req++;c.refresh();},
    ok:function(){c.got++;c.refresh();},
    record:function(id,ok){if(c.was||seen[id])return;seen[id]=1;S.tot++;if(ok)S.ok++;drawQbar();},
    refresh:function(){
      if(S.cur!==i)return;
      var ready=c.was||c.got>=c.req;
      if(U.next)U.next.disabled=!ready&&i<SL.length-1;
      U.hint.textContent=ready?'':'⏳ Για να συνεχίσεις: ολοκλήρωσε τη δραστηριότητα'+(c.req>1?' ('+Math.min(c.got,c.req)+'/'+c.req+')':'')+'.';
      if(U.task)updTask(ready,c);
      if(ready&&!S.done[i]&&!SL[i].final){S.done[i]=true;save();drawOutline();drawProg();drawQbar();}
    }};
  return c;
}
function block(b,c){
  var fn=B[b.t];if(!fn)return h('p',null,'[άγνωστο μπλοκ: '+esc(b.t)+']');
  var el=fn(b,c);if(el)el.classList.add('blk');return el;
}
B.text=function(b){return h('div',{class:'txt',html:b.html});};
B.big=function(b){return h('p',{class:'bigstmt',html:b.html});};
B.h=function(b){return h('h3',{class:'sub'},b.text);};
B.list=function(b){var l=h(b.ordered?'ol':'ul',{class:'lst stag'});b.items.forEach(function(x){l.appendChild(h('li',{html:x}));});return l;};
B.points=function(b){var l=h('ul',{class:'points stag'});b.items.forEach(function(x){l.appendChild(h('li',{html:x}));});return l;};
B.art=function(b){
  var f=h('figure',{class:'artbox'},h('div',{html:window.EC_ART?EC_ART.scene(b.name):''}));
  if(b.cap)f.appendChild(h('figcaption',{class:'small'},b.cap));return f;
};
B.hero=function(b){
  return h('div',{class:'hero'},h('div',{class:'herotxt',html:b.html}),h('figure',{class:'artbox'},h('div',{html:window.EC_ART?EC_ART.scene(b.art):''})));
};
B.cards=function(b){
  var w=h('div',{class:'cards stag n'+b.items.length});
  b.items.forEach(function(it,k){w.appendChild(h('div',{class:'card c'+(k%3)},it.icon&&window.EC_ART?h('div',{class:'cicon',html:EC_ART.icon(it.icon)}):null,it.tag?h('p',{class:'ctag'},it.tag):null,it.title?h('h3',null,it.title):null,h('div',{html:it.html||''})));});
  return w;
};
B.callout=function(b){
  return h('aside',{class:'callout '+(b.kind||'info')},b.title?h('p',{class:'ct'},b.title):null,h('div',{html:b.html}));
};
B.table=function(b){
  var t=h('table',{class:'tbl'});
  if(b.head)t.appendChild(h('thead',null,h('tr',null,b.head.map(function(x){return h('th',{html:x});}))));
  var tb=h('tbody');b.rows.forEach(function(r){tb.appendChild(h('tr',null,r.map(function(x,k){return h(k===0&&b.head?'th':'td',{html:x});})));});
  t.appendChild(tb);return h('div',{class:'tblwrap'},t);
};
B.accordion=function(b){
  var w=h('div',{class:'acc'});
  b.items.forEach(function(it){
    var d=h('details',{class:'accitem'},h('summary',null,it.q),h('div',{class:'accbody',html:it.html}));
    if(b.single)d.addEventListener('toggle',function(){if(d.open)[].forEach.call(w.children,function(x){if(x!==d)x.open=false;});});
    w.appendChild(d);
  });return w;
};
B.tabs=function(b){
  var w=h('div',{class:'tabs'}),bar=h('div',{class:'tabbar',role:'tablist'}),pn=h('div',{class:'tabpanel',role:'tabpanel',tabindex:'0'});
  function show(k){[].forEach.call(bar.children,function(x,j){x.setAttribute('aria-selected',String(j===k));});pn.innerHTML=b.items[k].html;}
  b.items.forEach(function(it,k){var t=h('button',{type:'button',role:'tab','aria-selected':'false',class:'tab'},it.label);t.addEventListener('click',function(){show(k);});bar.appendChild(t);});
  w.appendChild(bar);w.appendChild(pn);show(0);return w;
};
B.flip=function(b,c){
  var w=h('div',{class:'flips'}),n=0,need=b.cards.length;
  if(b.req)c.need();
  b.cards.forEach(function(cd){
    var f=h('button',{type:'button',class:'flip','aria-pressed':'false'},
      h('span',{class:'fr'},h('b',{class:'big'},cd.front),cd.sub?h('small',null,cd.sub):null),h('span',{class:'bk'},cd.back));
    var once=false;
    f.addEventListener('click',function(){var p=f.getAttribute('aria-pressed')==='true';f.setAttribute('aria-pressed',String(!p));f.classList.toggle('on');
      if(!once){once=true;n++;if(b.req&&n===need)c.ok();}});
    w.appendChild(f);
  });
  return h('div',null,b.prompt?h('p',{class:'small'},b.prompt):null,w);
};
B.steps=function(b){
  var ol=h('ol',{class:'stepsl'});
  b.items.forEach(function(it,k){
    var btn=h('button',{type:'button',class:'tick','aria-pressed':'false'},'Έγινε');
    btn.addEventListener('click',function(){var on2=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(on2));btn.textContent=on2?'✓ Έγινε':'Έγινε';li.classList.toggle('ok',on2);});
    var li=h('li',null,h('span',{class:'sn'},String(k+1)),h('div',{class:'sb'},h('b',null,it.title),h('div',{html:it.html}),btn));
    ol.appendChild(li);
  });return ol;
};
B.choice=function(b,c){
  var done=false,missed=false,wrap=h('div',{class:'quiz'}),list=h('div',{class:'opts'}),fb=h('div',{'aria-live':'polite'});
  if(b.req!==false)c.need();
  if(b.pre)wrap.appendChild(h('div',{html:b.pre}));
  wrap.appendChild(h('p',{class:'qtext'},b.no?h('span',{class:'qno'},String(b.no)):null,h('b',null,b.q)));
  (b.fixed?b.opts:shuffle(b.opts)).forEach(function(op){
    var bt=h('button',{class:'opt',type:'button'},op.t);
    bt.addEventListener('click',function(){
      if(done)return;
      if(op.ok){
        done=true;bt.className+=' right';if(b.scored)c.record(b.id,!missed);
        [].forEach.call(list.children,function(x){x.disabled=true;});
        fb.innerHTML='';fb.appendChild(h('div',{class:'fb ok'},h('b',null,'Ναι. '),op.why||''));
        if(b.gen)fb.appendChild(h('div',{class:'fb info'},b.gen));
        if(b.req!==false)c.ok();
      }else{
        missed=true;if(b.scored)c.record(b.id,false);bt.className+=' wrong';bt.disabled=true;
        fb.innerHTML='';fb.appendChild(h('div',{class:'fb no'},h('b',null,'Όχι ακριβώς. '),op.why||'Δοκίμασε ξανά.'));
      }
    });
    list.appendChild(bt);
  });
  wrap.appendChild(list);wrap.appendChild(fb);return wrap;
};
B.sorter=function(b,c){
  var cards=shuffle(b.cards),i=0,first=0,miss=[],box=h('div',{class:'sorter'});
  if(b.req!==false)c.need();
  function draw(){
    box.innerHTML='';
    if(i>=cards.length)return summary();
    var cd=cards[i],bk=h('div',{class:'bkts'}),fb=h('div',{'aria-live':'polite'}),dk=h('div',{class:'deck'});
    cards.forEach(function(x,k){dk.appendChild(h('i',{class:k===i?'now':(x.r===1?'ok':x.r===0?'no':'')}));});
    b.buckets.forEach(function(bu){
      var bt=h('button',{class:'opt',type:'button','data-b':bu.k},bu.t);
      bt.addEventListener('click',function(){
        if(cd.r!=null)return;var ok=bu.k===cd.b;cd.r=ok?1:0;if(ok)first++;else miss.push(cd);
        if(b.scored)c.record(b.id+'_'+i,ok);
        [].forEach.call(bk.children,function(x){x.disabled=true;if(x.getAttribute('data-b')===cd.b)x.className+=' right';else if(x===bt&&!ok)x.className+=' wrong';});
        var right=b.buckets.filter(function(z){return z.k===cd.b;})[0].t;
        fb.appendChild(h('div',{class:'fb '+(ok?'ok':'no')},h('b',null,ok?'Σωστά. ':'Όχι ακριβώς, εδώ ταιριάζει: «'+right+'». '),cd.why||''));
        fb.appendChild(h('div',{class:'row end',style:'margin-top:10px'},h('button',{class:'btn primary',type:'button',onclick:function(){i++;draw();}},i===cards.length-1?'Δες τη σύνοψη':'Επόμενη κάρτα')));
      });
      bk.appendChild(bt);
    });
    box.appendChild(dk);if(b.prompt)box.appendChild(h('p',{class:'small'},b.prompt));
    box.appendChild(h('div',{class:'scard'},cd.t));box.appendChild(bk);box.appendChild(fb);
  }
  function summary(){
    box.appendChild(h('div',{class:'fb info'},h('b',null,'Με την πρώτη: '+first+' από '+cards.length+'. '),miss.length?'Δες παρακάτω όσα αξίζει να θυμάσαι.':'Όλες σωστές.'));
    if(miss.length){var ul=h('ul',{class:'small'});miss.forEach(function(m){ul.appendChild(h('li',null,h('b',null,m.t+' '),'→ '+m.why));});box.appendChild(ul);}
    box.appendChild(h('button',{class:'btn',type:'button',style:'margin-top:10px',onclick:function(){cards=shuffle(cards);cards.forEach(function(x){delete x.r;});i=0;first=0;miss=[];draw();}},'Ξανά'));
    if(b.req!==false&&!box.__d){box.__d=1;c.ok();}
  }
  draw();return box;
};
B.custom=function(b,c){return b.render(c);};
B.quizresult=function(b){
  var n=b.total||S.tot,p=n?Math.round(100*S.ok/n):0,bar=h('div',{class:'rbar'});
  for(var k=0;k<n;k++)bar.appendChild(h('i',{class:k<S.ok?'on':''}));
  var msg=p>=80?'Πολύ καλά. Έχεις καθαρή εικόνα του σχεδίου και είσαι έτοιμος να το εφαρμόσεις με την οικογένειά σου.':p>=50?'Καλή βάση. Αν κάποια σχόλια σε παρέπεμπαν σε μέρος που θέλεις να ξαναδείς, μπορείς να γυρίσεις από το μενού.':'Αυτό το κουίζ δεν είναι εξέταση. Αξίζει μια δεύτερη ματιά στα '+(b.parts||'μέρη 1–6')+' από το μενού, και μετά προχωράς όταν νιώσεις έτοιμος.';
  return h('div',{class:'qres'},h('p',{class:'qresl'},'Το αποτέλεσμά σου'),h('p',{class:'qresn'},h('b',null,String(S.ok)),' από '+n),bar,h('p',{class:'qresm'},msg),
    h('p',{class:'small'},'Μετράει η πρώτη σου απάντηση σε κάθε ερώτηση. Το αποτέλεσμα περνά στο Moodle όταν ολοκληρώσεις όλο το μάθημα.'),
    h('div',{class:'row'},h('button',{class:'btn',type:'button',onclick:function(){goId(b.back||'p1_1');}},b.backLabel||'Ξαναδές τα μέρη 1–6')));
};

/* ---------- ήχος ---------- */
var A={a:null,has:false,id:null};
function audioStop(){if(A.a){try{A.a.pause();}catch(e){}A.a.onended=A.a.ontimeupdate=A.a.onerror=A.a.onloadedmetadata=A.a.onplay=A.a.onpause=null;A.a=null;}}
function setPlayUI(playing){
  U.play.setAttribute('aria-pressed',String(playing));
  U.play.textContent=!A.has?'♪':(playing?'❚❚':'▶');
  U.play.setAttribute('aria-label',!A.has?'Δεν υπάρχει αφήγηση σε αυτό το slide':(playing?'Παύση αφήγησης':'Αναπαραγωγή αφήγησης'));
  U.play.classList.toggle('off',!A.has);
}
function audioLoad(sl){
  audioStop();A.has=false;A.id=sl.id;
  U.seek.value=0;U.seek.disabled=true;U.time.textContent='';setPlayUI(false);showCC();
  var a=new Audio();a.preload='auto';a.src='audio/'+sl.id+'.mp3';a.playbackRate=pref.speed;
  A.a=a;
  a.onloadedmetadata=function(){if(A.a!==a)return;A.has=true;U.seek.disabled=false;U.seek.max=String(Math.floor(a.duration)||0);U.time.textContent='0:00 / '+mmss(a.duration);setPlayUI(false);showCC();
    if(pref.narr){var p=a.play();if(p&&p.catch)p.catch(function(){setPlayUI(false);});}};
  a.onplay=function(){if(A.a===a)setPlayUI(true);};
  a.onpause=function(){if(A.a===a)setPlayUI(false);};
  a.ontimeupdate=function(){if(A.a!==a)return;U.seek.value=String(Math.floor(a.currentTime));U.time.textContent=mmss(a.currentTime)+' / '+mmss(a.duration);};
  a.onended=function(){if(A.a!==a)return;setPlayUI(false);
    if(pref.auto&&!U.next.disabled&&S.cur<SL.length-1)setTimeout(function(){if(A.a===a)go(S.cur+1);},700);};
  a.onerror=function(){if(A.a===a){A.has=false;setPlayUI(false);showCC();}};
}
function showCC(){
  var sl=SL[S.cur],want=A.has&&(pref.cc===null?false:pref.cc);
  U.cc.classList.toggle('hide',!want||!sl.narr);
  U.ccb.style.display=A.has?'':'none';
  U.ccb.setAttribute('aria-pressed',String(!!want));
  U.cctxt.textContent=sl.narr||'';
  U.cclab.textContent=A.has?'Κείμενο αφήγησης':'Κείμενο αφήγησης (η ηχογράφηση προστίθεται αργότερα)';
}

/* ---------- UI ---------- */
function drawProg(){
  U.count.textContent=(S.cur+1)+' / '+SL.length;
  U.bar.style.width=Math.round(100*doneCount()/SL.length)+'%';
  U.pct.textContent=doneCount()+' από '+SL.length+' slides';
}
function drawOutline(){
  U.outline.innerHTML='';
  CFG.sections.forEach(function(sec){
    var items=[];SL.forEach(function(sl,i){if(sl.sec===sec.key)items.push(i);});
    if(!items.length)return;
    var d=0;items.forEach(function(i){if(S.done[i])d++;});
    var det=h('details',{class:'osec'+(sec.quiz?' isq':'')},h('summary',null,h('span',{class:'ono'+(d===items.length?' ok':'')},d===items.length?'✓':(sec.no==null?'•':String(sec.no))),h('span',{class:'olab'},sec.label,sec.quiz?h('em',{class:'qtag'},'ΚΟΥΙΖ'):null),h('small',null,d+'/'+items.length)));
    var ul=h('ul',{class:'olist'});
    items.forEach(function(i){
      var bt=h('button',{type:'button',class:'oi'+(S.done[i]?' done':'')+(i===S.cur?' cur':''),'aria-current':i===S.cur?'page':null},h('span',{class:'oc'},S.done[i]?'✓':''),SL[i].title,SL[i].__act?h('span',{class:'oact',title:'Διαδραστική δραστηριότητα'},'✋'):null);
      bt.addEventListener('click',function(){go(i);closeMenu();});ul.appendChild(h('li',null,bt));
    });
    det.appendChild(ul);
    if(items.indexOf(S.cur)>-1)det.open=true;
    U.outline.appendChild(det);
  });
}
function drawQbar(){
  var sl=SL[S.cur];if(!U.qbar||!sl||!sl.qno)return;
  U.qbar.innerHTML='';
  var pips=h('div',{class:'pips'});
  for(var k=1;k<=sl.qtot;k++){var ix=-1;SL.forEach(function(x,j){if(x.id===(sl.qpre||'p9_')+k)ix=j;});
    pips.appendChild(h('i',{class:(k===sl.qno?'now ':'')+(ix>=0&&S.done[ix]?'dn':''),title:'Ερώτηση '+k}));}
  U.qbar.appendChild(h('span',{class:'qlab'},'Ερώτηση '+sl.qno+' από '+sl.qtot));
  U.qbar.appendChild(pips);
  U.qbar.appendChild(h('span',{class:'qscore'},'Σωστές με την πρώτη: ',h('b',null,S.ok+' από '+S.tot)));
}
function closeMenu(){document.body.classList.remove('menu');}


function probeActs(){
  var keep=S.cur;S.cur=-1;
  var qk={};CFG.sections.forEach(function(x){if(x.quiz)qk[x.key]=1;});
  SL.forEach(function(sl,i){
    sl.__act=false;
    if(sl.final||qk[sl.sec])return;
    var c=ctxFor(i);c.was=false;
    try{var box=h('div',null);(sl.blocks||[]).forEach(function(b){box.appendChild(block(b,c));});sl.__act=c.req>0;}
    catch(e){sl.__act=isAct(sl,null);}
  });
  S.cur=keep;
}
function isAct(sl,sec){
  if(sl.final||(sec&&sec.quiz))return false;
  return (sl.blocks||[]).some(function(b){
    if(b.noact)return false;
    return b.t==='sorter'||b.t==='custom'||(b.t==='choice'&&b.req!==false)||(b.t==='flip'&&b.req);
  });
}
function taskText(sl,body){
  if(sl.do)return sl.do;
  var q=function(x){return body.querySelector(x);};
  if(q('.hsw'))return 'Πάτησε τους αριθμημένους κύκλους πάνω στην εικόνα. Ο μετρητής από κάτω δείχνει πόσα σημεία πρέπει να ανοίξεις.';
  if(q('.seqlog'))return 'Πάτα τα βήματα ένα-ένα, με τη σωστή σειρά. Αν κάνεις λάθος, παίρνεις υπόδειξη.';
  if(q('.witems'))return 'Για κάθε γραμμή πάτα μία από τις τρεις ενδείξεις: Έτοιμο, Θέλει δουλειά ή Δεν ξέρω ακόμη.';
  if(q('.proto textarea'))return 'Γράψε σύντομα στα πεδία. Συμπλήρωσε όσα ζητά το μήνυμα στο τέλος της φόρμας.';
  if(q('#cwho'))return 'Διάλεξε από τις τρεις λίστες και πάτα «Πρόσθεσε στον κύκλο». Χρειάζονται τουλάχιστον δύο.';
  if(q('#dr0'))return 'Τσέκαρε τουλάχιστον τέσσερις δοκιμές και διάλεξε μήνα για την καθεμία.';
  if(q('#nx'))return 'Τσέκαρε ό,τι ισχύει ήδη στο σπίτι σου και διάλεξε το επόμενο βήμα σου.';
  var bl=(sl.blocks||[]).filter(function(b){return b.t==='choice'||b.t==='sorter'||b.t==='custom'||b.t==='flip';})[0];
  var t=bl&&bl.t;
  if(t==='choice')return 'Διάλεξε μία απάντηση. Αν κάνεις λάθος, θα δεις γιατί και θα δοκιμάσεις ξανά.';
  if(t==='sorter')return 'Διάβασε κάθε κάρτα και πάτα την απάντηση που ταιριάζει. Υπάρχουν πολλές κάρτες, η μία μετά την άλλη.';
  if(t==='flip')return 'Πάτησε κάθε κάρτα για να τη γυρίσεις και να δεις την απάντηση.';
  if(t==='custom')return 'Κάνε τη δραστηριότητα παρακάτω και πάτα το κουμπί στο τέλος της, αν υπάρχει.';
  return '';
}
function mkTask(sl,sec,body,c){
  if(sl.final||(sec&&sec.quiz))return null;
  var req=c.req>0,txt='',lab='ΔΡΑΣΤΗΡΙΟΤΗΤΑ';
  if(req)txt=taskText(sl,body);
  else{
    if(sl.do)txt=sl.do;
    else if(body.querySelector('.flips'))txt='Πάτησε τις κάρτες για να τις γυρίσεις.';
    else if(body.querySelector('.acc,details'))txt='Πάτησε τις ερωτήσεις για να ανοίξουν.';
    else if(body.querySelector('.tabs'))txt='Πάτησε τις καρτέλες για να δεις περισσότερα.';
    if(!txt)return null;lab='ΜΠΟΡΕΙΣ ΝΑ ΔΟΚΙΜΑΣΕΙΣ';
  }
  if(!txt)return null;
  var st=h('span',{class:'ts','aria-live':'polite'},req?'Εκκρεμεί':'Προαιρετικό');
  return h('div',{class:'task '+(req?'req':'optn'),role:'note'},h('span',{class:'ti','aria-hidden':'true'},req?'✋':'👆'),h('div',{class:'tb'},h('b',{class:'tl'},lab),h('span',{class:'tt'},txt)),st);
}
function updTask(ready,c){
  var t=U.task;if(!t||!t.classList.contains('req'))return;
  t.classList.toggle('done',!!ready);
  var st=t.querySelector('.ts');if(st)st.textContent=ready?'✓ Ολοκληρώθηκε':(c.req>1?'Εκκρεμεί '+Math.min(c.got,c.req)+'/'+c.req:'Εκκρεμεί');
}
function go(i){
  if(i<0||i>=SL.length)return;
  S.cur=i;save();
  var sl=SL[i],c=ctxFor(i);
  U.stage.scrollTop=0;
  U.slide.innerHTML='';U.slide.classList.remove('in');
  var sec=CFG.sections.filter(function(x){return x.key===sl.sec;})[0]||{};
  U.slide.classList.toggle('isquiz',!!sec.quiz);
  U.slide.appendChild(h('p',{class:'kick'},sec.quiz?h('span',{class:'qbadge'},'Τελικό κουίζ'):null,(sec.no!=null?'Μέρος '+sec.no+' · ':'')+(sec.label||'')));
  U.slide.appendChild(h('h1',null,sl.title));
  U.qbar=null;
  if(sl.qno){U.qbar=h('div',{class:'qbar'});U.slide.appendChild(U.qbar);drawQbar();}
  var body=h('div',{class:'sbody'});U.slide.appendChild(body);
  U.hint.textContent='';U.task=null;
  U.prev.disabled=i===0;
  U.next.disabled=false;
  if(sl.final){finalSlide(body,c);}
  else{(sl.blocks||[]).forEach(function(b){body.appendChild(block(b,c));});}
  var tk=mkTask(sl,sec,body,c);if(tk){U.task=tk;U.slide.insertBefore(tk,body);}
  c.refresh();
  if(!sl.final&&c.req===0&&!S.done[i]){S.done[i]=true;save();}
  drawProg();drawOutline();audioLoad(sl);
  U.next.textContent=i===SL.length-1?'Τέλος':'Επόμενο ▶';
  U.next.style.visibility=i===SL.length-1?'hidden':'visible';
  void U.slide.offsetWidth;U.slide.classList.add('in');
  try{U.slide.focus({preventScroll:true});}catch(e){}
}
function finalSlide(body,c){
  var miss=[];SL.forEach(function(sl,i){if(!sl.final&&!S.done[i])miss.push(i);});
  if(miss.length){
    body.appendChild(h('div',{class:'blk callout warn'},h('p',{class:'ct'},'Έμειναν '+miss.length+' slides'),
      h('p',null,'Για να ολοκληρωθεί το μάθημα, πήγαινε στα slides που λείπουν:')));
    var ul=h('ul',{class:'lst blk'});
    miss.forEach(function(i){var a=h('button',{type:'button',class:'btn ghost',style:'min-height:36px;padding:4px 12px;margin:3px 0',onclick:function(){go(i);}},SL[i].title);ul.appendChild(h('li',null,a));});
    body.appendChild(ul);return;
  }
  if(!S.finished){
    S.finished=true;
    SC.set('cmi.core.score.min','0');SC.set('cmi.core.score.max','100');SC.set('cmi.core.score.raw',String(pct()));
    SC.set('cmi.core.lesson_status','completed');
  }
  S.done[SL.length-1]=true;save();drawProg();drawOutline();
  body.appendChild(h('div',{class:'blk finbig'},h('p',{class:'bigq'},'Ολοκλήρωσες το μάθημα της Ενότητας '+(CFG.no||1)+'.'),
    S.tot>0?h('p',null,'Στα σενάρια, με την πρώτη απάντηση: ',h('b',null,S.ok+' από '+S.tot+' ('+pct()+'%)'),'. Δεν χρειάζεται να είναι τέλειο. Αυτό που μετράει είναι τι κρατάς.'):null));
  if(CFG.finExtra)CFG.finExtra(body,{Local:Local,S:S,again:function(){S.done=[];S.ok=0;S.tot=0;S.finished=false;seen={};go(0);}});
  window.__finished=true;
}

function build(){
  var root=qs('#app');root.innerHTML='';
  U.count=h('span',{class:'cnt'});U.pct=h('span',{class:'pct'});U.bar=h('i');
  var menuBtn=h('button',{type:'button',class:'iconbtn','aria-label':'Μενού περιεχομένων',onclick:function(){document.body.classList.toggle('menu');}},'☰');
  var top=h('header',{class:'top'},menuBtn,h('div',{class:'ttl'},h('b',null,CFG.title),h('small',null,CFG.kicker)),U.count,
    h('div',{class:'pb','aria-hidden':'true'},U.bar));
  U.outline=h('div',{class:'outline'});
  var side=h('nav',{class:'side','aria-label':'Περιεχόμενα'},h('div',{class:'sidehead'},h('p',{class:'kick'},CFG.kicker),h('p',{class:'bt'},CFG.title),U.pct),U.outline,
    h('p',{class:'small side-src'},'ΙΝΕΚΑ · ό,τι γράφεις μένει στον browser σου.'));
  U.slide=h('article',{class:'slide',tabindex:'-1'});
  U.stage=h('main',{class:'stage',id:'main'},U.slide,
    h('p',{class:'src'},h('b',null,'Πηγές: '),CFG.sources,'. Ελέγχθηκε: '+(CFG.checked||'26/11/2026')+'. Εκπαιδευτικό υλικό ΙΝΕΚΑ· δεν αποτελεί επίσημη οδηγία της Πολιτικής Προστασίας και δεν υποκαθιστά τις οδηγίες των Αρχών. Σε έκτακτη ανάγκη καλείς το 112.'));
  U.cclab=h('p',{class:'cclab'});U.cctxt=h('p',{class:'cctxt'});
  U.cc=h('section',{class:'cc hide','aria-label':'Κείμενο αφήγησης'},U.cclab,U.cctxt);
  U.hint=h('p',{class:'hint small','aria-live':'polite'});
  U.prev=h('button',{type:'button',class:'cbtn',onclick:function(){go(S.cur-1);}},'◀ Πίσω');
  U.next=h('button',{type:'button',class:'cbtn primary',onclick:function(){go(S.cur+1);}},'Επόμενο ▶');
  U.play=h('button',{type:'button',class:'cbtn round',onclick:function(){
    if(!A.has||!A.a)return;
    if(A.a.paused){pref.narr=true;savePref();var p=A.a.play();if(p&&p.catch)p.catch(function(){});}else{A.a.pause();pref.narr=false;savePref();}
  }},'♪');
  U.seek=h('input',{type:'range',class:'seek',min:'0',max:'0',value:'0','aria-label':'Θέση αφήγησης',disabled:true});
  U.seek.addEventListener('input',function(){if(A.a&&A.has)A.a.currentTime=Number(U.seek.value);});
  U.time=h('span',{class:'time small'});
  U.ccb=h('button',{type:'button',class:'cbtn small','aria-pressed':'false','aria-label':'Εμφάνιση κειμένου αφήγησης',onclick:function(){var cur=pref.cc===null?(!A.has&&window.innerWidth>900):pref.cc;pref.cc=!cur;savePref();showCC();}},'Κείμενο');
  var speeds=[1,1.25,1.5,0.85];
  U.spd=h('button',{type:'button',class:'cbtn small','aria-label':'Ταχύτητα αφήγησης',onclick:function(){var k=(speeds.indexOf(pref.speed)+1)%speeds.length;pref.speed=speeds[k];savePref();U.spd.textContent=pref.speed+'×';if(A.a)A.a.playbackRate=pref.speed;}},pref.speed+'×');
  U.autob=h('button',{type:'button',class:'cbtn small','aria-pressed':String(!!pref.auto),title:'Μετά το τέλος της αφήγησης προχωρά αυτόματα, όταν δεν υπάρχει δραστηριότητα',onclick:function(){pref.auto=!pref.auto;savePref();U.autob.setAttribute('aria-pressed',String(pref.auto));}},'Αυτόματα');
  var ctr=h('footer',{class:'ctrl'},h('div',{class:'ctrl-main'},U.prev,U.play,h('div',{class:'seekwrap'},U.seek,U.time),U.ccb,U.spd,U.autob,U.next),U.hint);
  root.appendChild(top);root.appendChild(h('div',{class:'main'},side,h('div',{class:'col'},U.stage,U.cc,ctr)));
  root.appendChild(h('div',{class:'scrim',onclick:closeMenu}));root.appendChild(h('div',{id:'printArea'}));
  document.addEventListener('keydown',function(e){
    var t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowRight'&&!U.next.disabled&&S.cur<SL.length-1)go(S.cur+1);
    else if(e.key==='ArrowLeft')go(S.cur-1);
  });
}

function start(cfg){
  CFG=cfg;SL=cfg.slides;Local.uid=cfg.id;document.body.setAttribute('data-theme',cfg.theme||'sage');
  document.title=cfg.title+' — Έτοιμη Οικογένεια';
  SC.init();load();build();
  probeActs();
  var first=0;while(first<SL.length-1&&S.done[first])first++;
  go(first);
  window.addEventListener('pagehide',function(){SC.end(S.finished);});
  window.addEventListener('beforeunload',function(){SC.end(S.finished);});
}
function goId(id){for(var i=0;i<SL.length;i++)if(SL[i].id===id){go(i);return;}}
function print(html){var p=qs('#printArea');p.innerHTML=html;try{window.print();}catch(e){}}
function download(name,text){try{var bl=new Blob(['﻿'+text],{type:'text/plain;charset=utf-8'});var a=h('a',{href:URL.createObjectURL(bl),download:name});document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a);},300);}catch(e){}}
function copy(text,btn){
  function ok(){if(btn){var o=btn.textContent;btn.textContent='Αντιγράφηκε';setTimeout(function(){btn.textContent=o;},1500);}}
  function fb(){var t=h('textarea',{style:'position:fixed;left:-999px'});t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(t);}
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,fb);return;}}catch(e){}
  fb();
}
window.EC={slides:function(){return SL;},start:start,go:go,goId:goId,h:h,esc:esc,shuffle:shuffle,Local:Local,print:print,download:download,copy:copy,state:S};
})();
