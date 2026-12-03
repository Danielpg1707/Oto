//Pido 2 numeros y que me diga cua es Par y cual es Impar

const prompt = require('prompt-sync')();

// Pido 2 números y me diga cuál es Par y cuál es Impar
let numero1 = parseInt(prompt("Ingrese el primer número: "));
let numero2 = parseInt(prompt("Ingrese el segundo número: "));

// Evaluación del primer número
if (numero1 % 2 === 0) {
    console.log(numero1 + " es Par");
} else {
    console.log(numero1 + " es Impar");
}

// Evaluación del segundo número
if (numero2 % 2 === 0) {
    console.log(numero2 + " es Par");
} else {
    console.log(numero2 + " es Impar");
}

//añada al fianl 2 frases 
//Se han introducido X de numeros Pares
//Se han introducido Y de numeros Impares

// Contadores para números pares e impares
let contadorPares = 0;
let contadorImpares = 0;

// Evaluación del primer número
if (numero1 % 2 === 0) {
    contadorPares++;
} else {
    contadorImpares++;
}

// Evaluación del segundo número
if (numero2 % 2 === 0) {
    contadorPares++;
} else {
    contadorImpares++;
}

// Mostrar el resultado final
console.log("Se han introducido " + contadorPares + " números Pares");
console.log("Se han introducido " + contadorImpares + " números Impares");
