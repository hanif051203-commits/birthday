for(let i=0;i<config.age;i++)node('i','',$('#candles')).className='candle';
$('#blow').onclick=()=>{
  $('.cake').classList.add('out');$('#blow').disabled=true;
  fill('#wishResult','Semoga semua doa dan harapan baikmu menjadi kenyataan, sayanggg!');
  burst($('#blow'));fireworks($('.cake'));
};
