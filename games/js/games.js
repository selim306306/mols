(function(){
var K=Kiji;
var LET=[['أ','أرنب','🐰',1],['ب','بطة','🦆',1],['م','موز','🍌',1],['ل','ليمون','🍋',1],['ك','كتاب','📖',1],['س','سمكة','🐟',1],['ف','فيل','🐘',1],['و','وردة','🌹',1],['د','دجاجة','🐔',1],['ق','قطة','🐱',1],
['ن','نحلة','🐝',2],['ش','شمس','☀️',2],['ز','زرافة','🦒',2],['ر','رز','🍚',2],['ه','هلال','🌙',2],['ي','يد','✋',2],['ع','عنب','🍇',2],['ص','صاروخ','🚀',2],['ط','طائرة','✈️',2],
['ت','تفاحة','🍎',3],['ث','ثعلب','🦊',3],['ج','جمل','🐪',3],['ح','حصان','🐴',3],['خ','خروف','🐑',3],['ذ','ذرة','🌽',3],['ض','ضفدع','🐸',3],['ظ','ظرف','✉️',3],['غ','غزال','🦌',3]];
var FAM=[['ب','ت','ث','ن','ي'],['ج','ح','خ'],['د','ذ'],['ر','ز'],['س','ش'],['ص','ض'],['ط','ظ'],['ع','غ'],['ف','ق']];
var LET_EN=[['A','Apple','🍎',1],['B','Ball','⚽',1],['C','Cat','🐱',1],['D','Dog','🐶',1],['E','Egg','🥚',1],['F','Fish','🐟',1],['G','Goat','🐐',1],['H','Hat','🎩',1],['I','Ice','🍦',1],['J','Jam','🍓',1],['K','Kite','🪁',1],['L','Lion','🦁',1],['M','Moon','🌙',1],['N','Nest','🪹',1],['O','Orange','🍊',1],['P','Pen','🖊️',2],['Q','Queen','👑',2],['R','Rabbit','🐰',2],['S','Sun','☀️',2],['T','Tree','🌳',2],['U','Umbrella','☂️',2],['V','Van','🚐',2],['W','Watch','⌚',2],['X','Box','🎁',3],['Y','Yarn','🧶',3],['Z','Zebra','🦓',3]];
var FAM_EN=[['B','D','P'],['M','N'],['F','V'],['S','Z'],['C','K'],['G','J'],['U','V'],['I','Y'],['A','E'],['O','U'],['W','M'],['L','R']];
var LET_FR=[['A','Avion','✈️',1],['B','Ballon','🎈',1],['C','Chat','🐱',1],['D','Dauphin','🐬',1],['E','Éléphant','🐘',1],['F','Fleur','🌸',1],['G','Gâteau','🍰',1],['H','Hibou','🦉',1],['I','Igloo','🏔️',1],['J','Jardin','🌳',1],['K','Kangourou','🦘',1],['L','Lion','🦁',1],['M','Montagne','⛰️',2],['N','Nuage','☁️',2],['O','Orange','🍊',2],['P','Poisson','🐟',2],['Q','Quatre','4️⃣',2],['R','Renard','🦊',2],['S','Soleil','☀️',2],['T','Train','🚂',2],['U','Uniforme','👕',3],['V','Voiture','🚗',3],['W','Wagon','🚃',3],['X','Xylophone','🎹',3],['Y','Yaourt','🥛',3],['Z','Zèbre','🦓',3]];
var LET_DE=[['A','Apfel','🍎',1],['B','Ball','⚽',1],['C','Computer','💻',1],['D','Delfin','🐬',1],['E','Elefant','🐘',1],['F','Fisch','🐟',1],['G','Gabel','🍴',1],['H','Haus','🏠',1],['I','Igel','🦔',1],['J','Joghurt','🥛',1],['K','Katze','🐱',1],['L','Lampe','💡',1],['M','Mond','🌙',2],['N','Nase','👃',2],['O','Orange','🍊',2],['P','Pferd','🐴',2],['Q','Quelle','💧',2],['R','Rose','🌹',2],['S','Sonne','☀️',2],['T','Tisch','🪑',2],['U','Uhr','⌚',3],['V','Vogel','🐦',3],['W','Wolke','☁️',3],['X','Xylophon','🎹',3],['Y','Yak','🐂',3],['Z','Zebra','🦓',3]];
var WORDS_FR=[['chat','🐱'],['soleil','☀️'],['chien','🐶'],['stylo','🖊️'],['poisson','🐟'],['livre','📖'],['lune','🌙'],['étoile','⭐'],['lait','🥛'],['main','✋'],['arbre','🌳'],['bateau','🚢']];
var WORDS_DE=[['Katze','🐱'],['Sonne','☀️'],['Hund','🐶'],['Stift','🖊️'],['Fisch','🐟'],['Buch','📖'],['Mond','🌙'],['Stern','⭐'],['Milch','🥛'],['Hand','✋'],['Baum','🌳'],['Schiff','🚢']];
var COLORS=[{ar:'أحمر',en:'red',fr:'rouge',de:'rot',hex:'#d62828'},{ar:'أزرق',en:'blue',fr:'bleu',de:'blau',hex:'#1d4ed8'},{ar:'أخضر',en:'green',fr:'vert',de:'grün',hex:'#15803d'},{ar:'أصفر',en:'yellow',fr:'jaune',de:'gelb',hex:'#eab308'},{ar:'أسود',en:'black',fr:'noir',de:'schwarz',hex:'#111827'},{ar:'أبيض',en:'white',fr:'blanc',de:'weiß',hex:'#f8fafc'},{ar:'برتقالي',en:'orange',fr:'orange',de:'orange',hex:'#ea580c'},{ar:'بني',en:'brown',fr:'brun',de:'braun',hex:'#78350f'}];
var L2_EN={'B':[['Ball','⚽'],['Book','📖']],'C':[['Cat','🐱'],['Cake','🍰']],'D':[['Dog','🐶'],['Duck','🦆']],'F':[['Fish','🐟'],['Fox','🦊']],'H':[['Hat','🎩'],['Horse','🐴']],'L':[['Lion','🦁'],['Leaf','🍃']],'M':[['Moon','🌙'],['Milk','🥛']],'P':[['Pen','🖊️'],['Pig','🐷']],'S':[['Sun','☀️'],['Star','⭐']],'T':[['Tree','🌳'],['Train','🚂']]};
function GL(){return K.lang()||'ar'}
function EN(){return GL()==='en'}
function LETX(){var g=GL();return g==='en'?LET_EN:g==='fr'?LET_FR:g==='de'?LET_DE:LET}
function pool(l){return LETX().filter(function(x){return x[3]<=l+1})}
function distract(c,l,n){var pl=pool(l).map(function(x){return x[0]}).filter(function(z){return z!==c});var out=[];
 if(l===2){(EN()?FAM_EN:FAM).forEach(function(f){if(f.indexOf(c)>=0)f.forEach(function(z){if(z!==c&&out.indexOf(z)<0)out.push(z)})});out=K.shuffle(out)}
 K.shuffle(pl).forEach(function(z){if(out.length<n&&out.indexOf(z)<0)out.push(z)});return out.slice(0,n)}
var L2={'ب':[['بطة','🦆'],['بقرة','🐄']],'ج':[['جمل','🐪'],['جزر','🥕']],'ف':[['فيل','🐘'],['فراولة','🍓']],'ق':[['قطة','🐱'],['قرد','🐵']],'ن':[['نحلة','🐝'],['نمر','🐯']],'س':[['سمكة','🐟'],['ساعة','⏰']],'ش':[['شمس','☀️'],['شجرة','🌳']],'ح':[['حصان','🐴'],['حلزون','🐌']],'ك':[['كتاب','📖'],['كلب','🐶']],'م':[['موز','🍌'],['مفتاح','🔑']],'ع':[['عنب','🍇'],['عين','👁️']],'ل':[['ليمون','🍋'],['لبن','🥛']]};
var ALL=LET.map(function(x){return x[0]});
function opt(h,ok,s){return {h:h+(s?'<small>'+s+'</small>':''),ok:ok}}
function A(t,l){return K.pick(t,l)}
var G={};
G.lettermatch={id:'lettermatch',t:'match',gen:function(l){var n=[3,4,5][l];return {prompt:EN()?'Match the letter with its picture: tap the letter then the picture':'وصّل الحرف بصورته: المس الحرف ثم الصورة',pairs:A(pool(l),n).map(function(x){return {l:x[0],r:x[2]+'<small>'+x[1]+'</small>'}})}}};
G.lettergrab={id:'lettergrab',t:'choose',gen:function(l){var n=[2,3,4][l],pl=pool(l),c=pl[K.rnd(pl.length)][0];var o=[c].concat(distract(c,l,n-1));return {prompt:(EN()?'Tap the letter: ':'المس الحرف: ')+'<b style="font-size:40px">'+c+'</b>',options:o.map(function(x){return opt(x,x===c)})}}};
G.samesound={id:'samesound',t:'choose',gen:function(l){var g=GL();if(g==='fr'||g==='de'){var n2=[2,3,4][l],pl2=pool(l),x2=pl2[K.rnd(pl2.length)];var oth=K.shuffle(pl2.filter(function(z){return z[0]!==x2[0]})).slice(0,n2-1);
 return {prompt:'مين بيبدأ بنفس الحرف؟',show:x2[2]+'<div style="font-size:20px">'+x2[1]+'</div>',options:[opt(x2[2],true,x2[1])].concat(oth.map(function(o){return opt(o[2],false,o[1])}))}}
 var L2X=EN()?L2_EN:L2;var ks=Object.keys(L2X),k=ks[K.rnd(ks.length)],w=K.shuffle(L2X[k]),n=[2,3,4][l];var others=[];K.shuffle(ks.filter(function(z){return z!==k})).slice(0,n-1).forEach(function(z){others.push(L2X[z][K.rnd(2)])});
 return {prompt:EN()?'Which one starts with the same sound?':'مين بيبدأ بنفس صوت الصورة دي؟',show:w[0][1]+'<div style="font-size:20px">'+w[0][0]+'</div>',options:[opt(w[1][1],true,w[1][0])].concat(others.map(function(o){return opt(o[1],false,o[0])}))}}};
G.listen={id:'listen',t:'choose',note:'الصوت بيشتغل لو الجهاز فيه صوت عربي. لو مفيش، بتظهر كلمة معاها الحرف.',gen:function(l){var n=[2,3,4][l],pl=pool(l),x=pl[K.rnd(pl.length)];var o=[x[0]].concat(distract(x[0],l,n-1));
 return {prompt:K.hasSpeech()?(EN()?'Listen and choose':'اسمع الحرف واختار'):(EN()?'The letter that starts the word: '+x[1]+' '+x[2]:'الحرف اللي في أول كلمة: '+x[1]+' '+x[2]),say:(EN()?'Letter '+x[0]+' for '+x[1]:'حرف '+x[0]+' مثل '+x[1]),options:o.map(function(z){return opt(z,z===x[0])})}}};
var WORDS=[['أرنب','🐰'],['قطة','🐱'],['بطة','🦆'],['فيل','🐘'],['جمل','🐪'],['عنب','🍇'],['موز','🍌'],['سمكة','🐟'],['نحلة','🐝'],['شمس','☀️'],['كتاب','📖'],['ليمون','🍋']];
var WORDS_EN=[['cat','🐱'],['sun','☀️'],['dog','🐶'],['pen','🖊️'],['fish','🐟'],['book','📖'],['moon','🌙'],['star','⭐'],['milk','🥛'],['hand','✋'],['tree','🌳'],['ship','🚢']];
function WORDX(){var g=GL();return g==='en'?WORDS_EN:g==='fr'?WORDS_FR:g==='de'?WORDS_DE:WORDS}
G.colors={id:'colors',t:'choose',gen:function(l){var g=GL(),n=[2,3,4][l],sh=K.shuffle(COLORS),c=sh[0],others=sh.slice(1,n),lb=function(x){return x[g]||x.en},sw=function(x){return '<span style="display:block;width:66px;height:66px;border-radius:14px;background:'+x.hex+';border:2px solid #0f2a4a"></span>'};
 return {prompt:'اختار اللون: <b style="font-size:26px">'+lb(c)+'</b>',options:[{h:sw(c),ok:true}].concat(others.map(function(x){return {h:sw(x),ok:false}}))}}};
G.missing={id:'missing',t:'choose',gen:function(l){var WX=WORDX(),w=WX[K.rnd(WX.length)],chars=w[0].split('').filter(function(c){return 'ةء'.indexOf(c)<0});var m=chars[K.rnd(chars.length)];var idx=w[0].indexOf(m);var disp=w[0].split('').map(function(c,i){return i===idx?'<span style="border-bottom:4px solid #D9A52C;padding:0 14px">&nbsp;</span>':'<span>'+c+'</span>'}).join(' ');
 var n=[2,3,4][l];var o=[m].concat(distract(m,l,n+2).filter(function(z){return w[0].indexOf(z)<0}).slice(0,n-1));
 return {prompt:'إيه الحرف الناقص؟',show:w[1]+'<div style="font-size:44px;direction:'+(GL()==='ar'?'rtl':'ltr')+'">'+disp+'</div>',options:o.map(function(z){return opt(z,z===m)})}}};
var NUMEM=['⭐','🍎','🐟','🎈','🌸'];
G.count={id:'count',t:'choose',gen:function(l){var max=[3,5,9][l],n=1+K.rnd(max),e=NUMEM[K.rnd(NUMEM.length)];var o=[n];while(o.length<3){var z=1+K.rnd(Math.max(max,3)+1);if(o.indexOf(z)<0)o.push(z)}
 return {prompt:EN()?'Count and choose the number':'عدّ واختار الرقم',show:'<div style="font-size:42px;line-height:1.3">'+new Array(n+1).join(e)+'</div>',options:o.map(function(z){return opt(GL()==='ar'?K.num(z):String(z),z===n)})}}};
G.nummatch={id:'nummatch',t:'match',gen:function(l){var n=[3,4,5][l],ns=A([1,2,3,4,5,6,7,8,9],n),e=NUMEM[K.rnd(NUMEM.length)];return {prompt:EN()?'Match the number with the count':'وصّل الرقم بعدد الأشياء',pairs:ns.map(function(z){return {l:GL()==='ar'?K.num(z):String(z),r:'<span style="font-size:22px">'+new Array(z+1).join(e)+'</span>'}})}}};
var OBJ=['🍎','🚗','⭐','🐟','🏠','🎈','🐢','🔔','🦋','🌙'];
G.shadow={id:'shadow',t:'match',gen:function(l){var n=[3,4,5][l];return {prompt:EN()?'Match the picture with its shadow':'وصّل الصورة بظلها',pairs:A(OBJ,n).map(function(x){return {l:x,r:'<span class="shadow">'+x+'</span>'}})}}};
var GRP={'فواكه':['🍎','🍌','🍇','🍓','🍊'],'حيوانات':['🐱','🐶','🐘','🐑','🐴'],'مواصلات':['🚗','🚌','✈️','🚲','🚂'],'أدوات مدرسة':['✏️','📖','📏','🎒','✂️']};
G.odd={id:'odd',t:'choose',gen:function(l){var ks=Object.keys(GRP),a=ks[K.rnd(4)],b=ks.filter(function(z){return z!==a})[K.rnd(3)];var n=[2,3,3][l];var s=A(GRP[a],n),od=GRP[b][K.rnd(5)];
 return {prompt:EN()?'Which one does not belong?':'مين الدخيل؟ (مش من نفس النوع)',options:s.map(function(x){return opt(x,false)}).concat([opt(od,true)])}}};
G.memory={id:'memory',t:'memory',pool:['🐰','🐱','🦆','🐘','🍎','🍌','🍇','🐟','🐝','🌹','🚗','⭐']};
var SEQ=[['🌱','🌿','🌻'],['🥚','🐣','🐥'],['🚰','🧼','🙌'],['🌅','🏫','🌙'],['🥛','🍞','🪥','😴'],['🛏️','👕','🎒','🚌']];
G.order={id:'order',t:'order',gen:function(l){var pool=l===0?SEQ.slice(0,4):SEQ;var s=pool[K.rnd(pool.length)];return {prompt:EN()?'Put the pictures in order: what happened first?':'رتّب الصور: إيه اللي حصل الأول؟',steps:s}}};
G.maze={id:'maze',t:'maze'};

/* tools */
G.schedule={id:'schedule',t:'custom',note:'أداة مساعدة للمعلم وولي الأمر، مش تشخيص ولا علاج. تتعدل حسب كل طفل. بدون أي بيانات شخصية.',run:function(b,K){
 var cards=[['🎒','وصلنا'],['📖','حصة'],['🍎','فسحة'],['🎨','نشاط'],['📚','مكتبة'],['🏠','رجوع']];var sch=K.store.get('sched',[]);
 function draw(){b.innerHTML='<div class="prompt">جدول يومي بالصور. اختار النشاط بالترتيب</div><div class="opts" id="p"></div><div class="prompt" style="margin-top:12px">جدولنا</div><div class="opts" id="s"></div><button class="btn" id="clr" style="margin-top:10px">امسح الجدول</button>';
  cards.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+c[1]+'</small>';e.onclick=function(){sch.push({c:c,d:0});K.store.set('sched',sch);K.good();draw()};document.getElementById('p').appendChild(e)});
  sch.forEach(function(x,i){var e=document.createElement('button');e.className='opt'+(x.d?' done':'');e.innerHTML=x.c[0]+'<small>'+x.c[1]+(x.d?' ✓':'')+'</small>';e.onclick=function(){x.d=x.d?0:1;K.store.set('sched',sch);K.good();draw()};document.getElementById('s').appendChild(e)});
  document.getElementById('clr').onclick=function(){sch=[];K.store.set('sched',sch);draw()}}draw()}};
