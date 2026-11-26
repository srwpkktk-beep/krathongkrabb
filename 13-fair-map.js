/* ===== งานวัด: แผนที่เดินได้ + มินิเกมทุกร้าน + เดินกับเพื่อนในห้องเดียวกัน ===== */
(()=>{
const WW=2200,WH=1238,FNT='Mali,Tahoma,"Noto Sans Thai",sans-serif';
const A={};for(const k in FAIRA){const i=new Image();i.src='data:image/'+(k=='bg'?'jpeg':'webp')+';base64,'+FAIRA[k];A[k]=i}
$('fairgo').firstChild.src=A.fairb.src;$('fexit').firstChild.src=A.exitb.src;
const FS=Object.assign({tk:0,pz:0},LS.get('kr_fair')||{}),save=()=>LS.set('kr_fair',FS);
let ON=false,G=null;const FP={x:1100,y:840,fx:1,mv:false,jz:0,vz:0,stp:0},cam={x:0,y:0},FO={},FB={};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
/* ร้านทั้ง 12 */
const S=[
{k:'food',n:'ปิ้งทาโกะยากิ',x:480,y:390,t:'meter',o:{ic:'skewer',rd:3,zone:.18,sp:1.3,intro:'กดหยุดให้ตัวชี้อยู่ในโซนเขียว ปิ้งให้พอดี 3 รอบ',ok:'หอมฟุ้ง!',no:'ไหม้บ้าง ดิบบ้าง'}},
{k:'fortune',n:'หมอดูเป็ด',x:850,y:390,t:'luck',o:{ic:'scroll',cn:3,intro:'เลือกใบเซียมซี 1 ใบ แล้วดูดวงวันนี้',p:[['ดวงดีมาก! โชคลาภไหลมาเทมา',5,15],['ระวังเดินชนเสาไฟ แต่วันนี้สนุกแน่',2,25],['คนข้างตัวคือโชคดี ชวนเพื่อนมาเดินด้วยกัน',3,25],['ขนมที่กินวันนี้อร่อยกว่าที่คิด',2,25],['จะได้ของรางวัลชิ้นใหญ่ในไม่ช้า',4,20],['พักผ่อนบ้างนะ เป็ดน้อย',1,20]]}},
{k:'arcade',n:'ตู้เกมอาเขต',x:1350,y:390,t:'tap',o:{ic:'game',intro:'ลูกเจี้ยบวิ่งผจญภัย! กดกระโดด (คลิก / Space / E) กระโดดได้ 2 ชั้น เก็บเหรียญ ดาว เพชร หลบไม้ หิน หนามและบ่อน้ำ มีหัวใจ 3 ดวง',time:30,div:10}},
{k:'teddy',n:'คีบตุ๊กตา',x:1720,y:390,t:'claw',o:{intro:'ลากคันโยกซ้าย-ขวา (หรือปุ่มลูกศร / A D) แล้วกดปุ่มเหลือง (Space / E) เพื่อปล่อยก้ามคีบ มี 5 ครั้ง ก้ามอยู่กลางตัวตุ๊กตายิ่งคีบแน่น'}},
{k:'ring',n:'โยนห่วง',x:480,y:1040,t:'meter',o:{ic:'ring',rd:4,zone:.16,sp:1.4,intro:'กดหยุดให้แรงโยนพอดีโซนเขียว 4 รอบ',ok:'ห่วงคล้องพอดี!',no:'ห่วงไม่เข้า'}},
{k:'fishing',n:'ตกเป็ดยาง',x:850,y:1040,t:'shoot',o:{kind:'fish',time:20,rate:.75,intro:'คลิกเป็ดยางที่ลอยผ่านเพื่อตก (เป็ดทองได้ 3 แต้ม)',bg:['#7fd0ff','#2f7fe0']}},
{k:'balloon',n:'ปาลูกโป่ง',x:1350,y:1040,t:'darts',o:{intro:'มีลูกดอก 3 ดอก คลิกตรงลูกโป่งเพื่อปา ปาโดนครบทั้ง 3 ดอกรับรางวัลใหญ่ +20 ตั๋ว'}},
{k:'water',n:'ยิงปืนฉีดน้ำ',x:1720,y:1040,t:'shoot',o:{kind:'duck',time:20,rate:.7,intro:'คลิกยิงน้ำใส่เป็ดที่เดินผ่านแผง',bg:['#bfe9a0','#6dbb5a']}},
{k:'plush',n:'จับสลากตุ๊กตา',x:230,y:720,t:'cards',o:{intro:'เลือกการ์ดเป็ด 1 ใบ ลุ้นตุ๊กตาตัวน่ารัก ตัวหายากได้ตั๋วเยอะ'}},
{k:'duck',n:'ตบเป็ดเหลือง',x:1970,y:720,t:'whack',o:{intro:'ใช้ค้อนดาวตีตัวน่ารักที่โผล่จากหลุม 25 วินาที ตีต่อเนื่องได้คอมโบ แต่ห้ามตีเป็ดคลุมฮู้ด!'}},
{k:'carousel',n:'ม้าหมุน',x:1250,y:700,sc:.5,rd:'c',t:'ride',o:{kind:'c',intro:'ขึ้นม้าหมุน'}},
{k:'train',n:'รถไฟน้อย',x:800,y:700,sc:.5,rd:'t',t:'ride',o:{kind:'t',intro:'ขึ้นรถไฟน้อย'}}];
S.forEach(s=>{s.sc=s.sc||1;s.i=A[s.k]});
const sw=s=>(s.i.naturalWidth||190)*s.sc,sh=s=>(s.i.naturalHeight||190)*s.sc;
const BL=[[0,0,380,240],[1830,0,WW,240],[0,900,140,WH],[2040,900,WW,WH]];
BL.push([950,0,1250,300]);
S.forEach(s=>BL.push([s.x-sw(s)*.4,s.y-(s.sc>1?80:46),s.x+sw(s)*.4,s.y]));
const hit=(x,y)=>x<110||x>WW-110||y<190||y>1110||BL.some(b=>x>b[0]-14&&x<b[2]+14&&y>b[1]&&y<b[3]+8);
let NS=null;const nearS=()=>{let b=null,bd=1e9;for(const s of S){const dx=Math.abs(FP.x-s.x),fy=FP.y+36;if(dx<sw(s)*.55+14&&fy>s.y-6&&fy<s.y+110){const d=dx+Math.abs(fy-s.y-40);if(d<bd){bd=d;b=s}}}return b};
/* ---------- มินิเกม ---------- */
const ov=$('fg'),mc=$('fgc'),m=mc.getContext('2d');
const mt=(t,x,y,sz,c,al)=>{m.font='bold '+sz+'px '+FNT;m.textAlign=al||'center';m.textBaseline='middle';m.fillStyle=c||'#3a2208';m.fillText(t,x,y)};
const mrr=(x,y,w,h,f,s)=>{m.beginPath();m.roundRect?m.roundRect(x,y,w,h,12):m.rect(x,y,w,h);if(f){m.fillStyle=f;m.fill()}if(s){m.strokeStyle=s;m.lineWidth=3;m.stroke()}};
const sky=(a,b)=>{const q=m.createLinearGradient(0,0,0,300);q.addColorStop(0,a);q.addColorStop(1,b);m.fillStyle=q;m.fillRect(0,0,600,300)};
const wpick=p=>{let t=p.reduce((a,x)=>a+x[2],0)*Math.random();for(const x of p){t-=x[2];if(t<=0)return x}return p[0]};
/* ===== อุปกรณ์ที่วาดเอง: โหลดภาพ + ตัวช่วยวาด ===== */
const GI={};for(const k in GA){const i=new Image();i.src='data:image/webp;base64,'+GA[k];GI[k]=i}
const CHR=[['ghost','ผีน้อยหมวกสูง',1],['cat','แมวขี้อาย',1],['bunny','กระต่ายแครอท',2],['sheep','แกะติดดอกไม้',2],['penguin','เพนกวินมงกุฎ',2],['dino','ไดโนน้อย',3],['bear','หมีถือดาว',3],['devil','ปีศาจน้อย',3],['reaper','ยมทูตน้อย',4],['duck','เป็ดเอ๋อ',6]];
const CV={};CHR.forEach(c=>CV[c[0]]=c);
const CP=CHR.map((c,i)=>[c[1],c[2],[22,22,15,15,12,8,8,6,4,2][i],c[0]]);
const WK=['ghost','cat','bunny','sheep','penguin','dino','bear','devil','reaper'],WP={bear:2,devil:2,reaper:2,duck:3};
/* วาดภาพ k ที่ (x,y) สูง h  a: b=ชิดล่าง c=กึ่งกลาง t=ชิดบน  mw=กว้างสูงสุด */
const dimg=(k,x,y,h,a,mw)=>{const i=GI[k];if(!i||!i.complete||!i.naturalWidth)return 0;let w=i.naturalWidth*h/i.naturalHeight;if(mw&&w>mw){h=h*mw/w;w=mw}m.drawImage(i,x-w/2,a=='c'?y-h/2:a=='t'?y:y-h,w,h);return w};
const SR={"c0":[0,0,86,92],"c1":[88,0,81,88],"c2":[171,0,80,89],"c3":[253,0,77,86],"c4":[332,0,79,93],"c5":[413,0,76,91],"dead":[491,0,90,89],"dizzy":[583,0,89,95],"dash":[674,0,121,92],"surp":[797,0,86,96],"coin":[0,98,36,40],"star":[38,98,46,44],"heart":[86,98,44,40],"gem":[132,98,52,44],"log":[186,98,100,56],"rock1":[288,98,77,60],"rock2":[367,98,92,68],"cone":[461,98,56,68],"barrel":[519,98,72,76],"crate":[593,98,70,72],"spike":[665,98,71,68],"barrier":[738,98,132,68],"fence":[0,176,74,72],"plat":[76,176,200,106],"tile":[278,176,78,80]};
const sp=(k,x,y,h,a)=>{const i=GI.sp,r=SR[k];if(!i||!i.complete||!i.naturalWidth||!r)return;const w=r[2]*h/r[3];m.drawImage(i,r[0],r[1],r[2],r[3],x-w/2,a=='c'?y-h/2:a=='t'?y:y-h,w,h)};
const PX=110,OBS=[['log',28],['rock1',30],['rock2',34],['cone',34],['barrel',38],['crate',36],['spike',34],['barrier',34],['fence',36]];
const ZN=(G,o)=>o.zone*(1-G.r*.1);
function pspawn(G){const x=G.nx,r=Math.random(),lv=Math.min(1,G.t/25),co=(cx,cy)=>G.ob.push({t:'c',k:'coin',x:cx,y:cy});
 if(r<.3){const q=pick(OBS),w=q[1]*SR[q[0]][2]/SR[q[0]][3];G.ob.push({t:'o',k:q[0],x,w,h:q[1]});for(let i=0;i<3;i++)co(x+w/2-28+i*28,240-q[1]-46-(i==1?14:0));G.nx=x+w+rnd(190,250)-lv*40}
 else if(r<.5){const gw=rnd(70,100)+lv*22;G.ob.push({t:'g',x,w:gw});for(let i=0;i<4;i++)co(x+gw/2-42+i*28,240-92-(i==1||i==2?14:0));G.nx=x+gw+rnd(170,230)}
 else if(r<.72){const py=240-rnd(70,100);G.ob.push({t:'p',x,w:100,y:py});for(let i=0;i<3;i++)co(x+20+i*30,py-22);if(Math.random()<.4)G.ob.push({t:'c',k:pick(['gem','star','heart']),x:x+50,y:py-52});G.nx=x+rnd(230,290)}
 else{for(let i=0;i<5;i++)co(x+i*30,240-30-Math.sin(i/4*Math.PI)*55);G.nx=x+rnd(200,250)}}
function thurt(G){G.hp--;G.inv=1.5;G.vy=-320;G.fx.push({x:PX,y:G.y-50,u:.7,t:'โอ๊ย!',c:'#ff9aa8'});sfx('drop');if(G.hp<=0)G.over=.9}
const mto=(t,x,y,sz,c,o)=>{m.font='bold '+sz+'px '+FNT;m.textAlign='center';m.textBaseline='middle';m.lineJoin='round';m.lineWidth=Math.max(3,sz/5);m.strokeStyle=o||'#2a1450';m.strokeText(t,x,y);m.fillStyle=c||'#fff';m.fillText(t,x,y)};
const nbg=(a,b,t)=>{sky(a,b);m.fillStyle='rgba(255,236,170,.75)';for(let i=0;i<18;i++){const x=(i*97+23)%600,y=(i*53+11)%170,s=1.5+1.8*Math.abs(Math.sin(t*2+i));m.fillRect(x,y,s,s)}};
const introT=(G,sub)=>{mto(G.s.n,300,34,34,'#fff');mto(sub||'กด "เริ่มเลย" หรือ E',300,278,18,'#ffe08a')};
function dsp(G,init){G.bl.push({x:rnd(50,550),y:init?rnd(60,230):330,vy:-rnd(18,32),c:Math.random()*4|0,ph:rnd(0,6),xx:0})}
const EN={
/* ---------- ตบเป็ดเหลือง = ตีตุ่นด้วยค้อนดาว ---------- */
whack:{time:25,tk:G=>Math.max(0,Math.ceil(G.sc/3)),
init(G){G.h=[0,1,2,3,4,5].map(i=>({x:110+(i%3)*190,y:116+(i/3|0)*118,u:0,d:1,hit:0,k:'ghost',pp:0}));G.w=.5;G.mx=300;G.my=150;G.sw=0;G.cb=0;G.fx=[];G.shk=0},
step(G,dt){const lv=Math.min(1,G.t/20);G.w-=dt;if(G.w<=0){const c=G.h.filter(h=>h.u<=0);if(c.length){const h=pick(c),r=Math.random();h.k=r<.15?'hood':r<.22?'duck':'chick';h.d=1.1-lv*.45;h.u=h.d;h.hit=0}G.w=rnd(.28,.62)*(1-lv*.35)}
 for(const h of G.h)if(h.u>0){h.u-=dt;if(h.u<=0&&!h.hit&&h.k!='hood')G.cb=0}
 if(G.sw>0)G.sw-=dt;if(G.shk>0)G.shk-=dt;G.fx.forEach(f=>f.u-=dt);G.fx=G.fx.filter(f=>f.u>0)},
intro(G){const T=performance.now()/1000;nbg('#7b5bd0','#3d2a86',T);for(let i=0;i<3;i++){const x=130+i*170;dimg('hole',x,196,60,'c');m.save();m.beginPath();m.rect(x-80,60,160,140);m.clip();const k=['ghost','hood','bunny'][i],p=.5+.5*Math.sin(T*2.4+i*2);dimg(k,x,200+(1-p)*60,k=='hood'?88:62);m.restore();m.save();m.beginPath();m.rect(x-80,200,160,60);m.clip();dimg('hole',x,196,60,'c');m.restore()}
 m.save();m.translate(500,150);m.rotate(.55-.9*Math.max(0,Math.sin(T*4)));dimg('mallet',0,0,110,'c');m.restore();introT(G)},
draw(G){const T=performance.now()/1000;m.save();if(G.shk>0)m.translate(rnd(-4,4),rnd(-3,3));nbg('#7b5bd0','#3d2a86',T);
 const pop=h=>h.u<=0?0:h.hit?Math.min(h.pp,h.u/.3):Math.min(1,(h.d-h.u)/.16,h.u/.16);
 for(const h of G.h){dimg('hole',h.x,h.y,79,'c');const p=pop(h);if(p>0){const ch=h.k=='hood'?78:60,by=h.y+4+(1-p)*(ch+14);m.save();m.beginPath();m.rect(h.x-90,h.y-140,180,144);m.clip();m.save();m.translate(h.x,by);if(h.hit){m.rotate(.18);m.scale(1.12,.82)}if(h.k=='duck'){m.shadowColor='#ffd400';m.shadowBlur=18}dimg(h.k,0,0,ch);m.shadowBlur=0;m.restore();m.restore();
   m.save();m.beginPath();m.rect(h.x-90,h.y+4,180,60);m.clip();dimg('hole',h.x,h.y,79,'c');m.restore();
   if(h.hit){icD(m,'spark',h.x,by-ch-6,32)}}}
 for(const f of G.fx)mto(f.t,f.x,f.y-(.7-f.u)*40,22,f.c);
 if(G.cb>=2)mto('คอมโบ x'+G.cb,300,18,20,'#ffd27a');
 const i=GI.mallet;if(i&&i.complete&&i.naturalWidth){const s=100/280,q=G.sw>0?Math.min(1,1-G.sw/.18):0,sn=Math.sin(q*Math.PI);m.save();m.translate(G.mx,G.my-6+sn*10);m.rotate(.55-.9*sn);m.drawImage(i,-95*s,-83*s,192*s,280*s);m.restore()}
 m.restore()},
down(G,x,y){G.mx=x;G.my=y;G.sw=.18;const pop=h=>h.u<=0?0:h.hit?Math.min(h.pp,h.u/.3):Math.min(1,(h.d-h.u)/.16,h.u/.16);
 for(const h of G.h){const p=pop(h);if(h.u>0&&!h.hit&&p>.35&&Math.abs(x-h.x)<44&&y>h.y-76&&y<h.y+28){h.pp=p;h.hit=1;h.u=.3;
  if(h.k=='hood'){G.sc=Math.max(0,G.sc-2);G.cb=0;G.shk=.3;G.fx.push({x:h.x,y:h.y-80,u:.7,t:'-2 โอ๊ะ!',c:'#ff9aa8'});sfx('drop')}
  else{const v=WP[h.k]||1;G.cb++;const b=G.cb%4==0?1:0;G.sc+=v+b;G.fx.push({x:h.x,y:h.y-80,u:.7,t:'+'+(v+b)+(b?' คอมโบ!':''),c:b?'#ffd27a':'#fff'});sfx(b?'ding':'pick')}
  return}}},
move(G,x,y){G.mx=x;G.my=y}},
/* ---------- คีบตุ๊กตา: คันโยก + ปุ่มเหลือง + ก้ามคีบ ---------- */
claw:{tk:G=>G.sc,
init(G){G.max=5;G.rd=0;G.cx=300;G.cy=34;G.ph='move';G.open=1;G.jx=0;G.jv=0;G.sx=0;G.drag=false;G.dn=0;G.tx=null;G.hold=null;G.slip=false;G.got=[];G.fx=[];G.gt=0;G.bp=0;G.rl=null;
 const xs=[];for(let i=0;i<9;i++){let x,t=0;do{x=rnd(112,566);t++}while(t<60&&xs.some(q=>Math.abs(q-x)<44));xs.push(x)}
 G.ps=xs.map(x=>{const y=222+rnd(-8,6);return{k:pick(CHR)[0],x,y,yy:y,vy:0,air:0,held:0,gone:0}})},
step(G,dt){G.fx.forEach(f=>f.u-=dt);G.fx=G.fx.filter(f=>f.u>0);if(G.bp>0)G.bp-=dt;
 for(const p of G.ps)if(p.air){p.vy+=950*dt;p.yy+=p.vy*dt;if(p.yy>=p.y){p.yy=p.y;p.air=0;p.vy=0}}
 let tj=0;
 if(G.ph=='move'){const kx=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0);let v=G.drag?G.jx:kx;if(v)G.tx=null;else if(G.tx!=null){const d=G.tx-G.cx;if(Math.abs(d)<3)G.tx=null;else v=Math.sign(d)}tj=v;G.cx=Math.max(70,Math.min(570,G.cx+v*170*dt))}
 else if(G.ph=='down'){G.cy=Math.min(138,G.cy+230*dt);G.open=1;if(G.cy>=138){G.ph='grab';G.gt=.5}}
 else if(G.ph=='grab'){G.gt-=dt;G.open=Math.max(0,G.gt/.5);if(G.gt<=0){let b=null,bd=1e9;for(const p of G.ps)if(!p.gone&&!p.air){const d=Math.abs(p.x-G.cx);if(d<bd){bd=d;b=p}}
   if(b&&bd<30){G.hold=b;b.held=1;G.slip=Math.random()>(bd<9?1:bd<18?.8:.5);sfx('pick')}else{G.fx.push({x:G.cx,y:150,u:.8,t:'พลาด!',c:'#ffb0c0'});sfx('drop')}G.ph='up';G.open=0}}
 else if(G.ph=='up'){G.cy-=140*dt;if(G.hold&&G.slip&&G.cy<92){const p=G.hold;p.held=0;p.air=1;p.yy=G.cy+66;p.vy=0;p.x=G.cx;G.hold=null;G.slip=false;G.open=1;G.fx.push({x:G.cx,y:110,u:.9,t:'หลุด!',c:'#ffb0c0'});sfx('drop')}
   if(G.cy<=34){G.cy=34;if(G.hold)G.ph='back';else{G.ph='wait';G.gt=.6}}}
 else if(G.ph=='back'){const d=52-G.cx;G.cx+=Math.sign(d)*Math.min(Math.abs(d),190*dt);if(Math.abs(d)<2){G.ph='rel';G.open=1;const p=G.hold;p.held=0;p.air=1;p.yy=G.cy+66;p.vy=0;p.x=52;G.rl=p;G.hold=null}}
 else if(G.ph=='rel'){const p=G.rl;if(!p.air){p.gone=1;const v=CV[p.k][2];G.sc+=v;G.got.push(p.k);G.fx.push({x:52,y:170,u:1,t:'+'+v+' ตั๋ว',c:'#ffe08a'});sfx('ding');G.ph='wait';G.gt=.6}}
 else if(G.ph=='wait'){G.gt-=dt;if(G.gt<=0){G.rd++;G.open=1;if(G.rd>=G.max){G.ph='fin';G.gt=.5}else G.ph='move'}}
 else if(G.ph=='fin'){G.gt-=dt;if(G.gt<=0)end()}
 G.jv+=((G.drag?G.jx:tj)-G.jv)*Math.min(1,dt*14)},
intro(G){const T=performance.now()/1000;nbg('#6d4cc4','#2a1658',T);['ghost','bunny','bear','cat','penguin'].forEach((k,i)=>dimg(k,130+i*85,250,58));
 const cy=84+Math.sin(T*2)*14;m.strokeStyle='#e8e0ff';m.lineWidth=4;m.beginPath();m.moveTo(300,58);m.lineTo(300,cy+2);m.stroke();dimg(Math.sin(T*2)>0?'claw_open':'claw_closed',300,cy,84,'t');introT(G)},
draw(G){const T=performance.now()/1000;const bg=m.createLinearGradient(0,0,0,300);bg.addColorStop(0,'#2a1458');bg.addColorStop(1,'#12072b');m.fillStyle=bg;m.fillRect(0,0,600,300);
 const q=m.createLinearGradient(0,8,0,232);q.addColorStop(0,'#7556d6');q.addColorStop(1,'#4a2f9a');mrr(8,8,584,224,q,'#ffd27a');
 m.fillStyle='rgba(20,8,50,.4)';m.fillRect(10,214,580,16);
 m.save();m.beginPath();m.moveTo(10,10);m.lineTo(170,10);m.lineTo(84,230);m.lineTo(10,230);m.closePath();m.fillStyle='rgba(255,255,255,.07)';m.fill();m.restore();
 dimg('hole',52,222,44,'c');mt('ช่องรับ',52,190,13,'#ffe08a');
 m.fillStyle='#d9d0f7';m.fillRect(14,18,572,8);m.fillStyle='#8f82c8';m.fillRect(14,25,572,3);m.fillStyle='#fff';m.fillRect(G.cx-14,14,28,16);
 for(const p of [...G.ps].filter(p=>!p.gone&&!p.held).sort((a,b)=>a.yy-b.yy))dimg(p.k,p.x,p.yy,52);
 m.strokeStyle='#e8e0ff';m.lineWidth=4;m.beginPath();m.moveTo(G.cx,28);m.lineTo(G.cx,G.cy+2);m.stroke();
 if(G.hold)dimg(G.hold.k,G.cx,G.cy+84,52);
 dimg(G.open>.5?'claw_open':'claw_closed',G.cx,G.cy,72,'t');
 m.fillStyle='#1b0d3b';m.fillRect(0,236,600,64);m.fillStyle='#ffd27a';m.fillRect(0,236,600,3);
 m.fillStyle='#0d0620';m.beginPath();m.ellipse(130,288,34,9,0,0,7);m.fill();
 const pi=GI.pin;if(pi&&pi.complete&&pi.naturalWidth){m.save();m.translate(130,288);m.rotate(G.jv*.5);const h=48,w=pi.naturalWidth*h/pi.naturalHeight;m.drawImage(pi,-w/2,-h,w,h);m.restore()}
 mt('◀',74,266,22,'#ffe08a');mt('▶',186,266,22,'#ffe08a');
 mt('กดคีบ ▶',420,270,16,'#ffe08a');dimg('box',500,G.bp>0?272:268,58,'c');
 mt('ครั้งที่ '+Math.min(G.rd+1,G.max)+' / '+G.max+'   ตั๋ว '+G.sc,300,252,17,'#fff');
 G.got.forEach((k,i)=>dimg(k,300+(i-(G.got.length-1)/2)*30,298,30));
 for(const f of G.fx)mto(f.t,f.x,f.y-(1-f.u)*30,22,f.c)},
press(G){if(G.ph=='move'){G.ph='down';G.tx=null;G.bp=.15;sfx('pick')}},
down(G,x,y){if(y>=236){if(x>=440&&x<=560)this.press(G);else if(x<260){G.drag=true;G.jx=Math.max(-1,Math.min(1,(x-130)/46))}}else if(G.ph=='move'){G.dn=1;G.tx=Math.max(70,Math.min(570,x))}},
move(G,x,y){if(G.drag)G.jx=Math.max(-1,Math.min(1,(x-130)/46));else if(G.dn&&G.ph=='move'&&y<236)G.tx=Math.max(70,Math.min(570,x))},
up(G){G.drag=false;G.jx=0;G.dn=0}},
/* ---------- จับสลากตุ๊กตา: การ์ดเป็ดสีม่วง ---------- */
cards:{tk:G=>G.cd[G.pk].p[1],
init(G){G.pk=null;G.d=0;G.dl=0;G.hv=-1;G.cd=Array.from({length:5},()=>({p:wpick(CP),f:0}))},
step(G,dt){G.dl+=dt;if(G.pk!=null){G.d+=dt;const c=G.cd[G.pk];c.f=Math.min(1,c.f+dt*3.5);if(G.d>.7)G.cd.forEach((c,i)=>{if(i!=G.pk)c.f=Math.min(1,c.f+dt*2.5)});if(G.d>2.6)end()}},
intro(G){const T=performance.now()/1000;nbg('#7b5bd0','#3d2a86',T);for(let i=0;i<3;i++){m.save();m.translate(260+(i-1)*70,160);m.rotate((i-1)*.22+Math.sin(T*2+i)*.03);dimg('card',0,0,130,'c');m.restore()}dimg('stack',510,230,78,'c');introT(G)},
draw(G){const T=performance.now()/1000;nbg('#7b5bd0','#3d2a86',T);
 if(G.pk==null)mto(G.dl<1?'แจกการ์ด...':'เลือกการ์ด 1 ใบ',300,34,24,'#fff');
 G.cd.forEach((c,i)=>{const lx=32+i*110,ly=78,w=96,h=134;let t=Math.max(0,Math.min(1,(G.dl-.15-i*.12)/.5));t=1-Math.pow(1-t,3);
  let x=252+(lx-252)*t,y=104+(ly-104)*t;if(t>=1&&G.pk==null)y+=Math.sin(T*3+i)*3-(G.hv==i?10:0);
  const sc=Math.abs(Math.cos(c.f*Math.PI)),face=c.f>=.5;m.save();m.globalAlpha=(G.pk!=null&&i!=G.pk)?.65:1;m.translate(x+w/2,y+h/2);m.scale(Math.max(.02,sc),1);
  if(face){if(c.p[1]>=6){m.shadowColor='#ffd400';m.shadowBlur=22}mrr(-w/2,-h/2,w,h,'#fff3d6','#c98a2e');m.shadowBlur=0;dimg(c.p[3],0,-14,80,'c',80);mt(c.p[0],0,h/2-30,12,'#5b3a1a');mt('+'+c.p[1]+' ตั๋ว',0,h/2-12,15,'#c0306a')}
  else dimg('card',0,0,h,'c');m.restore()});
 if(G.pk!=null&&G.d>.5){const p=G.cd[G.pk].p;mto('ได้ '+p[0]+'!',300,242,24,'#ffe08a');mto('+'+p[1]+' ตั๋ว',300,274,22,'#fff')}
 else dimg('stack',60,262,58,'c')},
down(G,x,y){if(G.pk!=null||G.dl<1.3)return;for(let i=0;i<5;i++){const lx=32+i*110;if(x>lx&&x<lx+96&&y>68&&y<222){G.pk=i;G.sc=G.cd[i].p[1];sfx('ding');if(G.cd[i].p[1]>=3)FS.pz++;return}}},
move(G,x,y){G.hv=-1;for(let i=0;i<5;i++){const lx=32+i*110;if(x>lx&&x<lx+96&&y>68&&y<222)G.hv=i}}},
shoot:{time:20,tk:G=>Math.ceil(G.sc/3),init(G){G.it=[];G.w=0;G.fx=[]},
 step(G,dt){const o=G.s.o;G.w-=dt;if(G.w<=0){G.w=o.rate*rnd(.7,1.3)*(1-Math.min(.35,G.t/60));if(o.kind=='balloon')G.it.push({x:rnd(40,560),y:330,vy:-rnd(60,110),c:pick(['#ff4f6f','#ffc94d','#4fc3ff','#6adf6a','#d86bff']),v:1,r:30});else{const l=pick([0,1,2]),d=Math.random()<.5?1:-1,gold=o.kind=='fish'&&Math.random()<.15;G.it.push({x:d>0?-40:640,y:o.kind=='fish'?120+l*60:70+l*70,vx:d*rnd(70,130)*(l%2?1.2:1),d,v:gold?3:1,gold,r:32})}}
  for(const i of G.it){i.x+=(i.vx||0)*dt;i.y+=(i.vy||0)*dt}G.it=G.it.filter(i=>i.x>-60&&i.x<660&&i.y>-50);(G.wt||[]).forEach(f=>f.u-=dt);G.wt=(G.wt||[]).filter(f=>f.u>0);G.fx.forEach(f=>f.u-=dt);G.fx=G.fx.filter(f=>f.u>0)},
 draw(G){const o=G.s.o;sky(o.bg[0],o.bg[1]);if(o.kind=='fish'){m.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<6;i++){m.beginPath();m.ellipse(60+i*100+Math.sin(G.t*2+i)*8,120+(i%3)*60,40,6,0,0,7);m.fill()}}
  for(const i of G.it){if(o.kind=='balloon'){m.fillStyle=i.c;m.beginPath();m.ellipse(i.x,i.y,22,28,0,0,7);m.fill();m.strokeStyle='#fff8';m.lineWidth=2;m.beginPath();m.moveTo(i.x,i.y+28);m.lineTo(i.x+4,i.y+52);m.stroke();m.fillStyle='#fff6';m.beginPath();m.ellipse(i.x-7,i.y-10,5,9,.5,0,7);m.fill()}else{m.save();m.translate(i.x,i.y);m.scale(-i.d,1);if(i.gold){m.shadowColor='#ffd400';m.shadowBlur=18}m.font='54px '+FNT;m.textAlign='center';m.textBaseline='middle';if(G.s.o.kind=='duck')dimg('chick',0,0,58,'c');else if(G.s.o.kind=='fish')dimg('rduck',0,0,52,'c');else icD(m,'duck',0,0,58);m.restore()}}
  if(G.s.o.kind=='duck'){for(const w of G.wt||[]){m.globalAlpha=Math.min(1,w.u/.2);dimg('water',w.x,w.y+30,80+(.3-w.u)*100,'b')}m.globalAlpha=1;m.save();m.translate(560,304);m.rotate(G.lx==null?0:Math.max(-1,Math.min(1,Math.atan2(G.lx-560,304-G.ly))));dimg('hose',0,0,110,'b');m.restore()}
  for(const f of G.fx)mt(f.t,f.x,f.y-(.5-f.u)*50,22,'#fff');if((G.cb||0)>=2)mt('คอมโบ x'+G.cb,300,44,20,'#fff')},
 click(G,x,y){if(G.s.o.kind=='duck'){G.lx=x;G.ly=y;(G.wt=G.wt||[]).push({x,y,u:.3})}for(let k=G.it.length;k--;){const i=G.it[k];if(Math.hypot(x-i.x,y-i.y)<i.r+6){G.it.splice(k,1);G.cb=(G.cb||0)+1;const bn=G.cb%5==0?1:0;G.sc+=i.v+bn;G.fx.push({x:i.x,y:i.y,u:.5,t:'+'+(i.v+bn)+(bn?' คอมโบ!':'')+(G.s.o.kind=='balloon'?' ป๊อก!':G.s.o.kind=='duck'?' ฉ่า!':' ตก!')});sfx('pick');return}}G.cb=0;G.fx.push({x,y,u:.4,t:'พลาด'});sfx('drop')}},
darts:{tk:G=>G.sc,
init(G){G.bl=[];G.dt=[];G.left=3;G.hit=0;G.w=0;G.fx=[];G.fin=0;G.th=0;for(let i=0;i<6;i++)dsp(G,1);G.bl.forEach(b=>b.xx=b.x)},
step(G,dt){G.fx.forEach(f=>f.u-=dt);G.fx=G.fx.filter(f=>f.u>0);G.w-=dt;if(G.bl.length<7&&G.w<=0){dsp(G);G.w=.6}
 for(const b of G.bl){b.y+=b.vy*dt;b.xx=b.x+Math.sin(G.t*1.5+b.ph)*12}G.bl=G.bl.filter(b=>b.y>-50);
 for(const d of G.dt){d.u+=dt/.22;if(d.u>=1&&!d.done){d.done=1;const k=G.bl.findIndex(b=>Math.abs(d.tx-b.xx)<20&&Math.abs(d.ty-b.y)<34);
  if(k>=0){const b=G.bl.splice(k,1)[0];G.hit++;G.sc+=2;G.fx.push({x:b.xx,y:b.y,u:.8,t:'+2 ป๊อก!',c:'#ffe08a'});sfx('ding')}else{G.fx.push({x:d.tx,y:d.ty,u:.6,t:'พลาด',c:'#ffb0c0'});sfx('drop')}
  if(d.last)G.fin=1.3}}
 G.dt=G.dt.filter(d=>!d.done||d.u<1.6);
 if(G.fin>0){G.fin-=dt;if(G.fin<=0){if(G.hit==3){G.sc+=20;G.fx.push({x:300,y:130,u:1,t:'รางวัลใหญ่ +20!',c:'#ffe08a'});G.fin=-1;G.pz=1}else{end();return}}}
 if(G.pz){G.pz-=dt*1;if(G.pz<=0)end()}},
intro(G){const T=performance.now()/1000;sky('#2b2a6b','#6b4aa8');for(let i=0;i<4;i++){dimg('b'+i,110+i*90,150+Math.sin(T*2+i)*10,84,'c');dimg('d'+i,380+i*52,215,70,'c')}introT(G,'ปา 3 ดอก โดนครบรับรางวัลใหญ่')},
draw(G){sky('#2b2a6b','#6b4aa8');m.fillStyle='rgba(255,236,170,.7)';for(let i=0;i<14;i++)m.fillRect((i*83+17)%600,(i*47+9)%200,2,2);
 for(const b of G.bl)dimg('b'+b.c,b.xx,b.y,66,'c');
 for(const d of G.dt){if(d.done&&d.u>=1)continue;const u=Math.min(1,d.u),x=d.x0+(d.tx-d.x0)*u,y=d.y0+(d.ty-d.y0)*u;m.save();m.translate(x,y);m.rotate(Math.atan2(d.tx-d.x0,d.y0-d.ty));dimg('d'+d.c,0,0,58*(1-.25*u),'c');m.restore()}
 m.fillStyle='rgba(20,10,50,.55)';m.fillRect(0,256,600,44);const k=3-G.left;for(let i=0;i<G.left;i++)dimg('d'+(k+i),32+i*34,280,48,'c');
 mt('ปาให้โดนทั้ง 3 ดอก รับรางวัลใหญ่ +20',300,276,16,'#ffe08a');mt('โดน '+G.hit+'/3',560,276,18,'#fff');
 for(const f of G.fx)mto(f.t,f.x,f.y-(1-f.u)*30,22,f.c)},
click(G,x,y){if(G.left<=0)return;const c=3-G.left;G.left--;G.dt.push({x0:300,y0:262,tx:x,ty:Math.min(y,250),u:0,c,last:G.left==0});sfx('pick')}},
meter:{tk:G=>G.sc,init(G){G.r=0;G.ph=0;G.mk=.5;G.z=rnd(.2,.8);G.res=null;G.w=0},
 step(G,dt){const o=G.s.o;if(G.w>0){G.w-=dt;if(G.w<=0){G.r++;if(G.r>=o.rd){end();return}G.z=rnd(.2,.8);G.res=null}return}G.ph+=dt*o.sp*2.2*(1+G.r*.2);G.mk=.5+.5*Math.sin(G.ph)},
 draw(G){const o=G.s.o;sky('#ffe9b0','#ffbf6a');mt('รอบ '+Math.min(G.r+1,o.rd)+' / '+o.rd,300,40,26);mrr(40,150,520,36,'#fff','#8d5a1b');m.fillStyle='#4cc45a';m.fillRect(40+G.z*520-ZN(G,o)*260,152,ZN(G,o)*520,32);m.fillStyle='#2e8a3a';m.fillRect(40+G.z*520-2,152,4,32);
  if(G.s.k=='ring'){dimg('bottle',40+G.z*520,192,76,'b');dimg('rg'+(G.r%4),40+G.mk*520,128,50,'c')}else{icD(m,o.ic,40+G.mk*520,130,54)}m.fillStyle='#c0306a';m.fillRect(40+G.mk*520-3,150,6,40);
  if(G.res)mt(G.res=='ok'?o.ok:o.no,300,235,28,G.res=='ok'?'#2e8a3a':'#c0306a');else mt('กด! / Space / E',300,235,20,'#7a4a12');if(G.sk>=2)mt('ติดต่อกัน x'+G.sk+' โบนัส +1',300,268,18,'#c0306a')},
 press(G){if(G.w>0)return;const o=G.s.o,d=Math.abs(G.mk-G.z);if(d<ZN(G,o)/2){G.sk=(G.sk||0)+1;G.sc+=(d<ZN(G,o)/6?2:1)+(G.sk>=2?1:0);G.res='ok';sfx('ding')}else{G.res='no';G.sk=0;sfx('drop')}G.w=.9}},
tap:{time:30,tk:G=>Math.floor(G.sc/G.s.o.div),
init(G){G.hp=3;G.cx=0;G.y=240;G.vy=0;G.jp=0;G.inv=0;G.ob=[];G.nx=380;G.fx=[];G.fall=0;G.an=0;G.over=0;G.dd=0},
step(G,dt){G.fx.forEach(f=>f.u-=dt);G.fx=G.fx.filter(f=>f.u>0);
 if(G.over){G.over-=dt;if(G.over<=0)end();return}
 if(G.inv>0)G.inv-=dt;
 if(G.fall){G.fall-=dt;G.y+=140*dt;if(G.fall<=0){const px=G.cx+PX,g=G.ob.find(o=>o.t=='g'&&px>o.x&&px<o.x+o.w);if(g)G.cx=g.x+g.w+24-PX;G.y=240;G.vy=0;G.jp=0;G.inv=1.4}return}
 const spd=Math.min(270,175+G.t*4);G.cx+=spd*dt;G.an+=dt*spd/24;G.dd+=spd*dt;while(G.dd>=60){G.dd-=60;G.sc++}
 while(G.nx<G.cx+720)pspawn(G);G.ob=G.ob.filter(o=>o.x+(o.w||0)>G.cx-80);
 const px=G.cx+PX,y0=G.y;G.vy+=1500*dt;G.y+=G.vy*dt;let land=null;
 for(const o of G.ob)if(o.t=='p'&&G.vy>=0&&y0<=o.y+4&&G.y>=o.y&&px>o.x-6&&px<o.x+o.w+6)land=o.y;
 const gap=G.ob.some(o=>o.t=='g'&&px>o.x+12&&px<o.x+o.w-12);
 if(land==null&&!gap&&G.y>=240&&G.vy>=0)land=240;
 if(land!=null){G.y=land;G.vy=0;G.jp=0}
 if(gap&&G.y>262){thurt(G);if(G.hp>0)G.fall=.5;return}
 for(const o of G.ob){
  if(o.t=='o'){if(G.inv<=0&&px+12>o.x+4&&px-12<o.x+o.w-4&&G.y>240-o.h+6&&G.y-34<240){thurt(G);break}}
  else if(o.t=='c'&&!o.d&&Math.hypot(px-o.x,G.y-24-o.y)<24){o.d=1;const v=o.k=='gem'?3:o.k=='star'?5:1;
   if(o.k=='heart'&&G.hp<3){G.hp++;G.fx.push({x:px-G.cx,y:G.y-50,u:.7,t:'+1 หัวใจ',c:'#ff9aa8'})}
   else{G.sc+=o.k=='heart'?2:v;if(v>1||o.k=='heart')G.fx.push({x:PX,y:G.y-50,u:.7,t:'+'+(o.k=='heart'?2:v),c:'#ffe08a'})}
   sfx(v>1?'ding':'pick')}}},
intro(G){const T=performance.now()/1000;sky('#79c8ff','#e4f6ff');m.fillStyle='#8a5a2b';m.fillRect(0,250,600,50);for(let x=0;x<600;x+=40)sp('tile',x+20,222,40,'t');
 sp('log',380,226,28,'b');sp('coin',300,150,20,'c');sp('star',430,120,24,'c');sp('gem',470,160,24,'c');
 const j=Math.abs(Math.sin(T*2.4))*64;sp(j>6?'c4':'c'+(Math.floor(T*8)%4),170,226-j,46,'b');mto('ลูกเจี้ยบวิ่งผจญภัย',300,44,32,'#fff');mto('กดกระโดด / Space / E  กระโดดได้ 2 ชั้น',300,276,17,'#ffe08a')},
draw(G){sky('#79c8ff','#e4f6ff');
 m.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<4;i++){const x=((i*210-G.cx*.15)%840+840)%840-120;m.beginPath();m.ellipse(x,50+i%2*30,38,13,0,0,7);m.ellipse(x+26,44+i%2*30,26,13,0,0,7);m.fill()}
 m.fillStyle='#8fd58a';for(let i=0;i<5;i++){const x=((i*190-G.cx*.35)%950+950)%950-150;m.beginPath();m.ellipse(x,246,120,70,0,0,7);m.fill()}
 m.fillStyle='#8a5a2b';m.fillRect(0,262,600,38);for(let x=-(G.cx%40);x<600;x+=40)sp('tile',x+20,240,40,'t');
 for(const o of G.ob){const x=o.x-G.cx;if(x>640||x+(o.w||0)<-60)continue;
  if(o.t=='g'){m.fillStyle='#2f8fe8';m.fillRect(x,240,o.w,60);m.fillStyle='#8fd0ff';for(let j=0;j<3;j++)m.fillRect(x+8+((j*31+G.t*40)%Math.max(8,o.w-30)),250+j*12,22,3);m.fillStyle='#5a3a18';m.fillRect(x-3,240,4,60);m.fillRect(x+o.w-1,240,4,60)}
  else if(o.t=='p'){const r=SR.plat;sp('plat',x+o.w/2,o.y,o.w*r[3]/r[2],'t')}
  else if(o.t=='o')sp(o.k,x+o.w/2,242,o.h,'b')
  else if(!o.d)sp(o.k,x,o.y+Math.sin(G.t*6+o.x)*2,o.k=='coin'||o.k=='heart'?20:24,'c')}
 const fr=G.over?'dead':G.fall?'dizzy':(G.y<239||G.vy<-1)?'c4':'c'+(Math.floor(G.an)%4);
 if(G.inv<=0||Math.floor(G.t*14)%2)sp(fr,PX,G.y+2,46,'b');
 for(let i=0;i<3;i++){m.globalAlpha=i<G.hp?1:.3;sp('heart',150+i*24,18,20,'c')}m.globalAlpha=1;
 for(const f of G.fx)mto(f.t,f.x,f.y-(.7-f.u)*40,20,f.c);
 if(G.t<3)mto('กดเพื่อกระโดด',300,110,22,'#fff')},
press(G){if(G.over||G.fall)return;if(G.jp<2){G.vy=G.jp?-440:-540;G.jp++;sfx('pick')}}},
luck:{tk:G=>G.cd[G.pk].p[1],init(G){const o=G.s.o;G.pk=null;G.d=0;G.cd=Array.from({length:o.cn},()=>({p:wpick(o.p)}))},
 step(G,dt){if(G.pk!=null){G.d+=dt;if(G.d>1.5)end()}},
 draw(G){const o=G.s.o,n=o.cn,w=n>3?160:150,gap=n>3?24:36,rows=n>3?2:1,per=n/rows;sky('#fbe3ff','#d9a8ff');G.cd.forEach((c,i)=>{const x=300-(per*w+(per-1)*gap)/2+(i%per)*(w+gap),y=rows>1?28+(i/per|0)*128:80,op=G.pk==i;mrr(x,y,w,rows>1?112:150,op?'#fff':'#ff8fc4',op?'#c98a2e':'#b8286a');if(op){const t=c.p[0];if(rows>1){mt(t.replace(/\p{Extended_Pictographic}/gu,''),x+w/2,y+44,17);icD(m,'gift',x+w/2,y+84,44)}else{m.save();m.beginPath();m.rect(x+8,y+8,w-16,134);m.clip();wrap(t,x+w/2,y+40,w-24,17);m.restore()}}else{dimg('card',x+w/2,y+(rows>1?56:75),rows>1?100:142,'c',w-10)}});
  mt(G.pk==null?'เลือกใบเซียมซี 1 ใบ':'หมอดูเจี้ยบทำนายว่า...',300,40,22,'#6b2fa0');dimg('seer',44,298,64,'b');if(G.pk==null)dimg('lens',552,266,58,'c');else{const bx=300-(3*150+72)/2+G.pk*186;m.save();m.translate(bx+75+Math.sin(G.d*6)*14,150+Math.cos(G.d*5)*8);m.rotate(-.5);dimg('lens',0,0,90,'c');m.restore()}
  if(G.pk!=null&&n==3)mt('+'+G.cd[G.pk].p[1]+' ตั๋ว',300,262,24,'#6b2fa0')},
 click(G,x,y){if(G.pk!=null)return;const o=G.s.o,n=o.cn,w=n>3?160:150,gap=n>3?24:36,rows=n>3?2:1,per=n/rows;for(let i=0;i<n;i++){const bx=300-(per*w+(per-1)*gap)/2+(i%per)*(w+gap),by=rows>1?28+(i/per|0)*128:80;if(x>bx&&x<bx+w&&y>by&&y<by+(rows>1?112:150)){G.pk=i;G.sc=G.cd[i].p[1];sfx('ding');if(G.cd[i].p[1]>=3)FS.pz++;return}}}},
