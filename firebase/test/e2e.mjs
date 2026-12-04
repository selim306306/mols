// Browser test: the real reservation form against the Firestore+Auth emulators with the real rules.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';
const root=path.resolve(new URL('../..',import.meta.url).pathname);
const MIME={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.jpg':'image/jpeg'};
const inject="\nwindow.SCHOOL_CONFIG.firebase={apiKey:'fake',authDomain:'demo-mols.firebaseapp.com',projectId:'demo-mols',appId:'1:1:web:1',emulator:{host:'127.0.0.1',auth:9199,firestore:8181}};\n";
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('nf')}else{if(p==='/site/school.config.js')d=Buffer.concat([d,Buffer.from(inject)]);r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d)}})});
await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
const dp=9700+Math.floor(Math.random()*90);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+dp,'--user-data-dir=/tmp/e2e-'+dp,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let t;for(let i=0;i<60;i++){try{t=await (await fetch(`http://localhost:${dp}/json`)).json();if(t.find(x=>x.type==='page'))break}catch(e){}await sleep(250)}
const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};const errs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id]){pend[d.id](d);delete pend[d.id]}else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.text+' '+(d.params.exceptionDetails.exception?.description||''))};
const send=(m,p={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method:m,params:p}))});
const ev=async(e)=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:2,mobile:true});
const load=async()=>{await send('Page.navigate',{url:`http://localhost:${port}/#reserve`});await sleep(2500);await ev("window.PortalFB.ready")};
const fill=(b,n,k,consent=true)=>ev(`(()=>{const s=(i,v)=>{const e=document.getElementById(i);e.value=v};document.getElementById('reserve-form').hidden=false;document.getElementById('reserve-done').hidden=true;s('reserve-book-input',${JSON.stringify(b)});s('reserve-name',${JSON.stringify(n)});s('reserve-grade',${JSON.stringify(k.split('|')[0])});s('reserve-section',${JSON.stringify(k.split('|')[1])});document.getElementById('reserve-consent').checked=${consent};document.querySelector('#reserve-form button[type=submit]').click();return 1})()`);
const result=async()=>{await sleep(2500);return ev("(()=>{const l=document.getElementById('reserve-limit');const d=document.getElementById('reserve-done');return (!d.hidden?'DONE: '+document.getElementById('reserve-done-text').textContent:(l&&!l.hidden?'ERROR: '+l.textContent:'?'))})()")};
const shot=async(n)=>{const s=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync('/tmp/e2e-'+n+'.png',Buffer.from(s.result.data,'base64'))};
await load();
const log=[];const step=async(label,b,n,k,shotName,consent=true)=>{await fill(b,n,k,consent);const r=await result();log.push(label+' -> '+r);console.log(label+' -> '+r);if(shotName){await ev("document.getElementById('reserve-form').scrollIntoView()");await shot(shotName)}};
await step('1 first book (new student)','كتاب أ','أحمد علي','الثالث الابتدائي|2');
await load();
await step('2 SAME book again (duplicate)','كتاب أ','أحمد علي','الثالث الابتدائي|2','dup');
await step('3 second different book','كتاب ب','أحمد علي','الثالث الابتدائي|2');
await load();
await step('4 third book (max 2)','كتاب ج','أحمد علي','الثالث الابتدائي|2','max');
// another device: wipe anonymous identity
await send('Storage.clearDataForOrigin',{origin:`http://localhost:${port}`,storageTypes:'all'});
await load();
await step('5 other device, same name+class','كتاب د','أحمد علي','الثالث الابتدائي|2','other');
await step('6 other device, a different child','كتاب د','منى حسن','الثالث الابتدائي|2');
await step('7 no consent (checkbox off)','كتاب هـ','سلمى أحمد','KG1|1',null,false);
await step('8 KG1 section 1 with consent','كتاب هـ','سلمى أحمد','KG1|1');
console.log('page errors:',errs.length?errs:'none');
ch.kill();srv.close();process.exit(0);
