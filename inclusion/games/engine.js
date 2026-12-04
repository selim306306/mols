
(function(){
var D=window.GD,C=D.cards,g=document.body.getAttribute('data-game');
var root=document.getElementById('play'),level=1,round=0,TOTAL=8,locked=false;
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(n,ex){return shuffle(C.filter(function(c){return !ex||ex.indexOf(c.k)<0})).slice(0,n)}
function img(src,alt,cls){return '<img src="'+src+'" alt="'+alt+'" '+(cls?'class="'+cls+'" ':'')+'width="120" height="120">'}
var AR='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/\d/g,function(d){return AR[d]})}
function head(){var d='';for(var i=0;i<TOTAL;i++)d+='<i class="'+(i<round?'on':'')+'"></i>';
 return '<div class="dots" role="img" aria-label="الجولة '+Math.min(round+1,TOTAL)+' من '+TOTAL+'">'+d+'</div>'}
function ui(inner){root.innerHTML=head()+inner+'<div class="fb" id="fb" role="status" aria-live="polite"></div><div style="text-align:center;margin-top:10px"><button type="button" id="next" hidden>التالي</button></div>';
 document.getElementById('next').onclick=function(){round++;nextRound()}}
function fb(ok,msg){var f=document.getElementById('fb');f.className='fb '+(ok?'ok':'no');f.textContent=(ok?'✓ ':'↻ ')+msg}
function good(btn){btn.classList.add('ok');btn.insertAdjacentHTML('beforeend','<span class="mark">✓</span>');fb(true,'أحسنت');locked=true;document.getElementById('next').hidden=false;document.getElementById('next').focus();
 [].forEach.call(root.querySelectorAll('.choice'),function(b){b.disabled=true})}
function bad(btn){btn.classList.add('no');fb(false,'جرّب مرة أخرى');btn.disabled=true}
function finish(){root.innerHTML='<div class="fb ok" style="font-size:2.2rem">✓ أنهيت اللعبة. أحسنت</div><div style="text-align:center;margin-top:16px"><button type="button" id="again">العب مرة أخرى</button></div>';document.getElementById('again').onclick=function(){round=0;nextRound()};document.getElementById('again').focus()}
function nextRound(){locked=false;if(round>=TOTAL){finish();return}G[g]()}
var G={};
G.match=function(){var n=level===1?2:3,opts=pick(n),t=opts[0];
 ui('<p class="lead" style="text-align:center">أي صورة تشبه هذه الصورة؟</p><div class="target">'+img('../cards/'+t.k+'.svg','الصورة المطلوبة: '+t.l)+'</div><div class="choices" role="group" aria-label="الاختيارات"></div>');
 var box=root.querySelector('.choices');shuffle(opts).forEach(function(o){var b=document.createElement('button');b.type='button';b.className='choice big';b.innerHTML=img('../cards/'+o.k+'.svg',o.l);
  b.onclick=function(){o.k===t.k?good(b):bad(b)};box.appendChild(b)})};
G.odd=function(){var n=level===1?4:6,two=pick(2),a=two[0],b2=two[1],arr=[];for(var i=0;i<n-1;i++)arr.push(a);arr.push(b2);arr=shuffle(arr);
 ui('<p class="lead" style="text-align:center">أي صورة مختلفة؟</p><div class="choices" role="group" aria-label="الصور"></div>');
 var box=root.querySelector('.choices');arr.forEach(function(o,i){var b=document.createElement('button');b.type='button';b.className='choice';b.innerHTML=img('../cards/'+o.k+'.svg','صورة '+ar(i+1));
  b.onclick=function(){o===b2?good(b):bad(b)};box.appendChild(b)})};
var SORTS=[{a:'أدوات المدرسة',b:'طعام وشراب',A:['book','pen','paper','bag','scissors','colors'],B:['food','water','eatlunch']},
 {a:'مشاعر',b:'أماكن',A:['happy','sad','angry','scared','tired','confused'],B:['class','library','home','bus','line']},
 {a:'مدرسة',b:'مشاعر',A:['book','pen','class','library','bag','colors'],B:['happy','sad','angry','scared']}];
G.sort=function(){var S=SORTS[round%SORTS.length],isA=Math.random()<.5,list=isA?S.A:S.B,k=list[Math.floor(Math.random()*list.length)],c=C.filter(function(x){return x.k===k})[0];
 ui('<p class="lead" style="text-align:center">إلى أي مجموعة تنتمي هذه الصورة؟</p><div class="target">'+img('../cards/'+k+'.svg',c.l)+'</div><div class="bins" role="group" aria-label="المجموعات"></div>');
 var box=root.querySelector('.bins');[[S.a,true],[S.b,false]].forEach(function(p){var b=document.createElement('button');b.type='button';b.className='bin choice';b.style.minHeight='110px';b.textContent=p[0];
  b.onclick=function(){p[1]===isA?good(b):bad(b)};box.appendChild(b)})};
G.seq=function(){var s=D.seq[round%D.seq.length],n=Math.min(s.n,level===1?3:4),idx=[];
 for(var i=1;i<=n;i++)idx.push(i);var order=shuffle(idx),step=0;
 ui('<p class="lead" style="text-align:center">رتّب الصور من الأولى إلى الأخيرة. اضغط الصورة التي تحدث أولًا.</p><div class="slots" id="slots"></div><div class="choices" role="group" aria-label="الصور المبعثرة"></div>');
 var sl=document.getElementById('slots');idx.forEach(function(i){sl.insertAdjacentHTML('beforeend','<div class="slot" id="sl'+i+'" aria-label="الموضع '+ar(i)+'">'+ar(i)+'</div>')});
 var box=root.querySelector('.choices');order.forEach(function(i){var b=document.createElement('button');b.type='button';b.className='choice';b.style.minWidth='200px';b.innerHTML='<img style="width:190px;height:auto" src="../scenes/'+s.id+'-'+i+'.svg" alt="'+s.alts[i-1]+'">';
  b.onclick=function(){if(i===step+1){step++;document.getElementById('sl'+i).innerHTML='<img src="../scenes/'+s.id+'-'+i+'.svg" alt="'+s.alts[i-1]+'">';b.disabled=true;b.classList.add('done');b.insertAdjacentHTML('beforeend','<span class="mark">✓</span>');
    if(step===n){fb(true,'أحسنت. القصة مرتبة');document.getElementById('next').hidden=false;document.getElementById('next').focus()}else fb(true,'صحيح. ماذا يحدث بعد ذلك؟')}
   else bad2(b)};box.appendChild(b)});
 function bad2(b){fb(false,'ليست هذه الآن. جرّب صورة أخرى')}};
G.count=function(){var max=level===1?5:9,n=1+Math.floor(Math.random()*max),it=pick(1)[0];
 ui('<p class="lead" style="text-align:center">كم عدد الأشياء؟ عدّها بإصبعك.</p><div class="objs" role="img" aria-label="مجموعة من الأشياء، عددها '+ar(n)+'"></div><div class="choices" role="group" aria-label="الأرقام"></div>');
 var o=root.querySelector('.objs');for(var i=0;i<n;i++)o.insertAdjacentHTML('beforeend','<img src="../cards/'+it.k+'.svg" alt="" width="80" height="80">');
 var opts=[n];while(opts.length<(level===1?3:4)){var x=1+Math.floor(Math.random()*max);if(opts.indexOf(x)<0)opts.push(x)}
 var box=root.querySelector('.choices');shuffle(opts).forEach(function(v){var b=document.createElement('button');b.type='button';b.className='choice numbtn';b.innerHTML=ar(v)+'<span style="font-size:1.2rem">'+v+'</span>';b.setAttribute('aria-label',ar(v));
  b.onclick=function(){v===n?good(b):bad(b)};box.appendChild(b)})};
G.words=function(){var n=level===1?2:3,opts=pick(n),t=opts[0];
 ui('<p class="lead" style="text-align:center">أي كلمة تناسب الصورة؟</p><div class="target">'+img('../cards/'+t.k+'.svg',t.l)+'</div><div class="choices" role="group" aria-label="الكلمات"></div>');
 var box=root.querySelector('.choices');shuffle(opts).forEach(function(o){var b=document.createElement('button');b.type='button';b.className='choice';b.style.minHeight='90px';b.style.minWidth='180px';b.style.fontSize='2.2rem';b.textContent=o.l;
  b.onclick=function(){o.k===t.k?good(b):bad(b)};box.appendChild(b)})};
var lv=document.getElementById('levels');
if(lv){[['سهل',1],['متوسط',2]].forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[0];b.setAttribute('aria-pressed',p[1]===1);
 b.onclick=function(){level=p[1];[].forEach.call(lv.children,function(x){x.setAttribute('aria-pressed',x===b)});round=0;nextRound()};lv.appendChild(b)})}
nextRound();
})();