ride:{time:12,tk:G=>Math.ceil(G.sc/2),init(G){G.st2=[];G.w=0},
 step(G,dt){G.w-=dt;if(G.w<=0){G.st2.push({x:rnd(60,540),y:rnd(50,230),u:2.2,g:Math.random()<.18});G.w=rnd(.35,.7)}G.st2.forEach(s=>s.u-=dt);G.st2=G.st2.filter(s=>s.u>0)},
 draw(G){const t=G.t,c=G.s.o.kind=='c';sky(c?'#ffd1e8':'#a8e0ff',c?'#ffe9b0':'#bfe9a0');if(!c){m.fillStyle='#7bc86a';for(let i=0;i<4;i++){m.beginPath();m.arc(((i*220-t*70)%880+880)%880-140,260,110,Math.PI,0);m.fill()}m.fillStyle='#8a5a2a';m.fillRect(0,262,600,8);for(let i=0;i<14;i++)m.fillRect(((i*50-t*160)%700+700)%700-50,262,8,18)}
  const im=A[c?'carousel':'train'],h=c?170:120;if(im.complete&&im.naturalWidth){const w=im.naturalWidth*h/im.naturalHeight;m.drawImage(im,300-w/2,c?96:110+Math.sin(t*14)*3,w,h)}
  for(const s of G.st2){m.globalAlpha=Math.min(1,s.u);icD(m,s.g?'starg':'star',s.x,s.y+Math.sin(t*5+s.x)*6,s.g?58:46);m.globalAlpha=1}},
 click(G,x,y){for(let k=G.st2.length;k--;){const s=G.st2[k];if(Math.hypot(x-s.x,y-s.y)<34){G.st2.splice(k,1);G.sc+=s.g?3:1;sfx('ding');return}}}}};
