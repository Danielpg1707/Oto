//Detectar si una palabra es palíndromo
const prompt = require('prompt-sync')();

let palabra = prompt("Introduce una palabra: ");

// Convertimos la palabra a minúsculas y eliminamos espacios
let palabraNormalizada = palabra.toLowerCase().replace(/\s+/g, '');

// Invertimos la palabra
let palabraInvertida = palabraNormalizada.split('').reverse().join('');

// Comprobamos si es palíndromo
if (palabraNormalizada === palabraInvertida) {
    console.log("La palabra es un palíndromo.");
} else {
    console.log("La palabra no es un palíndromo.");
}

