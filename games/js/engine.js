(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var AC=null;
function tone(f,d,t){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=.12;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}
var K={
 rnd:function(n){return Math.floor(Math.random()*n)},
 shuffle:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=K.rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a},
 pick:function(a,n){return K.shuffle(a).slice(0,n)},
 good:function(){tone(660,.15);setTimeout(function(){tone(880,.2)},120);if(navigator.vibrate)try{navigator.vibrate(20)}catch(e){}},
 bad:function(){tone(220,.25,'triangle')},
 say:function(t){try{if(!window.speechSynthesis)return false;var u=new SpeechSynthesisUtterance(t);u.lang=({ar:'ar-SA',en:'en-US',fr:'fr-FR',de:'de-DE'})[K.lang()]||'ar-SA';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){return false}},
 lang:function(){return K.store.get('lang','ar')},
 setLang:function(v){K.store.set('lang',v)},
 numL:function(n){return String(n)},
 hasSpeech:function(){return !!window.speechSynthesis},
 num:function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})},
 store:{get:function(k,d){try{var v=localStorage.getItem('kiji.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('kiji.'+k,JSON.stringify(v))}catch(e){}}}
};
var ROUNDS=5;
function sess(id,l){return K.store.get('sess.'+id+'.'+l,0)}
function unlocked(id,l){return l===0||K.store.get('teacher',false)||sess(id,l-1)>=3}
function shell(def,level,body,extra){
 var r=$('#app');
 r.innerHTML='<div class="stage"><div class="bar"><span>جولة <b id="rn"></b></span><span class="stars" id="st"></span></div>'+
 '<div class="lv" id="lv"></div><div id="gate"></div><div id="body"></div></div><div class="note">'+(def.note||'')+'</div>'+
 '<div class="win" id="win"><div><div class="big">🌟</div><h2>برافو عليك!</h2><p id="wt"></p><button class="btn pri" id="again">العب تاني</button> <a class="btn" href="index.html">رجوع</a></div></div>';
 if(def.t==='custom'){$('#lv').style.display='none';$('.bar').style.display='none'}
 var lv=$('#lv');
 [['سهل',0],['متوسط',1],['صعب',2]].forEach(function(x){var ok=unlocked(def.id,x[1]);var b=document.createElement('button');b.className='btn'+(x[1]===level?' on':'');b.textContent=(ok?'':'🔒 ')+x[0];b.onclick=function(){
  if(!ok){$('#gate').innerHTML='<div class="note">المستوى ده بيتفتح بعد ٣ جلسات في المستوى اللي قبله ('+K.num(sess(def.id,x[1]-1))+'/٣)، أو المعلم يفتحه.</div>';return}
  K.store.set('lvl.'+def.id,x[1]);start(def,x[1])};lv.appendChild(b)});
 var t=document.createElement('button');t.className='btn';t.textContent=K.store.get('teacher',false)?'🔓 المعلم: مفتوح':'🔑 المعلم';t.onclick=function(){
  if(K.store.get('teacher',false)){K.store.set('teacher',false);start(def,level);return}
  var a=3+K.rnd(6),c=4+K.rnd(5),right=a*c,o=K.shuffle([right,right+a,right-c]);
  $('#gate').innerHTML='<div class="prompt" style="font-size:16px">للمعلم أو ولي الأمر: '+K.num(a)+' × '+K.num(c)+' = ؟</div><div class="lv" id="go"></div>';
  o.forEach(function(v){var b=document.createElement('button');b.className='btn';b.textContent=K.num(v);b.onclick=function(){if(v===right){K.store.set('teacher',true);start(def,level)}else{$('#gate').innerHTML=''}};$('#go').appendChild(b)})};
 if(def.t!=='custom')lv.appendChild(t);
 var CYC=['ar','en','fr','de'],LB={ar:'ع',en:'EN',fr:'FR',de:'DE'};
 var lb=document.createElement('button');lb.className='btn';lb.textContent=LB[K.lang()]||'ع';
 lb.setAttribute('aria-label','لغة محتوى اللعبة: '+(LB[K.lang()]||'ع')+' — اضغط للتغيير');
 lb.title='لغة محتوى اللعبة: عربي / English / Français / Deutsch';
 lb.onclick=function(){var i=CYC.indexOf(K.lang());K.setLang(CYC[(i+1)%CYC.length]);start(def,level)};
 lv.appendChild(lb);
 $('#again').onclick=function(){start(def,level)};
}
function stars(n){var s='';for(var i=0;i<ROUNDS;i++)s+=i<n?'★':'☆';return s}
function finish(def,score,level){
 var cl=K.store.get('lvl.'+def.id,0);level=(level==null?cl:level);K.store.set('sess.'+def.id+'.'+level,sess(def.id,level)+1);
 var best=K.store.get('best.'+def.id,0);if(score>best)K.store.set('best.'+def.id,score);
 $('#wt').textContent='جمعت '+K.num(score)+' نجوم من '+K.num(ROUNDS);$('#win').className='win on';K.good();
}
function start(def,level){
 level=level==null?K.store.get('lvl.'+def.id,0):level;
 if(!unlocked(def.id,level))level=0;
 shell(def,level);
 if(def.t==='maze')return maze(def,level);
 if(def.t==='custom')return def.run($('#body'),K,level);
 var t={choose:choose,match:match,order:order,memory:memory}[def.t];t(def,level);
}
function choose(def,level){
 var i=0,score=0,fails=0;
 (function next(){
  if(i>=ROUNDS)return finish(def,score,level);
  $('#rn').textContent=K.num(i+1)+'/'+K.num(ROUNDS);$('#st').textContent=stars(score);
  var q=def.gen(level),b=$('#body'),done=false,fails=0;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div>'+(q.show?'<div class="big">'+q.show+'</div>':'')+(q.say?'<button class="btn" id="spk">🔊 اسمعها</button>':'')+'<div class="opts"></div>';
  var o=$('.opts',b);
  if(q.say){var sp=$('#spk');sp.onclick=function(){if(!K.say(q.say)){sp.textContent='الصوت مش متاح على الجهاز ده'}};}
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
  var q=def.gen(level),b=$('#body'),sel=null,left=0,fails=0;
  b.innerHTML='<div class="prompt">'+q.prompt+'</div><div class="two"><div class="col" id="L"></div><div class="col" id="R"></div></div>';
  var L=$('#L'),R=$('#R');left=q.pairs.length;
  function mk(par,h,id,side){var e=document.createElement('button');e.className='opt';e.innerHTML=h;e.dataset.id=id;e.dataset.side=side;e.onclick=function(){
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
  b.innerHTML='<div class="prompt">'+q.prompt+'</div><div class="slots" style="grid-template-columns:repeat('+q.steps.length+',1fr)"></div><div class="opts" style="grid-template-columns:repeat(2,1fr)"></div>';
  var S=$('.slots',b),O=$('.opts',b);
  q.steps.forEach(function(){var s=document.createElement('div');s.className='slot';s.textContent=String.fromCharCode(8226);S.appendChild(s)});
  K.shuffle(q.steps.map(function(h,n){return [h,n]})).forEach(function(x){var e=document.createElement('button');e.className='opt';e.innerHTML=x[0];if(window.__KT)e.dataset.n=x[1];e.onclick=function(){
   if(x[1]===pos){S.children[pos].innerHTML=x[0];S.children[pos].className='slot f';e.className='opt done';K.good();pos++;
     if(pos===q.steps.length){if(fails===0)score++;setTimeout(function(){i++;next()},700)}}
   else{fails++;e.classList.add('bad');K.bad();setTimeout(function(){e.classList.remove('bad')},350)}};O.appendChild(e)});
 })();
}
function memory(def,level){
 var cards=[4,6,12][level],pairs=cards/2,cols=cards===4?2:(cards===6?3:4);
 var items=K.pick(def.pool,pairs),deck=K.shuffle(items.concat(items)),first=null,lock=false,found=0,moves=0;
 $('#rn').textContent='';$('#st').textContent='';
 $('#body').innerHTML='<div class="prompt">دوّر على الصورتين المتشابهتين</div><div class="mem" style="grid-template-columns:repeat('+cols+',1fr)"></div>';
 var M=$('.mem');
 deck.forEach(function(h,n){var c=document.createElement('button');c.className='mc';c.textContent='؟';if(window.__KT)c.dataset.h=h;c.onclick=function(){
  if(lock||c.classList.contains('up'))return;c.classList.add('up');c.innerHTML=h;
  if(!first){first=c;return}
  moves++;
  if(first.innerHTML===c.innerHTML){first.classList.add('ok');c.classList.add('ok');K.good();first=null;found++;if(found===pairs){var sc=moves<=pairs+1?5:moves<=pairs*2?4:moves<=pairs*3?3:2;setTimeout(function(){finish(def,sc,level)},500)}}
  else{lock=true;K.bad();var a=first;first=null;setTimeout(function(){a.classList.remove('up');a.textContent='؟';c.classList.remove('up');c.textContent='؟';lock=false},800)}};M.appendChild(c)});
}
function maze(def,level){
 var n=[5,6,7][level],W=[];
 for(var i=0;i<n*n;i++)W.push({t:1,r:1,b:1,l:1,v:0});
 function nb(c){var x=c%n,y=(c-x)/n,a=[];if(y>0)a.push([c-n,'t','b']);if(x<n-1)a.push([c+1,'r','l']);if(y<n-1)a.push([c+n,'b','t']);if(x>0)a.push([c-1,'l','r']);return a}
 var st=[0];W[0].v=1;
 while(st.length){var c=st[st.length-1],o=nb(c).filter(function(z){return !W[z[0]].v});
  if(!o.length){st.pop();continue}var z=o[K.rnd(o.length)];W[c][z[1]]=0;W[z[0]][z[2]]=0;W[z[0]].v=1;st.push(z[0])}
 $('#rn').textContent='';$('#st').textContent='';
 $('#body').innerHTML='<div class="prompt">حرّك صباعك من الأرنب للجزرة</div><div class="maze" id="mz" style="grid-template-columns:repeat('+n+',1fr)"></div>';
 var mz=$('#mz'),cur=0,cells=[];if(window.__KT)window.__mz={W:W,n:n,cur:function(){return cur}};
 W.forEach(function(w,c){var d=document.createElement('div');d.style.borderWidth=(w.t?3:0)+'px '+(w.r?3:0)+'px '+(w.b?3:0)+'px '+(w.l?3:0)+'px';mz.appendChild(d);cells.push(d)});
 function show(){cells.forEach(function(d,c){d.textContent=c===cur?'🐰':(c===n*n-1?'🥕':'');d.style.background=c===cur?'#FFF1C2':''})}
 show();var down=false;
 function at(e){var el=document.elementFromPoint(e.clientX,e.clientY);while(el&&el.parentNode!==mz)el=el.parentNode;var c=cells.indexOf(el);return c}
 function mv(e){if(!down)return;var c=at(e);if(c<0||c===cur)return;
  var o=nb(cur).filter(function(z){return z[0]===c&&!W[cur][z[1]]});if(!o.length)return;cur=c;show();
  if(cur===n*n-1){down=false;K.good();setTimeout(function(){finish(def,5,level)},400)}}
 mz.addEventListener('pointerdown',function(e){var c=at(e);if(c===cur){down=true;try{mz.setPointerCapture(e.pointerId)}catch(x){}}});
 mz.addEventListener('pointermove',mv);
 mz.addEventListener('pointerup',function(){down=false});
 mz.addEventListener('pointercancel',function(){down=false});
}
K.start=start;K.$=$;
window.Kiji=K;
})();
