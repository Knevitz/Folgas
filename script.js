
function verificarFolga() {
  const inputData = document.getElementById("data-consulta").value;

  if (!inputData) {
    exibirResultado("Por favor, selecione uma data!", "erro");
    return;
  }

  // Data selecionada pelo usuário
  const partes = inputData.split("-");
  const dataConsulta = new Date(
    Number(partes[0]),
    Number(partes[1]) - 1,
    Number(partes[2])
  );

  // Data de referência: domingo 06/12/2026
  const dataReferencia = new Date(2026, 11, 6);

  // Calcula a diferença em dias
  const diferencaTempo = dataConsulta.getTime() - dataReferencia.getTime();
  const diferencaDias = Math.round(
    diferencaTempo / (1000 * 60 * 60 * 24)
  );

  // Identifica o domingo de referência da semana consultada
  const diaDaSemana = dataConsulta.getDay();

  // Encontra o domingo da semana da data consultada
  const domingoDaSemana = new Date(dataConsulta);
  domingoDaSemana.setDate(dataConsulta.getDate() - diaDaSemana);

  // Diferença entre o domingo da semana e a referência
  const diferencaDomingos = Math.round(
    (domingoDaSemana.getTime() - dataReferencia.getTime()) /
    (1000 * 60 * 60 * 24)
  );

  // Verifica se o domingo daquela semana é de folga
  const domingoDeFolga =
    ((diferencaDomingos % 14) + 14) % 14 === 0;

  // Verifica as folgas
  if (diaDaSemana === 2) {
    // Terça-feira: sempre folga
    exibirResultado("Você TERÁ FOLGA neste dia! (Terça-feira)", "folga");

  } else if (diaDaSemana === 4 && !domingoDeFolga) {
    // Quinta-feira: folga quando não há domingo de folga
    exibirResultado("Você TERÁ FOLGA neste dia! (Quinta-feira)", "folga");

  } else if (diaDaSemana === 0 && domingoDeFolga) {
    // Domingo: folga a cada 14 dias
    exibirResultado("Você TERÁ FOLGA neste dia! (Domingo)", "folga");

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
