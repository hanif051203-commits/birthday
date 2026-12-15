const gallery=$('#photos'), box=$('#lightbox');
let current=0;
function showPhoto(i){
  current=(i+config.photos.length)%config.photos.length;
  const item=config.photos[current];photo($('#large'),item.src);
  $('#large').alt=item.caption;fill('#caption',item.caption);
  if(!box.open)box.showModal();
}
config.photos.forEach((item,i)=>{
  const frame=node('button','',gallery);frame.className='photo';
  const img=node('img','',frame);img.alt='';img.loading='lazy';photo(img,item.src);
  node('span',item.caption,frame);frame.onclick=()=>showPhoto(i);
});
$('#closePhoto').onclick=()=>box.close();
$('#prev').onclick=()=>showPhoto(current-1);$('#next').onclick=()=>showPhoto(current+1);
box.onkeydown=e=>{if(e.key==='ArrowLeft')showPhoto(current-1);if(e.key==='ArrowRight')showPhoto(current+1);};
let touchX;
box.ontouchstart=e=>touchX=e.changedTouches[0].clientX;
box.ontouchend=e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)showPhoto(current-Math.sign(dx));};
$('#layout').onclick=e=>{e.currentTarget.textContent=gallery.classList.toggle('strip')?'Lihat sebagai scrapbook':'Lihat sebagai album geser';};
