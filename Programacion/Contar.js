//contar vocales
function contarVocales(cadena) {
    let contador = 0;
    const vocales = ['a', 'e', 'i', 'o', 'u'];
    
    for (let i = 0; i < cadena.length; i++) {
        if (vocales.includes(cadena[i].toLowerCase())) {
            contador++;
        }
    }
    
    return contador;
}

// Ejemplo de uso
const texto = "Hello, how are you?";
const numeroDeVocales = contarVocales(texto);
console.log(`El número de vocales en la cadena es: ${numeroDeVocales}`);