//Hacer un programa sin tolowercase y con codigo ASCII

function contarVocales(cadena) {
    let contador = 0;
    const vocales = [65, 69, 73, 79, 85, 97, 101, 105, 111, 117]; // Códigos ASCII para vocales

    for (let i = 0; i < cadena.length; i++) {
        if (vocales.includes(cadena.charCodeAt(i))) {
            contador++;
        }
    }

    return contador;
}