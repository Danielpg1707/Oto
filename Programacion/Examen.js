//Realiza un scrept que ingrese 2 numeros y atravez de un menu

//1. ordenar de mayor a menor 
//2. Dividir el primer numero entre el segundo
//3. Par o Impar

const prompt = require('prompt-sync')();

let num1 = parseInt(prompt("Ingrese el primer numero: "));
let num2 = parseInt(prompt("Ingrese el segundo numero: "));

console.log("Seleccione una opción:");
console.log("1. Ordenar de mayor a menor");
console.log("2. Dividir el primer numero entre el segundo");
console.log("3. Par o Impar");

let opcion = parseInt(prompt("Ingrese su opción: "));

switch(opcion) {
    case 1:
        if(num1 > num2) {
            console.log(`Orden de mayor a menor: ${num1}, ${num2}`);
        } else {
            console.log(`Orden de mayor a menor: ${num2}, ${num1}`);
        }
        break;
    case 2:
        if(num2 !== 0) {
            console.log(`Resultado de la división: ${num1 / num2}`);
        } else {
            console.log("Error: No se puede dividir entre cero.");
        }
        break;
    case 3:
        if(num1 % 2 === 0) {
            console.log(`${num1} es Par`);
        } else {
            console.log(`${num1} es Impar`);
        }
        
        if(num2 % 2 === 0) {
            console.log(`${num2} es Par`);
        } else {
            console.log(`${num2} es Impar`);
        }
        break;
    default:
        console.log("Opción no válida.");
}










//Recibe una Cadena de dos o mas caracteres

//contar Vocales
//contar L
//contar Espacios

// Recibe una Cadena de dos o más caracteres
let cadena = prompt("Ingrese una cadena de dos o más caracteres: ");

// Validar que la cadena tenga al menos 2 caracteres
while (!cadena || cadena.length < 2) {
    cadena = prompt("Error: Debe ingresar al menos 2 caracteres: ");
}

// Contar vocales
let vocales = cadena.match(/[aeiouAEIOU]/g);

// Contar 'l' y 'L' (insensible a mayúsculas/minúsculas)
let lCount = cadena.match(/l/gi);

// Contar espacios
let espacios = cadena.match(/ /g);

console.log(`Cantidad de vocales: ${vocales ? vocales.length : 0}`);
console.log(`Cantidad de letras 'l': ${lCount ? lCount.length : 0}`);
console.log(`Cantidad de espacios: ${espacios ? espacios.length : 0}`);














//Array de 3 animales 

//Darle la vuelta al nombre del animal
//Letras totales de cada animal
//camabiar el elemento 1 por el elemento 3

let animales = ["gato", "perro", "conejo"];

// Invertir todos los elementos en una sola línea
animales = animales.map(animal => animal.split("").reverse().join(""));

console.log(`Letras del primer animal: ${animales[0].length}`);
console.log(`Letras del segundo animal: ${animales[1].length}`);
console.log(`Letras del tercer animal: ${animales[2].length}`);

// Reemplazar elemento 1 (índice 0) por elemento 3 (índice 2)
animales[0] = animales[2];

console.log("Resultado del arreglo:", animales);