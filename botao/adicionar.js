document.getElementById('formGasto').addEventListener('submit', function (e) {
  e.preventDefault();

  const form = e.target;

  const novaTransacao = {
    tipo: "remover",  // corrigido para gasto
    data: form.data.value,
    categoria: form.categoria.value,
    descricao: form.descricao.value || "",
    valor: parseFloat(form.valor.value)
  };

  // Usar a mesma chave "transacoes" que seu código principal usa
  const transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

  transacoes.push(novaTransacao);

  localStorage.setItem("transacoes", JSON.stringify(transacoes));

  // Redirecionar para tela inicial (ajuste o caminho conforme seu projeto)
  window.location.href = "../tela inicial/telainicial.html";
});