function wrap(t,x,y,mw,sz){m.font='bold '+sz+'px '+FNT;let l='',yy=y;for(const ch of t){if(m.measureText(l+ch).width>mw){mt(l,x,yy,sz);yy+=sz+6;l=ch}else l+=ch}mt(l,x,yy,sz)}
const HEAD=(G,en)=>{if(en.time){mt('เวลา '+Math.max(0,Math.ceil(en.time-G.t)),70,18,20,'#fff')}if(G.s.t!='luck'&&G.s.t!='meter'&&G.s.t!='cards'&&G.s.t!='claw')mt('คะแนน '+G.sc,540,18,20,'#fff')};
let raf=0,lt=0;
function gl(ts){raf=0;if(!G)return;const dt=Math.min(.05,(ts-lt)/1000||0);lt=ts;const en=EN[G.s.t];
 if(G.st=='play'){G.t+=dt;en.step(G,dt);if(G&&G.st=='play'&&en.time&&G.t>=en.time)end()}
 if(!G)return;m.clearRect(0,0,600,300);if(G.st=='intro'){if(en.intro)en.intro(G);else{m.fillStyle='#fff';m.fillRect(0,0,600,300);mt(G.s.n,300,110,34);mt('กด "เริ่มเลย" หรือ E',300,170,20,'#7a4a12')}}
 else{en.draw(G);if(G.st=='play')HEAD(G,en);else{m.fillStyle='rgba(20,10,40,.55)';m.fillRect(0,0,600,300);if(G.cf)for(const c of G.cf){c.y=(c.y+c.v*dt)%330;c.r+=dt*6;m.fillStyle=c.c;m.fillRect(c.x,c.y,8,5)}mt('ได้ตั๋ว +'+G.tk,300,130,44+Math.sin(G.t2=(G.t2||0)+dt*8)*2,'#ffe08a');mt((G.s.t=='luck'||G.s.t=='cards')?G.cd[G.pk].p[0]:G.s.t=='claw'?'คีบได้ '+G.got.length+' ตัว':'คะแนน '+G.sc,300,190,22,'#fff')}}
 raf=requestAnimationFrame(gl)}
