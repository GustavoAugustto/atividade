function cadastrar() {

            let nomes = [];

            for (let i = 0; i < 20; i++) {

                let nome = prompt(
                    "Digite o nome " + (i + 1) + ":"
                );

                nomes.push(nome);

            }

            nomes.sort();

            let texto = "<h3>Nomes em ordem alfabética:</h3>";

            texto = texto + "<ol>";

            for (let i = 0; i < nomes.length; i++) {

                texto = texto +
                    "<li>" + nomes[i] + "</li>";

            }

            texto = texto + "</ol>";

            document.getElementById("lista").innerHTML = texto;

            let pesquisa = prompt(
                "Digite um nome para pesquisar:"
            );

            let indice = nomes.indexOf(pesquisa);

            if (indice != -1) {

                document.getElementById("resultado").innerHTML =
                    "O nome " + pesquisa +
                    " foi encontrado no índice " +
                    indice + ".";

            } else {

                document.getElementById("resultado").innerHTML =
                    "O nome " + pesquisa +
                    " não foi encontrado.";
            }
        }