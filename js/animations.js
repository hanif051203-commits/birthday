function burst(anchor,heart=false){
  if(reduced.matches)return;
  const rect=anchor.getBoundingClientRect();
  for(let i=0;i<36;i++){
    const el=node('span',i%3?'♥':'✧',document.body);el.className='particle';
    el.style.left=rect.left+rect.width/2+'px';el.style.top=rect.top+'px';
    const t=i*Math.PI/18;
    const x=heart?110*Math.sin(t)**3:Math.cos(t)*(60+Math.random()*120);
    const y=heart?-7*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)):Math.sin(t)*120-45;
    const anim=el.animate([{opacity:0},{opacity:1,offset:.2},{transform:'translate('+x+'px,'+y+'px)',opacity:0}],1100);anim.onfinish=()=>el.remove();
  }
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;target.classList.add('visible');observer.unobserve(target);
  if(target.id==='closing')fireworks(target);
}),{threshold:.08});
document.querySelectorAll('.note,.photo,#timeline article,#closing,#closing>*').forEach(el=>observer.observe(el));
addEventListener('scroll',()=>{
  const height=document.documentElement.scrollHeight-innerHeight;
  $('#progress').style.width=(height?scrollY/height*100:0)+'%';
  for(const section of sections)if(section.getBoundingClientRect().top<innerHeight*.5)$('#chapters').value=section.id;
},{passive:true});

function fireworks(anchor, layer=document.body){
  if(reduced.matches)return;
  const rect=anchor.getBoundingClientRect();
  for(const [index,offset] of [-.28,.23,0].entries()){
    setTimeout(()=>{
      const x=Math.max(36,Math.min(innerWidth-36,rect.left+rect.width*(.5+offset)));
      const y=Math.max(60,Math.min(innerHeight-80,rect.top+rect.height*.3))-index*8;
      for(let i=0;i<24;i++){
        const spark=node('i',i%6===0?'♡':'',layer);
        spark.className='fire-spark';spark.setAttribute('aria-hidden','true');
        spark.style.cssText='left:'+x+'px;top:'+y+'px;color:'+['#c76381','#ffe096','#db95bf'][index];
        const angle=i*Math.PI/12, radius=i%2?45:75;
        const dx=Math.cos(angle)*radius,dy=Math.sin(angle)*radius;
        const motion=spark.animate([{transform:'scale(.3)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px)',opacity:1,offset:.67},{transform:'translate('+dx*1.1+'px,'+(dy+18)+'px)',opacity:0}],900);
        motion.onfinish=()=>spark.remove();
      }
    },index*240);
  }
}

function celebratoryFireworks(anchor, layer=document.body){
  if(reduced.matches)return;
  const rect=anchor.getBoundingClientRect();
  const colors=['#c76381','#ffe096','#db95bf','#f5b7c8','#fff4d6'];
  for(let burstIndex=0;burstIndex<8;burstIndex++){
    setTimeout(()=>{
      const x=Math.max(34,Math.min(innerWidth-34,rect.left+rect.width*(.12+Math.random()*.76)));
      const y=Math.max(70,Math.min(innerHeight*.72,rect.top+rect.height*(.15+Math.random()*.55)));
      const count=28+Math.floor(Math.random()*20);
      for(let i=0;i<count;i++){
        const spark=node('i',i%9===0?'♥':'',layer);spark.className='fire-spark';spark.setAttribute('aria-hidden','true');
        const size=3+Math.random()*8;const angle=(Math.PI*2*i/count)+(Math.random()-.5)*.25;const radius=45+Math.random()*135;
        const dx=Math.cos(angle)*radius,dy=Math.sin(angle)*radius;
        spark.style.cssText='left:'+x+'px;top:'+y+'px;color:'+colors[Math.floor(Math.random()*colors.length)]+';width:'+size+'px;height:'+size+'px;font-size:'+Math.max(10,size*2.2)+'px';
        const motion=spark.animate([{transform:'scale(.2)',opacity:1},{transform:'translate('+dx*.55+'px,'+dy*.55+'px) scale(1)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+(dy+35)+'px) scale(.1)',opacity:0}],1000+Math.random()*700);
        motion.onfinish=()=>spark.remove();
      }
    },burstIndex*230);
  }
}
