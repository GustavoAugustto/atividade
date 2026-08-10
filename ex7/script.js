function calcular() {

            let valores = [];

            let valor1 = Number(prompt("Digite o primeiro valor:"));
            let valor2 = Number(prompt("Digite o segundo valor:"));
            let valor3 = Number(prompt("Digite o terceiro valor:"));

            valores.push(valor1);
            valores.push(valor2);
            valores.push(valor3);

            let maior1 = valores[0];
            let maior2 = valores[1];

            if (maior2 > maior1) {

                let aux = maior1;
                maior1 = maior2;
                maior2 = aux;

            }

            if (valores[2] > maior1) {

                maior2 = maior1;
                maior1 = valores[2];

            } else if (valores[2] > maior2) {

                maior2 = valores[2];

            }

            let soma = maior1 + maior2;

            document.getElementById("resultado").innerHTML =
                "Primeiro maior: " + maior1 +
                "<br>Segundo maior: " + maior2 +
                "<br><br>Soma: " + soma;
        }