//Implementa una funcion reducirSecuencia(Numeros) que reciba un array de numeros enteros y devuelva un nuevo array tras aplicar las siguientes reglas 
//1. Recorre el array de izquierda a derecha compararando cada nuemero con el siguiente
//2. Si encuentra 2 numeros consecutivos iguales, sustituye esa posicion por su suma
//3. Cada vez que se realice una sustitucion, debes volver a empezar la comparacion
//4. El proceso finaliza cuando puedas recorrer el array sin realizar ningun cambio

function reducirSecuencia(Numeros) {
    let cambiosRealizados;

    do {
        cambiosRealizados = false;
        for (let i = 0; i < Numeros.length - 1; i++) {
            if (Numeros[i] === Numeros[i + 1]) {
                // Sustituir por la suma de los dos números iguales
                Numeros[i] = Numeros[i] + Numeros[i + 1];
                // Eliminar el siguiente número ya que ha sido sumado
                Numeros.splice(i + 1, 1);
                cambiosRealizados = true;
                break; // Volver a empezar la comparación desde el principio
            }
        }
    } while (cambiosRealizados);

    return Numeros;
}

// Ejemplo de uso
console.log(reducirSecuencia([1, 2, 2, 3, 3, 3])); // [1, 4,    9]  

