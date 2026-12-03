

const prompt = require('prompt-sync')();

//Recorrer una cadena y eliminar los espacios de salida
function eliminarEspacios(cadena) {
    let resultado = "";
    for (let i = 0; i < cadena.length; i++) {
        if (cadena[i] !== " ") {
            resultado += cadena[i];
        }
    }
    return resultado;
}

// Ejemplo de uso
const cadenaConEspacios = prompt("Introduce una cadena con espacios: ");
const cadenaSinEspacios = eliminarEspacios(cadenaConEspacios);
console.log(`Cadena sin espacios: ${cadenaSinEspacios}`);

//Hacer un cuadrado de astericos de 4x4
function dibujarCuadradoAsteriscos(tamano) {
    for (let i = 0; i < tamano; i++) {
        let fila = "";
        for (let j = 0; j < tamano; j++) {
            fila += "* ";
        }
        console.log(fila.trim());
    }
}

// Ejemplo de uso
const tamanoCuadrado = 4;
console.log(`Cuadrado de asteriscos de ${tamanoCuadrado}x${tamanoCuadrado}:`);
dibujarCuadradoAsteriscos(tamanoCuadrado);

//Hacer un cuadrado vacio por dentro y 4x4
function dibujarCuadradoVacio(tamano) {
    for (let i = 0; i < tamano; i++) {
        let fila = "";
        for (let j = 0; j < tamano; j++) {
            if (i === 0 || i === tamano - 1 || j === 0 || j === tamano - 1) {
                fila += "* ";
            } else {
                fila += "  ";
            }
        }
        console.log(fila.trim());
    }
}

// Ejemplo de uso
console.log(`Cuadrado vacío de asteriscos de ${tamanoCuadrado}x${tamanoCuadrado}:`);
dibujarCuadradoVacio(tamanoCuadrado);