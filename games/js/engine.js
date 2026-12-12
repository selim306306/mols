(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var T=function(k,v){return (window.KijiI18n?window.KijiI18n.T(k,v):k)};
var CL=function(){return (window.KijiI18n?window.KijiI18n.contentLang():'ar')};
var DIR=function(){return (window.KijiI18n?window.KijiI18n.dir():'rtl')};
var AC=null;
function tone(f,d,t){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=.12;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}
var VOICES=[];
function warm(){try{if(window.speechSynthesis){VOICES=speechSynthesis.getVoices()||[]}}catch(e){}}
if(window.speechSynthesis){warm();try{speechSynthesis.addEventListener('voiceschanged',warm)}catch(e){speechSynthesis.onvoiceschanged=warm}}
function voicesFor(l){var p=(l||'ar').slice(0,2).toLowerCase();return VOICES.filter(function(v){return (v.lang||'').toLowerCase().indexOf(p)===0})}
var K={
 rnd:function(n){return Math.floor(Math.random()*n)},
 shuffle:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=K.rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a},
 pick:function(a,n){return K.shuffle(a).slice(0,n)},
 good:function(){tone(660,.15);setTimeout(function(){tone(880,.2)},120);if(navigator.vibrate)try{navigator.vibrate(20)}catch(e){}},
 bad:function(){tone(220,.25,'triangle')},
 hasSpeech:function(){warm();var l=CL();if(!window.speechSynthesis)return false;if(!VOICES.length)return true;return voicesFor(l).length>0},
 say:function(t){try{if(!window.speechSynthesis)return false;warm();var l=CL();if(VOICES.length&&!voicesFor(l).length)return false;var u=new SpeechSynthesisUtterance(t);u.lang={ar:'ar-SA',en:'en-US',fr:'fr-FR',de:'de-DE',es:'es-ES'}[l]||'ar-SA';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){return false}},
 lang:function(){return window.KijiI18n?window.KijiI18n.lang():'ar'},
 setLang:function(v){if(window.KijiI18n)window.KijiI18n.setLang(v)},
 num:function(n){var s=String(n);if(K.lang()!=='ar')return s;return s.replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})},
 store:{get:function(k,d){try{var v=localStorage.getItem('kiji.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('kiji.'+k,JSON.stringify(v))}catch(e){}}}
};
var ROUNDS=5;
function sess(id,l){return K.store.get('sess.'+id+'.'+l,0)}
function unlocked(id,l){return l===0||K.store.get('teacher',false)||sess(id,l-1)>=3}
function stars(n){var s='';for(var i=0;i<ROUNDS;i++)s+=i<n?'★':'☆';return s}
function shell(def,level,extra){
 var r=$('#app');
 r.innerHTML='<div class="stage"><div class="bar"><span>'+T('ui_round')+' <b id="rn"></b></span><span class="stars" id="st"></span></div>'+
 '<div class="lv" id="lv"></div><div id="gate" role="status"></div><div id="body"></div></div><div class="note">'+(def.noteKey?T(def.noteKey):(def.note||''))+'</div>'+
 '<div class="win" id="win"><div><div class="big">🌟</div><h2>'+T('ui_win')+'</h2><p id="wt"></p><button class="btn pri" id="again">'+T('ui_again')+'</button> <a class="btn" href="index.html">'+T('ui_back')+'</a></div></div>';
 if(def.t==='custom'){$('#lv').style.display='none';$('.bar').style.display='none'}
 var lv=$('#lv');
 [['ui_easy',0],['ui_mid',1],['ui_hard',2]].forEach(function(x){var ok=unlocked(def.id,x[1]);var b=document.createElement('button');b.className='btn'+(x[1]===level?' on':'');b.textContent=(ok?'':'🔒 ')+T(x[0]);b.onclick=function(){
  if(!ok){$('#gate').innerHTML='<div class="note">'+T('ui_locked',{a:K.num(sess(def.id,x[1]-1))})+'</div>';return}
  K.store.set('lvl.'+def.id,x[1]);start(def,x[1])};lv.appendChild(b)});
 if(def.t!=='custom'){
  var t=document.createElement('button');t.className='btn';t.textContent=K.store.get('teacher',false)?T('ui_teacher_on'):T('ui_teacher');t.onclick=function(){
   if(K.store.get('teacher',false)){K.store.set('teacher',false);start(def,level);return}
   var a=3+K.rnd(6),c=4+K.rnd(5),right=a*c,o=K.shuffle([right,right+a,right-c]);
   $('#gate').innerHTML='<div class="prompt" style="font-size:16px">'+T('ui_teacher_q')+' '+K.num(a)+' × '+K.num(c)+' = ؟</div><div class="lv" id="go"></div>';
   o.forEach(function(v){var b=document.createElement('button');b.className='btn';b.textContent=K.num(v);b.onclick=function(){if(v===right){K.store.set('teacher',true);start(def,level)}else{$('#gate').innerHTML=''}};$('#go').appendChild(b)})};
  lv.appendChild(t);
 }
 var CYC=(window.KijiI18n?KijiI18n.LANGS:['ar','en','fr','de']),LB=(window.KijiI18n?KijiI18n.LB:{});
 var lb=document.createElement('button');lb.className='btn langbtn';lb.textContent=LB[K.lang()]||'ع';
 lb.setAttribute('aria-label',T('ui_lang')+': '+(LB[K.lang()]||'ع'));
 lb.title=T('ui_lang')+': عربي / English / Français / Deutsch / Español';
 lb.onclick=function(){var i=CYC.indexOf(K.lang());K.setLang(CYC[(i+1)%CYC.length]);start(def,level)};
 lv.appendChild(lb);
 $('#again').onclick=function(){start(def,level)};
}
function finish(def,score,level){
 var cl=K.store.get('lvl.'+def.id,0);level=(level==null?cl:level);K.store.set('sess.'+def.id+'.'+level,sess(def.id,level)+1);
 var best=K.store.get('best.'+def.id,0);if(score>best)K.store.set('best.'+def.id,score);
 $('#wt').textContent=T('ui_score',{n:K.num(score),m:K.num(ROUNDS)});$('#win').className='win on';K.good();
}
function start(def,level){
 level=level==null?K.store.get('lvl.'+def.id,0):level;
 if(!unlocked(def.id,level))level=0;
 shell(def,level);
 if(def.t==='maze')return maze(def,level);
 if(def.t==='custom')return def.run($('#body'),K,level);
 var t={choose:choose,match:match,order:order,memory:memory,tap:tap,simon:simon}[def.t];t(def,level);
}
function choose(def,level){
 var i=0,score=0;
 (function next(){
  if(i>=ROUNDS)return finish(def,score,level);
  $('#rn').textContent=K.num(i+1)+'/'+K.num(ROUNDS);$('#st').textContent=stars(score);
  var q=def.gen(level),b=$('#body'),done=false,fails=0;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div>'+(q.show?'<div class="big">'+q.show+'</div>':'')+(q.say?'<button class="btn" id="spk">'+T('ui_speak')+'</button>':'')+'<div class="opts"></div>';
  var o=$('.opts',b);
  if(q.say){var sp=$('#spk');sp.onclick=function(){if(!K.say(q.say)){sp.textContent=T('ui_sound_na')}}}
  K.shuffle(q.options).forEach(function(op){var e=document.createElement('button');e.className='opt';e.innerHTML=op.h;if(window.__KT)e.dataset.ok=op.ok?1:0;e.onclick=function(){
   if(done)return;
   if(op.ok){done=true;e.className='opt good';K.good();if(fails===0)score++;setTimeout(function(){i++;next()},650)}
   else{fails++;e.className='opt bad';K.bad()}};o.appendChild(e)});
 })();
}
function match(def,level){
 var i=0,score=0;
 (function next(){
  if(i>=3){var sc=Math.round(score/3*ROUNDS);return finish(def,sc,level)}
  $('#rn').textContent=K.num(i+1)+'/'+K.num(3);$('#st').textContent=stars(Math.round(score/3*ROUNDS));
  var q=def.gen(level),b=$('#body'),sel=null,left=q.pairs.length,fails=0;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div><div class="two"><div class="col" id="L"></div><div class="col" id="R"></div></div>';
  var L=$('#L'),R=$('#R');
  function mk(par,h,id,side){var e=document.createElement('button');e.className='opt';e.innerHTML=h;e.dataset.id=id;e.dataset.side=side;e.onclick=function(){
    if(e.classList.contains('done'))return;
    if(sel&&sel.dataset.side===side){sel.classList.remove('sel');sel=null}
    if(!sel){sel=e;e.classList.add('sel');return}
    var a=sel;sel=null;a.classList.remove('sel');
    if(a.dataset.id===e.dataset.id){a.className='opt good done';e.className='opt good done';K.good();left--;if(!left){if(fails<=1)score++;setTimeout(function(){i++;next()},650)}}
    else{fails++;K.bad();e.classList.add('bad');a.classList.add('bad');setTimeout(function(){a.classList.remove('bad');e.classList.remove('bad')},350)}
  };par.appendChild(e)}
  K.shuffle(q.pairs.map(function(p,n){return [p.l,n]})).forEach(function(x){mk(L,x[0],x[1],'l')});
  K.shuffle(q.pairs.map(function(p,n){return [p.r,n]})).forEach(function(x){mk(R,x[0],x[1],'r')});
 })();
}
function order(def,level){
 var i=0,score=0;
 (function next(){
  if(i>=3)return finish(def,Math.round(score/3*ROUNDS),level);
  $('#rn').textContent=K.num(i+1)+'/'+K.num(3);$('#st').textContent=stars(Math.round(score/3*ROUNDS));
  var q=def.gen(level),b=$('#body'),pos=0,fails=0;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div><div class="slots" style="grid-template-columns:repeat('+Math.min(q.steps.length,6)+',1fr)"></div><div class="opts"></div>';
  var S=$('.slots',b),O=$('.opts',b);
  q.steps.forEach(function(){var s=document.createElement('div');s.className='slot';s.textContent=String.fromCharCode(8226);S.appendChild(s)});
  K.shuffle(q.steps.map(function(h,n){return [h,n]})).forEach(function(x){var e=document.createElement('button');e.className='opt';e.innerHTML=x[0];if(window.__KT)e.dataset.n=x[1];e.onclick=function(){
   if(e.classList.contains('done'))return;
   if(x[1]===pos){S.children[pos].innerHTML=x[0];S.children[pos].className='slot f';e.className='opt done';K.good();pos++;
     if(pos===q.steps.length){if(fails===0)score++;setTimeout(function(){i++;next()},700)}}
   else{fails++;e.classList.add('bad');K.bad();setTimeout(function(){e.classList.remove('bad')},350)}};O.appendChild(e)});
 })();
}
function memory(def,level){
 var cards=[4,6,12][level],pairs=cards/2,cols=cards===4?2:(cards===6?3:4);
 var items=K.pick(def.pool,pairs),deck=K.shuffle(items.concat(items)),first=null,lock=false,found=0,moves=0;
 $('#rn').textContent='';$('#st').textContent='';
 $('#body').innerHTML='<div class="prompt">'+T('ui_mem_prompt')+'</div><div class="mem" style="grid-template-columns:repeat('+cols+',1fr)"></div>';
 var M=$('.mem');
 deck.forEach(function(h){var c=document.createElement('button');c.className='mc';c.dataset.k=h;c.textContent='؟';if(window.__KT)c.dataset.h=h;c.onclick=function(){
  if(lock||c.classList.contains('up'))return;c.classList.add('up');c.innerHTML=h;
  if(!first){first=c;return}
  moves++;
  if(first.dataset.k===c.dataset.k){first.classList.add('ok');c.classList.add('ok');K.good();first=null;found++;if(found===pairs){var sc=moves<=pairs+1?5:moves<=pairs*2?4:moves<=pairs*3?3:2;setTimeout(function(){finish(def,sc,level)},500)}}
  else{lock=true;K.bad();var a=first;first=null;setTimeout(function(){a.classList.remove('up');a.textContent='؟';c.classList.remove('up');c.textContent='؟';lock=false},800)}};M.appendChild(c)});
}
function tap(def,level){
 var i=0,score=0;
 (function next(){
  if(i>=3)return finish(def,Math.round(score/3*ROUNDS),level);
  $('#rn').textContent=K.num(i+1)+'/'+K.num(3);$('#st').textContent=stars(Math.round(score/3*ROUNDS));
  var q=def.gen(level),b=$('#body'),left=0,wrong=0,done=false;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div><div class="tapgrid" id="tg"></div>';
  var g=$('#tg');
  K.shuffle(q.items).forEach(function(it){var e=document.createElement('button');e.className='opt tap';e.innerHTML=it.h;if(window.__KT)e.dataset.ok=it.ok?1:0;if(it.ok)left++;
   e.onclick=function(){if(done||e.dataset.hit)return;
    if(it.ok){e.dataset.hit=1;e.classList.add('good');K.good();left--;if(!left){done=true;if(!wrong)score++;setTimeout(function(){i++;next()},600)}}
    else{wrong++;K.bad();e.classList.add('bad');setTimeout(function(){e.classList.remove('bad')},350)}};g.appendChild(e)});
 })();
}
function simon(def,level){
 var i=0,score=0;
 (function next(){
  if(i>=3)return finish(def,Math.round(score/3*ROUNDS),level);
  $('#rn').textContent=K.num(i+1)+'/'+K.num(3);$('#st').textContent=stars(Math.round(score/3*ROUNDS));
  var len=[3,4,5][level],seq=[],k;for(k=0;k<len;k++)seq.push(K.rnd(4));
  var b=$('#body'),step=0,playing=true,err=0,pads_el=[];
  b.innerHTML='<div class="prompt" id="sp">'+T('ui_watch')+'</div><div class="simon" id="sm"'+(window.__KT?' data-seq="'+seq.join(',')+'"':'')+'></div>';
  var g=$('#sm');
  ['#d62828','#1d4ed8','#eab308','#15803d'].forEach(function(col,n){var e=document.createElement('button');e.className='pad';e.style.background=col;e.setAttribute('aria-label','pad '+(n+1));e.disabled=true;e.onclick=function(){hit(n)};g.appendChild(e);pads_el.push(e)});
  function flash(n,cb){pads_el[n].classList.add('lit');tone(400+n*120,.18);setTimeout(function(){pads_el[n].classList.remove('lit');setTimeout(cb,120)},420)}
  function lockPads(v){pads_el.forEach(function(e){e.disabled=v})}
  function play(){var j=0;(function go(){if(j>=seq.length){playing=false;lockPads(false);$('#sp').textContent=T('ui_your_turn');return}flash(seq[j],function(){j++;go()})})()}
  function hit(n){if(playing)return;
   if(n===seq[step]){K.good();step++;if(step>=seq.length){playing=true;lockPads(true);if(!err)score++;setTimeout(function(){i++;next()},500)}}
   else{err=1;K.bad();playing=true;lockPads(true);$('#sp').textContent=T('ui_wrong_seq');setTimeout(function(){step=0;playing=false;lockPads(false);$('#sp').textContent=T('ui_your_turn')},900)}}
  setTimeout(play,600);
 })();
}
function maze(def,level){
 var n=[5,6,7][level],W=[];
 for(var i=0;i<n*n;i++)W.push({t:1,r:1,b:1,l:1,v:0});
 function nb(c){var x=c%n,y=(c-x)/n,a=[];if(y>0)a.push([c-n,'t','b']);if(x<n-1)a.push([c+1,'r','l']);if(y<n-1)a.push([c+n,'b','t']);if(x>0)a.push([c-1,'l','r']);return a}
 var st=[0];W[0].v=1;
 while(st.length){var c=st[st.length-1],o=nb(c).filter(function(z){return !W[z[0]].v});
  if(!o.length){st.pop();continue}var z=o[K.rnd(o.length)];W[c][z[1]]=0;W[z[0]][z[2]]=0;W[z[0]].v=1;st.push(z[0])}
 $('#rn').textContent='';$('#st').textContent='';
 $('#body').innerHTML='<div class="prompt">'+T('ui_maze_prompt')+'</div><div class="maze" id="mz" style="grid-template-columns:repeat('+n+',1fr)"></div>';
 var mz=$('#mz'),cur=0,cells=[];if(window.__KT)window.__mz={W:W,n:n,cur:function(){return cur}};
 W.forEach(function(w){var d=document.createElement('div');d.style.borderWidth=(w.t?3:0)+'px '+(w.r?3:0)+'px '+(w.b?3:0)+'px '+(w.l?3:0)+'px';mz.appendChild(d);cells.push(d)});
 function show(){cells.forEach(function(d,c){d.textContent=c===cur?'🐰':(c===n*n-1?'🥕':'');d.style.background=c===cur?'#FFF1C2':''})}
 show();var down=false;
 function at(e){var el=document.elementFromPoint(e.clientX,e.clientY);while(el&&el.parentNode!==mz)el=el.parentNode;return cells.indexOf(el)}
 function mv(e){if(!down)return;var c=at(e);if(c<0||c===cur)return;
  var o=nb(cur).filter(function(z){return z[0]===c&&!W[cur][z[1]]});if(!o.length)return;cur=c;show();
  if(cur===n*n-1){down=false;K.good();setTimeout(function(){finish(def,5,level)},400)}}
 mz.addEventListener('pointerdown',function(e){var c=at(e);if(c===cur){down=true;try{mz.setPointerCapture(e.pointerId)}catch(x){}}});
 mz.addEventListener('pointermove',mv);
 mz.addEventListener('pointerup',function(){down=false});
 mz.addEventListener('pointercancel',function(){down=false});
}
K.start=start;K.$=$;K.T=T;K.CL=CL;K.DIR=DIR;
window.Kiji=K;
})();
