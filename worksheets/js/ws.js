(function(){
var S=window.WS_SCHOOL||{id:'makkah',name:'',lines:[],words:[],keyword:'',distractors:[],latin:[],latinLabel:'',admin:'',logo:''};
function $(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function rng(seed){var s=seed;return function(){s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};}
function shuffle(a,seed){var r=rng(seed),b=a.slice(),i,j,t;for(i=b.length-1;i>0;i--){j=Math.floor(r()*(i+1));t=b[i];b[i]=b[j];b[j]=t;}return b;}
/* قطع SVG: نفس أنماط الأوراق الثابتة */
function guide(vbw,base,top){return '<line x1="0" y1="'+base+'" x2="'+vbw+'" y2="'+base+'" class="gl b"/>';}
function traceWords(words,fsPct,h,lang){
  var W=186,vbw=1000,vbh=Math.round(vbw*h/W),n=words.length,cell=vbw/n,base=vbh*0.8,t='';
  words.forEach(function(w,i){
    var x=lang==='en'?cell*(i+.5):vbw-cell*(i+.5);
    var fs=vbh*fsPct/100;
    if(lang!=='en'){var maxfs=(cell*0.92)/(Math.max(w.length,1)*0.52);fs=Math.min(fs,maxfs);}
    t+='<text x="'+x.toFixed(1)+'" y="'+base.toFixed(1)+'" text-anchor="middle" class="tr" style="font-family:'+(lang==='en'?'LatK':'KufiK')+';font-size:'+fs.toFixed(1)+'px;stroke:#777;stroke-width:3.2"'+(lang==='en'?'':' direction="rtl"')+'>'+esc(w)+'</text>';
  });
  return '<svg class="trow" viewBox="0 0 '+vbw+' '+vbh+'" width="'+W+'mm" height="'+h+'mm">'+guide(vbw,base)+t+'</svg>';
}
function blankLines(n,h){
  var W=186,vbw=1000,vbh=Math.round(vbw*h*n/W),lh=vbh/n,s='',i,b;
  for(i=0;i<n;i++){b=lh*(i+1)-lh*0.18;
    s+='<line x1="0" y1="'+b.toFixed(1)+'" x2="'+vbw+'" y2="'+b.toFixed(1)+'" class="gl b"/><line x1="0" y1="'+(b-lh*0.62).toFixed(1)+'" x2="'+vbw+'" y2="'+(b-lh*0.62).toFixed(1)+'" class="gl"/>';}
  return '<svg class="trow" viewBox="0 0 '+vbw+' '+vbh+'" width="'+W+'mm" height="'+(h*n)+'mm">'+s+'</svg>';
}
var SCHOOLICON='<svg class="ic" viewBox="0 0 100 100" width="58mm" height="58mm" fill="#fff" stroke="#444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="40" width="72" height="46"/><path d="M8 40 L50 14 L92 40 Z"/><rect x="42" y="62" width="16" height="24"/><rect x="22" y="50" width="12" height="12"/><rect x="66" y="50" width="12" height="12"/><circle cx="50" cy="34" r="5"/><line x1="50" y1="14" x2="50" y2="2"/><path d="M50 2 L62 6 L50 10"/></svg>';
function task(n,t,inner){return '<div class="task"><div class="tt"><span class="tn">'+n+'</span>'+esc(t)+'</div>'+inner+'</div>';}
function sheet(sub,body,num,tot){
  return '<section class="sheet" dir="rtl"><header class="sh"><div class="shl"><span class="shbrand" data-bind="library"></span></div><div class="sht"><b>اسم مدرستنا</b> <em>'+sub+'</em></div></header>'+
  '<div class="who"><span data-ui="ws_name">الاسم: <i></i></span><span data-ui="ws_class">الصف: <i class="s"></i></span><span data-ui="ws_date">التاريخ: <i class="s"></i></span></div>'+
  '<div class="body">'+body+'</div><footer class="sf"><span data-bind="admin"></span><span class="pn">'+num+' / '+tot+'</span></footer></section>';
}
function buildSchool(){
  var root=document.getElementById('school-root');if(!root)return;
  var words=S.words||[],lines=(S.lines&&S.lines.length)?S.lines:[S.name];
  var a1=task(1,'تتبّع اسم مدرستنا بالقلم الرصاص',lines.map(function(l){return traceWords([l],66,30,'ar');}).join(''))+
    task(2,'اكتب اسم مدرستنا بخط جميل',blankLines(2,17))+
    task(3,'لوّن مدرستنا','<div class="row c" style="">'+SCHOOLICON+'</div>');
  var order=shuffle(words,7);if(order.join()===words.join()&&order.length>1){order.push(order.shift());}
  var chips=order.map(function(w){return '<span class="chip" style="width:auto;border-radius:4mm;padding:0 5mm;height:14mm;font-size:18pt">'+esc(w)+'</span>';}).join('');
  var nums=order.map(function(w){return '<div class="tcenter"><div style="font-size:15pt">'+esc(w)+'</div><div class="cell e" style="margin:auto"></div></div>';}).join('');
  var kw=S.keyword||'';
  var a2=task(1,'رقّم الكلمات من ١ إلى '+['','١','٢','٣','٤','٥','٦','٧','٨','٩'][words.length]+' لتكوّن اسم مدرستنا',
      '<div class="row c" style="gap:3mm;flex-wrap:wrap">'+chips+'</div><div style="height:3mm"></div><div class="row c" style="gap:6mm">'+nums+'</div>')+
    task(2,'اكتب اسم المدرسة مرتبًا',blankLines(2,17))+
    task(3,'عدّ واكتب','<div class="row sb" style="padding:2mm 6mm"><span style="font-size:15pt">عدد كلمات اسم مدرستنا:</span><span class="cell e"></span><span style="font-size:15pt">عدد حروف كلمة «'+esc(kw)+'»:</span><span class="cell e"></span></div><div class="row sb" style="padding:2mm 6mm"><span style="font-size:15pt">ما الكلمة الأولى في الاسم؟</span><span style="flex:1;border-bottom:.3mm solid #777;height:9mm;margin:0 4mm"></span></div>');
  var d=(S.distractors&&S.distractors.length)?S.distractors:['كتاب','قلم'];
  var cells=[],pos={0:1,5:1,6:1,10:1,13:1},k=0,i;
  var dd=shuffle(d,11);
  for(i=0;i<16;i++){if(pos[i])cells.push(kw);else{cells.push(dd[k%dd.length]);k++;}}
  var grid='';
  for(i=0;i<4;i++){grid+='<div class="row c" style="gap:3mm;margin:1.5mm 0">'+cells.slice(i*4,i*4+4).map(function(w){return '<span style="font-size:19pt;width:40mm;height:15mm;display:inline-flex;align-items:center;justify-content:center;border:.3mm dashed #aaa;border-radius:3mm">'+esc(w)+'</span>';}).join('')+'</div>';}
  var a3=task(1,'ابحث عن كلمة «'+kw+'» وضع دائرة حولها',grid)+
    task(2,'كم مرة وجدت كلمة «'+kw+'»؟','<div class="row c" style=""><span style="font-size:15pt">وجدتها</span><span class="cell e"></span><span style="font-size:15pt">مرات</span></div>')+
    task(3,'تتبّع اسم مدرستنا بالإنجليزية: '+(S.latinLabel||''),traceWords(S.latin||[],S.latin&&S.latin.length>4?52:70,30,'en'));
  root.outerHTML=sheet('النشاط ١',a1,1,3)+sheet('النشاط ٢',a2,2,3)+sheet('النشاط ٣',a3,3,3);
}
function bind(){
  $('[data-bind=library]').forEach(function(e){
    e.textContent=S.name?('مكتبة '+S.name):'';
    if(S.logo&&!e.parentNode.querySelector('img')){var im=new Image();im.src=S.logo;im.alt='';im.style.cssText='height:9mm;margin-left:3mm;vertical-align:middle';e.parentNode.insertBefore(im,e);}
  });
  $('[data-bind=admin]').forEach(function(e){e.textContent=S.admin||'';});
  $('a[data-pdf]').forEach(function(a){a.setAttribute('href','pdf/'+(S.id||'makkah')+'/'+a.getAttribute('data-pdf'));});
  if(S.name&&document.title.indexOf('|')>-1){document.title=document.title.split('|')[0]+'| '+S.name;}
}
buildSchool();bind();
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-print]');if(b){e.preventDefault();window.print();}});
})();
