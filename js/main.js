// Lista de espera: por enquanto só confirma na tela.
// Quando houver um serviço de e-mail (ex.: Mailchimp ou Brevo), ligar aqui.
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
  retorno.textContent = 'Ponto batido! A gente te avisa quando a pré-venda abrir.';
  form.reset();
});
