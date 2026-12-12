// Filtro de coleções por momento
const botoes = document.querySelectorAll('.momento');
const produtos = document.querySelectorAll('.produto');

botoes.forEach((botao) => {
  botao.addEventListener('click', () => {
    const momento = botao.dataset.momento;
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
    produtos.forEach((produto) => {
      const momentos = produto.dataset.momentos.split(' ');
      const combina = momento === 'todos' || momentos.includes(momento);
      produto.classList.toggle('apagado', !combina);
    });
  });
});

// Lista de espera: por enquanto só confirma na tela.
// Quando houver um serviço de e-mail (ex.: formulário do Mailchimp ou Brevo), ligar aqui.
const form = document.getElementById('form-lista');
const retorno = document.getElementById('retorno');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const email = form.email.value.trim();
  if (!email || !form.email.checkValidity()) {
    retorno.textContent = 'Confere o e-mail? Parece que falta alguma coisa.';
    form.email.focus();
    return;
  }
  retorno.textContent = 'Lugar guardado! A gente te avisa quando a varanda abrir.';
  form.reset();
});
