(function(){
var K=Kiji;
var T=function(k,v){return KijiI18n.T(k,v)};
var GL=function(){return KijiI18n.contentLang()};
var DIR=function(){return KijiI18n.dir()};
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
var L2={'ب':[['بطة','🦆'],['بقرة','🐄']],'ج':[['جمل','🐪'],['جزر','🥕']],'ف':[['فيل','🐘'],['فراولة','🍓']],'ق':[['قطة','🐱'],['قرد','🐵']],'ن':[['نحلة','🐝'],['نمر','🐯']],'س':[['سمكة','🐟'],['ساعة','⏰']],'ش':[['شمس','☀️'],['شجرة','🌳']],'ح':[['حصان','🐴'],['حلزون','🐌']],'ك':[['كتاب','📖'],['كلب','🐶']],'م':[['موز','🍌'],['مفتاح','🔑']],'ع':[['عنب','🍇'],['عين','👁️']],'ل':[['ليمون','🍋'],['لبن','🥛']]};
var ALL=LET.map(function(x){return x[0]});
var L2_EN={'B':[['Ball','⚽'],['Book','📖']],'C':[['Cat','🐱'],['Cake','🍰']],'D':[['Dog','🐶'],['Duck','🦆']],'F':[['Fish','🐟'],['Fox','🦊']],'H':[['Hat','🎩'],['Horse','🐴']],'L':[['Lion','🦁'],['Leaf','🍃']],'M':[['Moon','🌙'],['Milk','🥛']],'P':[['Pen','🖊️'],['Pig','🐷']],'S':[['Sun','☀️'],['Star','⭐']],'T':[['Tree','🌳'],['Train','🚂']]};
var WORDS=[['أرنب','🐰'],['قطة','🐱'],['بطة','🦆'],['فيل','🐘'],['جمل','🐪'],['عنب','🍇'],['موز','🍌'],['سمكة','🐟'],['نحلة','🐝'],['شمس','☀️'],['كتاب','📖'],['ليمون','🍋']];
var WORDS_EN=[['cat','🐱'],['sun','☀️'],['dog','🐶'],['pen','🖊️'],['fish','🐟'],['book','📖'],['moon','🌙'],['star','⭐'],['milk','🥛'],['hand','✋'],['tree','🌳'],['ship','🚢']];
var NUMEM=['⭐','🍎','🐟','🎈','🌸'];
var OBJ=['🍎','🚗','⭐','🐟','🏠','🎈','🐢','🔔','🦋','🌙'];
var GRP={'فواكه':['🍎','🍌','🍇','🍓','🍊'],'حيوانات':['🐱','🐶','🐘','🐑','🐴'],'مواصلات':['🚗','🚌','✈️','🚲','🚂'],'أدوات مدرسة':['✏️','📖','📏','🎒','✂️']};
var SEQ=[['🌱','🌿','🌻'],['🥚','🐣','🐥'],['🚰','🧼','🙌'],['🌅','🏫','🌙'],['🥛','🍞','🪥','😴'],['🛏️','👕','🎒','🚌']];
function EN(){return GL()==='en'}
function LETX(){var g=GL();return g==='en'?LET_EN:g==='fr'?LET_FR:g==='de'?LET_DE:LET}
function pool(l){return LETX().filter(function(x){return x[3]<=l+1})}
function distract(c,l,n){var pl=pool(l).map(function(x){return x[0]}).filter(function(z){return z!==c});var out=[];
 if(l===2){(EN()?FAM_EN:FAM).forEach(function(f){if(f.indexOf(c)>=0)f.forEach(function(z){if(z!==c&&out.indexOf(z)<0)out.push(z)})});out=K.shuffle(out)}
 K.shuffle(pl).forEach(function(z){if(out.length<n&&out.indexOf(z)<0)out.push(z)});return out.slice(0,n)}
function opt(h,ok,s){return {h:h+(s?'<small>'+s+'</small>':''),ok:ok}}
function A(t,l){return K.pick(t,l)}
var G={};
/* words and texts taken from the Makkah library books on the site (data/book-bands.json + catalogue) */
var BOOKW=[['قصر','قصر الشوق'],['الشوق','قصر الشوق'],['زينب','زينب'],['سارة','سارة'],['فيض','فيض الخاطر'],['أرض','أرض النفاق'],['أهل','أهل الكهف'],['حياة','حياة محمد'],['محمد','حياة محمد'],['دعاء','دعاء الكروان'],['الكهف','أهل الكهف'],['الشرق','عصفور من الشرق'],['عصفور','عصفور من الشرق'],['الأيام','الأيام'],['الحرافيش','الحرافيش'],['السكرية','السكرية'],['القصرين','بين القصرين'],['عبقرية','عبقرية محمد'],['النفاق','أرض النفاق'],['الخاطر','فيض الخاطر']];
function BW(l){var min=[3,4,5][l],max=[3,4,6][l],a=BOOKW.filter(function(w){return w[0].length>=min&&w[0].length<=max});return a.length?a:BOOKW}
G.lettermatch={id:'lettermatch',t:'match',gen:function(l){var n=[3,4,5][l];return {prompt:T('p_lettermatch'),pairs:A(pool(l),n).map(function(x){return {l:x[0],r:x[2]+'<small>'+x[1]+'</small>'}})}}};
G.lettergrab={id:'lettergrab',t:'choose',gen:function(l){var n=[2,3,4][l],pl=pool(l),c=pl[K.rnd(pl.length)][0];var o=[c].concat(distract(c,l,n-1));return {prompt:T('p_lettergrab')+' <b style="font-size:40px">'+c+'</b>',options:o.map(function(x){return opt(x,x===c)})}}};
G.samesound={id:'samesound',t:'choose',gen:function(l){var g=GL();if(g==='fr'||g==='de'){var n2=[2,3,4][l],pl2=pool(l),x2=pl2[K.rnd(pl2.length)];var oth=K.shuffle(pl2.filter(function(z){return z[0]!==x2[0]})).slice(0,n2-1);
 return {prompt:T('p_sameletter'),show:x2[2]+'<div style="font-size:20px">'+x2[1]+'</div>',options:[opt(x2[2],true,x2[1])].concat(oth.map(function(o){return opt(o[2],false,o[1])}))}}
 var L2X=EN()?L2_EN:L2;var ks=Object.keys(L2X),k=ks[K.rnd(ks.length)],w=K.shuffle(L2X[k]),n=[2,3,4][l],others=[];K.shuffle(ks.filter(function(z){return z!==k})).slice(0,n-1).forEach(function(z){others.push(L2X[z][K.rnd(2)])});
 return {prompt:T('p_samesound'),show:w[0][1]+'<div style="font-size:20px">'+w[0][0]+'</div>',options:[opt(w[1][1],true,w[1][0])].concat(others.map(function(o){return opt(o[1],false,o[0])}))}}};
G.listen={id:'listen',t:'choose',noteKey:'n_listen',gen:function(l){var n=[2,3,4][l],pl=pool(l),x=pl[K.rnd(pl.length)];var o=[x[0]].concat(distract(x[0],l,n-1));var sp=K.hasSpeech();
 return {prompt:sp?T('p_listen'):T('ui_speech_off',{a:x[1],b:x[2]}),say:sp?T('ui_say_letter',{a:x[0],b:x[1]}):'',options:o.map(function(z){return opt(z,z===x[0])})}}};
G.missing={id:'missing',t:'choose',gen:function(l){var word,lbl='';
 if(GL()==='ar'){var bw=BW(l),w2=bw[K.rnd(bw.length)];word=w2[0];lbl=T('bk_from',{a:w2[1]})}
 else{var WX=WORDX(),w=WX[K.rnd(WX.length)];word=w[0];lbl=w[1]}
 var chars=word.split('').filter(function(c){return 'ةء'.indexOf(c)<0}),m=chars[K.rnd(chars.length)],idx=word.indexOf(m);
 var disp=word.split('').map(function(c,i){return i===idx?'<span class="blank">&nbsp;</span>':'<span>'+c+'</span>'}).join(' ');
 var n=[2,3,4][l],o=[m].concat(distract(m,l,n+2).filter(function(z){return word.indexOf(z)<0}).slice(0,n-1));
 return {prompt:T('p_missing'),show:(lbl?'<div class="booklbl">'+lbl+'</div>':'')+'<div class="wordbox" style="direction:'+DIR()+'">'+disp+'</div>',options:o.map(function(z){return opt(z,z===m)})}}};
function WORDX(){var g=GL();return g==='en'?WORDS_EN:g==='fr'?WORDS_FR:g==='de'?WORDS_DE:WORDS}
G.count={id:'count',t:'choose',gen:function(l){var max=[3,5,9][l],n=1+K.rnd(max),e=NUMEM[K.rnd(NUMEM.length)];var o=[n];while(o.length<3){var z=1+K.rnd(Math.max(max,3)+1);if(o.indexOf(z)<0)o.push(z)}
 return {prompt:T('p_count'),show:'<div style="font-size:42px;line-height:1.3">'+new Array(n+1).join(e)+'</div>',options:o.map(function(z){return opt(K.num(z),z===n)})}}};
G.nummatch={id:'nummatch',t:'match',gen:function(l){var n=[3,4,5][l],ns=A([1,2,3,4,5,6,7,8,9],n),e=NUMEM[K.rnd(NUMEM.length)];return {prompt:T('p_nummatch'),pairs:ns.map(function(z){return {l:K.num(z),r:'<span style="font-size:22px">'+new Array(z+1).join(e)+'</span>'}})}}};
G.colors={id:'colors',t:'choose',gen:function(l){var n=[2,3,4][l],sh=K.shuffle(COLORS),c=sh[0],others=sh.slice(1,n),lb=function(x){return x[GL()]||x.en},sw=function(x){return '<span class="sw" style="background:'+x.hex+'"></span>'};
 return {prompt:T('p_colors',{a:lb(c)}),options:[{h:sw(c),ok:true}].concat(others.map(function(x){return {h:sw(x),ok:false}}))}}};
G.shadow={id:'shadow',t:'match',gen:function(l){var n=[3,4,5][l];return {prompt:T('p_shadow'),pairs:A(OBJ,n).map(function(x){return {l:x,r:'<span class="shadow">'+x+'</span>'}})}}};
G.odd={id:'odd',t:'choose',gen:function(l){var ks=Object.keys(GRP),a=ks[K.rnd(4)],b=ks.filter(function(z){return z!==a})[K.rnd(3)];var n=[2,3,3][l];var s=A(GRP[a],n),od=GRP[b][K.rnd(5)];
 return {prompt:T('p_odd'),options:K.shuffle(s.map(function(x){return opt(x,false)}).concat([opt(od,true)]))}}};
G.memory={id:'memory',t:'memory',pool:['🐰','🐱','🦆','🐘','🍎','🍌','🍇','🐟','🐝','🌹','🚗','⭐']};
G.order={id:'order',t:'order',gen:function(l){var pl=l===0?SEQ.slice(0,4):SEQ;var s=pl[K.rnd(pl.length)];return {prompt:T('p_order'),steps:s}}};
G.maze={id:'maze',t:'maze'};

/* ---- new games: letters and sounds ---- */
G.firstsound={id:'firstsound',t:'choose',gen:function(l){
 if(GL()==='ar'){var bw=BW(l),w=bw[K.rnd(bw.length)],c=w[0].charAt(0),bo=[c].concat(distract(c,l,[2,3,3][l]-1));
  return {prompt:T('p_firstsound'),show:'<div class="wordlbl">'+w[0]+'</div><div class="booklbl">'+T('bk_from',{a:w[1]})+'</div>',options:K.shuffle(bo.map(function(z){return opt(z,z===c)}))}}
 var pl=pool(l),x=pl[K.rnd(pl.length)];var o=[x[0]].concat(distract(x[0],l,[2,3,3][l]-1));
 return {prompt:T('p_firstsound'),show:x[2]+'<div class="wordlbl">'+x[1]+'</div>',options:K.shuffle(o.map(function(z){return opt(z,z===x[0])}))}}};
var CHAIN={ar:[['قلم','✏️'],['شمس','☀️'],['قمر','🌙'],['سمك','🐟'],['كتاب','📖'],['وردة','🌹'],['تفاح','🍎'],['جمل','🐪'],['نحلة','🐝'],['حصان','🐴'],['ليمون','🍋'],['مدرسة','🏫'],['مفتاح','🔑'],['موز','🍌'],['بطة','🦆']],
 en:[['cat','🐱'],['sun','☀️'],['book','📖'],['fish','🐟'],['moon','🌙'],['star','⭐'],['tree','🌳'],['milk','🥛'],['hand','✋'],['ship','🚢'],['apple','🍎'],['bread','🍞'],['train','🚂'],['water','💧']]};
G.letterchain={id:'letterchain',t:'order',gen:function(l){
 if(GL()==='ar'){var bw=BW(l),w=bw[K.rnd(bw.length)];
  return {prompt:T('p_letterchain')+'<div class="wordlbl">'+w[0]+'</div><div class="booklbl">'+T('bk_from',{a:w[1]})+'</div>',steps:w[0].split('').map(function(c){return '<b class="lt">'+c+'</b>'})}}
 var len=[3,4,5][l],all=CHAIN.ar,words;
 if(GL()!=='ar'){all=CHAIN.en;words=all.filter(function(w){return l===0?w[0].length===3:w[0].length>=4})}
 else words=all.filter(function(w){return l===0?w[0].length===3:(l===1?w[0].length===4:w[0].length>=5)});
 if(!words.length)words=all;
 var w=words[K.rnd(words.length)];
 return {prompt:T('p_letterchain')+'<div class="wordlbl">'+w[1]+' '+w[0]+'</div>',steps:w[0].split('').map(function(c){return '<b class="lt">'+c+'</b>'})}}};
G.endsound={id:'endsound',t:'choose',gen:function(l){
 if(GL()==='ar'){for(var t2=0;t2<20;t2++){var x2=BOOKW[K.rnd(BOOKW.length)],last2=x2[0].slice(-1),same2=BOOKW.filter(function(z){return z[0].slice(-1)===last2&&z[0]!==x2[0]});
   if(!same2.length)continue;
   var cand2=same2[K.rnd(same2.length)],oth2=K.shuffle(BOOKW.filter(function(z){return z[0].slice(-1)!==last2})).slice(0,[2,3,3][l]-1);
   if(!oth2.length)continue;
   return {prompt:T('p_endsound'),show:'<div class="wordlbl">'+x2[0]+'</div><div class="booklbl">'+T('bk_from',{a:x2[1]})+'</div>',options:K.shuffle([opt(cand2[0],true,cand2[1])].concat(oth2.map(function(o){return opt(o[0],false,o[1])})))}}}
 var pl=pool(l);
 for(var tryn=0;tryn<12;tryn++){var x=pl[K.rnd(pl.length)],last=x[1].slice(-1);var same=pl.filter(function(z){return z[1].slice(-1)===last&&z[0]!==x[0]});
  if(!same.length)continue;
  var cand=same[K.rnd(same.length)];var others=K.shuffle(pl.filter(function(z){return z[1].slice(-1)!==last})).slice(0,[2,3,3][l]-1);
  if(others.length<1)continue;
  return {prompt:T('p_endsound'),show:x[2]+'<div class="wordlbl">'+x[1]+'</div>',options:K.shuffle([opt(cand[2],true,cand[1])].concat(others.map(function(o){return opt(o[2],false,o[1])})))}}
 return {prompt:T('p_endsound'),show:'🌙<div class="wordlbl">قمر</div>',options:[opt('🌳',true,'حجر'),opt('🐟',false,'سمك')]}}};

/* ---- new games: numbers and counting ---- */
G.sumpic={id:'sumpic',t:'choose',gen:function(l){var max=[3,5,9][l],a=1+K.rnd(max),b=1+K.rnd(max),e=NUMEM[K.rnd(NUMEM.length)],s=a+b;var o=[s];while(o.length<3){var z=1+K.rnd(s+3);if(o.indexOf(z)<0)o.push(z)}
 var g=function(n){return new Array(n+1).join(e)};
 return {prompt:T('p_sumpic'),show:'<div class="sum"><span>'+g(a)+'</span><b>+</b><span>'+g(b)+'</span><b>=</b><span>؟</span></div>',options:K.shuffle(o.map(function(z){return opt(K.num(z),z===s)}))}}};
G.numline={id:'numline',t:'choose',gen:function(l){var max=[6,10,16][l],start=1+K.rnd(max),len=[3,4,5][l],seq=[],i;
 for(i=0;i<len;i++)seq.push(start+i);
 var gi=1+K.rnd(len-2),ans=seq[gi];
 var show=seq.map(function(n,k){return k===gi?'<span class="gap">؟</span>':'<span>'+K.num(n)+'</span>'}).join('');
 var o=[ans];while(o.length<3){var z=Math.max(0,ans-2+K.rnd(5));if(o.indexOf(z)<0)o.push(z)}
 return {prompt:T('p_numline'),show:'<div class="seqline">'+show+'</div>',options:K.shuffle(o.map(function(z){return opt(K.num(z),z===ans)}))}}};

/* ---- new games: shapes and colours ---- */
var SHK=['circle','square','triangle','star','diamond'];
function shapeEl(k,sz){return '<span class="shape sh-'+k+'" style="--sz:'+(sz||56)+'px"></span>'}
G.shapes={id:'shapes',t:'choose',gen:function(l){var n=[2,3,4][l],target=SHK[K.rnd(SHK.length)],others=K.shuffle(SHK.filter(function(k){return k!==target})).slice(0,n-1);
 return {prompt:T('p_shapes',{a:T('sh_'+target)}),options:K.shuffle([{h:shapeEl(target),ok:true}].concat(others.map(function(k){return {h:shapeEl(k),ok:false}})))}}};
G.pattern={id:'pattern',t:'choose',gen:function(l){var n=[2,3,3][l],ks=K.pick(SHK,n),reps=[5,6,7][l],seq=[],i;
 for(i=0;i<reps;i++)seq.push(ks[i%ks.length]);
 var ans=ks[reps%ks.length];
 return {prompt:T('p_pattern'),show:'<div class="pat">'+seq.map(function(k){return shapeEl(k,38)}).join('')+'<span class="qm">؟</span></div>',options:K.shuffle(ks.map(function(k){return {h:shapeEl(k,44),ok:k===ans}}))}}};
G.shapehunt={id:'shapehunt',t:'tap',gen:function(l){var target=SHK[K.rnd(SHK.length)],n=[6,9,12][l],cnt=[2,3,4][l],items=[],i;
 for(i=0;i<cnt;i++)items.push({h:shapeEl(target,44),ok:true});
 var others=SHK.filter(function(k){return k!==target});
 while(items.length<n)items.push({h:shapeEl(others[K.rnd(others.length)],44),ok:false});
 return {prompt:T('p_shapehunt',{a:T('sh_'+target)}),items:items}}};
G.simon={id:'simon',t:'simon',noteKey:'n_simon'};

/* ---- new games: skills and behaviour ---- */
var TIDY=[['📖','📚'],['✏️','🎒'],['🍎','🍽️'],['🐟','💧'],['🚗','🏠'],['😴','🛏️'],['🥕','🍽️'],['🎒','🏫']];
G.tidytoy={id:'tidytoy',t:'match',gen:function(l){var n=[3,4,5][l],pairs=K.pick(TIDY,n);
 return {prompt:T('p_tidytoy'),pairs:pairs.map(function(p){return {l:'<span class="em">'+p[0]+'</span>',r:'<span class="em">'+p[1]+'</span>'}})}}};
var GC=[['gc1','gc1_a','gc1_b','gc1_c',0],['gc2','gc2_a','gc2_b','gc2_c',0],['gc3','gc3_a','gc3_b','gc3_c',0],['gc4','gc4_a','gc4_b','gc4_c',0],['gc5','gc5_a','gc5_b','gc5_c',0]];
G.goodchoice={id:'goodchoice',t:'choose',gen:function(l){var s=GC[K.rnd(GC.length)],opts=[s[1],s[2],s[3]],ok=opts[s[4]];
 return {prompt:T('p_goodchoice')+'<div class="wordlbl">'+T(s[0])+'</div>',options:K.shuffle(opts.map(function(k){return opt('<span class="txtopt">'+T(k)+'</span>',k===ok)}))}}};
G.handsteps={id:'handsteps',t:'order',gen:function(l){var all=['🚰','🧼','🙌','💧','✋'],n=[3,4,5][l];
 return {prompt:T('p_handsteps'),steps:all.slice(0,n).map(function(e){return '<span class="em">'+e+'</span>'})}}};

/* ---- new games: simple English ---- */
G.enword={id:'enword',t:'choose',gen:function(l){var n=[3,3,4][l],w=WORDS_EN[K.rnd(WORDS_EN.length)];var oth=K.shuffle(WORDS_EN.filter(function(z){return z[0]!==w[0]})).slice(0,n-1);
 return {prompt:T('p_enword'),show:'<span class="em">'+w[1]+'</span>',options:K.shuffle([{h:w[0],ok:true}].concat(oth.map(function(o){return {h:o[0],ok:false}})))}}};
G.encolors={id:'encolors',t:'choose',gen:function(l){var n=[2,3,4][l],sh=K.shuffle(COLORS),c=sh[0],others=sh.slice(1,n),sw=function(x){return '<span class="sw" style="background:'+x.hex+'"></span>'};
 return {prompt:T('p_encolors',{a:c.en}),options:K.shuffle([{h:sw(c),ok:true}].concat(others.map(function(x){return {h:sw(x),ok:false}})))}}};
var ENNUM=[['one',1],['two',2],['three',3],['four',4],['five',5],['six',6],['seven',7],['eight',8],['nine',9],['ten',10]];
G.ennumbers={id:'ennumbers',t:'match',gen:function(l){var n=[3,4,5][l],pairs=K.pick(ENNUM,n);
 return {prompt:T('p_ennumbers'),pairs:pairs.map(function(p){return {l:p[1],r:p[0]}})}}};

/* ---- inclusion tools ---- */
G.schedule={id:'schedule',t:'custom',noteKey:'n_schedule',run:function(b,K){
 var cards=[['🎒','sc_arrive'],['📖','sc_lesson'],['🍎','sc_break'],['🎨','sc_art'],['📚','sc_lib'],['🏠','sc_home']];var sch=K.store.get('sched',[]);
 function draw(){b.innerHTML='<div class="prompt">'+T('sc_prompt')+'</div><div class="opts" id="p"></div><div class="prompt" style="margin-top:12px">'+T('sc_mine')+'</div><div class="opts" id="s"></div><button class="btn" id="clr" style="margin-top:10px">'+T('sc_clear')+'</button>';
  cards.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+T(c[1])+'</small>';e.onclick=function(){sch.push({c:c[0],k:c[1],d:0});K.store.set('sched',sch);K.good();draw()};document.getElementById('p').appendChild(e)});
  sch.forEach(function(x){var e=document.createElement('button');e.className='opt'+(x.d?' done':'');e.innerHTML=x.c+'<small>'+T(x.k)+(x.d?' ✓':'')+'</small>';e.onclick=function(){x.d=x.d?0:1;K.store.set('sched',sch);K.good();draw()};document.getElementById('s').appendChild(e)});
  document.getElementById('clr').onclick=function(){sch=[];K.store.set('sched',sch);draw()}}draw()}};