function open(s){if(G)return;for(const k in keys)keys[k]=false;mvj.x=mvj.y=0;G={s,st:'intro',sc:0,t:0};ov.classList.remove('hide');$('fgt').textContent=s.n;$('fgd').textContent=s.o.intro;$('fgb').textContent='เริ่มเลย';sfx('pick');lt=performance.now();if(!raf)raf=requestAnimationFrame(gl)}
function begin(){const s=G.s;G={s,st:'play',sc:0,t:0};if(s.o.time)EN[s.t].time=s.o.time;EN[s.t].init(G);$('fgb').textContent='กำลังเล่น...';$('fgd').textContent=s.o.intro}
function end(){if(!G||G.st!='play')return;const en=EN[G.s.t];G.tk=Math.max(0,en.tk(G));G.st='end';FS.tk+=G.tk;save();$('fgb').textContent='เล่นอีกครั้ง';G.cf=Array.from({length:46},()=>({x:rnd(0,600),y:rnd(-200,0),v:rnd(90,220),c:pick(['#ff4f6f','#ffc94d','#4fc3ff','#6adf6a','#d86bff']),r:rnd(0,6)}));$('fgd').textContent='ได้ตั๋ว '+G.tk+' ใบ  (รวม '+FS.tk+')';sfx('ding')}
function closeG(){G=null;ov.classList.add('hide')}
const gpress=()=>{if(!G)return false;if(G.st=='intro')begin();else if(G.st=='play'&&EN[G.s.t].press)EN[G.s.t].press(G);return true};
$('fgb').onclick=()=>{if(G&&(G.st=='intro'||G.st=='end'))begin()};$('fgx').onclick=closeG;$('fgq').onclick=closeG;setInterval(()=>{gm.classList.toggle('shopx',!ON&&run&&$('title').classList.contains('hide'))},300);
const mpt=e=>{const r=mc.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*300/r.height]};
mc.addEventListener('pointerdown',e=>{e.preventDefault();if(!G)return;if(G.st=='intro'){begin();return}if(G.st!='play')return;const[x,y]=mpt(e),en=EN[G.s.t];try{mc.setPointerCapture(e.pointerId)}catch(_){}if(en.down)en.down(G,x,y);else if(en.click)en.click(G,x,y);else if(en.press)en.press(G)});
mc.addEventListener('pointermove',e=>{if(!G||G.st!='play')return;const en=EN[G.s.t];if(en.move){const[x,y]=mpt(e);en.move(G,x,y)}});
const mup=e=>{if(!G||G.st!='play')return;const en=EN[G.s.t];if(en.up)en.up(G)};mc.addEventListener('pointerup',mup);mc.addEventListener('pointercancel',mup);
/* ---------- ห้อง / เพื่อน ---------- */
const frm=$('frm'),frb=$('frb');let fm='';
function frender(){const nm=(LS.get('kr_room')||{}).name||'เป็ด'+(1+Math.floor(Math.random()*99));
 if(NET.on){frb.innerHTML='<div class="lb">รหัสห้อง ส่งให้เพื่อนเข้ามา</div><div id="frcode">'+NET.code+'</div><div class="pl" id="frpl"></div><div class="pl">เพื่อนที่อยู่ห้องเดียวกันและเข้างานวัด จะเห็นตัวละครและเดินด้วยกันได้ พิมพ์แชทเพื่อคุยกัน</div><div class="row"><button id="frcp" class="ghost">คัดลอกรหัส</button><button id="frlv" class="ghost">ออกจากห้อง</button></div>';$('frcp').onclick=()=>{try{navigator.clipboard.writeText(NET.code)}catch(e){}flash('คัดลอกรหัส '+NET.code+' แล้ว')};$('frlv').onclick=async()=>{await leaveRoom();for(const k in FO)delete FO[k];frender()};fpl()}
 else frb.innerHTML='<label class="lb">ชื่อของคุณ<input id="fnm" maxlength="12" value="'+nm.replace(/"/g,'')+'"></label><div class="lb">สร้างห้อง เลือกจำนวนผู้เล่น</div><div class="row"><button class="fmk" data-n="2">2 คน</button><button class="fmk" data-n="4">4 คน</button><button class="fmk" data-n="6">6 คน</button><button class="fmk" data-n="8">8 คน</button></div><div class="lb">หรือเข้าห้องของเพื่อน</div><div class="row"><input id="fcd" maxlength="5" placeholder="รหัสห้อง 5 ตัว" style="text-transform:uppercase;letter-spacing:4px;width:150px"><button id="fjn">เข้าห้อง</button></div><div class="pl" id="fmsg" style="color:#c0306a;min-height:20px">'+fm+'</div>',
  document.querySelectorAll('.fmk').forEach(b=>b.onclick=()=>froom('c',+b.dataset.n)),$('fcd').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'')},$('fjn').onclick=()=>{const c=$('fcd').value.trim();if(!/^[A-Z0-9]{5}$/.test(c))return fmsg('ใส่รหัสห้อง 5 ตัว');froom('j',c)}}
