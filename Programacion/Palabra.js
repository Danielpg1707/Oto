const prompt = require('prompt-sync')();

let palabra = prompt("Introduce una palabra de 5 letras: ");

// Validamos que tenga EXACTAMENTE 5 caracteres
if (palabra.length !== 5) {
    console.log("Error: La palabra debe tener exactamente 5 caracteres.");
} else {
    console.log("Total de caracteres: " + palabra.length);

    // Contamos usando expresiones regulares
    let mayusculas = (palabra.match(/[A-ZÁÉÍÓÚÑ]/g) || []).length;
    let minusculas = (palabra.match(/[a-záéíóúñ]/g) || []).length;
    let vocales = (palabra.match(/[aeiouáéíóúAEIOUÁÉÍÓÚ]/g) || []).length;
    let consonantes = (palabra.match(/[bcdfghjklmnñpqrstvwxyzBCDFGHJKLMNÑPQRSTVWXYZ]/g) || []).length;

    console.log("Mayúsculas: " + mayusculas);
    console.log("Minúsculas: " + minusculas);
    console.log("Vocales: " + vocales);
    console.log("Consonantes: " + consonantes);
}