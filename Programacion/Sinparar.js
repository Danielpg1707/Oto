//Pida numeros o letras al al usuario sinpara hasta que introduzca 0 y se cuenta las vocales, consonantes y numeros introducidos.

const prompt = require('prompt-sync')();

function contarCaracteres() {
    let vocales = 0;
    let consonantes = 0;
    let numeros = 0;

    while (true) {
        const input = prompt("Introduce un número o letra (introduce 0 para salir):");
        if (input === "0") {
            break;
        }

        for (let char of input) {
            if (/[aeiouAEIOU]/.test(char)) {
                vocales++;
            } else if (/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/.test(char)) {
                consonantes++;
            } else if (/\d/.test(char)) {
                numeros++;
            }
        }
    }

    console.log(`Vocales: ${vocales}`);
    console.log(`Consonantes: ${consonantes}`);
    console.log(`Números: ${numeros}`);
}

contarCaracteres();     