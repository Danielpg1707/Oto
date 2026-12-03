// Funcion que permita calcular la letra del DNI a partir del número introducido por el usuario

const prompt = require('prompt-sync')();

function calcularLetraDNI(dni) {
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    const numero = parseInt(dni, 10);

    if (isNaN(numero) || numero < 0 || numero > 99999999) {
        return "Número de DNI inválido";
    }

    const letra = letras[numero % 23];
    return letra;
}

// Ejemplo de uso
const dniNumero = prompt("Introduce tu número de DNI (sin letra): ");
const letraDNI = calcularLetraDNI(dniNumero);
console.log(`La letra correspondiente al DNI ${dniNumero} es: ${letraDNI}`);