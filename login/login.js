document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = e.target.querySelector('input[type="email"]').value.trim();
  const senha = e.target.querySelector('input[type="password"]').value.trim();

  // Permite qualquer login e senha, desde que os campos não estejam vazios
  if (email && senha) {
    alert("Login bem-sucedido!");
    window.location.href = "../tela inicial/telainicial.html";
  } else {
    alert("Por favor, preencha o e-mail e a senha.");
  }
});