G.iwant={id:'iwant',t:'custom',noteKey:'n_iwant',run:function(b,K){
 var C=[['💧','iw_water'],['🚻','iw_toilet'],['🍽️','iw_food'],['😴','iw_rest'],['🆘','iw_help'],['👍','iw_yes'],['👎','iw_no'],['🎈','iw_play']];
 b.innerHTML='<div class="prompt">'+T('iw_prompt')+'</div><div class="opts" id="o"></div><div class="stage bigcard" id="big" style="display:none"></div>';
 C.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+T(c[1])+'</small>';e.onclick=function(){var g=document.getElementById('big');g.style.display='block';g.innerHTML=c[0]+'<div style="font-size:30px">'+T('iw_prompt')+' '+T(c[1])+'</div>';K.say(T(c[1]));K.good()};document.getElementById('o').appendChild(e)})}};
G.feelings={id:'feelings',t:'custom',noteKey:'n_feelings',run:function(b,K){
 var F=[['😀','fe_happy','fe_happy_a'],['😢','fe_sad','fe_sad_a'],['😠','fe_angry','fe_angry_a'],['😨','fe_afraid','fe_afraid_a'],['😴','fe_tired','fe_tired_a'],['🤩','fe_excited','fe_excited_a']];
 b.innerHTML='<div class="prompt">'+T('fe_prompt')+'</div><div class="opts" id="o"></div><div class="stage" id="big" style="display:none"></div>';
 F.forEach(function(c){var e=document.createElement('button');e.className='opt';e.innerHTML=c[0]+'<small>'+T(c[1])+'</small>';e.onclick=function(){var g=document.getElementById('big');g.style.display='block';g.innerHTML='<div class="big">'+c[0]+'</div><div style="font-size:24px">'+T('fe_i_am')+' '+T(c[1])+'</div><div style="font-size:18px;margin-top:6px">'+T(c[2])+'</div>';K.say(T(c[1]));K.good()};document.getElementById('o').appendChild(e)})}};
