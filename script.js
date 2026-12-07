// TOCAR MUSICA - USA O VIDEO COMO AUDIO
function tocar(){
  var v = document.getElementById('musica');
  var status = document.getElementById('status');
  if(v.paused){
    v.play();
    status.innerText = '🎶 A tocar... uValo - Jazzworx ft. Dlala Thukzin';
  } else {
    v.pause();
    status.innerText = '⏸️ Pausado - Clica para tocar de novo';
  }
}

// CONTAGEM REGRESSIVA PARA 15 FEVEREIRO 2026 18:00
var dataFim = new Date('2026-02-15T18:00:00').getTime();

function atualizarContagem(){
  var agora = new Date().getTime();
  var falta = dataFim - agora;
  if(falta < 0) falta = 0;

  var dias = Math.floor(falta / (1000*60*60*24));
  var horas = Math.floor((falta % (1000*60*60*24)) / (1000*60*60));
  var minutos = Math.floor((falta % (1000*60*60)) / (1000*60));
  var segundos = Math.floor((falta % (1000*60)) / 1000);

  document.getElementById('d').innerText = dias < 10 ? '0'+dias : dias;
  document.getElementById('h').innerText = horas < 10 ? '0'+horas : horas;
  document.getElementById('m').innerText = minutos < 10 ? '0'+minutos : minutos;
  document.getElementById('s').innerText = segundos < 10 ? '0'+segundos : segundos;
}

atualizarContagem();
setInterval(atualizarContagem, 1000);

// MENSAGEM QUANDO A PAGINA ABRE
console.log('Convite do Jequessene carregado com sucesso!');
