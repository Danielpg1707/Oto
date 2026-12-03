//Generar numero de decimal a binario
function decimalABinario(decimal) {
    if (decimal < 0) {
        return "El número debe ser positivo.";
    }
    let binario = "";
    while (decimal > 0) {
        binario = (decimal % 2) + binario;
        decimal = Math.floor(decimal / 2);
    }
    return binario || "0"; // Retorna "0" si el número es 0
}

// Ejemplo de uso
let numeroDecimal = 10;
let numeroBinario = decimalABinario(numeroDecimal);
console.log(`El número decimal ${numeroDecimal} en binario es: ${numeroBinario}`);  