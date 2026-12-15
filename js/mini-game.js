const key='chapters-hearts-v2';
let found=new Set();
let celebrated=false;
try{const ids=JSON.parse(localStorage.getItem(key)||'[]');found=new Set(ids.filter(id=>Number.isInteger(id)&&id>=0&&id<23));}catch{}
function score(){
  fill('#heartCount','♡ '+found.size+' / 23');fill('#prize',found.size===23?config.secret:found.size+' dari 23 hati ditemukan.');
}
function celebrateCompletion(){
  if(celebrated||found.size!==23)return;
  celebrated=true;
  $('#hunt').classList.add('completed');
  fill('#prize','Semua hati sudah kembali kepadamu. '+config.secret);
  const toast=node('div','Yeay! Kamu berhasil menemukan semua 23 hatiku! ♥',document.body);toast.className='heart-success-toast';toast.setAttribute('role','status');
  const action=node('button','Buka surat penutup ♥',$('#hunt'));action.className='completion-action';
  action.onclick=()=>document.getElementById('final').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>{celebratoryFireworks($('#hunt'));burst($('#prize'),true);},120);
  setTimeout(()=>toast.remove(),5200);
}
for(let id=0;id<23;id++){
  const section=sections[id%sections.length];
  const heart=node('button',found.has(id)?'♥':'♡',section);heart.className='foundHeart';heart.disabled=found.has(id);
  heart.setAttribute('aria-label','Hati tersembunyi '+(id+1));
  heart.style.setProperty('--side', (id%2 ? 90 : 2)+'%');
  heart.style.setProperty('--height', (id<11 ? 8 : id===22 ? 54 : 88)+'%');
  heart.onclick=()=>{
    found.add(id);heart.disabled=true;heart.textContent='♥';burst(heart,true);
    try{localStorage.setItem(key,JSON.stringify([...found]));}catch{}
    score();celebrateCompletion();
  };
}
score();
