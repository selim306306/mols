
(function(){
 var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 var sc=parseFloat(ls.get('inc-scale')||'1.0');
 function applyScale(){document.documentElement.style.fontSize=(112.5*sc)+'%'}
 applyScale();
 var hc=ls.get('inc-hc')==='1', sw=ls.get('inc-sw')==='1';
 function applyHC(){document.body.classList.toggle('hc',hc);var b=document.getElementById('t-contrast');if(b)b.setAttribute('aria-pressed',hc)}
 function applySW(){var b=document.getElementById('t-switch');if(b)b.setAttribute('aria-pressed',sw)}
 applyHC();applySW();
 document.getElementById('t-plus').onclick=function(){sc=Math.min(1.8,sc+.15);ls.set('inc-scale',sc);applyScale()};
 document.getElementById('t-minus').onclick=function(){sc=Math.max(.9,sc-.15);ls.set('inc-scale',sc);applyScale()};
 document.getElementById('t-contrast').onclick=function(){hc=!hc;ls.set('inc-hc',hc?'1':'0');applyHC()};
 document.getElementById('t-switch').onclick=function(){sw=!sw;ls.set('inc-sw',sw?'1':'0');applySW()};
 // single-switch mode: Space = next choice, Enter = select
 document.addEventListener('keydown',function(e){
  if(!sw)return;
  if(e.key===' '||e.code==='Space'){
   var list=[].slice.call(document.querySelectorAll('.choice:not([disabled]),.bin,.sbox,.ft,[data-scan]')).filter(function(x){return x.offsetParent});
   if(!list.length)return;
   e.preventDefault();
   var i=list.indexOf(document.activeElement);
   list[(i+1)%list.length].focus();
  }
 });
 window.INC={ls:ls};
})();
