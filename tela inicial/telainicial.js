let mesOffset = 0;
let chartInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];
  console.log("Transações carregadas:", transacoes);

  if (!Array.isArray(transacoes)) {
    console.error("Transacoes não é array:", transacoes);
    transacoes = [];
  }

  gerarGraficoMensal(transacoes);
  preencherTabelaPorMes(transacoes, mesOffset);

  const btnAnt = document.getElementById("mesAnterior");
  const btnProx = document.getElementById("mesProximo");

  if (btnAnt) {
    btnAnt.addEventListener("click", () => {
      mesOffset--;
      console.log("Mes anterior clicado, offset:", mesOffset);
      preencherTabelaPorMes(transacoes, mesOffset);
    });
  } else {
    console.error("Botão mesAnterior não encontrado no DOM");
  }

  if (btnProx) {
    btnProx.addEventListener("click", () => {
      mesOffset++;
      console.log("Mes próximo clicado, offset:", mesOffset);
      preencherTabelaPorMes(transacoes, mesOffset);
    });
  } else {
    console.error("Botão mesProximo não encontrado no DOM");
  }
});

function gerarGraficoMensal(transacoes) {
  const gastosPorMes = {};

  transacoes.forEach(t => {
    const data = new Date(t.data);
    if (isNaN(data)) {
      console.warn("Data inválida encontrada:", t);
      return;
    }
    const chave = `${data.getFullYear()}-${data.getMonth()}`;
    if (!gastosPorMes[chave]) gastosPorMes[chave] = 0;

    if (t.tipo === "remover") {
      gastosPorMes[chave] += t.valor;
    }
  });

  console.log("Gastos por mês para gráfico:", gastosPorMes);

  const labels = [];
  const dados = [];

  const chavesOrdenadas = Object.keys(gastosPorMes).sort((a, b) => {
    const [anoA, mesA] = a.split("-").map(Number);
    const [anoB, mesB] = b.split("-").map(Number);
    if (anoA !== anoB) return anoA - anoB;
    return mesA - mesB;
  });

  chavesOrdenadas.forEach(chave => {
    const [ano, mes] = chave.split("-").map(Number);
    const dt = new Date(ano, mes);
    const nomeMes = dt.toLocaleString("pt-BR", { month: "short", year: "2-digit" });
    labels.push(nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1));
    dados.push(gastosPorMes[chave]);
  });

  console.log("Labels para gráfico:", labels);
  console.log("Dados para gráfico:", dados);

  const canvas = document.getElementById("graficoMensal");
  if (!canvas) {
    console.error("Canvas graficoMensal não encontrado!");
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Contexto do canvas inválido");
    return;
  }

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels.length > 0 ? labels : ["Sem dados"],
      datasets: [{
        label: "Gastos",
        data: dados.length > 0 ? dados : [0],
        backgroundColor: "#4E9F3D"
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: value => `R$ ${value.toFixed(2)}`
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `R$ ${ctx.parsed.y.toFixed(2)}`
          }
        }
      }
    }
  });
}

function preencherTabelaPorMes(transacoes, offset) {
  const corpoTabela = document.getElementById("tabela-corpo");
  if (!corpoTabela) {
    console.error("Elemento tabela-corpo não encontrado!");
    return;
  }
  corpoTabela.innerHTML = "";

  const hoje = new Date();
  const dataBase = new Date(hoje.getFullYear(), hoje.getMonth() + offset, 1);

  const mes = dataBase.getMonth();
  const ano = dataBase.getFullYear();

  const nomeMes = dataBase.toLocaleString("pt-BR", { month: "long", year: "numeric" });
  const spanMesAtual = document.getElementById("mesAtual");
  if (!spanMesAtual) {
    console.error("Elemento mesAtual não encontrado!");
  } else {
    spanMesAtual.textContent = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);
  }

  const doMes = transacoes.filter(t => {
    const d = new Date(t.data);
    if (isNaN(d)) {
      console.warn("Data inválida no filtro de mês:", t);
      return false;
    }
    return d.getMonth() === mes && d.getFullYear() === ano;
  });

  console.log("Transações do mês:", doMes);

  if (doMes.length === 0) {
    corpoTabela.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#888;">Sem registros para este mês.</td></tr>`;
    return;
  }

  doMes
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .forEach(transacao => {
      const dataObj = new Date(transacao.data);
      const dataFormatada = isNaN(dataObj) ? "-" : dataObj.toLocaleDateString("pt-BR");

      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${dataFormatada}</td>
        <td>${transacao.categoria}</td>
        <td>${transacao.descricao || "-"}</td>
        <td style="color: black;">
          R$ ${transacao.valor.toFixed(2)}
        </td>
      `;
      corpoTabela.appendChild(linha);
    });
}


