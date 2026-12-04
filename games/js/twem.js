
(function(){
var HAVE={"1f0cf":1,"1f198":1,"1f305":1,"1f319":1,"1f31f":1,"1f331":1,"1f333":1,"1f338":1,"1f339":1,"1f33b":1,"1f33d":1,"1f33f":1,"1f347":1,"1f34a":1,"1f34b":1,"1f34c":1,"1f34e":1,"1f353":1,"1f35a":1,"1f35e":1,"1f37d":1,"1f388":1,"1f392":1,"1f3a8":1,"1f3c1":1,"1f3e0":1,"1f3eb":1,"1f404":1,"1f40c":1,"1f411":1,"1f414":1,"1f418":1,"1f41d":1,"1f41f":1,"1f422":1,"1f423":1,"1f425":1,"1f42a":1,"1f42f":1,"1f430":1,"1f431":1,"1f434":1,"1f435":1,"1f436":1,"1f438":1,"1f441":1,"1f442":1,"1f44d":1,"1f44e":1,"1f455":1,"1f4a7":1,"1f4c5":1,"1f4cf":1,"1f4d6":1,"1f4da":1,"1f504":1,"1f50a":1,"1f511":1,"1f512":1,"1f513":1,"1f514":1,"1f522":1,"1f524":1,"1f5e3":1,"1f600":1,"1f620":1,"1f622":1,"1f628":1,"1f634":1,"1f64c":1,"1f680":1,"1f682":1,"1f68c":1,"1f697":1,"1f6b0":1,"1f6b2":1,"1f6bb":1,"1f6cf":1,"1f929":1,"1f955":1,"1f95a":1,"1f95b":1,"1f986":1,"1f98a":1,"1f98b":1,"1f98c":1,"1f992":1,"1f9d0":1,"1f9e9":1,"1f9fc":1,"1faa5":1,"23f0":1,"2600":1,"2702":1,"2708":1,"2709":1,"270b":1,"270f":1,"2b50":1};
var RE=/([\u{1F000}-\u{1FFFF}]|[\u2600-\u27BF\u2B50\u23F0])\uFE0F?/gu;
function fix(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while(n=w.nextNode()){RE.lastIndex=0;var m0;while((m0=RE.exec(n.nodeValue))){if(HAVE[m0[1].codePointAt(0).toString(16)]){list.push(n);break}}}
 list.forEach(function(t){
  var s=t.nodeValue,f=document.createDocumentFragment(),last=0,m;RE.lastIndex=0;
  while((m=RE.exec(s))){var h=m[1].codePointAt(0).toString(16);
   if(!HAVE[h])continue;
   f.appendChild(document.createTextNode(s.slice(last,m.index)));
   var i=document.createElement('img');i.className='e';i.alt=m[1];i.src=(window.KIJI_BASE||'')+'assets/tw/'+h+'.svg';i.draggable=false;f.appendChild(i);last=m.index+m[0].length}
  f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)});
}
var busy=false;
function run(){if(busy)return;busy=true;try{fix(document.body)}finally{busy=false}}
new MutationObserver(function(){run()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
document.addEventListener('DOMContentLoaded',run);
})();
