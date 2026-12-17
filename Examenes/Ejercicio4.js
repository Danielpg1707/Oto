//Implementa una funcion invertirPalabras(texto) que reciba una cadena de rexto y devuelva una nueva cadena donde cada palabra este invertida pero manteniendo exactamente en su posicion original todos los espacios, numeros y signos de puntuacion
//1. se considera una palabra como una secuencia de letras consecutivas (mayusculas o minusculas)
//2. Cuaquier otro caracter debe permanencer intacto en su indice original
//3. No esta permitido usar split ni reverse ni expresiones regulares. resuelvelo recoriendo la cadena y manipulando los caracteres directamente

function invertirPalabras(texto) {
    let resultado = "";
    let palabra = "";

    for (let i = 0; i < texto.length; i++) {
        const char = texto[i];

        // Verificar si el caracter es una letra
        if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
            palabra += char; // Construir la palabra
        } else {
            // Si encontramos un caracter que no es letra, invertimos la palabra acumulada
            resultado += invertirCadena(palabra);
            resultado += char; // Agregar el caracter no letra al resultado
            palabra = ""; // Reiniciar la palabra
        }
    }

    // Invertir la última palabra si existe
    resultado += invertirCadena(palabra);

    return resultado;
}

// Función auxiliar para invertir una cadena
function invertirCadena(cadena) {
    let invertida = "";
    for (let i = cadena.length - 1; i >= 0; i--) {
        invertida += cadena[i];
    }
    return invertida;
}

// Ejemplo de uso
console.log(invertirPalabras("Hola, mundo!")); // "aloH, odnum!"
console.log(invertirPalabras("123 abc 456")); // "123 cba 456"
console.log(invertirPalabras("")); // ""    