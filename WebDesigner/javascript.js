const form = document.getElementById('formContato');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const retorno = document.getElementById('retorno');

function definirErro(campo, mensagem) {
  document.getElementById('erro-' + campo.id).textContent = mensagem;
  campo.parentElement.classList.toggle('invalido', mensagem !== '');
  campo.setAttribute('aria-invalid', mensagem !== '');
  return mensagem === ''; 
}


function validarNome() {
  const valor = nome.value.trim();
  return definirErro(nome, valor === '' ? 'Preencha o seu nome.' : '');
}

function validarEmail() {
  const valor = email.value.trim();
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

  if (valor === '') return definirErro(email, 'Preencha o seu e-mail.');
  if (!formato.test(valor)) return definirErro(email, 'Digite um e-mail válido.');
  return definirErro(email, '');
}


function validarTelefone() {
  const digitos = telefone.value.replace(/\D/g, '');
  const incompleto = digitos.length > 0 && digitos.length < 10;
  return definirErro(telefone, incompleto ? 'Telefone incompleto. Inclua o DDD.' : '');
}


function formatarTelefone(valor) {
  const d = valor.replace(/\D/g, '').slice(0, 11); 

  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;

  const corte = d.length === 11 ? 7 : 6; 
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
}

telefone.addEventListener('input', () => {
  telefone.value = formatarTelefone(telefone.value);
});

[[nome, validarNome], [email, validarEmail], [telefone, validarTelefone]]
  .forEach(([campo, validar]) => {
    campo.addEventListener('input', () => {
      if (campo.parentElement.classList.contains('invalido')) validar();
    });
  });

form.addEventListener('input', () => {
  retorno.className = 'retorno';
  retorno.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  
  const resultados = [validarNome(), validarEmail(), validarTelefone()];

  if (resultados.includes(false)) {
    retorno.textContent = 'Corrija os campos destacados.';
    retorno.className = 'retorno falha';
    form.querySelector('.invalido input').focus();
    return;
  }

  form.reset();
  retorno.textContent = 'Mensagem enviada com sucesso!';
  retorno.className = 'retorno sucesso';
});