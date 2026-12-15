const $ = sel => document.querySelector(sel);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function node(tag, words, parent) {
  const el = document.createElement(tag);
  el.textContent = words;
  parent.append(el);
  return el;
}
function photo(img, src) {
  const fallback = 'assets/images/garden.svg';
  img.onerror = () => { img.onerror = null; img.src = fallback; };
  img.src = src || fallback;
}
const name = config.recipient;
const age = config.age;
const ordinal = age + (age % 100 >= 11 && age % 100 <= 13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[age%10] || 'th'));
const fill = (id, value) => $(id).textContent = value;
fill('#by', 'Dari ' + config.sender);
fill('#age',age); fill('#greeting','Happy '+ordinal+' Birthday, Sayanggg!'); fill('#heroName',name);
fill('#salute','Selamat ulang tahun yang ke-'+age+', sayanggg!'); fill('#intro', config.intro); fill('#date',config.date);
photo($('#portrait'),config.portrait);
config.wishes.forEach((wish,i) => {
  const card = node('article','',$('#wishList')); card.className='note';
  node('b',['✿','☾','✧','♡','❀'][i%5],card); node('p',wish,card);
});
fill('#reasonTitle',config.reasons.length+' Reasons Why I Love You');
const seen = new Set();
function countReasons() {
  fill('#opened', seen.size+' / '+config.reasons.length+' kartu telah dibuka'+(seen.size===config.reasons.length?' · Dan aku akan tetap memilihmu. ♡':''));
}
config.reasons.forEach((reason,i) => {
  const number=String(i+1).padStart(2,'0');
  const btn=node('button','',$('#tiles')); btn.className='tile'; btn.setAttribute('aria-pressed','false');
  const label=node('span','Surat '+number,btn);label.className='tile-label';
  const stamp=node('img','',btn);
  stamp.className='reason-face';
  stamp.src='assets/images/peluk-1.png';
  stamp.alt='';
  stamp.style.animationDelay=-(i%7)*0.31+'s';
  const message=node('span',reason,btn);message.className='tile-message';message.hidden=true;
  btn.onclick=()=>{
    const reveal=btn.getAttribute('aria-pressed')==='false';
    btn.setAttribute('aria-pressed',String(reveal));message.hidden=!reveal;stamp.hidden=reveal;
    if(!reduced.matches) btn.animate([{transform:'rotateY(85deg)'},{transform:'none'}],280);
    if(!seen.has(i)){seen.add(i);if(seen.size===config.reasons.length) burst(btn);}
    countReasons();
  };
});
countReasons();
config.timeline.forEach(item=>{
  const row=node('article','',$('#timeline')); node('h3',item.title,row);
  if(item.date) node('time',item.date,row);
  if(item.description) node('p',item.description,row);
  if(item.photo) {const img=node('img','',row); img.alt=item.title;img.loading='lazy';photo(img,item.photo);}
});
config.envelopes.forEach(item=>{
  const letter=node('details','',$('#letters')); node('summary',item.title,letter);node('p',item.message,letter);
});
let typing;
function finishLetter(){clearInterval(typing);$('#paper').hidden=false; fill('#paper',config.letter);$('#skip').hidden=true;}
$('#readLetter').onclick=()=>{
  clearInterval(typing);const paper=$('#paper');paper.hidden=false;paper.classList.add('visible');paper.textContent='';
  if(reduced.matches){finishLetter();return;}
  let count=0;$('#skip').hidden=false;
  typing=setInterval(()=>{count+=5;paper.textContent=config.letter.slice(0,count);if(count>=config.letter.length)finishLetter();},24);
};
$('#skip').onclick=finishLetter;
config.final.forEach((line,i)=>{
  const last=i===config.final.length-1;
  const el=node(last?'h2':'p',line,$('#closing'));
  if(last)el.id='lastWish';
});
fill('#dedication','Dengan cinta, '+config.sender);
const sections=[];
const chapters=[
  ['Hari istimewamu',['birthday','wishes','cake']],
  ['Tentang kita',['story','memories','reasons']],
  ['Dari hati',['when','letter','film']],
  ['Kejutan terakhir',['hunt','final']]
];
for(const [group,ids] of chapters){
  const options=node('optgroup','',$('#chapters'));options.label=group;
  for(const id of ids){
    const section=document.getElementById(id);
    $('#book').append(section);
    sections.push(section);
    const label=id==='final'?'Surat penutup':section.querySelector('h2').textContent;
    node('option',label,options).value=id;
  }
}
$('#chapters').onchange=e=>document.getElementById(e.target.value).scrollIntoView();
function openBook(){
  $('.package').classList.add('open');$('#open').disabled=true; startMusic();burst($('#open'));
  setTimeout(()=>{$('#invite').hidden=true;$('#book').hidden=false;$('#player').hidden=false;scrollTo(0,0);$('#chapters').focus({preventScroll:true});},reduced.matches?0:420);
}
function openInvitation(){
  const envelope=$('.package');
  if(!envelope.classList.contains('untied')){
    envelope.classList.add('untied');
    fill('#open','Buka suratnya ♡');
    envelope.setAttribute('aria-label','Buka suratnya');
    return;
  }
  if(envelope.classList.contains('open'))return;
  openBook();
}
$('#open').onclick=openInvitation;$('.package').onclick=openInvitation;
$('#hug').onclick=()=>{
  fill('#endSign','Dengan cinta, '+config.sender);
  $('#ending').showModal();
  fireworks($('#ending'),$('#ending'));
};
$('#stay').onclick=()=>$('#ending').close();
$('#finishBook').onclick=()=>{
  history.scrollRestoration='manual';
  location.replace(location.href.split('#')[0]+'#top');
  location.reload();
};
$('#reread').onclick=()=>{finishLetter();$('#letter').scrollIntoView();};
$('#again').onclick=()=>location.reload();
setTimeout(()=>$('#loading').hidden=true,reduced.matches?0:850);
