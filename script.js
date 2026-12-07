// TOCAR MUSICA - FUNCIONA COM AUDIO
function tocar(){
  var v = document.getElementById('musica');
  var status = document.getElementById('status');
  if(!v){
    return;
  }
  if(v.paused){
    v.play();
    if(status) status.innerText = '🎶 A tocar... uValo - Jazzworx ft. Dlala Thukzin';
  } else {
    v.pause();
    if(status) status.innerText = '⏸️ Pausado - Clica para tocar de novo';
  }
}

// CONTAGEM PARA 15 FEVEREIRO 2027 18:00
var dataFim = new Date('2027-02-15T18:00:00').getTime();

function atualizarContagem(){
  var agora = new Date().getTime();
  var falta = dataFim - agora;
  if(falta < 0) falta = 0;

  var dias = Math.floor(falta / (1000*60*60*24));
  var horas = Math.floor((falta % (1000*60*60*24)) / (1000*60*60));
  var minutos = Math.floor((falta % (1000*60*60)) / (1000*60));
  var segundos = Math.floor((falta % (1000*60)) / 1000);

  var elD = document.getElementById('d');
  var elH = document.getElementById('h');
  var elM = document.getElementById('m');
  var elS = document.getElementById('s');

  if(elD) elD.innerText = dias < 10 ? '0' + dias : dias;
  if(elH) elH.innerText = horas < 10 ? '0' + horas : horas;
  if(elM) elM.innerText = minutos < 10 ? '0' + minutos : minutos;
  if(elS) elS.innerText = segundos < 10 ? '0' + segundos : segundos;
}

atualizarContagem();
setInterval(atualizarContagem, 1000);

console.log('Convite do Jequessene carregado com sucesso!');
