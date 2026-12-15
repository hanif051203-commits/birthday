const audio=new Audio();audio.loop=true;audio.volume=.45;
const video=$('video');
function unavailable(){fill('#status','Tanpa musik');$('#play').disabled=true;$('#volume').disabled=true;}
if(config.music){
  audio.onerror=unavailable;
  if(location.protocol==='file:' && config.music==='assets/music/about-you.mp3'){
    const localTrack=document.createElement('script');
    localTrack.src='assets/music/about-you-local.js';
    const triggers=[$('#open'),$('.package')];
    triggers.forEach(button=>button.disabled=true);
    const enableInvitation=()=>triggers.forEach(button=>button.disabled=false);
    localTrack.onload=enableInvitation;
    localTrack.onerror=()=>{audio.src=config.music;enableInvitation();};
    document.head.append(localTrack);
  }else audio.src=config.music;
  fill('#status','Musik dijeda');
}else unavailable();
function startMusic(){if(config.music&&!$('#play').disabled)audio.play().catch(()=>fill('#status','Musik belum diputar'));}
$('#play').onclick=()=>{if(audio.paused){video.pause();startMusic();}else audio.pause();};
audio.onplay=()=>{fill('#status','Musik diputar');$('#play').classList.add('playing');};
audio.onpause=()=>{fill('#status','Musik dijeda');$('#play').classList.remove('playing');};
$('#volume').oninput=e=>audio.volume=Number(e.target.value);
if(config.video){
  video.hidden=false;
  $('#filmNote').hidden=true;
  video.onloadedmetadata=()=>{$('#filmNote').hidden=true;};
  video.onerror=()=>{
    video.hidden=false;
    $('#filmNote').hidden=false;
    fill('#filmNote','Video tersedia, tetapi browser ini belum dapat memutarnya. Coba buka melalui Live Server atau hosting web. ♡');
  };
  video.src=config.video;
}
video.onplay=()=>audio.pause();

