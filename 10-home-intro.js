(function(){
 const home=document.getElementById('home'),img=document.getElementById('homev'),sb=document.getElementById('hsnd'),en=document.getElementById('enter');
 let done=false,a=null,pending=false;
 const hold=on=>{try{MUS_HOLD=on}catch(e){}};
 const blob=(id,type)=>{const r=document.getElementById(id);return fetch('data:'+type+';base64,'+r.textContent.trim()).then(x=>x.blob()).then(b=>{r.textContent='';return URL.createObjectURL(b)})};
 const stop=()=>{done=true;try{img.pause()}catch(e){}try{if(a){a.pause();a.currentTime=0}}catch(e){}hold(false);sb.classList.add('hide');removeEventListener('pointerdown',gesture,true);removeEventListener('keydown',gesture,true)};
 const play=()=>{
  if(done||!a||home.classList.contains('hide'))return;
  a.play().then(()=>sb.classList.add('hide')).catch(()=>{
   // browser blocks sound before the first tap -> start on first interaction
   sb.classList.remove('hide');
   addEventListener('pointerdown',gesture,true);addEventListener('keydown',gesture,true);
  });
 };
 function gesture(e){
  if(done)return;
  if(e&&e.target&&e.target.closest&&e.target.closest('#enter'))return;
  removeEventListener('pointerdown',gesture,true);removeEventListener('keydown',gesture,true);
  play();
 }
 hold(true);
 sb.onclick=e=>{e.stopPropagation();play()};
 en.addEventListener('click',stop);
 new MutationObserver(()=>{if(home.classList.contains('hide')&&!done)stop()}).observe(home,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',()=>{if(done||!a)return;if(document.hidden)a.pause();else play()});
 // music first (small), then the GIF
 a=new Audio('assets/home-music.mp3');a.loop=true;a.volume=1;play();
 img.muted=true;img.src='assets/home.mp4';img.play().catch(()=>{});
 // keep game menu music held while the entry page is showing
 setInterval(()=>{if(!done&&!home.classList.contains('hide'))hold(true)},300);
})();
