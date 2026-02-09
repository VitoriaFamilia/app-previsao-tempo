const key = "9aaf8781007256777b2fc9192c54957f";

// ===============================
// AUDIOS (criados uma vez só)
// ===============================
const somChuva = new Audio("./sounds/chuva.mp3");
const somSol = new Audio("./sounds/sol.mp3");

somChuva.loop = true;
somSol.loop = true;

// para qualquer som que esteja tocando
function pararTodosOsSons() {
  somChuva.pause();
  somChuva.currentTime = 0;

  somSol.pause();
  somSol.currentTime = 0;
}

// decide qual som tocar baseado no clima
function controlarSom(clima) {
  pararTodosOsSons();

  // chuva
  if (clima.includes("rain") || clima.includes("drizzle") || clima.includes("thunderstorm")) {
    somChuva.play();
  }

  // sol / céu limpo
  else if (clima.includes("clear")) {
    somSol.play();
  }
}

// ===============================
// MOSTRAR DADOS NA TELA
// ===============================
function colocarDadosNaTela(dados) {

  if (dados.cod !== 200) {
    alert("Erro: " + dados.message);
    pararTodosOsSons();
    return;
  }

  document.querySelector(".titulo").innerHTML = "Tempo em " + dados.name;
  document.querySelector(".temperatura").innerHTML = Math.floor(dados.main.temp) + "°C";
  document.querySelector(".descricao").innerHTML = dados.weather[0].description;
  document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
  document.querySelector(".img-previsao").src =
    `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;

  // ===============================
  // CONTROLE DE SOM PELO CLIMA
  // ===============================
  const climaAtual = dados.weather[0].main.toLowerCase();
  controlarSom(climaAtual);
}

// ===============================
// BUSCAR CIDADE
// ===============================
async function buscarCidade(cidade) {
  try {
    const resposta = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
    );
    const dados = await resposta.json();
    colocarDadosNaTela(dados);
  } catch (erro) {
    console.error("Erro na busca:", erro);
    pararTodosOsSons();
  }
}

// ===============================
// EVENTOS
// ===============================
function cliqueiNoBotao() {
  const cidade = document.querySelector(".input-cidade").value;
  if (cidade) {
    buscarCidade(cidade);
  }
}

document.querySelector(".botao-busca").addEventListener("click", cliqueiNoBotao);

document.addEventListener("keypress", (event) => {
  if (event.key === "Enter") cliqueiNoBotao();
});
