const prompt = require('prompt-sync')();

function jugarContraComputadora() {
    const opciones = ['piedra', 'papel', 'tijera'];
    let jugador = 0;
    let computadora = 0;

    console.log("=== PIEDRA, PAPEL O TIJERA (VS COMPUTADORA) ===");

    while (jugador < 2 && computadora < 2) {
        // 1. El usuario elige su jugada
        const eleccionJugador = prompt('\nElige piedra, papel o tijera: ').toLowerCase().trim();

        // Validamos antes de que tire la computadora
        if (!opciones.includes(eleccionJugador)) {
            console.log('Elección inválida. Por favor escribe piedra, papel o tijera.');
            continue;
        }

        // 2. La computadora elige al azar (índice 0, 1 o 2)
        const indiceAleatorio = Math.floor(Math.random() * opciones.length);
        const eleccionComputadora = opciones[indiceAleatorio];

        console.log(`La computadora eligió: ${eleccionComputadora}`);

        // 3. Comprobamos quién gana la ronda
        if (eleccionJugador === eleccionComputadora) {
            console.log('¡Empate! Ambos eligieron ' + eleccionJugador);
        } else if (
            (eleccionJugador === 'piedra' && eleccionComputadora === 'tijera') ||
            (eleccionJugador === 'papel' && eleccionComputadora === 'piedra') ||
            (eleccionJugador === 'tijera' && eleccionComputadora === 'papel')
        ) {
            console.log('¡Ganas esta ronda!');
            jugador++;
        } else {
            console.log('¡La computadora gana esta ronda!');
            computadora++;
        }

        console.log(`Marcador -> Tú: ${jugador} | Computadora: ${computadora}`);
    }

    // 4. Resultado final al mejor de 3
    if (jugador === 2) {
        console.log('\n¡Felicidades! Has ganado la partida.');
    } else {
        console.log('\n¡La computadora ha ganado la partida!');
    }
}

jugarContraComputadora();