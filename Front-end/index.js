const form = document.getElementById("formLogin");
const telefone = document.getElementById("telefone");
const senha = document.getElementById("senha");
const aviso = document.getElementById("aviso");
const verSenha = document.getElementById("verSenha");

// máscara (83) 90000-0000
telefone.addEventListener("input", () => {
  const n = telefone.value.replace(/\D/g, "").slice(0, 11);
  telefone.value = n
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
});

verSenha.addEventListener("click", () => {
  const oculta = senha.type === "password";
  senha.type = oculta ? "text" : "password";
  verSenha.textContent = oculta ? "Ocultar" : "Mostrar";
});

// SOMENTE PARA TESTE: entra sem telefone e senha
form.addEventListener("submit", (e) => {
  e.preventDefault();
  window.location.href = "dashboard.html";
});
