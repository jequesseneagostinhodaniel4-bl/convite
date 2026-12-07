// CONTAGEM PARA 15 FEVEREIRO 2027 18:00
var dataFim = new Date('2027-02-13T18:00:00').getTime();

function atualizarContagem(){
  var agora = new Date().getTime();
  var falta = dataFim - agora;
  if(falta < 0) falta = 0;
  document.getElementById('d').innerText = Math.floor(falta / (1000*60*60*24));
  document.getElementById('h').innerText = Math.floor((falta % (1000*60*60*24)) / (1000*60*60));
  document.getElementById('m').innerText = Math.floor((falta % (1000*60*60)) / (1000*60));
  document.getElementById('s').innerText = Math.floor((falta % (1000*60)) / 1000);
}
atualizarContagem();
setInterval(atualizarContagem, 1000);

// MUSICA AUTOMATICA
var musica = document.getElementById('musicaAuto');
function tentarTocar(){
  if(musica){
    musica.muted = false;
    musica.volume = 1;
    musica.play();
  }
}
tentarTocar();
document.addEventListener('click', tentarTocar);
document.addEventListener('touchstart', tentarTocar);