var RD=[['rd1_title','rd1_text','rd1_q','rd1_a','rd1_b'],['rd2_title','rd2_text','rd2_q','rd2_a','rd2_b'],['rd3_title','rd3_text','rd3_q','rd3_a','rd3_b']];
G.ready={id:'ready',t:'custom',noteKey:'n_ready',run:function(b,K){
 var A=[['reading','📖','rd_reading'],['coloring','🎨','rd_coloring'],['play','🧩','rd_play'],['break','🍎','rd_break'],['home','🎒','rd_home']];
 var now=0,next=1,timer=null,left=60,rdIdx=0;
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function panel(i){
  var p=document.getElementById('pn');if(!p)return;var a=A[i][0];
  if(a==='reading'){
   var bk=RD[rdIdx%RD.length];rdIdx++;
   p.innerHTML='<div class="panel"><h3>'+T(bk[0])+'</h3><p class="rdtext">'+T(bk[1])+'</p><div id="q"></div><button class="btn" id="cl">'+T('ui_back')+'</button></div>';
   readq(document.getElementById('q'),bk);
  }else if(a==='break'){
   left=60;
   p.innerHTML='<div class="panel"><h3>'+T('ui_break')+'</h3><div class="timer" id="tm">'+K.num(left)+'</div><button class="btn pri" id="bs">'+T('ui_break_start')+'</button> <button class="btn" id="cl">'+T('ui_back')+'</button></div>';
   document.getElementById('bs').onclick=function(){var btn=this;
    if(timer){stop();btn.textContent=T('ui_break_start');return}
    btn.textContent=T('ui_break_stop');
    timer=setInterval(function(){left--;var t=document.getElementById('tm');if(!t){stop();return}t.textContent=K.num(Math.max(left,0));
     if(left<=0){stop();t.textContent='🎉';var n=document.createElement('p');n.className='note';n.textContent=T('ui_break_done');t.parentNode.appendChild(n)}},1000)};
  }else{
   var href=a==='coloring'?'../coloring/stages.html':(a==='play'?'index.html':'../index.html');
   p.innerHTML='<div class="panel"><p>'+T(A[i][2])+'</p><a class="btn pri biglink" href="'+href+'">'+T('ui_open')+': '+T(A[i][2])+'</a> <button class="btn" id="cl">'+T('ui_back')+'</button></div>';
  }
  var cl=document.getElementById('cl');if(cl)cl.onclick=function(){stop();p.innerHTML=''};
 }
 function readq(host,bk){
  if(!host||!bk)return;
  host.innerHTML='<div class="prompt">'+T(bk[2])+'</div><div class="opts"></div>';
  var o=host.querySelector('.opts');
  K.shuffle([[bk[3],1],[bk[4],0]]).forEach(function(x){var e=document.createElement('button');e.className='opt';e.innerHTML='<span class="txtopt">'+T(x[0])+'</span>';e.onclick=function(){
   if(x[1]){K.good();e.className='opt good';var n=document.createElement('p');n.className='note';n.textContent=T('ui_q_right');host.appendChild(n)}
   else{K.bad();e.className='opt bad';setTimeout(function(){e.className='opt'},400)}};o.appendChild(e)});
 }
 function draw(){
  stop();
  b.innerHTML='<div class="prompt">'+T('ui_ready_title')+'</div>'+
   '<div class="two">'+
   '<button class="rb on bigready" id="cur" aria-label="'+T('ui_tap_hint')+'">'+A[now][1]+'<small>'+T('ui_now')+': '+T(A[now][2])+'</small><span class="tapme">'+T('ui_tap_hint')+'</span></button>'+
   '<div class="rb nextcard">'+(A[next]?A[next][1]+'<small>'+T('ui_next')+': '+T(A[next][2])+'</small>':'🏁<small>'+T('ui_end')+'</small>')+'</div>'+
   '</div><div id="pn"></div>'+
   '<div class="ready"><button class="rb fin" id="fin">'+T('ui_finish')+'</button><button class="btn" id="rs">'+T('ui_restart')+'</button></div>';
  document.getElementById('cur').onclick=function(){K.good();panel(now)};
  document.getElementById('fin').onclick=function(){K.good();if(next<A.length){now=next;next++}else{now=A.length-1;next=A.length}draw()};
  document.getElementById('rs').onclick=function(){now=0;next=1;draw()};
 }
 draw();
}};