const fmsg=t=>{fm=t;const e=$('fmsg');if(e)e.textContent=t};
const fpl=()=>{const e=$('frpl');if(e&&NET.on)e.textContent='ในห้อง: '+NET.players.map(p=>p.name+(p.id==NET.uid||FO[p.id]?' (ในงานวัด)':'')).join(', ')};
async function froom(k,a){const nm=($('fnm').value.trim()||'เป็ด').slice(0,12);fmsg('กำลังเชื่อมต่อ...');try{if(!netOK())throw new Error('โหลดระบบห้องไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วรีเฟรช');k=='c'?await createRoom(a,nm):await joinRoom(a,nm);fm='';frender();flash('เข้าห้อง '+NET.code+' แล้ว')}catch(e){try{await leaveRoom()}catch(x){}fmsg(e.message||'เชื่อมต่อไม่สำเร็จ')}}
$('ffr').onclick=()=>{if(G)return;for(const k in keys)keys[k]=false;mvj.x=mvj.y=0;frender();frm.classList.remove('hide')};$('frx').onclick=()=>frm.classList.add('hide');
setInterval(()=>{if(!frm.classList.contains('hide'))fpl()},1000);
/* ---------- เครือข่าย: ตำแหน่งเพื่อนในงานวัด ---------- */
const setF=r=>{if(!r||typeof r.id!='string'||r.id==NET.uid)return;if(r.off){delete FO[r.id];return}const o=FO[r.id]||(FO[r.id]={x:+r.x||0,y:+r.y||0});o.tx=Math.max(0,Math.min(WW,+r.x||0));o.ty=Math.max(0,Math.min(WH,+r.y||0));o.fx=r.fx>0?1:-1;o.mv=!!r.mv;o.jz=Math.max(0,Math.min(60,+r.jz||0));o.st=r.st>=0&&r.st<S.length?r.st|0:-1;o.rs=r.rs>=0&&r.rs<S.length?r.rs|0:-1;o.rd=r.rd>=0&&r.rd<8?r.rd|0:-1;o.n=String(r.n||'').slice(0,12);o.o=Array.isArray(r.o)?r.o.filter(k=>OORD.includes(k)).slice(0,14):[];o.t=Date.now()};
const _hh=hostHandle;hostHandle=function(from,m,conn){if(m&&m.t=='fp'){const r=Object.assign({},m,{id:from});for(const k in NET.conns)if(k!=from){try{NET.conns[k].send(r)}catch(e){}}setF(r);return}_hh(from,m,conn)};
const _om=onMsg;onMsg=function(m){if(m&&m.t=='fp'){setF(m);return}if(m&&m.t=='chat'&&typeof m.from=='string')FB[m.from]={x:String(m.text||'').slice(0,40),t:Date.now()};_om(m)};
const fsend=m=>{if(!NET.on)return;if(NET.host)hostHandle(NET.uid,m,null);else if(NET.hc&&NET.hc.open){try{NET.hc.send(m)}catch(e){}}};
setInterval(()=>{if(ON)fsend({t:'fp',x:FP.x|0,y:FP.y|0,fx:FP.fx,mv:FP.mv?1:0,jz:FP.jz|0,st:G?S.indexOf(G.s):-1,rs:RD?RD.si:-1,rd:RD?RD.slot:-1,n:NET.name,o:OUT})},100);
/* ---------- อัปเดต / วาด ---------- */
const _upd=update;update=function(dt){_upd(dt);if(ON)fupd(dt)};
const _drw=draw;draw=function(){ON?fdraw():_drw()};
const _act=act;act=function(){if(!ON)return _act();if(gpress())return;if(!frm.classList.contains('hide'))return;if(RD){rideOff();return}if(NS)open(NS)};
const _jmp=jump;jump=function(){if(!ON)return _jmp();if(gpress())return;if(RD)return;if(FP.jz<=0&&frm.classList.contains('hide')){FP.vz=430;FP.jz=.01;sfx('step')}};
function fupd(dt){
 if(RD)rideStep();
 if(!G&&!RD&&frm.classList.contains('hide')&&$('wrd').classList.contains('hide')){let ix=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0)+mvj.x,iy=(keys.ArrowDown||keys.s||keys.S?1:0)-(keys.ArrowUp||keys.w||keys.W?1:0)+mvj.y;const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
  FP.mv=l>.05;if(Math.abs(ix)>.15)FP.fx=ix>0?1:-1;const sp=205,fy=()=>FP.y+36;
  if(FP.mv){const nx=FP.x+ix*sp*dt;if(!hit(nx,fy()))FP.x=nx;const ny=FP.y+iy*sp*dt;if(!hit(FP.x,ny+36))FP.y=ny;FP.stp-=dt;if(FP.stp<=0){FP.stp=.27;sfx('step')}}
  if(FP.jz>0){FP.vz-=1500*dt;FP.jz+=FP.vz*dt;if(FP.jz<=0){FP.jz=0;FP.vz=0}}}
 else FP.mv=false;
 NS=G?null:nearS();npcUpd(dt);
 const tx=Math.max(0,Math.min(WW-960,FP.x-480)),ty=Math.max(0,Math.min(WH-540,FP.y-250));cam.x+=(tx-cam.x)*Math.min(1,dt*9);cam.y+=(ty-cam.y)*Math.min(1,dt*9)}


