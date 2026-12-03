//Comprobar contraseña si es correcta

const prompt = require('prompt-sync')();

const claveCorrecta = "Abc1234$"; // Cambia esto por la contraseña que desees utilizar

for (let i = 0; i < 3; i++) {
    let clave = prompt("Introduce la contraseña: ");

    if (clave === claveCorrecta) {
        console.log("¡Acceso concedido!");
        break; // Sale del bucle porque acertó
    } else {
        console.log("Contraseña incorrecta.");
    }
}