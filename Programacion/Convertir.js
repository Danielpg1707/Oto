//Funcion que reciba un string de cualquier tipo y convierta la primera letra de cada palabra en mayuscula y el resto en minuscula
function convertirPrimeraLetraMayuscula(cadena) {
    // Dividimos la cadena en palabras usando el espacio como separador
    const palabras = cadena.split(' ');
    
    // Iteramos sobre cada palabra y aplicamos la transformación
    const palabrasConvertidas = palabras.map(palabra => {
        if (palabra.length > 0) {
            return palabra[0].toUpperCase() + palabra.slice(1).toLowerCase();
        }
        return palabra; // Retornamos la palabra tal cual si está vacía
    });
    
    // Unimos las palabras convertidas de nuevo en una cadena
    return palabrasConvertidas.join(' ');
}

// Ejemplo de uso
const texto = "hola mundo, esto es un EJEMPLO.";
const resultado = convertirPrimeraLetraMayuscula(texto);
console.log(resultado); // Salida: "Hola Mundo, Esto Es Un Ejemplo."        