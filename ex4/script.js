function calcular() {

            let compra = [];

            let quantidade = Number(
                prompt("Digite a quantidade de maçãs:")
            );

            compra.push(quantidade);

            let preco;

            if (quantidade < 12) {
                preco = 1.30;
            } else {
                preco = 1.00;
            }

            let total = quantidade * preco;

            compra.push(total);

            document.getElementById("resultado").innerHTML =
                "Quantidade: " + quantidade +
                "<br>Preço por maçã: R$ " + preco.toFixed(2) +
                "<br><br><strong>Total: R$ " +
                total.toFixed(2) +
                "</strong>";
}