var META=[
['lettermatch','lettermatch','🐰','c_reading','ui_easy','g'],
['lettergrab','lettergrab','🔤','c_reading','ui_easy','g'],
['firstsound','firstsound','🗣','c_phonics','ui_mid','g'],
['endsound','endsound','🔄','c_phonics','ui_mid','g'],
['samesound','samesound','🔊','c_phonics','ui_mid','g'],
['listen','listen','👂','c_hearing','ui_mid','g'],
['letterchain','letterchain','🧩','c_preread','ui_mid','g'],
['missing','missing','✏','c_preread','ui_mid','g'],
['count','count','🎈','c_count','ui_easy','g'],
['nummatch','nummatch','🔢','c_numlink','ui_easy','g'],
['sumpic','sumpic','+','c_math','ui_easy','g'],
['numline','numline','📏','c_math','ui_easy','g'],
['colors','colors','🎨','c_colors','ui_easy','g'],
['shapes','shapes','▲','c_shapes','ui_easy','g'],
['pattern','pattern','▲●','c_shapes','ui_mid','g'],
['shadow','shadow','🐢','c_visual','ui_easy','g'],
['odd','odd','🧐','c_sort','ui_mid','g'],
['memory','memory','🃏','c_memory','ui_easy','g'],
['simon','simon','🔔','c_attention','ui_mid','g'],
['shapehunt','shapehunt','👁','c_attention','ui_easy','g'],
['maze','maze','🥕','c_motor','ui_easy','g'],
['order','order','🌱','c_seq','ui_mid','g'],
['tidytoy','tidytoy','🎒','c_behavior','ui_easy','g'],
['goodchoice','goodchoice','👍','c_behavior','ui_easy','g'],
['handsteps','handsteps','🧼','c_life','ui_easy','g'],
['enword','enword','A','c_english','ui_easy','g'],
['encolors','encolors','C','c_english','ui_easy','g'],
['ennumbers','ennumbers','1','c_english','ui_easy','g'],
['schedule','schedule','📅','c_inclusion','','t'],
['iwant','iwant','🗣️','c_inclusion','','t'],
['ready','ready','🔄','c_inclusion','','t'],
['feelings','feelings','😀','c_inclusion','','t']];
Kiji.G=G;Kiji.META=META;
})();
