//Maximo 5 Palabras y que muestre el inverso de la palabraa

const prompt = require('prompt-sync')();

// 1. Pedimos al usuario la frase (máximo 5 palabras)
let entrada = prompt("Introduce un texto (máximo 5 palabras): ");

// 2. Convertimos el texto en un array cortando por los espacios ' '
let palabras = entrada.trim().split(/\s+/);

// 3. Comprobamos si tiene más de 5 palabras
if (palabras.length > 5) {
    console.log("Error: Has introducido más de 5 palabras.");
} else {
    // 4. Invertimos el orden de las palabras
    let palabrasInvertidas = palabras.reverse();

    // 5. Unimos las palabras de nuevo en una sola cadena de texto
    let resultado = palabrasInvertidas.join(" ");

    // 6. Mostramos el resultado por consola
    console.log("Resultado invertido: " + resultado);
}