function calcularCociente(num1, num2) {
    // Excepción 1: Validar que los datos ingresados sean números válidos
    if (typeof num1 !== 'number' || typeof num2 !== 'number' || isNaN(num1) || isNaN(num2)) {
        return "Error: Ambos valores deben ser números válidos.";
    }

    // Excepción 2: División por cero
    if (num2 === 0) {
        return "Error: No se puede dividir entre cero.";
    }

    // Si pasa las validaciones, devuelve el cociente
    return num1 / num2;
}

// --- EJEMPLOS DE USO ---

console.log(calcularCociente(10, 2));   // Resultado: 5
console.log(calcularCociente(7, 0));    // Resultado: "Error: No se puede dividir entre cero."
console.log(calcularCociente(0, 5));    // Resultado: 0
console.log(calcularCociente(10, "a"));  // Resultado: "Error: Ambos valores deben ser números válidos."