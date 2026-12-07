const dataFesta = new Date('2027-02-15T18:00:00').getTime();
function atualizarContagem(){
  const agora = new Date().getTime();
  const falta = dataFesta - agora;
  if(falta < 0){ document.querySelector('.countdown p').innerText = "E HOJE. Vem celebrar."; return; }
  const d = Math.floor(falta / (1000*60*60*24));
  const h = Math.floor((falta % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((falta % (1000*60*60)) / (1000*60));
  const s = Math.floor((falta % (1000*60)) / 1000);
  document.getElementById('dias').innerText = d;
  document.getElementById('horas').innerText = h;
  document.getElementById('min').innerText = m;
  document.getElementById('seg').innerText = s;
}
setInterval(atualizarContagem, 1000);
atualizarContagem();

const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let particulas = [];
function soltarConfete(){
  const cores = ['#d4af37','#ffffff','#1a1a2e','#25D366','#ff2d55'];
  for(let i=0;i<120;i++){ particulas.push({x: Math.random()*canvas.width, y:-20, vel: 2+Math.random()*4, cor: cores[Math.floor(Math.random()*cores.length)], rot: Math.random()*360}); }
  desenharConfete();
}
function desenharConfete(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let i=particulas.length-1;i>=0;i--){ let p=particulas[i]; p.y+=p.vel; p.x+=Math.sin(p.y/20)*2; p.rot+=0.1; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.cor; ctx.fillRect(-5,-5,10,10); ctx.restore(); if(p.y>canvas.height) particulas.splice(i,1); }
  if(particulas.length>0) requestAnimationFrame(desenharConfete);
}
setTimeout(soltarConfete, 600);

let tocando = true;
const btnMusica = document.getElementById('btnMusica');
const player = document.getElementById('youtubePlayer');
btnMusica.addEventListener('click', ()=>{
  if(tocando){
    player.src = "https://www.youtube.com/embed/Sc-4GHzrhHY?autoplay=0&mute=1";
    btnMusica.innerText = "Tocar Musica";
    tocando = false;
  } else {
    player.src = "https://www.youtube.com/embed/Sc-4GHzrhHY?autoplay=1&mute=0&loop=1&playlist=Sc-4GHzrhHY&playsinline=1";
    btnMusica.innerText = "Pausar Musica";
    tocando = true;
    soltarConfete();
  }
});

document.getElementById('btnConfirmar').addEventListener('click', (e)=>{
  e.preventDefault();
  const nome = document.getElementById('nomeConvidado').value.trim() || "Convidado";
  soltarConfete();
  const msg = "Ola Jack. Sou " + nome + ". Recebi o teu convite e CONFIRMO a minha presenca no dia 15 de Fevereiro as 18h.";
  window.open("https://wa.me/258865155941?text=" + encodeURIComponent(msg), '_blank');
});
document.getElementById('btnNaoVou').addEventListener('click', (e)=>{
  e.preventDefault();
  const nome = document.getElementById('nomeConvidado').value.trim() || "Convidado";
  const msg = "Ola Jack. Sou " + nome + ". Nao vou conseguir ir, mas feliz aniversario.";
  window.open("https://wa.me/258865155941?text=" + encodeURIComponent(msg), '_blank');
});