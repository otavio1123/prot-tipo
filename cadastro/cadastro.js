document.getElementById('cadastroForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const inputs = e.target.querySelectorAll('input');
  const nome = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const senha = inputs[2].value.trim();
  const confirmarSenha = inputs[3].value.trim();

  if (senha !== confirmarSenha) {
    alert("As senhas não coincidem!");
    return;
  }

  // Simulação de cadastro — Aqui você poderia salvar no localStorage ou enviar para um backend
  alert(`Cadastro realizado com sucesso!\nBem-vindo(a), ${nome}!`);

  // Redirecionar para a tela inicial
  window.location.href = "../tela inicial/telainicial.html";
});
