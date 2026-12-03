//Funcion que me permita comprobar si un numero es Armstrong
function esArmstrong(numero) {
    // Convertimos el número a cadena para poder iterar sobre sus dígitos
    const digitos = numero.toString();
    const cantidadDigitos = digitos.length;
    
    // Calculamos la suma de los dígitos elevados a la potencia de la cantidad de dígitos
    let suma = 0;
    for (let i = 0; i < cantidadDigitos; i++) {
        suma += Math.pow(parseInt(digitos[i]), cantidadDigitos);
    }
    
    // Comparamos la suma con el número original
    return suma === numero;
}

// Ejemplo de uso
const numero = 153;
if (esArmstrong(numero)) {
    console.log(`${numero} es un número Armstrong.`);
} else {
    console.log(`${numero} no es un número Armstrong.`);
}   