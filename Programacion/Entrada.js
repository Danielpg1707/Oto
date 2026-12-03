//Programa debe solicitar y solicitar sobre las siguientes reglas 
//los menores de 5 años entrada gratis
//de 5 a 17 16€
//de 18 a 64 28€
//de 65 costara 20€

//el programa mostrara el nombre del cliente, la edad y el precio a pagar

const prompt = require('prompt-sync')();

// 1. Pedimos el NOMBRE (esto te faltaba)
let nombre = prompt("Ingrese el nombre del cliente: ");

// 2. Pedimos la EDAD
let entradaEdad = prompt("Ingrese la edad: ");
let edad = parseInt(entradaEdad);

// 3. Validamos que sea un número válido y no negativo
while (isNaN(edad) || edad < 0) {
    console.log("Error: La edad debe ser un número entero válido.");
    entradaEdad = prompt("Por favor, ingrese la edad nuevamente: ");
    edad = parseInt(entradaEdad);
}

let precio;

// 4. Calculamos el precio
if (edad < 5) {
    precio = "Gratis (0€)";
} else if (edad >= 5 && edad <= 17) {
    precio = "16€";
} else if (edad >= 18 && edad <= 64) {
    precio = "28€";
} else {
    precio = "20€";
}

// 5. Mostramos el resultado
console.log(`\nCliente: ${nombre}`);
console.log(`Edad: ${edad} años`);
console.log(`Precio a pagar: ${precio}`);