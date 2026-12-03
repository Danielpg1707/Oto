// Pedir 2 nuemeros y mostrar el resultado de la suma, resta, multiplicación, división, módulo y salir.

const prompt = require('prompt-sync')();

let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let modulo = num1 % num2;


console.log("Resultados:\n" +
      "Suma: " + suma + "\n" +
      "Resta: " + resta + "\n" +
      "Multiplicación: " + multiplicacion + "\n" +
      "División: " + division + "\n" +
      "Módulo: " + modulo);