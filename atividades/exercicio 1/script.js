function calcular() {

    let dados = [];

    let custoFabrica = Number(prompt("Digite o custo de fábrica do carro:"));

    dados.push(custoFabrica);

    let distribuidor = custoFabrica * 0.28;
    let impostos = custoFabrica * 0.45;

    let custoFinal = custoFabrica + distribuidor + impostos;

    dados.push(custoFinal);

    document.getElementById("resultado").innerHTML =
    "Custo de fábrica: R$ " + custoFabrica.toFixed(2) +
    "<br>Distribuidor: R$ " + distribuidor.toFixed(2) +
    "<br>Impostos: R$ " + impostos.toFixed(2) +
    "<br><br>Custo final: R$ " + custoFinal.toFixed(2);
}