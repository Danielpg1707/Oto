// Implementa una funcion comprimirCadena(texto) que reciba una cadena de texto y devuelva una version comprimida contando las repeticiones consecutivas de cada caracter.
//1. Recorre la cadena contando cuantas veces seguidas aparece cada caracter 
//2. En el resultado, cada grupo de caracter iguales se representara como <caracter><cantidad> salvo que el caracter aparezca una vez, que no debe hacer nada
//3. Si la cadena esta vacia, el resultado es vacio

function comprimirCadena(texto) {
    if (texto.length === 0) {
        return "";
    }

    let resultado = "";
    let contador = 1;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === texto[i + 1]) {
            contador++;
        } else {
            resultado += texto[i];
            if (contador > 1) {
                resultado += contador;
            }
            contador = 1; // Reiniciar el contador para el siguiente caracter
        }
    }

    return resultado;
}

// Ejemplo de uso
console.log(comprimirCadena("aaabbc")); // "a3b2c"
console.log(comprimirCadena("abcd")); // "abcd"
console.log(comprimirCadena("")); // "" 