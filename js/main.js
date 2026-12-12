// Objetos 3D (a cadeira da home e a caixa do Corporativo):
// giram sozinhos devagar e respondem ao arraste (mouse ou dedo) e às setas do teclado.
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-girar]').forEach((palco) => {
  const alvo = palco.querySelector('.giratorio');
  if (!alvo) return;
  const repousoX = Number(palco.dataset.rx || -8);
  let rotX = repousoX;
  let rotY = Number(palco.dataset.ry || -24);
  let velX = 0;
  let velY = 0;
  let arrastando = false;
  let ultimoX = 0;
  let ultimoY = 0;
  let parado = 999; // quadros desde a última interação (começa girando)

  const aplicar = () => { alvo.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; };
  const limitarX = () => { rotX = Math.max(-60, Math.min(60, rotX)); };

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
    velY = (e.clientX - ultimoX) * 0.5;
    velX = -(e.clientY - ultimoY) * 0.4;
    ultimoX = e.clientX;
    ultimoY = e.clientY;
    rotY += velY;
    rotX += velX;
    limitarX();
    parado = 0;
    aplicar();
  });

  const soltar = () => { arrastando = false; palco.classList.remove('arrastando'); };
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

  const animar = () => {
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
        // depois de ~3s parado, volta a girar devagar e endireita a inclinação
        if (parado > 180) {
          rotY += 0.25;
          rotX += (repousoX - rotX) * 0.02;
        }
      }
      aplicar();
    }
    requestAnimationFrame(animar);
  };
  aplicar();
  requestAnimationFrame(animar);
});

// Clube da Varanda: por enquanto só confirma na tela.
// Quando houver um serviço de e-mail (ex.: Mailchimp ou Brevo), ligar aqui.
const form = document.getElementById('form-clube');
const retorno = document.getElementById('retorno');

if (form) {
  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const email = form.email.value.trim();
    if (!email || !form.email.checkValidity()) {
      retorno.textContent = 'Confere o e-mail? Parece que falta alguma coisa.';
      form.email.focus();
      return;
    }
    retorno.textContent = 'Pronto, você tá no clube! Puxa uma cadeira.';
    form.reset();
  });
}
