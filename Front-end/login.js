const form = document.getElementById('formLogin');
const telefone = document.getElementById('telefone');
const senha = document.getElementById('senha');
const aviso = document.getElementById('aviso');
const verSenha = document.getElementById('verSenha');

// máscara (83) 90000-0000
telefone.addEventListener('input', () => {
  const n = telefone.value.replace(/\D/g, '').slice(0, 11);
  telefone.value = n
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
});

verSenha.addEventListener('click', () => {
  const oculta = senha.type === 'password';
  senha.type = oculta ? 'text' : 'password';
  verSenha.textContent = oculta ? 'Ocultar' : 'Mostrar';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (telefone.value.replace(/\D/g, '').length !== 11) {
    aviso.textContent = 'Digite o telefone com DDD.';
  } else if (!senha.value) {
    aviso.textContent = 'Digite a senha.';
  } else {
    // TODO: chamar o back-end quando o login existir
    aviso.textContent = 'Tela pronta. Falta ligar ao back-end.';
  }
});
