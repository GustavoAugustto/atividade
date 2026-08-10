function calcular() {

            let temperaturas = [];

            let fahrenheit = Number(
                prompt("Digite a temperatura em Fahrenheit:")
            );

            temperaturas.push(fahrenheit);

            let celsius = (fahrenheit - 32) * 5 / 9;

            temperaturas.push(celsius);

            document.getElementById("resultado").innerHTML =
                fahrenheit + "°F = " +
                celsius.toFixed(2) + "°C";
        }