// Cartas de exemplo do Corporativo (rascunho: o baralho final ainda está sendo escrito)
const cartas = [
  { categoria: 'ENGRAÇADA', cor: '#EE9B00', texto: 'Conte da reunião que podia ter sido um e-mail.' },
  { categoria: 'ENGRAÇADA', cor: '#EE9B00', texto: 'O microfone aberto que entregou tudo.' },
  { categoria: 'RAIVOSA', cor: '#BB3E03', texto: 'Aquele "conforme alinhado" que ninguém alinhou.' },
  { categoria: 'RAIVOSA', cor: '#BB3E03', texto: 'O cliente que pediu pra ontem e respondeu depois de um mês.' },
  { categoria: 'ESDRÚXULA', cor: '#0A9396', texto: 'A planilha que só uma pessoa no mundo entende.' },
  { categoria: 'ESDRÚXULA', cor: '#0A9396', texto: 'A dinâmica de grupo mais estranha que você já fez.' },
  { categoria: 'INUSITADA', cor: '#94D2BD', texto: 'O happy hour que terminou num lugar que ninguém esperava.' },
  { categoria: 'INUSITADA', cor: '#94D2BD', texto: 'Quem pegou meu iogurte da geladeira?' },
];

const carta = document.getElementById('carta');
const categoria = document.getElementById('carta-categoria');
const texto = document.getElementById('carta-texto');
const botao = document.getElementById('tirar-carta');
let atual = 0;

botao.addEventListener('click', () => {
  let proxima = atual;
  while (proxima === atual) proxima = Math.floor(Math.random() * cartas.length);
  atual = proxima;
  carta.classList.add('virando');
  setTimeout(() => {
    categoria.textContent = cartas[atual].categoria;
    categoria.style.color = cartas[atual].cor;
    texto.textContent = cartas[atual].texto;
    carta.classList.remove('virando');
  }, 180);
});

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
