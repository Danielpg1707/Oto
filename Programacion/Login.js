//Login de usuarios y salida de la aplicacion con 3 error de intentos
const prompt = require('prompt-sync')();

const usuarios = {
    "usuario1": "contraseña1",
    "usuario2": "contraseña2",
    "usuario3": "contraseña3"
};

const usuarioIngresado = prompt("Ingrese su nombre de usuario: ");
const contraseñaIngresada = prompt("Ingrese su contraseña: ");

if (usuarios[usuarioIngresado] && usuarios[usuarioIngresado] === contraseñaIngresada) {
    console.log("¡Inicio de sesión exitoso!");
} else {
    console.log("Nombre de usuario o contraseña incorrectos.");
}