G.iwant={id:'iwant',t:'custom',note:'أداة مساعدة للتواصل، مش تشخيص ولا علاج. اللي عايز يضيف بطاقات يرجع للمعلم أو الأخصائي.',run:function(b,K){
 var C=[['💧','ماء'],['🚻','حمام'],['🍽️','أكل'],['😴','راحة'],['🆘','مساعدة'],['👍','أيوه'],['👎','لأ'],['🎈','ألعب']];
 b.innerHTML='<div class="prompt">أنا عايز…</div><div class="opts" id="o"></div><div class="stage bigcard" id="big" style="display:none"></div>';
 C.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+c[1]+'</small>';e.onclick=function(){var g=document.getElementById('big');g.style.display='block';g.innerHTML=c[0]+'<div style="font-size:30px">أنا عايز: '+c[1]+'</div>';K.say('أنا عايز '+c[1]);K.good()};document.getElementById('o').appendChild(e)})}};
G.ready={id:'ready',t:'custom',note:'أداة مساعدة للانتقال بين الأنشطة، مش تشخيص ولا علاج.',run:function(b,K){
 var A=[['📖','قراءة'],['🎨','تلوين'],['🧩','لعب'],['🍎','فسحة'],['🎒','رجوع']];var now=0,next=1;
 function draw(){b.innerHTML='<div class="prompt">جاهز للتغيير؟</div><div class="two"><div class="rb on" style="display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:44px">'+A[now][0]+'<small style="font-size:18px">الآن: '+A[now][1]+'</small></div><div class="rb" style="display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:44px">'+(A[next]?A[next][0]+'<small style="font-size:18px">بعد كده: '+A[next][1]+'</small>':'🏁<small style="font-size:18px">خلاص</small>')+'</div></div><div class="ready"><button class="rb" id="fin">انتهيت ✓</button><button class="btn" id="rs">من الأول</button></div>';
  document.getElementById('fin').onclick=function(){K.good();if(next<A.length){now=next;next++}else{now=A.length-1;next=A.length}draw()};document.getElementById('rs').onclick=function(){now=0;next=1;draw()}}draw()}};
