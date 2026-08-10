function verificar() {

            let valores = [];

            let valor1 = Number(prompt("Digite o primeiro valor:"));
            let valor2 = Number(prompt("Digite o segundo valor:"));

            valores.push(valor1);
            valores.push(valor2);

            let maior;

            if (valor1 > valor2) {
                maior = valor1;
            } else {
                maior = valor2;
            }

            document.getElementById("resultado").innerHTML =
                "O maior valor é: " + maior;
}