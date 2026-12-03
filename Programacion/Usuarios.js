// Comprobar usuario y contraseña (3 usuarios registrados)


// 1. Base de datos sencilla con los 3 usuarios y sus contraseñas
const usuarios = {
    "admin": "Admin1234$",
    "juan": "JuanPass123",
    "maria": "Maria2026$"
};

// 2. Pedimos primero el nombre de usuario
let usuarioIngresado = prompt("Introduce tu usuario: ");

// 3. Comprobamos si el usuario existe
if (!usuarios[usuarioIngresado]) {
    console.log("El usuario introducido no existe. Acceso denegado.");
} else {
    // Si el usuario existe, se le otorgan máximo 3 intentos para la contraseña
    let claveCorrecta = usuarios[usuarioIngresado];
    let accesoConcedido = false;

    for (let i = 0; i < 3; i++) {
        let clave = prompt(`Introduce la contraseña para ${usuarioIngresado}: `);

        if (clave === claveCorrecta) {
            console.log(`\n¡Acceso concedido! Bienvenido/a, ${usuarioIngresado}.`);
            accesoConcedido = true;
            break; // Sale del bucle porque la clave fue correcta
        } else {
            let intentosRestantes = 2 - i;
            if (intentosRestantes > 0) {
                console.log(`Contraseña incorrecta. Te quedan ${intentosRestantes} intento(s).\n`);
            } else {
                console.log("Contraseña incorrecta.");
            }
        }
    }

    if (!accesoConcedido) {
        console.log("\nHas superado el número máximo de intentos. Cuenta bloqueada.");
    }
}
