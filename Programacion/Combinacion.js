const prompt = require('prompt-sync')();

let palabra = prompt("Introduce una palabra: ").toLowerCase().trim();

function generarCombinaciones(texto) {
    if (texto.length <= 1) {
        return [texto];
    }

    let resultado = [];

    for (let i = 0; i < texto.length; i++) {
        let letraActual = texto[i];
        let letrasRestantes = texto.slice(0, i) + texto.slice(i + 1);
        let combinacionesRestantes = generarCombinaciones(letrasRestantes);

        for (let combinacion of combinacionesRestantes) {
            resultado.push(letraActual + combinacion);
        }
    }

    return [...new Set(resultado)];
}

let todasLasPalabras = generarCombinaciones(palabra);

console.log(`\nSe han generado ${todasLasPalabras.length} combinaciones:`);
console.log(todasLasPalabras.join(", "));