function verificar() {

            let funcionario = [];

            let codigo = Number(
                prompt("Digite o código do empregado:")
            );

            let anoNascimento = Number(
                prompt("Digite o ano de nascimento:")
            );

            let anoEntrada = Number(
                prompt("Digite o ano de ingresso na empresa:")
            );

            funcionario.push(codigo);
            funcionario.push(anoNascimento);
            funcionario.push(anoEntrada);

            let anoAtual = 2026;

            let idade = anoAtual - anoNascimento;

            let tempoTrabalho = anoAtual - anoEntrada;

            funcionario.push(idade);
            funcionario.push(tempoTrabalho);

            let mensagem;

            if (
                idade >= 65 ||
                tempoTrabalho >= 30 ||
                (idade >= 60 && tempoTrabalho >= 25)
            ) {

                mensagem = "Requerer aposentadoria";

            } else {

                mensagem = "Não requerer";

            }

            document.getElementById("resultado").innerHTML =
                "Código do empregado: " + codigo +
                "<br>Idade: " + idade + " anos" +
                "<br>Tempo de trabalho: " + tempoTrabalho + " anos" +
                "<br><br><strong>" + mensagem + "</strong>";
        }