const KRA=(()=>{
 const ADB={"s": "kys5OztFdJLJmNVtf4dryQ==", "i": "d9DCwX1oUx8VH8Vj", "c": "rvbEZN1A02l0X9PoGXpV3UWCAMuUCUVMc/tzADSlUjEg+5nLEVyu/7pUG6doXOUYWSVAB6NpJxcAyQhHuj3vuUHOEUrqpm4W+yXEkesFoj986PQ5GVs1ayA1EWGQp0y71lx5luV7LSIf2Xvv77sSaY/HC1pHhuUUM87VHc1bTwl17CZFUzY4FFRl3PxpvIujmS/tCjZfPPeqabspBLyAe9FM6DPZjH9FMDm33JLDe0M3KRMIXKxYip7ErHYaNNPJIXINH8AsCHrYZF5U4j4Ne+IDgMv52w==", "pub": {"kty": "EC", "crv": "P-256", "x": "xlMEUA08apmJSacsBI7dYaxxbZurlInFBGiX95KqS0M", "y": "flFExracxIcWqiv9ogrm6xThOCcZjOEIRqVCUbel2Zo", "ext": true}};
 const ADL={"s":"W+etHtPqJd1hgjBYn9Kdpw==","i":"ut9V07YLzxEgVYit","c":"j76K2osiACSy98ameT0j3uHzgB83fNAoWq/ok7EG06SFmXKsnIf62i57RZbskNGwRILgS9mtONIWoCrt/al0wVHp2RegSPANL11AVDsGzi4AXpjJblP1sJ9kKRhRvIvDFElRWRMsrlwal8fFld5fDXT4C0izkVGBWpAfQV3Xh1j0hQAn4E6bWPu3igfFn1fuPkr3OSF2zpWgAiinh/VLHW0QT+qKjAvH+TDchCgW8uf6EN9FaszKC/GLaJaXPDUvXZDm5YNp1XP/nESmPyUT2ElRKix9SZbmE6JpHJZ6","pub":{"kty":"EC","crv":"P-256","x":"r-OJUTq62k8g99MZXG5UeXpxj6lSyypVrmZ-Xvwuen4","y":"oi1dbtC2wEXXIUpQ2WAhADt_Da14vivOjhVnfNGoZZ4"}};
  const AK='kr_accts',SK='kr_session',CL='kr_legacy_claimed',GL={kr_music:1,kr_accts:1,kr_session:1,kr_legacy_claimed:1,kr_admk:1,kr_admn:1};
 const rd=(s,k)=>{try{return s.getItem(k)}catch(e){return null}};
 const wr=(s,k,v)=>{try{if(v==null)s.removeItem(k);else s.setItem(k,v)}catch(e){}};
 const loadA=()=>{try{const j=JSON.parse(rd(localStorage,AK)||'null');return j&&j.users?j:{users:{}}}catch(e){return{users:{}}}};
 const saveA=a=>wr(localStorage,AK,JSON.stringify(a));
 const norm=n=>String(n).normalize('NFC').trim().toLowerCase();
 let sess=null;
 try{const s=JSON.parse(rd(localStorage,SK)||rd(sessionStorage,SK)||'null');if(s&&s.uid)for(const u of Object.values(loadA().users))if(u.uid===s.uid)sess={uid:u.uid,name:u.name}}catch(e){}
 try{const s2=JSON.parse(rd(localStorage,SK)||'null');if(s2&&s2.uid=='kr_admin'&&rd(localStorage,'kr_admk'))sess={uid:'kr_admin',name:rd(localStorage,'kr_admn')||'admin',admin:true}}catch(e){}
 const mem={};try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 const kk=k=>(GL[k]||!/^kr_/.test(k))?k:'kru.'+sess.uid+'.'+k.slice(3);
 /* ---- hashing: PBKDF2-SHA256 when available, pure-JS SHA-256 chain otherwise ---- */
 const b64e=u=>{let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s)};
 const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const PR=[];for(let n=2;PR.length<64;n++){if(PR.every(p=>n%p))PR.push(n)}
 const K=new Uint32Array(PR.map(p=>Math.cbrt(p)%1*4294967296>>>0)),H0=PR.slice(0,8).map(p=>Math.sqrt(p)%1*4294967296>>>0);
 function sha256(m){const h=new Uint32Array(H0),l=m.length,n=((l+9+63)>>6)<<6,b=new Uint8Array(n);b.set(m);b[l]=128;const dv=new DataView(b.buffer);dv.setUint32(n-4,l*8>>>0);dv.setUint32(n-8,Math.floor(l/536870912));const w=new Uint32Array(64);
  for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
   for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2],s0=(a>>>7|a<<25)^(a>>>18|a<<14)^(a>>>3),s1=(c>>>17|c<<15)^(c>>>19|c<<13)^(c>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
   let a=h[0],b1=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
   for(let i=0;i<64;i++){const S1=(e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7),ch=(e&f)^(~e&g),t1=(hh+S1+ch+K[i]+w[i])|0,S0=(a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10),mj=(a&b1)^(a&c)^(b1&c),t2=(S0+mj)|0;hh=g;g=f;f=e;e=(d+t1)|0;d=c;c=b1;b1=a;a=(t1+t2)|0}
   h[0]+=a;h[1]+=b1;h[2]+=c;h[3]+=d;h[4]+=e;h[5]+=f;h[6]+=g;h[7]+=hh}
  const out=new Uint8Array(32),ov=new DataView(out.buffer);for(let i=0;i<8;i++)ov.setUint32(i*4,h[i]);return out}
 const cat=(a,b)=>{const r=new Uint8Array(a.length+b.length);r.set(a);r.set(b,a.length);return r};
 const subtle=()=>{try{return window.crypto&&crypto.subtle?crypto.subtle:null}catch(e){return null}};
 async function derive(pw,salt,kind){const enc=new TextEncoder().encode(pw),sb=b64d(salt);
  if(kind=='p1'){const s=subtle();if(!s)throw new Error('nosubtle');const km=await s.importKey('raw',enc,'PBKDF2',false,['deriveBits']);return 'p1:'+b64e(new Uint8Array(await s.deriveBits({name:'PBKDF2',salt:sb,iterations:150000,hash:'SHA-256'},km,256)))}
  let x=sha256(cat(sb,enc));for(let i=0;i<4000;i++){x=sha256(cat(x,sb));if(i%500==499)await new Promise(r=>setTimeout(r))}return 'f1:'+b64e(x)}
 async function admOpen(pw,B){B=B||ADB;const s=subtle();if(!s)throw new Error('nosubtle');const km=await s.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);const k=await s.deriveKey({name:'PBKDF2',salt:b64d(B.s),iterations:150000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);const pt=await s.decrypt({name:'AES-GCM',iv:b64d(B.i)},k,b64d(B.c));return new TextDecoder().decode(pt)}
 const rnd=n=>{const u=new Uint8Array(n);try{crypto.getRandomValues(u)}catch(e){for(let i=0;i<n;i++)u[i]=Math.random()*256}return u};
 /* ---- legacy (pre-account) data: claimed by the first account created on this device ---- */
 const legacyKeys=()=>{const a=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^kr_/.test(k)&&!GL[k])a.push(k)}}catch(e){}return a};
 function claim(uid){if(rd(localStorage,CL))return;wr(localStorage,CL,'1');for(const k of legacyKeys()){const v=rd(localStorage,k);if(v!=null)wr(localStorage,'kru.'+uid+'.'+k.slice(3),v)}}
 function setSession(u,remember){const v=JSON.stringify({uid:u.uid});wr(localStorage,SK,null);wr(sessionStorage,SK,null);wr(localStorage,SK,v)}
 const API={
  get on(){return !!sess},get name(){return sess?sess.name:''},get admin(){return !!(sess&&sess.admin)},get akey(){return rd(localStorage,'kr_admk')},get pub(){return ADB.pub},get pubs(){return [ADB.pub,ADL.pub]},get uid(){return sess?sess.uid:''},
  raw(k){return sess?rd(localStorage,kk(k)):(k in mem?mem[k]:null)},
  put(k,v){if(sess)wr(localStorage,kk(k),v);else mem[k]=v},
  del(k){if(sess)wr(localStorage,kk(k),null);else delete mem[k]},
  logout(){wr(localStorage,'kr_admk',null);wr(localStorage,'kr_admn',null);wr(localStorage,SK,null);wr(sessionStorage,SK,null);location.reload()}
 };
 /* ---- UI ---- */
 function ui(){
  const g=document.getElementById('game');if(!g)return;
  const st=document.createElement('style');
  st.textContent=`#acct{z-index:250;background:radial-gradient(circle at 15% 20%,rgba(255,190,90,.28),transparent 120px),radial-gradient(circle at 85% 80%,rgba(255,130,190,.25),transparent 140px),linear-gradient(#121c40,#1b2858)}
#acct .panel{width:420px}#acct .ai{font:inherit;font-size:17px;padding:7px 14px;border-radius:12px;border:2px solid #c98a2e;background:#fffaf0;color:#3a2208;-webkit-user-select:text;user-select:text;touch-action:auto;width:100%;text-align:center}
#acct .ai:focus{outline:3px solid #ff6fb1;outline-offset:1px}#acct label.lb{width:100%;align-items:stretch;text-align:center}
#acct .tabs{display:flex;gap:8px;width:100%}#acct .tabs button{flex:1;font-size:17px;padding:6px 8px;background:#fff6de;box-shadow:0 3px 0 #b8741a}#acct .tabs button.on{background:linear-gradient(#ff9ccb,#ff5fa6);color:#fff;box-shadow:0 3px 0 #b8286a;text-shadow:0 1px 0 rgba(150,20,80,.5)}
#acct .pw{position:relative;width:100%}#acct .pw button{position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:13px;padding:3px 10px;box-shadow:0 2px 0 #4b548f}
#acct .rem{display:flex;gap:6px;align-items:center;font-size:14px;color:#7a4a12;touch-action:manipulation}#acct .rem input{width:18px;height:18px;accent-color:#ff5fa6;touch-action:manipulation}
#amsg{min-height:20px;font-size:14px;font-weight:700;color:#c0392b}#amsg.ok{color:#2e8b3a}#acct .note{font-size:12.5px;line-height:1.35}`;
  document.head.appendChild(st);
  const d=document.createElement('div');d.id='acct';d.className='ov';
  d.innerHTML=`<div class="panel"><div class="ribbon">บัญชีผู้เล่น</div>
<div class="tabs"><button id="atl" class="on">เข้าสู่ระบบ</button><button id="atr">สมัครใหม่</button></div>
<label class="lb">ชื่อผู้ใช้<input id="acu" class="ai" maxlength="12" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="3-12 ตัวอักษร"></label>
<label class="lb">รหัสผ่าน<div class="pw"><input id="acp" class="ai" type="password" maxlength="64" autocomplete="current-password" placeholder="อย่างน้อย 6 ตัว"><button id="acs" type="button" class="ghost">แสดง</button></div></label>
<label class="lb hide" id="acl2">ยืนยันรหัสผ่าน<input id="acp2" class="ai" type="password" maxlength="64" autocomplete="new-password"></label>
<div class="note">ล็อกอินค้างไว้ในเครื่องนี้ตลอดไป จนกว่าจะกดออกจากระบบเอง</div>
<div id="amsg"></div>
<button id="acg" class="big" style="font-size:22px;padding:8px 40px;animation:none">เข้าสู่ระบบ</button>
<div class="note" id="acn">บัญชีเก็บอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น ใช้ข้ามเครื่องไม่ได้ และกู้รหัสผ่านที่ลืมไม่ได้</div></div>`;
  g.appendChild(d);
  const $=id=>document.getElementById(id);let mode='login',busy=false,fails=0,lockT=0;
  const msg=(t,ok)=>{$('amsg').textContent=t||'';$('amsg').className=ok?'ok':''};
  const nameOK=n=>{const a=[...n];return a.length>=3&&a.length<=12&&/^[A-Za-z0-9_\u0E00-\u0E7F]+$/.test(n)};
  function setMode(m){mode=m;$('atl').classList.toggle('on',m=='login');$('atr').classList.toggle('on',m=='reg');$('acl2').classList.toggle('hide',m!='reg');
   $('acg').textContent=m=='login'?'เข้าสู่ระบบ':'สร้างบัญชี';$('acp').autocomplete=m=='login'?'current-password':'new-password';msg('');
   const lg=legacyKeys().length&&!rd(localStorage,CL);
   $('acn').textContent=m=='reg'&&lg?'ข้อมูลเดิมในเครื่องนี้ (ชุดเป็ด โทเคน สวน ฯลฯ) จะย้ายมาอยู่ในบัญชีแรกที่สร้าง':'บัญชีเก็บอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น ใช้ข้ามเครื่องไม่ได้ และกู้รหัสผ่านที่ลืมไม่ได้'}
  async function submit(){if(busy)return;const name=$('acu').value.trim(),pw=$('acp').value;
   if(!nameOK(name))return msg('ชื่อผู้ใช้ 3-12 ตัว ใช้ได้เฉพาะ ไทย อังกฤษ ตัวเลข และ _');
   if(pw.length<6)return msg('รหัสผ่านต้องมีอย่างน้อย 6 ตัว');
   const A=loadA(),key=norm(name),found=A.users[key];
   busy=true;$('acg').disabled=true;
   try{
    if(mode=='reg'){
     if(key=='admin'||key=='live'||found)throw new Error('ชื่อนี้มีคนใช้แล้ว');
     if(pw!==$('acp2').value)throw new Error('รหัสผ่านสองช่องไม่ตรงกัน');
     msg('กำลังสร้างบัญชี...',true);
     const salt=b64e(rnd(16)),kind=subtle()?'p1':'f1',h=await derive(pw,salt,kind);
     let uid;do{uid=Array.from(rnd(8),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('')}while(Object.values(A.users).some(u=>u.uid===uid));
     const u={uid,name,salt,h,t:Date.now()};A.users[key]=u;saveA(A);claim(uid);setSession(u,true);msg('สำเร็จ กำลังเข้าเกม...',true);location.reload();return}
    if(Date.now()<lockT)throw new Error('ใส่ผิดหลายครั้ง รออีก '+Math.ceil((lockT-Date.now())/1000)+' วินาที');
     if(key=='admin'||key=='live'){msg('กำลังตรวจสอบ...',true);let jw;try{jw=await admOpen(pw,key=='live'?ADL:ADB)}catch(e){if(e&&e.message=='nosubtle')throw new Error('ต้องเปิดเกมผ่าน https เพื่อเข้าสู่ระบบนี้');if(++fails>=5){fails=0;lockT=Date.now()+30000;throw new Error('ใส่ผิดหลายครั้ง รอ 30 วินาที')}throw new Error('รหัสผ่านไม่ถูกต้อง')}wr(localStorage,'kr_admk',jw);wr(localStorage,'kr_admn',key);setSession({uid:'kr_admin'},true);msg('ยินดีต้อนรับ',true);location.reload();return}
    if(!found)throw new Error('ไม่พบชื่อผู้ใช้นี้ ลองสมัครใหม่ดู');
    msg('กำลังตรวจสอบ...',true);
    let h;try{h=await derive(pw,found.salt,found.h.slice(0,2))}catch(e){throw new Error('เบราว์เซอร์นี้ตรวจรหัสผ่านของบัญชีนี้ไม่ได้ ลองเปิดแบบเดิมที่สมัครไว้')}
    if(h!==found.h){if(++fails>=5){fails=0;lockT=Date.now()+30000;throw new Error('ใส่ผิดหลายครั้ง รอ 30 วินาที')}throw new Error('รหัสผ่านไม่ถูกต้อง')}
    setSession(found,true);msg('ยินดีต้อนรับ '+found.name,true);location.reload()
   }catch(e){msg(e.message);busy=false;$('acg').disabled=false}}
  $('atl').onclick=()=>setMode('login');$('atr').onclick=()=>setMode('reg');
  $('acs').onclick=()=>{const s=$('acp').type=='password';$('acp').type=s?'text':'password';$('acp2').type=s?'text':'password';$('acs').textContent=s?'ซ่อน':'แสดง'};
  $('acg').onclick=submit;
  d.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();submit()}});
  if(!Object.keys(loadA().users).length)setMode('reg');
  setTimeout(()=>{try{$('acu').focus()}catch(e){}},300);
 }
 if(!sess)ui();
 else{const nm=document.getElementById('nm');if(nm)nm.value=sess.name}
 return API;
})();
