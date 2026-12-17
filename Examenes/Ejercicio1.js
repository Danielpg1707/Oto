//Crea una funcion que reciba un string como parametro y lo analice. Este string sera tratado como una contrseña y sera valida o invalida dependiendo de lo siguiente
//1. Debe tener al menos una longitud de minima 8 caracteres
//2. Debe contener al menos una letra mayuscula y un numero
//3. No debe contener espacios en blanco

function validarContrasena(contrasena) {
    // Verificar longitud mínima
    if (contrasena.length < 8) {
        return "Contraseña inválida: debe tener al menos 8 caracteres.";
    }

    // Verificar que contenga al menos una letra mayúscula y un número
    const tieneMayuscula = /[A-Z]/.test(contrasena);
    const tieneNumero = /[0-9]/.test(contrasena);

    if (!tieneMayuscula || !tieneNumero) {
        return "Contraseña inválida: debe contener al menos una letra mayúscula y un número.";
    }

    // Verificar que no contenga espacios en blanco
    if (/\s/.test(contrasena)) {
        return "Contraseña inválida: no debe contener espacios en blanco.";
    }

    return "Contraseña válida.";
}

// Ejemplo de uso
console.log(validarContrasena("MiContraseña1")); // Contraseña válida.
console.log(validarContrasena("miclave")); // Contraseña inválida: debe tener al menos 8 caracteres.
console.log(validarContrasena("MiClave")); // Contraseña inválida: debe contener al menos una letra mayúscula y un número.
console.log(validarContrasena("Mi Clave1")); // Contraseña inválida: no debe contener espacios en blanco.   