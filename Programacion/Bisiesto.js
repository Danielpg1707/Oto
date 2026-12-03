function esBisiesto(anio) {
    // Es divisible entre 4 Y NO entre 100, O es divisible entre 400
    if ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0) {
        return true;  // Es bisiesto
    } else {
        return false; // No es bisiesto
    }
}

// --- EJEMPLOS DE USO ---
console.log(esBisiesto(2024)); // true
console.log(esBisiesto(2026)); // false
console.log(esBisiesto(2000)); // true (divisible por 400)
console.log(esBisiesto(1900)); // false (divisible por 100 pero no por 400)

