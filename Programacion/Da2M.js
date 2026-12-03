function dividirMayorEntreMenor(num1, num2) {
    // Excepción 1: Validar que ambos sean números válidos
    if (typeof num1 !== 'number' || typeof num2 !== 'number' || isNaN(num1) || isNaN(num2)) {
        return "Error: Ambos valores deben ser números válidos.";
    }

    // Excepción 2: Si ambos son 0, la división no está definida (0 / 0)
    if (num1 === 0 && num2 === 0) {
        return "Error: No se puede dividir 0 entre 0.";
    }

    // 1. Identificar cuál es el mayor y cuál el menor
    let mayor = Math.max(num1, num2);
    let menor = Math.min(num1, num2);

    // Excepción 3: Evitar dividir entre cero si el menor resulta ser 0
    if (menor === 0) {
        return "Error: El número menor es cero y no se puede dividir entre cero.";
    }

    // 2. Realizar la división (mayor / menor)
    return mayor / menor;
}

// --- EJEMPLOS DE USO ---

console.log(dividirMayorEntreMenor(2, 10));  // Resultado: 5 (divide 10 / 2)
console.log(dividirMayorEntreMenor(10, 2));  // Resultado: 5 (divide 10 / 2)
console.log(dividirMayorEntreMenor(5, 0));   // Resultado: "Error: El número menor es cero..."
console.log(dividirMayorEntreMenor(-4, -20)); // Resultado: 0.2 (el mayor es -4 y el menor es -20 -> -4 / -20)