/* ---------- เครื่องเล่นจริง: ม้าหมุน / รถไฟน้อย (นั่งได้ เพื่อนเห็นและนั่งด้วยกัน) ---------- */
let RD=null;const siOf=s=>S.indexOf(s),CW=300,TW=310;
const cH=()=>CW*(A.carousel.naturalHeight||656)/(A.carousel.naturalWidth||600);
const trC=s=>({x:s.x,y:s.y-150,a:130,b:100});
function rideXY(si,slot,now){const s=S[si];if(!s||!s.rd)return null;const u=now/1000;
 if(s.rd=='c'){const h=cH(),th=u*1.15+slot*Math.PI/3;return{x:s.x+CW*.32*Math.cos(th),gy:s.y-h*.275+h*.1*Math.sin(th),jz:34+Math.sin(u*6+slot)*3,fx:-1,bob:Math.sin(u*6+slot)*3}}
 const c=trC(s),th=u*.55-(slot+1)*.78;return{x:c.x+c.a*Math.cos(th),gy:c.y+c.b*Math.sin(th),jz:16,fx:Math.sin(th)>0?-1:1,bob:0}}
function rideLayers(s,L,T){const now=Date.now(),si=siOf(s),u=now/1000;
 if(s.rd=='c'){const h=cH();
  L.push([s.y-h*.5,()=>{shadow(s.x,s.y-6,CW*.46,13);if(A.carousel.complete&&A.carousel.naturalWidth){if(s==NS){g.shadowColor='#ffe08a';g.shadowBlur=26}const bh=FP.y+36<s.y&&Math.abs(FP.x-s.x)<CW/2&&FP.y+36>s.y-h;if(bh)g.globalAlpha=.45;g.drawImage(A.carousel,s.x-CW/2,s.y-h,CW,h);g.globalAlpha=1;g.shadowBlur=0}}]);
  L.push([s.y+1,()=>{sign(s.n,s.x,s.y+24);if(s==NS)prompt(RD?'กด E เพื่อลง':'กด E ขึ้นม้าหมุน',s.x,s.y-h-12+Math.sin(T*6)*3)}]);
  for(let k=0;k<6;k++){const p=rideXY(si,k,now),im=A['rh'+k];L.push([p.gy-2,()=>{if(!im.complete||!im.naturalWidth)return;const hh=64,hw=hh*im.naturalWidth/im.naturalHeight;g.drawImage(im,p.x-hw/2,p.gy+6-hh+p.bob,hw,hh)}])}
  return}
 const c=trC(s),th0=u*.55;
 L.push([s.y-400,()=>{if(A.trk.complete&&A.trk.naturalWidth){const h=TW*A.trk.naturalHeight/A.trk.naturalWidth;g.drawImage(A.trk,c.x-TW/2,c.y-h/2,TW,h)}}]);
 L.push([s.y,()=>{shadow(s.x,s.y-4,60,10);if(A.train.complete&&A.train.naturalWidth){if(s==NS){g.shadowColor='#ffe08a';g.shadowBlur=26}const w=sw(s),h=sh(s);g.drawImage(A.train,s.x-w/2,s.y-h,w,h);g.shadowBlur=0;if(A.booth.complete&&A.booth.naturalWidth){const bw=70,bh=bw*A.booth.naturalHeight/A.booth.naturalWidth;g.drawImage(A.booth,s.x+w/2+8,s.y-bh+4,bw,bh)}}sign(s.n,s.x,s.y+24);if(s==NS)prompt(RD?'กด E เพื่อลง':'กด E ขึ้นรถไฟ',s.x,s.y-sh(s)-14+Math.sin(T*6)*3)}]);
 for(let i=0;i<4;i++){const th=th0-i*.78,x=c.x+c.a*Math.cos(th),gy=c.y+c.b*Math.sin(th),fl=Math.sin(th)<0,im=i?A['car'+(i-1)]:A.loco,w=i?76:100;
  const dr=()=>{if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;g.save();g.translate(x,gy+4);if(fl)g.scale(-1,1);g.drawImage(im,-w/2,-h,w,h);g.restore()};
  L.push([gy-8,dr]);
  if(i){L.push([gy+1,()=>{if(!im.complete||!im.naturalWidth)return;const h=w*im.naturalHeight/im.naturalWidth;g.save();g.beginPath();g.rect(x-w,gy+4-h*.52,w*2,h);g.clip();g.translate(x,gy+4);if(fl)g.scale(-1,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}])}}}
function rideStep(){const s=S[RD.si],now=Date.now(),p=rideXY(RD.si,RD.slot,now);if(!p)return rideOff();FP.x=p.x;FP.y=p.gy-36;FP.jz=p.jz;FP.fx=p.fx;FP.mv=false;
 const lap=(s.rd=='c'?2*Math.PI/1.15:2*Math.PI/.55)*1000,n=Math.floor((now-RD.t0)/lap);
 if(n>RD.laps){RD.laps=n;let oth=0;for(const id in FO){const o=FO[id];if(o.rs==RD.si&&o.rd>=0&&now-o.t<3000)oth++}const v=2+Math.min(2,oth);FS.tk+=v;save();sfx('ding');flash('ครบรอบ +'+v+' ตั๋ว'+(oth?' (เพื่อนนั่งด้วย!)':''));if(n>=(s.rd=='c'?5:3)){rideOff()}}}
function rideOff(){if(!RD)return;const s=S[RD.si];RD=null;FP.jz=0;FP.x=s.x;FP.y=s.y+50;FP.mv=false;$('actb').innerHTML='เล่น<br><small>E</small>'}
function rideOn(s){const si=siOf(s),n=s.rd=='c'?6:3,now=Date.now(),used=new Set();for(const id in FO){const o=FO[id];if(o.rs==si&&o.rd>=0&&now-o.t<3000)used.add(o.rd)}
 let slot=-1;const r0=Math.random()*n|0;for(let k=0;k<n;k++){const kk=(k+r0)%n;if(!used.has(kk)){slot=kk;break}}
 if(slot<0)return flash('เต็มแล้ว รอเพื่อนลงก่อนนะ');
 for(const k in keys)keys[k]=false;mvj.x=mvj.y=0;RD={si,slot,t0:now,laps:0};$('actb').innerHTML='ลง<br><small>E</small>';sfx('pick');flash('นั่งแล้ว! ครบรอบได้ตั๋ว ยิ่งมีเพื่อนนั่งด้วยยิ่งได้เยอะ กด E เพื่อลง')}
const _open=open;open=function(s){if(s&&s.rd){if(RD)rideOff();else rideOn(s);return}_open(s)};

const PRE=document.createElement('canvas');PRE.width=WW;PRE.height=WH;let preOK=false;const BULB=[];
function pre(){const c=PRE.getContext('2d');c.drawImage(A.bg,0,0,WW,WH);
 const rr2=(x,y,w,h,r,f,st,lw)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw||3;c.stroke()}};
 /* ถนนหิน + ลานกลางงาน */
 const road=(x,y,w,h)=>{const q=c.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'rgba(226,184,124,.34)');q.addColorStop(1,'rgba(176,128,84,.30)');rr2(x,y,w,h,26,q,'rgba(255,226,160,.5)',4);c.save();c.beginPath();c.roundRect(x,y,w,h,26);c.clip();c.strokeStyle='rgba(90,50,20,.28)';c.lineWidth=2;for(let i=x;i<x+w;i+=64){c.beginPath();c.moveTo(i,y);c.lineTo(i,y+h);c.stroke()}for(let j=y;j<y+h;j+=48){c.beginPath();c.moveTo(x,j);c.lineTo(x+w,j);c.stroke()}c.restore()};
 road(300,430,1600,120);road(300,1030,1600,120);road(1030,430,140,720);road(120,630,300,150);road(1790,630,290,150);road(1040,300,120,140);
 const pz=c.createRadialGradient(1030,770,40,1030,770,620);pz.addColorStop(0,'rgba(255,214,150,.50)');pz.addColorStop(1,'rgba(200,140,90,.22)');c.fillStyle=pz;c.beginPath();c.ellipse(1030,770,610,215,0,0,7);c.fill();
 for(let i=0;i<4;i++){c.strokeStyle='rgba(255,236,180,'+(.42-i*.08)+')';c.lineWidth=3;c.beginPath();c.ellipse(1030,770,610-i*110,215-i*38,0,0,7);c.stroke()}
 for(let a=0;a<24;a++){c.strokeStyle='rgba(90,50,20,.18)';c.lineWidth=2;c.beginPath();c.moveTo(1030,770);c.lineTo(1030+Math.cos(a/24*6.283)*610,770+Math.sin(a/24*6.283)*215);c.stroke()}
 /* ศาลาวัดทอง */
 const T=(pts,f,st)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=st||'#5a2a08';c.lineWidth=3;c.lineJoin='round';c.stroke()};
 c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(1100,300,190,16,0,0,7);c.fill();
 rr2(950,268,300,34,6,'#d9c9a8','#5a2a08');rr2(975,205,250,66,4,'#fff3d6','#5a2a08');rr2(1066,222,68,50,30,'#7a1f1a','#5a2a08');for(const dx of[-92,92]){rr2(1100+dx-16,222,32,40,16,'#9bd2ff','#5a2a08')}
 T([[950,208],[1250,208],[1205,160],[995,160]],'#c8352b');T([[990,163],[1210,163],[1170,118],[1030,118]],'#d9442f');T([[1030,121],[1170,121],[1100,52]],'#e8b030','#5a2a08');
 c.strokeStyle='#ffc94d';c.lineWidth=5;for(const y of[196,152]){c.beginPath();c.moveTo(985,y);c.lineTo(1215,y);c.stroke()}
 c.fillStyle='#ffc94d';c.beginPath();c.moveTo(1100,52);c.quadraticCurveTo(1112,36,1100,18);c.quadraticCurveTo(1094,36,1100,52);c.fill();c.stroke();
 const gl=c.createRadialGradient(1100,200,10,1100,200,260);gl.addColorStop(0,'rgba(255,214,120,.38)');gl.addColorStop(1,'rgba(255,214,120,0)');c.globalCompositeOperation='screen';c.fillStyle=gl;c.fillRect(840,0,520,420);
 /* แสงใต้ร้าน */
 for(const s of S){const q=c.createRadialGradient(s.x,s.y+30,10,s.x,s.y+30,280*Math.max(1,s.sc*.8));q.addColorStop(0,'rgba(255,196,100,.38)');q.addColorStop(1,'rgba(255,196,100,0)');c.fillStyle=q;c.fillRect(s.x-340,s.y-250,680,560)}
 c.globalCompositeOperation='source-over';
 /* ไฟประดับ + ธงราว */
 const cols=['#ff4f6f','#ffc94d','#4fc3ff','#6adf6a','#d86bff','#ff9a3d'];
 for(const [x0,y0,x1,y1,sg] of [[400,236,930,236,30],[1270,236,1800,236,30],[250,850,1100,832,40],[1100,832,1950,850,40]]){const n=Math.round(Math.abs(x1-x0)/34),pt=t=>[x0+(x1-x0)*t,y0+(y1-y0)*t+sg*4*t*(1-t)];c.strokeStyle='#3a2208';c.lineWidth=3;c.beginPath();for(let i=0;i<=40;i++){const p=pt(i/40);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
  for(let i=1;i<n;i++){const p=pt(i/n);c.fillStyle=cols[i%6];c.beginPath();c.moveTo(p[0]-9,p[1]);c.lineTo(p[0]+9,p[1]);c.lineTo(p[0],p[1]+22);c.closePath();c.fill();c.strokeStyle='#0005';c.lineWidth=1.5;c.stroke();if(i%2==0)BULB.push([p[0]+17,p[1]+4,i])}}
 /* กอไม้ + ดอกไม้ริมทาง */
 const rs=(()=>{let a=7;return()=>(a=(a*16807)%2147483647)/2147483647})();
 for(let i=0;i<70;i++){const x=rnd2(140,2060),y=rnd2(200,1100);if(hit(x,y)||x>300&&x<1900&&(y>430&&y<550||y>1030&&y<1150)||x>1030&&x<1170)continue;if(((x-1030)/640)**2+((y-770)/230)**2<1)continue;const g2=c.createRadialGradient(x,y,2,x,y,14);g2.addColorStop(0,'#6fcf5a');g2.addColorStop(1,'#2e7a3a');c.fillStyle=g2;c.beginPath();c.ellipse(x,y,14,9,0,0,7);c.fill();c.fillStyle=['#ff7aa8','#ffd84a','#fff'][i%3];c.beginPath();c.arc(x+3,y-3,3,0,7);c.fill()}
 function rnd2(a,b){return a+rs()*(b-a)}
}
const NPC=Array.from({length:8},(_,i)=>{const o=[];const n=1+(i%3);for(let k=0;k<n;k++){const t=OORD[(i*5+k*3)%OORD.length];if(!o.includes(t))o.push(t)}return{x:600+i*130,y:560+(i%3)*110,tx:0,ty:0,w:rnd(0,2),fx:1,mv:false,o}});
const LAN=Array.from({length:14},()=>({x:rnd(100,2100),y:rnd(200,1240),s:rnd(.7,1.3),sp:rnd(14,30),ph:rnd(0,6)})),FF=Array.from({length:36},()=>({x:rnd(110,2090),y:rnd(200,1150),ph:rnd(0,9)}));
function npcUpd(dt){for(const n of NPC){if(n.w>0){n.w-=dt;n.mv=false;continue}const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<8||!n.tx){for(let k=0;k<25;k++){const x=rnd(150,2050),y=rnd(220,1090);if(!hit(x,y+36)){n.tx=x;n.ty=y;break}}n.w=rnd(.8,3.5);continue}const nx=n.x+dx/d*62*dt,ny=n.y+dy/d*62*dt;if(hit(nx,ny+36)){n.tx=0;continue}n.x=nx;n.y=ny;n.mv=true;if(Math.abs(dx)>6)n.fx=dx>0?1:-1}}
function sign(t,x,y){g.font='bold 14px '+FNT;const w=g.measureText(t).width+30;g.strokeStyle='#3a2208';g.lineWidth=2;g.beginPath();g.moveTo(x-w/2+10,y-13);g.lineTo(x-w/2+10,y-20);g.moveTo(x+w/2-10,y-13);g.lineTo(x+w/2-10,y-20);g.stroke();rr(x-w/2,y-13,w,28,'#8a5426','#ffd27a');g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x-w/2+6,y-9,w-12,4);txt(t,x,y+2,14,'#fff4d6')}
function prompt(t,x,y){g.font='bold 14px '+FNT;const w=g.measureText(t).width+30;g.fillStyle='#ff5fa6';g.beginPath();g.roundRect(x-w/2,y-16,w,32,16);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.fillStyle='#ff5fa6';g.beginPath();g.moveTo(x-8,y+15);g.lineTo(x+8,y+15);g.lineTo(x,y+25);g.fill();txt(t,x,y,14,'#fff')}
function duck(x,y,mv,fx,jz,o,name,id,st){shadow(x,y+31,mv?22:25,8);drawDuck(g,mv?'duckR':'duckI',Math.floor(TT*(mv?12.5:7.7))%3,x,y-8-jz,96,fx>0,o);if(name)tag(name,x,y-74,12);if(st>=0)(tag(S[st].n,x,y-98,11),icD(g,'game',x-g.measureText(S[st].n).width/2-13,y-98,15));const b=FB[id];if(b&&Date.now()-b.t<5000){g.font='bold 13px '+FNT;const w=Math.min(220,g.measureText(b.x).width+22);pl(x-w/2,y-(st>=0?148:124),w,26,'#fff','#c98a2e');txt(b.x,x,y-(st>=0?135:111),13,'#3a2208')}}
function fdraw(){
 if(!preOK&&A.bg.complete&&A.bg.naturalWidth){pre();preOK=true}
 const cx=Math.round(cam.x),cy=Math.round(cam.y),T=TT;g.clearRect(0,0,W,H);
 if(preOK)g.drawImage(PRE,cx,cy,W,H,0,0,W,H);else{g.fillStyle='#2a1d3a';g.fillRect(0,0,W,H)}
 g.save();g.translate(-cx,-cy);const L=[],now=Date.now();
 g.globalCompositeOperation='screen';for(const b of BULB){const a=.55+.45*Math.sin(T*3+b[2]*1.7),q=g.createRadialGradient(b[0],b[1],0,b[0],b[1],16);q.addColorStop(0,'rgba(255,230,150,'+a+')');q.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=q;g.fillRect(b[0]-16,b[1]-16,32,32)}g.globalCompositeOperation='source-over';
 for(const s of S){if(s.rd){rideLayers(s,L,T);continue}L.push([s.y,()=>{const w=sw(s),h=sh(s);g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(s.x,s.y-2,w*.46,13,0,0,7);g.fill();if(s.i.complete&&s.i.naturalWidth){if(s==NS){g.shadowColor='#ffe08a';g.shadowBlur=26}const bh=FP.y+36<s.y&&Math.abs(FP.x-s.x)<w/2&&FP.y+36>s.y-h;if(bh)g.globalAlpha=.45;g.drawImage(s.i,s.x-w/2,s.y-h,w,h);g.globalAlpha=1;g.shadowBlur=0}sign(s.n,s.x,s.y+24);if(s==NS)prompt('กด E / ปุ่ม "เล่น"',s.x,s.y-h-16+Math.sin(T*6)*3)}])}
 for(const n of NPC)L.push([n.y+36,()=>duck(n.x,n.y,n.mv,n.fx,0,n.o,'',null,-1)]);
 for(const id in FO){const o=FO[id];if(now-o.t>5000||!NET.on||!NET.players.some(p=>p.id==id)){delete FO[id];continue}o.x+=(o.tx-o.x)*.3;o.y+=(o.ty-o.y)*.3;if(o.rd>=0&&o.rs>=0){const q=rideXY(o.rs,o.rd,now);if(q){o.x=q.x;o.y=q.gy-36;o.jz=q.jz;o.fx=q.fx;o.mv=false}}L.push([o.y+36,()=>duck(o.x,o.y,o.mv,o.fx,o.jz,o.o,o.n||'เพื่อน',id,o.st)])}
 L.push([FP.y+36,()=>duck(FP.x,FP.y,FP.mv,FP.fx,FP.jz,OUT,NET.on?NET.name:'คุณ',NET.uid,G?S.indexOf(G.s):-1)]);
 L.sort((a,b)=>a[0]-b[0]);L.forEach(o=>o[1]());
 g.globalCompositeOperation='screen';for(const f of FF){const a=.35+.35*Math.sin(T*2+f.ph),x=f.x+Math.sin(T*.6+f.ph)*30,y=f.y+Math.cos(T*.5+f.ph)*20;const q=g.createRadialGradient(x,y,0,x,y,9);q.addColorStop(0,'rgba(220,255,140,'+a+')');q.addColorStop(1,'rgba(220,255,140,0)');g.fillStyle=q;g.fillRect(x-9,y-9,18,18)}g.globalCompositeOperation='source-over';
 for(const l of LAN){const y=((l.y-T*l.sp)%1300+1300)%1300-30,x=l.x+Math.sin(T*.5+l.ph)*24,sc=l.s;if(x<cx-40||x>cx+1000||y<cy-60||y>cy+600)continue;const q=g.createRadialGradient(x,y,2,x,y,46*sc);q.addColorStop(0,'rgba(255,190,80,.55)');q.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=q;g.fillRect(x-48*sc,y-48*sc,96*sc,96*sc);g.fillStyle='rgba(255,214,120,.92)';g.beginPath();g.roundRect(x-9*sc,y-12*sc,18*sc,24*sc,5*sc);g.fill();g.fillStyle='rgba(255,120,40,.8)';g.fillRect(x-4*sc,y-3*sc,8*sc,10*sc)}
 g.restore();
 const vg=g.createRadialGradient(480,270,260,480,270,620);vg.addColorStop(0,'rgba(10,6,30,0)');vg.addColorStop(1,'rgba(10,6,30,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 rr(10,8,150,30,'rgba(30,18,70,.9)','#ffc94d');g.fillStyle='#ffc94d';g.beginPath();g.roundRect(20,15,24,16,3);g.fill();g.fillStyle='#7a4a12';g.beginPath();g.arc(20,23,3,0,7);g.arc(44,23,3,0,7);g.fill();txt('ตั๋ว '+FS.tk,56,23,17,'#ffe08a','left');
 const mx=10,my=46,mw=140,mh=Math.round(140*WH/WW);rr(mx-3,my-3,mw+6,mh+6,'rgba(30,18,70,.85)','#ffc94d');
 for(const s of S){const q=s.i,bx=mx+s.x/WW*mw,by=my+s.y/WH*mh;if(q&&q.complete&&q.naturalWidth){const hh=20,ww=Math.min(26,q.naturalWidth*hh/q.naturalHeight);g.drawImage(q,bx-ww/2,by-hh+4,ww,hh)}else{g.fillStyle='#ffc94d';g.fillRect(bx-3,by-3,6,6)}}for(const id in FO){g.fillStyle='#ff6fb1';g.beginPath();g.arc(mx+FO[id].x/WW*mw,my+FO[id].y/WH*mh,3.5,0,7);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(mx+FP.x/WW*mw,my+FP.y/WH*mh,4.5,0,7);g.fill();g.strokeStyle='#ff5fa6';g.lineWidth=2;g.stroke();
 if(NET.on){rr(10,my+mh+10,150,26,'rgba(30,18,70,.85)');txt('ห้อง '+NET.code+' · '+(Object.keys(FO).length+1)+' คนในงาน',16,my+mh+23,12,'#ffe08a','left')}
 if(msg.u>0)banner(msg.t,490)}
/* ---------- เข้า/ออก ---------- */
const gm=$('game'),ab=$('actb');
function enter(){$('title').classList.add('hide');ON=true;run=false;gm.classList.add('fair');ab.innerHTML='เล่น<br><small>E</small>';FP.x=1100;FP.y=840;cam.x=Math.max(0,Math.min(WW-960,FP.x-480));cam.y=Math.max(0,Math.min(WH-540,FP.y-250));flash('ยินดีต้อนรับสู่งานวัด! เดินไปที่หน้าร้านแล้วกด E')}
function leave(){RD=null;if(!ON){run=false;pz=false;try{voStop()}catch(e){}['cash','sum','pick','rec','wrd','ev'].forEach(i=>$(i).classList.add('hide'));$('title').classList.remove('hide');return}if(G)closeG();frm.classList.add('hide');fsend({t:'fp',off:1});ON=false;gm.classList.remove('fair');ab.innerHTML='ทำ<br><small>E</small>';for(const k in FO)delete FO[k];$('title').classList.remove('hide')}
const _wr=$('wrb').onclick;$('wrb').onclick=function(e){if(ON){if(!G&&frm.classList.contains('hide')){for(const k in keys)keys[k]=false;mvj.x=mvj.y=0;openWr()}return}return _wr.call(this,e)};$('fairgo').onclick=enter;$('fexit').onclick=leave;
addEventListener('keydown',e=>{if(ON&&e.key=='Escape'){if(RD){rideOff();return}if(G)closeG();else frm.classList.add('hide')}});
window.__fair={FP,S,FO,open:s=>open(S[s]),enter,get ON(){return ON}};
})();

