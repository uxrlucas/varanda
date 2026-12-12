// Caixa 3D: gira sozinha devagar e responde ao arraste (mouse ou dedo) e às setas do teclado
const palco = document.getElementById('palco');
const caixa = document.getElementById('caixa');
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let rotX = -14;
let rotY = -28;
let velY = 0;
let velX = 0;
let arrastando = false;
let ultimoX = 0;
let ultimoY = 0;
let parado = 999; // quadros desde a última interação (começa girando)

function aplicar() {
  caixa.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

function limitarX() {
  rotX = Math.max(-60, Math.min(60, rotX));
}

palco.addEventListener('pointerdown', (e) => {
  arrastando = true;
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  velX = velY = 0;
  palco.classList.add('arrastando');
  palco.setPointerCapture(e.pointerId);
});

palco.addEventListener('pointermove', (e) => {
  if (!arrastando) return;
  const dx = e.clientX - ultimoX;
  const dy = e.clientY - ultimoY;
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  velY = dx * 0.5;
  velX = -dy * 0.4;
  rotY += velY;
  rotX += velX;
  limitarX();
  parado = 0;
  aplicar();
});

function soltar() {
  arrastando = false;
  palco.classList.remove('arrastando');
}
palco.addEventListener('pointerup', soltar);
palco.addEventListener('pointercancel', soltar);

palco.addEventListener('keydown', (e) => {
  const passo = 15;
  if (e.key === 'ArrowLeft') rotY -= passo;
  else if (e.key === 'ArrowRight') rotY += passo;
  else if (e.key === 'ArrowUp') rotX += passo;
  else if (e.key === 'ArrowDown') rotX -= passo;
  else return;
  e.preventDefault();
  limitarX();
  velX = velY = 0;
  parado = 0;
  aplicar();
});

function animar() {
  if (!arrastando) {
    if (Math.abs(velY) > 0.05 || Math.abs(velX) > 0.05) {
      // inércia depois de soltar
      rotY += velY;
      rotX += velX;
      velY *= 0.94;
      velX *= 0.94;
      limitarX();
    } else if (!reduzMovimento) {
      parado += 1;
      // depois de ~3s parada, volta a girar devagar e endireita a inclinação
      if (parado > 180) {
        rotY += 0.25;
        rotX += (-14 - rotX) * 0.02;
      }
    }
    aplicar();
  }
  requestAnimationFrame(animar);
}
aplicar();
requestAnimationFrame(animar);

// Clube da Varanda: por enquanto só confirma na tela.
// Quando houver um serviço de e-mail (ex.: Mailchimp ou Brevo), ligar aqui.
const form = document.getElementById('form-clube');
const retorno = document.getElementById('retorno');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const email = form.email.value.trim();
  if (!email || !form.email.checkValidity()) {
    retorno.textContent = 'Confere o e-mail? Parece que falta alguma coisa.';
    form.email.focus();
    return;
  }
  retorno.textContent = 'Pronto, você tá no clube! Sem reunião de boas-vindas, prometemos.';
  form.reset();
});
