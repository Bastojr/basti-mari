const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const audio=$('#music'), opening=$('#opening'), experience=$('#experience'), topbar=$('#topbar');

async function enter(withMusic){
  if(withMusic){
    try{await audio.play(); $('#musicToggle').textContent='❚❚';}
    catch{showSecret('Copia photograph.mp3 dentro de la carpeta music ❤️');}
  }
  opening.classList.add('fade');
  setTimeout(()=>{opening.classList.add('hidden');experience.classList.remove('hidden');topbar.classList.remove('hidden');},850);
}
$('#enter').onclick=()=>enter(true);
$('#silent').onclick=()=>enter(false);

$('#musicToggle').onclick=async()=>{
  try{
    if(audio.paused){await audio.play();$('#musicToggle').textContent='❚❚'}
    else{audio.pause();$('#musicToggle').textContent='▶'}
  }catch{showSecret('No pude encontrar photograph.mp3 en la carpeta music.')}
};
audio.addEventListener('timeupdate',()=>{
  $('#musicProgress').style.width=(audio.duration?audio.currentTime/audio.duration*100:0)+'%';
});
audio.addEventListener('ended',()=>$('#musicToggle').textContent='▶');

const start=new Date('2026-03-21T00:00:00-03:00');
function updateCounter(){
  const now=new Date(), diff=Math.max(0,now-start);
  let years=now.getFullYear()-start.getFullYear();
  let months=now.getMonth()-start.getMonth();
  if(now.getDate()<start.getDate())months--;
  if(months<0){years--;months+=12}
  $('#years').textContent=String(Math.max(0,years)).padStart(2,'0');
  $('#months').textContent=String(Math.max(0,months)).padStart(2,'0');
  $('#days').textContent=String(Math.floor(diff/86400000)%31).padStart(2,'0');
  $('#hours').textContent=String(Math.floor(diff/3600000)%24).padStart(2,'0');
  $('#minutes').textContent=String(Math.floor(diff/60000)%60).padStart(2,'0');
  $('#seconds').textContent=String(Math.floor(diff/1000)%60).padStart(2,'0');
}
updateCounter();setInterval(updateCounter,1000);

const observer=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');if(e.target.closest('#final'))typeFinal()}
}),{threshold:.14});
$$('.reveal').forEach(x=>observer.observe(x));

const canvas=$('#sky'),ctx=canvas.getContext('2d');let stars=[],mx=0,my=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(340,innerWidth/3)},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight*.72,r:Math.random()*1.6+.2,a:Math.random(),s:Math.random()*.45+.05}))}
function draw(){
 ctx.clearRect(0,0,innerWidth,innerHeight);
 for(const s of stars){s.a+=Math.sin(Date.now()*.001+s.x)*.003;ctx.beginPath();ctx.arc(s.x+mx*s.s,s.y+my*s.s,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,245,250,${Math.max(.12,Math.min(1,s.a))})`;ctx.fill()}
 requestAnimationFrame(draw)
}
addEventListener('resize',resize);addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*18;my=(e.clientY/innerHeight-.5)*12});resize();draw();

for(let i=0;i<22;i++){const f=document.createElement('i');f.className='firefly';f.style.left=Math.random()*100+'%';f.style.top=(45+Math.random()*48)+'%';f.style.setProperty('--t',(3+Math.random()*6)+'s');f.style.animationDelay=(-Math.random()*6)+'s';$('#fireflies').appendChild(f)}

$$('.polaroid').forEach(p=>p.onclick=()=>{$('#lightboxImage').src=p.querySelector('img').src;$('#lightbox').classList.remove('hidden');document.body.style.overflow='hidden'});
function closeBox(){$('#lightbox').classList.add('hidden');document.body.style.overflow=''}
$('#closeLightbox').onclick=closeBox;$('#lightbox').onclick=e=>{if(e.target.id==='lightbox')closeBox()};

$('#envelope').onclick=()=>{
 const e=$('#envelope');if(e.classList.contains('open'))return;e.classList.add('open');
 setTimeout(()=>{$('#envelopeStage').classList.add('hidden');$('#letter').classList.remove('hidden');startPetals()},1200)
};
function startPetals(){let n=0;const timer=setInterval(()=>{if(n++>20){clearInterval(timer);return}const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'vw';p.style.setProperty('--x',(-120+Math.random()*240)+'px');p.style.animationDuration=(6+Math.random()*4)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),10500)},450)}

function anniversaryLights(){
 const now=new Date();let years=now.getFullYear()-2026;if(now<new Date(now.getFullYear(),2,21))years--;
 years=Math.max(0,years);
 const crown=$('#loveTree');
 for(let i=0;i<Math.max(1,years);i++){const l=document.createElement('i');l.className='anniversary-light';l.style.left=(24+Math.random()*52)+'%';l.style.top=(16+Math.random()*44)+'%';crown.appendChild(l)}
 if(now.getDate()===21)showSecret('Feliz otro mes juntos ❤️');
 if(now.getMonth()===2&&now.getDate()===21&&now.getFullYear()>2026)showSecret(`${years} año${years===1?'':'s'} escribiendo nuestra historia ❤️`);
}
anniversaryLights();

let typed=false;
function typeFinal(){if(typed)return;typed=true;const t='Te amo, Marí ❤️';let i=0;const el=$('#typedFinal');const timer=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(timer)},150)}

document.addEventListener('click',e=>{
 if(e.target.closest('button,a'))return;
 const h=document.createElement('span');h.className='click-heart';h.textContent=Math.random()>.5?'♥':'♡';h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';h.style.color='#ff94b7';document.body.appendChild(h);setTimeout(()=>h.remove(),1250)
});
function showSecret(text){const s=$('#secret');s.textContent=text;s.classList.add('show');clearTimeout(showSecret.t);showSecret.t=setTimeout(()=>s.classList.remove('show'),3600)}
$('#navHeart').onclick=()=>showSecret('Siempre vas a ser mi lugar favorito. ❤️');
let press;$('#counterHeart').onpointerdown=()=>press=setTimeout(()=>showSecret('B + M = para siempre. ❤️'),900);$('#counterHeart').onpointerup=$('#counterHeart').onpointerleave=()=>clearTimeout(press);
let keys='';document.addEventListener('keydown',e=>{keys=(keys+e.key.toLowerCase()).slice(-2);if(keys==='bm')showSecret('Encontraste nuestro mensaje secreto ✨')});

$('#restart').onclick=()=>{scrollTo({top:0,behavior:'smooth'});audio.currentTime=0;setTimeout(()=>{experience.classList.add('hidden');topbar.classList.add('hidden');opening.classList.remove('hidden','fade');typed=false;$('#typedFinal').textContent=''},700)};