G.feelings={id:'feelings',t:'custom',note:'أداة مساعدة، مش تشخيص ولا علاج. بطاقات الصور تتغير حسب الطفل.',run:function(b,K){
 var F=[['😀','فرحان','أقول لحد إني فرحان'],['😢','زعلان','أطلب حضن أو مكان هادي'],['😠','متضايق','آخد نفس عميق وأعدّ لحد ٥'],['😨','خايف','أقف جنب حد أعرفه'],['😴','تعبان','أطلب راحة'],['🤩','متحمس','أستنى دوري']];
 b.innerHTML='<div class="prompt">إيه شعورك دلوقتي؟</div><div class="opts" id="o"></div><div class="stage" id="big" style="display:none"></div>';
 F.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+c[1]+'</small>';e.onclick=function(){var g=document.getElementById('big');g.style.display='block';g.innerHTML='<div class="big">'+c[0]+'</div><div style="font-size:24px">أنا '+c[1]+'</div><div style="font-size:18px;margin-top:6px">ممكن: '+c[2]+'</div>';K.say('أنا '+c[1]);K.good()};document.getElementById('o').appendChild(e)})}};

var META=[
['lettermatch','توصيل الحرف بصورته','🐰','قراءة','سهل','g'],
['lettergrab','صيد الحرف','🔤','قراءة','سهل','g'],
['samesound','مين يبدأ بنفس الصوت؟','🔊','وعي صوتي','متوسط','g'],
['listen','اسمع واختار','👂','تمييز سمعي','متوسط','g'],
['missing','كلمة ناقصة بالصورة','🧩','استعداد قرائي','متوسط','g'],
['count','عدّ واختار الرقم','🔢','العد','سهل','g'],
['nummatch','الرقم والكمية','٣','ربط عددي','سهل','g'],
['colors','الألوان','🎨','ألوان','سهل','g'],
['shadow','الأشكال والظلال','🐢','إدراك بصري','سهل','g'],
['odd','مين الدخيل؟','🧐','تصنيف','متوسط','g'],
['memory','لعبة الذاكرة','🃏','ذاكرة','سهل','g'],
['order','إيه اللي حصل الأول؟','🌱','تسلسل','متوسط','g'],
['maze','متاهة بالإصبع','🥕','تآزر بصري حركي','سهل','g'],
['schedule','جدول الصور اليومي','📅','أدوات الدمج','','t'],
['iwant','أنا عايز','🗣️','أدوات الدمج','','t'],
['ready','جاهز للتغيير','🔄','أدوات الدمج','','t'],
['feelings','بطاقات المشاعر','😀','أدوات الدمج','','t']];
Kiji.G=G;Kiji.META=META;
})();
