function calcular() {

            let pares = [];

            let soma = 0;

            for (let numero = 1; numero <= 500; numero++) {

                if (numero % 2 == 0) {

                    pares.push(numero);

                    soma = soma + numero;

                }

            }

            document.getElementById("resultado").innerHTML =
                "Quantidade de números pares: " + pares.length +
                "<br>Somatório: " + soma;
    }
