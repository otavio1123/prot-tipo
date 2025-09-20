document.addEventListener("DOMContentLoaded", () => {
  carregarRetirar();
});

function carregarRetirar() {
  const corpo = document.getElementById("tabelaRetirarCorpo");
  corpo.innerHTML = "";

  // Usar a mesma chave do localStorage que o app usa
  let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

  if (transacoes.length === 0) {
    corpo.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#888;">Nenhuma transação registrada.</td></tr>`;
    return;
  }

  transacoes.forEach((t, index) => {
    const dataObj = new Date(t.data);
    const dataFmt = isNaN(dataObj) ? "-" : dataObj.toLocaleDateString("pt-BR");
    const valorFmt = `R$ ${Math.abs(t.valor).toFixed(2)}`;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${dataFmt}</td>
      <td>${t.categoria}</td>
      <td>${t.descricao || "-"}</td>
      <td class="valor">${valorFmt}</td>
      <td><button class="removerBtn" data-index="${index}">Remover</button></td>
    `;
    corpo.appendChild(tr);
  });

  // Adicionar evento nos botões "Remover"
  document.querySelectorAll('.removerBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.getAttribute('data-index'));
      removerTransacao(idx);
    });
  });
}

function removerTransacao(index) {
  let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];
  if (index >= 0 && index < transacoes.length) {
    transacoes.splice(index, 1); // remove
    localStorage.setItem("transacoes", JSON.stringify(transacoes)); // atualiza
    carregarRetirar(); // atualiza tabela
    // opcional: voltar para tela inicial ou disparar algo para atualizar gráfico
    // window.location.href = "../tela inicial/telainicial.html";
  }
}
