function verificarFolga() {
  const inputData = document.getElementById("data-consulta").value;
  const divResultado = document.getElementById("resultado");

  if (!inputData) {
    exibirResultado("Por favor, selecione uma data!", "erro");
    return;
  }

  // Data selecionada pelo usuário (ajustando fuso horário local)
  const partes = inputData.split("-");
  const dataConsulta = new Date(partes[0], partes[1] - 1, partes[2]);

  // Verifica se é domingo (0 = Domingo em JavaScript)
  if (dataConsulta.getDay() !== 0) {
    exibirResultado("A data selecionada não é um domingo!", "erro");
    return;
  }

  // Data de referência: 21/06/2026
  const dataReferencia = new Date(2026, 5, 21);

  // Calcula a diferença em milissegundos e transforma em dias
  const diferencaTempo = dataConsulta.getTime() - dataReferencia.getTime();
  const diferencaDias = Math.round(diferencaTempo / (1000 * 60 * 60 * 24));

  // Aplica a lógica do resto da divisão por 14 dias
  // O uso de (diferencaDias % 14 + 14) % 14 garante que funcione mesmo para datas passadas
  if (((diferencaDias % 14) + 14) % 14 === 0) {
    exibirResultado("Você TERÁ FOLGA neste dia!", "folga");
  } else {
    exibirResultado("Você TRABALHARÁ neste dia.", "trabalho");
  }
}

function exibirResultado(mensagem, classe) {
  const divResultado = document.getElementById("resultado");
  divResultado.className = "result " + classe;
  divResultado.innerHTML = mensagem;
  divResultado.style.display = "block";
}
