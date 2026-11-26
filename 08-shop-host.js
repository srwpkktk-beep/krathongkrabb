/* ===== shared shop: the room owner (host) runs the shop; everybody sees the same money / stock / upgrades / customers / day ===== */
(()=>{
const cast=m=>{for(const k in NET.conns){const c=NET.conns[k];try{if(c&&c.open)c.send(m)}catch(e){}}};
const toP=(id,m)=>{const c=NET.conns[id];try{if(c&&c.open)c.send(m)}catch(e){}};
const csend=m=>{if(NET.hc&&NET.hc.open){try{NET.hc.send(m);return true}catch(e){}}return false};
const cur=(n,k)=>n=='M'?GMON._v:SYN.obj[n][k];
const snapObj=n=>{const o={},t=SYN.obj[n];for(const k in t)o[k]=t[k];return o};
const fullC=c=>({id:c.id,s:c.s,x:Math.round(c.x),y:c.y,o:c.o,dl:c.dl?1:0,out:c.out,st:c.st,pat:+c.pat.toFixed(1),max:c.max,ph:+c.ph.toFixed(2),mad:c.mad?1:0,hue:c.hue,sz:c.sz,ang:c.ang?1:0,by:c.by||''});
const mkC=o=>({id:String(o.id),s:o.s|0,x:+o.x||0,y:+o.y||0,o:D[o.o]?o.o:'paper',dl:!!o.dl,out:Array.isArray(o.out)?o.out.filter(k=>OORD.includes(k)).slice(0,8):[],st:o.st||'in',pat:+o.pat||0,max:+o.max||1,ph:+o.ph||0,mad:!!o.mad,hue:+o.hue||0,sz:+o.sz||80,ang:!!o.ang,by:o.by||'',_t:performance.now()});
window.shDelta=(n,k,d)=>{if(!SYN.live)return;if(SYN.host)cast({t:'sv',n,k,v:cur(n,k)});else csend({t:'sd',n,k,d})};
function shUI(){try{if(SYN.mktUpd)SYN.mktUpd();const s=$('sum');if(s&&!s.classList.contains('hide')){const mt=$('mt');if(mt)mt.textContent=GMON.v;renderUps()}}catch(e){}}
function shApplyDelta(n,k,d){if(!(typeof d=='number'&&isFinite(d))||Math.abs(d)>100000)return;
 if(n=='M'){GMON.v=GMON._v+d;return}
 const o=SYN.obj[n];if(!o||typeof k!='string'||!(k in o))return;o[k]=Math.max(0,(o[k]||0)+d)}
function shSetAbs(n,k,v){if(typeof v!='number'||!isFinite(v))return;SYN.apply=1;try{if(n=='M')GMON._v=Math.max(0,v|0);else{const o=SYN.obj[n];if(o&&typeof k=='string'&&k in o)o[k]=Math.max(0,v|0)}}finally{SYN.apply=0}shUI()}
window.shSnapState=()=>({day,M:GMON._v,S:snapObj('S'),L:snapObj('L')});
window.shRestore=o=>{if(!o||typeof o!='object')return;SYN.apply=1;try{GMON._v=Math.max(0,o.M|0);for(const n of['S','L'])if(o[n])for(const k in o[n])if(k in SYN.obj[n]&&typeof o[n][k]=='number')SYN.obj[n][k]=Math.max(0,o[n][k]|0);if(o.day>0)day=o.day|0}finally{SYN.apply=0}};
function shFull(){return{t:'sync',day,tday:+tday.toFixed(2),ph:SYN.ph,op:opening,cl:closing,M:GMON._v,S:snapObj('S'),L:snapObj('L'),st:stats,c:C.map(fullC)}}
function shNewDay(){const mk=$('mkt'),sm=$('sum'),ca=$('cash');if(mk)mk.classList.add('hide');if(sm)sm.classList.add('hide');if(ca)ca.classList.add('hide');try{stopShop()}catch(e){}clearInterval(MKI);SYN.mktUpd=null;SYN.claiming=null;newDay();SYN.ph='play'}
function shEnter(m){
 if(!m||typeof m!='object')return;
 SYN.apply=1;try{GMON._v=Math.max(0,m.M|0);for(const n of['S','L'])if(m[n])for(const k in m[n])if(k in SYN.obj[n]&&typeof m[n][k]=='number')SYN.obj[n][k]=Math.max(0,m[n][k]|0)}finally{SYN.apply=0}
 if(m.day>0)day=m.day|0;
 if(!run){SYN.last=m;return}
 SYN.last=null;
 if(m.st&&typeof m.st.s=='number')stats={s:m.st.s|0,m:m.st.m|0,e:m.st.e|0};
 const mk=$('mkt'),sm=$('sum'),ui=(mk&&!mk.classList.contains('hide'))||(sm&&!sm.classList.contains('hide'));
 if(m.ph=='play'){
  if(ui||closing>0||cash)shNewDay();
  closing=0;opening=m.op>0?m.op:0;tday=+m.tday||0;C=(m.c||[]).map(mkC);SYN.ph='play'}
 else if(m.ph=='close'){if(!(closing>0))closing=Math.max(.001,+m.cl||.001);C=[];SYN.ph='close'}
 else{closing=8;sumShown=true;C=[];SYN.ph='mkt';if(sm)sm.classList.add('hide');if(!mk||mk.classList.contains('hide'))openMkt()}
 shUI()}
window.shAfterJoin=()=>{if(SYN.last)shEnter(SYN.last)};
/* ---- customers ---- */
window.shSpawned=c=>{if(SYN.live&&SYN.host)cast({t:'cs',c:fullC(c)})};
function shCS(m){if(!run||closing||SYN.host||!m.c)return;if(C.some(x=>x.id==m.c.id))return;C.push(mkC(m.c));if(m.c.dl&&!window.DLS){window.DLS=1;flash('เป็ดเดลิเวอรี่มาแล้ว! แพ็คกระทงใส่ถุงที่โต๊ะแพ็คก่อนส่ง');msg.u=4.5}}
function shCST(m){const c=C.find(x=>x.id==m.id);if(!c)return;c.st=m.st;c.by=m.b||'';if(m.st=='out'){c.mad=false;if(m.e&&m.w!=NET.uid)pops.push({t:'+'+m.e,x:c.x-40,y:c.y-40,u:1.3})}}
function shSnap(m){
 if(!run||closing||opening>0||SYN.host)return;
 if(typeof m.td=='number'){if(Math.abs(tday-m.td)>.6)tday=m.td;else tday+=(m.td-tday)*.3}
 if(m.st&&typeof m.st.s=='number')stats={s:m.st.s|0,m:m.st.m|0,e:m.st.e|0};
 const now=performance.now(),seen={};
 for(const x of (m.c||[])){seen[x.i]=1;const c=C.find(c=>c.id==x.i);if(!c)continue;
  if(c.st=='in'||c.st=='out')c.x+=(x.x-c.x)*.5;else c.x=x.x;
  c.st=x.st;c.pat=x.p;c.ang=!!x.a;c.mad=!!x.m;c.by=x.b||''}
 C=C.filter(c=>seen[c.id]||now-(c._t||0)<900)}
window.shSimHost=dt=>{
 tday+=dt;
 if(tday>=DAY){if(C.some(c=>c.st!='out')){tday=DAY;if(msg.u<=0)flash('ยังมีลูกค้าอยู่ ปิดร้านไม่ได้ ดูแลให้ครบก่อนนะ')}else{closing=.001;SYN.ph='close';cast({t:'cls'});return}}
 spawnT-=dt;if(spawnT<=0&&tday<DAY-18){spawn();spawnT=Math.max(5,10-day*.6)+Math.random()*4}
 const now=Date.now();
 for(const c of C){
  c.ph+=dt*(c.st=='wait'?3.2:14);
  if(c.st=='in'){c.x-=(c.dl?430:300)*dt;if(c.x<=SX){c.x=SX;c.st='wait'}}
  else if(c.st=='wait'){c.pat-=dt;if(!c.ang&&c.pat>0&&c.pat/c.max<.3)c.ang=1;if(c.pat<=0){c.st='out';c.mad=true;stats.m++}}
  else if(c.st=='pay'){if(c.by&&(now-(c.pt||now)>50000||!NET.players.some(p=>p.id==c.by))){c.st='wait';c.by='';cast({t:'cst',id:c.id,st:'wait',b:''})}}
  else if(c.st=='out')c.x+=(c.dl?440:320)*dt}
 C=C.filter(c=>c.x<1100)};
window.shSimClient=dt=>{
 tday=Math.min(DAY,tday+dt);
 for(const c of C){
  c.ph+=dt*(c.st=='wait'?3.2:14);
  if(c.st=='in'){c.x-=(c.dl?430:300)*dt;if(c.x<=SX){c.x=SX;c.st='wait'}}
  else if(c.st=='wait')c.pat=Math.max(0,c.pat-dt);
  else if(c.st=='out')c.x+=(c.dl?440:320)*dt}
 C=C.filter(c=>c.x<1100)};
/* ---- serving a customer (only one friend can take an order) ---- */
window.shClaim=c=>{
 const nd=(c.dl?'b_':'k_')+c.o;
 if(SYN.host){if(c.st!='wait'){flash('เพื่อนรับออเดอร์นี้ไปแล้ว');return}
  const i=P.hold.indexOf(nd);if(i<0)return;
  c.st='pay';c.by=NET.uid;c.pt=Date.now();cast({t:'cst',id:c.id,st:'pay',b:c.by});P.hold.splice(i,1);openCash(c);return}
 if(SYN.claiming&&Date.now()-SYN.claiming.t<3000)return;
 if(!csend({t:'claim',id:c.id}))return flash('เชื่อมต่อห้องไม่ได้ ลองใหม่');
 SYN.claiming={id:c.id,t:Date.now()}};
function shClaimR(m){
 if(!SYN.claiming||SYN.claiming.id!=m.id)return;SYN.claiming=null;
 const c=C.find(x=>x.id==m.id);
 if(!m.ok||!c){flash('เพื่อนรับออเดอร์นี้ไปแล้ว');return}
 const nd=(c.dl?'b_':'k_')+c.o,i=P.hold.indexOf(nd);
 if(i<0||cash||closing){csend({t:'rel',id:c.id});return}
 P.hold.splice(i,1);openCash(c)}
window.shPaid=(c,e)=>{if(SYN.host)hPaid(NET.uid,{id:c.id,e});else csend({t:'paid',id:c.id,e})};
function hClaim(from,m){const c=C.find(x=>x.id==m.id);
 if(c&&c.st=='wait'&&!closing){c.st='pay';c.by=from;c.pt=Date.now();cast({t:'cst',id:c.id,st:'pay',b:from});toP(from,{t:'claimr',id:c.id,ok:1})}
 else toP(from,{t:'claimr',id:m.id,ok:0})}
function hRel(from,m){const c=C.find(x=>x.id==m.id);if(c&&c.by===from&&c.st=='pay'){c.st='wait';c.by='';cast({t:'cst',id:c.id,st:'wait',b:''})}}
function hPaid(from,m){const c=C.find(x=>x.id==m.id);if(!c||c.by!==from)return;const e=Math.max(0,Math.min(1000,m.e|0));
 stats.s++;stats.e+=e;c.st='out';c.by='';c.mad=false;
 if(from!=NET.uid)pops.push({t:'+'+e,x:c.x-40,y:c.y-40,u:1.3});
 cast({t:'cst',id:c.id,st:'out',b:'',e,w:from})}
window.shLeft=id=>{for(const c of C)if(c.by===id&&c.st=='pay'){c.st='wait';c.by='';cast({t:'cst',id:c.id,st:'wait',b:''})}delete SYN.rdy[id];shCheck()};
/* ---- closing the shop / next day together ---- */
function shRdyUI(n,of){const b=$('mgo'),mk=$('mkt');if(b&&mk&&!mk.classList.contains('hide')){b.textContent=b.disabled?'รอเพื่อนๆ… ('+n+'/'+of+')':'เริ่มวันใหม่ ('+n+'/'+of+' พร้อม)'}}
function shCheck(){if(!SYN.live||!SYN.host)return;const ids=NET.players.map(p=>p.id),n=ids.filter(i=>SYN.rdy[i]).length;
 if(SYN.rdyT){cast({t:'rdyc',n,of:ids.length});shRdyUI(n,ids.length)}
 if(n&&(n>=ids.length||Date.now()-SYN.rdyT>25000))shStartDay()}
function shStartDay(){SYN.rdy={};SYN.rdyT=0;day++;cast({t:'nd',day});shNewDay()}
function hRdy(from){SYN.rdy[from]=1;if(!SYN.rdyT)SYN.rdyT=Date.now();shCheck()}
window.shReady=()=>{const b=$('mgo');if(b){b.disabled=true;b.textContent='รอเพื่อนๆ…'}if(SYN.host)hRdy(NET.uid);else csend({t:'rdy'})};
/* ---- message plumbing ---- */
const _hh=hostHandle;
hostHandle=function(from,m,conn){
 if(m&&typeof m=='object'){switch(m.t){
  case 'sd':if(SYN.live)shApplyDelta(m.n,m.k,m.d);return;
  case 'claim':if(SYN.live)hClaim(from,m);return;
  case 'rel':hRel(from,m);return;
  case 'paid':hPaid(from,m);return;
  case 'rdy':if(SYN.live)hRdy(from);return;
  case 'ping':toP(from,{t:'pong'});return}}
 _hh(from,m,conn);
 if(m&&m.t=='hello'&&conn&&NET.conns[from]===conn)try{conn.send(shFull())}catch(e){}};
const _om=onMsg;
onMsg=function(m){
 if(m&&typeof m=='object'){switch(m.t){
  case 'sv':shSetAbs(m.n,m.k,m.v);return;
  case 'sync':shEnter(m);return;
  case 'sh':shSnap(m);return;
  case 'cs':shCS(m);return;
  case 'cst':shCST(m);return;
  case 'cls':if(run&&!closing&&!SYN.host){closing=.001;SYN.ph='close'}return;
  case 'nd':day=(m.day|0)||day+1;shNewDay();return;
  case 'claimr':shClaimR(m);return;
  case 'rdyc':shRdyUI(m.n,m.of);return;
  case 'pong':return}}
 _om(m)};
/* host: 8 snapshots/s of clock + customers; 1/s when the shop is empty */
setInterval(()=>{
 if(!SYN.live||!SYN.host||!run||closing||opening>0||SYN.ph!='play')return;
 if(!Object.keys(NET.conns).length)return;
 if(!C.length&&(++SYN.skip%8))return;
 cast({t:'sh',td:+tday.toFixed(2),st:stats,c:C.map(c=>({i:c.id,x:Math.round(c.x),st:c.st,p:+c.pat.toFixed(1),a:c.ang?1:0,m:c.mad?1:0,b:c.by||''}))})},125);
setInterval(()=>{if(!SYN.live||!SYN.host)return;if(SYN.rdyT)shCheck()},1000);
setInterval(()=>{if(SYN.live&&SYN.host)try{saveHost()}catch(e){}},5000);
})();
