function calcular() {

            let horario = [];

            let horaInicio = Number(
                prompt("Digite a hora de início:")
            );

            let horaFim = Number(
                prompt("Digite a hora de término:")
            );

            horario.push(horaInicio);
            horario.push(horaFim);

            let duracao;

            if (horaFim > horaInicio) {

                duracao = horaFim - horaInicio;

            } else {

                duracao = 24 - horaInicio + horaFim;

            }

            document.getElementById("resultado").innerHTML =
                "O jogo durou " + duracao + " horas.";
}
