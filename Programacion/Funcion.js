//Funcion que reciba 2 cadenas como parametro (string1, string2) y devuelva 2 cadenas (out1, out2)
//Out1: Todos los caracteres presentes en string1 pero no en string2
//Out2: Todos los caracteres presentes en string2 pero no en string1
function compararCadenas(string1, string2) {
    let out1 = "";
    let out2 = "";

    // Crear un conjunto de caracteres únicos de string2 para comparación
    const setString2 = new Set(string2);

    // Encontrar caracteres en string1 que no están en string2
    for (let char of string1) {
        if (!setString2.has(char)) {
            out1 += char;
        }
    }

    // Crear un conjunto de caracteres únicos de string1 para comparación
    const setString1 = new Set(string1);

    // Encontrar caracteres en string2 que no están en string1
    for (let char of string2) {
        if (!setString1.has(char)) {
            out2 += char;
        }
    }

    return [out1, out2];
}

// Ejemplo de uso
let cadena1 = "hola mundo";
let cadena2 = "mundo feliz";
let [resultado1, resultado2] = compararCadenas(cadena1, cadena2);
console.log(`Caracteres en "${cadena1}" pero no en "${cadena2}": ${resultado1}`);
console.log(`Caracteres en "${cadena2}" pero no en "${cadena1}": ${resultado2}`);