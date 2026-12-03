//Programa para invertir un String y manteniendo el original
const prompt = require('prompt-sync')();

// Solicitar al usuario que ingrese un string
let inputString = prompt("Ingrese un string para invertir: ");

// Función para invertir el string
function invertirString(str) {
    return str.split('').reverse().join('');
}

// Invertir el string ingresado
let invertedString = invertirString(inputString);

// Mostrar el resultado
console.log("El string invertido es: " + invertedString);
console.log("El string original es: " + inputString);