/* ---------- gamepad (จอย) ---------- */
(function(){
 const DZ=.28,TH=.55;
 const prev={};let cur=null,drv=false,mcx=300,mcy=150,mgHeld=false,rep=0,repDir='',last=performance.now(),had=false,toastT=0;
 const cursor=document.createElement('div');cursor.id='gpcur';document.body.appendChild(cursor);
 const toast=document.createElement('div');toast.id='gptoast';document.body.appendChild(toast);
 const say=(t,ms)=>{toast.textContent=t;toast.style.display='block';toastT=ms||4500};
 const fairOn=()=>!!(window.__fair&&window.__fair.ON);
 const vis=e=>{if(!e||e.classList.contains('hide'))return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
 const getPad=()=>{const a=navigator.getGamepads?navigator.getGamepads():[];for(const p of a)if(p&&p.connected)return p;return null};
 const edge=(k,v)=>{const e=v&&!prev[k];prev[k]=v;return e};
 function topOverlay(){let best=null,bz=-1;for(const e of document.querySelectorAll('.ov,#vw')){if(!vis(e))continue;const z=+getComputedStyle(e).zIndex||0;if(z>=bz){bz=z;best=e}}return best}
 function cands(root){
  const out=[];
  for(const e of root.querySelectorAll('*')){
   if(e.disabled||!vis(e)&&!(e.getBoundingClientRect().width>0))continue;
   const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<0||r.top>innerHeight+400)continue;
   const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.pointerEvents==='none')continue;
   const isIn=e.tagName==='INPUT'||e.tagName==='SELECT'||e.tagName==='TEXTAREA';
   if(e.tagName==='BUTTON'||isIn){out.push(e);continue}
   if(cs.cursor==='pointer'){const p=e.parentElement;if(p&&p!==root&&getComputedStyle(p).cursor==='pointer'&&p.tagName!=='DIV')continue;if(p&&p.tagName==='BUTTON')continue;out.push(e)}
  }
  // drop an element if one of its descendants is also a candidate (keep the innermost clickable)
  return out.filter(e=>!out.some(o=>o!==e&&e.contains(o)));
 }
 function setCur(e){if(cur)cur.classList.remove('gpf');cur=e;if(cur){cur.classList.add('gpf');try{cur.scrollIntoView({block:'nearest',inline:'nearest'})}catch(x){}}}
 function startPick(c){return c.find(e=>e.classList.contains('big'))||c.find(e=>e.id==='ok')||c[0]}
 function nav(dx,dy,root){
  const c=cands(root);if(!c.length)return;
  if(!cur||!c.includes(cur)){setCur(startPick(c));return}
  const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bs=1e9;
  for(const e of c){if(e===cur)continue;const q=e.getBoundingClientRect(),ex=q.left+q.width/2-cx,ey=q.top+q.height/2-cy,al=ex*dx+ey*dy;if(al<=2)continue;const sc=al+Math.abs(ex*dy-ey*dx)*2.2;if(sc<bs){bs=sc;best=e}}
  if(best)setCur(best);
 }
 function activate(){if(!cur)return;if(cur.tagName==='INPUT'||cur.tagName==='TEXTAREA'){cur.focus();return}if(cur.tagName==='SELECT'){cur.focus();return}cur.click()}
 function back(root){
  const bs=[...root.querySelectorAll('button')].filter(b=>!b.disabled&&b.getBoundingClientRect().width>0);
  const t=b=>b.textContent.trim();
  const b=bs.find(x=>/^(ปิด|ยกเลิก|กลับ|ไว้ก่อน|เล่นต่อ)/.test(t(x)))||bs.find(x=>/^ล้าง/.test(t(x)));
  if(b)b.click();
 }
 function scrollRoot(root,ry){
  if(Math.abs(ry)<.3)return;
  const el=[...root.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+8&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));
  if(el)el.scrollTop+=ry*16;
 }
 function dirOf(x,y){if(Math.max(Math.abs(x),Math.abs(y))<TH)return'';return Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):(y>0?'d':'u')}
 function fire(type,x,y){const r=$('fgc').getBoundingClientRect();const cxp=r.left+x*r.width/600,cyp=r.top+y*r.height/300;$('fgc').dispatchEvent(new PointerEvent(type,{clientX:cxp,clientY:cyp,pointerId:77,pointerType:'mouse',isPrimary:true,bubbles:true,cancelable:true}));return[cxp,cyp]}

 function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(toastT>0){toastT-=dt*1000;if(toastT<=0)toast.style.display='none'}
  const p=getPad();
  if(!p){if(had){had=false;say('จอยหลุด',2000)}cursor.style.display='none';if(cur){setCur(null)}requestAnimationFrame(frame);return}
  if(!had){had=true;say('ต่อจอยแล้ว  ซ้าย = เดิน   A = ทำ/หยิบ   B = กระโดด   X = คืนของ   Start = หยุด   Select = ตู้เสื้อผ้า   Y = อีเว้นท์',6500)}
  const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5));
  let x=p.axes[0]||0,y=p.axes[1]||0;const m=Math.hypot(x,y);
  if(m<DZ){x=y=0}else{const s=Math.min(1,(m-DZ)/(1-DZ))/m;x*=s;y*=s}
  const ddx=(b(15)?1:0)-(b(14)?1:0),ddy=(b(13)?1:0)-(b(12)?1:0);
  if(ddx||ddy){const l=Math.hypot(ddx,ddy);x=ddx/l;y=ddy/l}
  const ry=p.axes[3]||0;
  const A=edge('a',b(0)),B=edge('b',b(1)),X=edge('x',b(2)),Y=edge('y',b(3)),SEL=edge('sel',b(8)),STA=edge('sta',b(9));
  if(A||B||X||Y||SEL||STA){try{SFX.unlock()}catch(e){}}
  const top=topOverlay();
  const mode=top?(top.id==='fg'?'game':'menu'):'play';

  if(mode!=='menu'&&cur)setCur(null);

  if(mode==='play'){
   cursor.style.display='none';
   if(mgHeld)mgHeld=false;
   if(!stk){if(x||y){mvj.x=x;mvj.y=y;drv=true}else if(drv){mvj.x=mvj.y=0;drv=false}}
   if(A)act();
   if(B)jump();
   if(X)giveBack();
   if(Y){const e=$('evb');if(e&&!e.classList.contains('hide'))e.click()}
   if(SEL){const e=$('wrb');if(e)e.click()}
   if(STA&&!fairOn()){const e=$('hp');if(e)e.click()}
  }else{
   if(drv){mvj.x=mvj.y=0;drv=false}
   if(mode==='menu'){
    cursor.style.display='none';
    const d=dirOf(x,y);
    if(d){if(d!==repDir){repDir=d;rep=.38;nav(d==='r'?1:d==='l'?-1:0,d==='d'?1:d==='u'?-1:0,top)}else{rep-=dt;if(rep<=0){rep=.12;nav(d==='r'?1:d==='l'?-1:0,d==='d'?1:d==='u'?-1:0,top)}}}else{repDir='';rep=0}
    scrollRoot(top,ry);
    if(A){if(!cur||!document.contains(cur)||!vis(cur)){nav(0,0,top)}else activate()}
    if(B)back(top);
   }else{
    // minigame at the fair: stick moves a cursor, A = tap/click on the game canvas
    const cv=$('fgc'),r=cv.getBoundingClientRect();
    const sp=330;let moved=false;
    if(x||y){mcx=Math.max(0,Math.min(600,mcx+x*sp*dt));mcy=Math.max(0,Math.min(300,mcy+y*sp*dt));moved=true}
    const rr_=cv.getBoundingClientRect(),pos=[rr_.left+mcx*rr_.width/600,rr_.top+mcy*rr_.height/300];
    if(moved)fire('pointermove',mcx,mcy);
    cursor.style.display='block';cursor.style.left=pos[0]+'px';cursor.style.top=pos[1]+'px';
    const fireNow=b(0)||b(7),was=!!prev.mgf;prev.mgf=fireNow;
    const fgb=$('fgb');
    if(fireNow&&!was){
     // 'end' state: A replays; otherwise treat as pointer down
     if(fgb&&/เล่นอีกครั้ง/.test(fgb.textContent)){fgb.click()}
     else{fire('pointerdown',mcx,mcy);mgHeld=true}
    }
    if(!fireNow&&was&&mgHeld){fire('pointerup',mcx,mcy);mgHeld=false}
    if(X||STA){if(fgb)fgb.click()}
    if(B){const q=$('fgx');if(q)q.click()}
   }
  }
  requestAnimationFrame(frame);
 }
 addEventListener('gamepadconnected',()=>{});
 requestAnimationFrame(frame);
})();
