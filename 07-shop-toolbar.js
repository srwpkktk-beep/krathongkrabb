/* toolbar + other players in the shop */
(()=>{
const tb=document.createElement('div');tb.id='tb';
for(const id of ['snd','wrb','hp','evb','chatb','rm'])tb.appendChild($(id));
$('game').insertBefore(tb,$('title'));
const OT={};
const setO=m=>{if(!m||typeof m.id!='string'||m.id==NET.uid)return;const x=+m.x||0,y=+m.y||0,o=OT[m.id]||(OT[m.id]={x,y});o.tx=x;o.ty=y;o.fx=m.fx>0?1:-1;o.mv=!!m.mv;o.sc=m.sc=='garden'?'garden':'shop';o.n=String(m.n||'').slice(0,12);o.o=Array.isArray(m.o)?m.o.filter(k=>OORD.includes(k)).slice(0,14):[];o.h=Array.isArray(m.h)?m.h.filter(k=>typeof k=='string'&&/^[a-z_]{1,16}$/.test(k)&&(k.slice(0,2)=='b_'||k.slice(0,2)=='k_'?!!D[k.slice(2)]:true)).slice(0,6):[];o.d=['u','d','l','r'].includes(m.d)?m.d:'d';o.t=Date.now()};
const _hh=hostHandle;
hostHandle=function(from,m,conn){
 if(m&&m.t=='pos'){const r={t:'pos',id:from,x:m.x,y:m.y,fx:m.fx,mv:m.mv,sc:m.sc,n:m.n,o:m.o,h:m.h,d:m.d};for(const k in NET.conns)if(k!=from){try{NET.conns[k].send(r)}catch(e){}}setO(r);return}
 _hh(from,m,conn)};
const _om=onMsg;
onMsg=function(m){if(m&&m.t=='pos'){setO(m);return}_om(m)};
setInterval(()=>{
 if(!NET.on||!run)return;
 const hd=P.hold.slice(0,6),key=(P.x|0)+','+(P.y|0)+','+P.fx+','+(P.mv?1:0)+','+scene+','+P.dir+','+hd.join(',')+','+OUT.join(','),now=Date.now();if(key===NET.lastPos&&now-NET.lastPosT<1500)return;NET.lastPos=key;NET.lastPosT=now;
 const m={t:'pos',x:P.x|0,y:P.y|0,fx:P.fx,mv:P.mv?1:0,sc:scene,n:NET.name,o:OUT,h:hd,d:P.dir};
 if(NET.host)hostHandle(NET.uid,m,null);else if(NET.hc&&NET.hc.open){try{NET.hc.send(m)}catch(e){}}
},110);
function drawOthers(){
 if(!NET.on){for(const k in OT)delete OT[k];return}
 const now=Date.now(),list=[];
 for(const id in OT){const o=OT[id];if(now-o.t>5000||!NET.players.some(p=>p.id==id)){delete OT[id];continue}if(o.sc!=scene)continue;o.x+=(o.tx-o.x)*.3;o.y+=(o.ty-o.y)*.3;list.push(o)}
 list.sort((a,b)=>a.y-b.y);
 for(const o of list){shadow(o.x,o.y+31,o.mv?22:25,8);const d=o.d,bob=o.mv?-Math.abs(Math.sin(TT*14))*4:0,bx=d=='r'?34:d=='l'?-34:0,by=d=='u'?-42:d=='d'?40:-4,box=()=>{if(!o.h.length)return;const y=o.y+by+bob;pic('box',o.x+bx,y,46,0);o.h.forEach((t,i)=>item(t,o.x+bx+(i%3-1)*18,y+(i<3?-5:8),9))};if(d=='u')box();drawDuck(g,o.mv?'duckR':'duckI',Math.floor(TT*(o.mv?12.5:7.7))%3,o.x,o.y-8,96,o.fx>0,o.o);if(d!='u')box();tag(o.n||'เพื่อน',o.x,o.y-70,12)}}
const _dp=drawP;
drawP=function(){drawOthers();_dp()};
})();
