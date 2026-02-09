
const key = "9aaf8781007256777b2fc9192c54957f";

function colocarDadosNaTela(dados) {
    // Se a API retornar erro (ex: cidade não encontrada ou chave inválida)
    if (dados.cod !== 200) {
        alert("Erro: " + dados.message);
        return;
    }

    console.log(dados);
    document.querySelector(".titulo").innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temperatura").innerHTML = Math.floor(dados.main.temp) + "°C";
    document.querySelector(".descricao").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
    document.querySelector(".img-previsao").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;
}

async function buscarCidade(cidade) {
    try {
        const resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`);
        const dados = await resposta.json();
        colocarDadosNaTela(dados);
    } catch (erro) {
        console.error("Erro na busca:", erro);
    }
}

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