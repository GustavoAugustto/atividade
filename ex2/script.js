function calcular() {

    let dados = [];

    let quantidadeCarros = Number(
        prompt("Digite a quantidade de carros vendidos:")
        );

    let valorVendas = Number(
        prompt("Digite o valor total das vendas:")
        );

    let salarioFixo = Number(
        prompt("Digite o salário fixo:")
        );

    let valorPorCarro = Number(
        prompt("Digite o valor recebido por carro vendido:")
        );

        dados.push(quantidadeCarros);
        dados.push(valorVendas);
        dados.push(salarioFixo);
        dados.push(valorPorCarro);

    let comissaoCarros = quantidadeCarros * valorPorCarro;

    let porcentagemVendas = valorVendas * 0.05;

    let salarioFinal =
        salarioFixo + comissaoCarros + porcentagemVendas;

        document.getElementById("resultado").innerHTML =
        "Salário fixo: R$ " + salarioFixo.toFixed(2) +
        "<br>Comissão por carros: R$ " + comissaoCarros.toFixed(2) +
        "<br>5% das vendas: R$ " + porcentagemVendas.toFixed(2) +
        "<br><br><strong>Salário final: R$ " +
        salarioFinal.toFixed(2) +
        "</strong>";
}