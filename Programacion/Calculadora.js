const prompt = require('prompt-sync')();

console.log("=== CALCULADORA BÁSICA ===");

// 1. Pedimos los dos números
let num1 = parseFloat(prompt("Introduce el primer número: "));
let num2 = parseFloat(prompt("Introduce el segundo número: "));

// Validamos que hayan ingresado números válidos
if (isNaN(num1) || isNaN(num2)) {
    console.log("Error: Debes ingresar números válidos.");
} else {
    // 2. Pedimos la operación a realizar
    console.log("\nOperaciones disponibles: +, -, *, /");
    let operacion = prompt("Elige una operación (+, -, *, /): ");

    let resultado;
    let operacionValida = true;

    // 3. Evaluamos la operación elegida usando switch
    switch (operacion) {
        case "+":
            resultado = num1 + num2;
            break;
        case "-":
            resultado = num1 - num2;
            break;
        case "*":
            resultado = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                console.log("\nError: No se puede dividir entre cero.");
                operacionValida = false;
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            console.log("\nError: Operación no válida. Debes elegir +, -, * o /.");
            operacionValida = false;
    }

    // 4. Mostramos el resultado si la operación fue correcta
    if (operacionValida) {
        console.log(`\nResultado: ${num1} ${operacion} ${num2} = ${resultado}`);
    }
}