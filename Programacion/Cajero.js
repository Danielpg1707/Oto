//Al ejecutar el progarama se solicita el nombre de usurartio y el saldo inical va ser de 250€, cuando los oejecutadmos no aparece 4 opciones consultar saldo, ingresar dinero, retirar dinero y salir del programa, cuando el usuario seleccione una de las opciones se ejecutara la opcion correspondient 1 mostrara saldo, 2 ingresar cantidad, 3 retirar cantiadad y 4 salir de programa

const prompt = require('prompt-sync')();

// Configuración inicial del cajero
const PIN_CORRECTO = "1234"; // Puedes cambiar este PIN por el que quieras
let saldo = 250;

console.log("=== BIENVENIDO AL CAJERO AUTOMÁTICO ===");

// 1. Solicitar nombre de usuario
let usuario = prompt("Ingrese su nombre de usuario: ");

// 2. Validación de PIN (Máximo 3 intentos)
let intentosPin = 0;
let pinCorrecto = false;

while (intentosPin < 3 && !pinCorrecto) {
    let pinIngresado = prompt("Ingrese su código PIN: ");
    
    if (pinIngresado === PIN_CORRECTO) {
        pinCorrecto = true;
    } else {
        intentosPin++;
        console.log(`PIN incorrecto. Te quedan ${3 - intentosPin} intento(s).\n`);
    }
}

// Si no acertó el PIN, el programa finaliza aquí
if (!pinCorrecto) {
    console.log("Has superado el número de intentos. Acceso bloqueado.");
} else {
    // 3. Menú principal del cajero
    let opcion = "";

    console.log(`\n¡Hola ${usuario}! Acceso concedido.`);

    while (opcion !== "4") {
        console.log("\n----------------------------------");
        console.log("SELECCIONE UNA OPCIÓN:");
        console.log("1. Consultar saldo");
        console.log("2. Ingresar dinero");
        console.log("3. Retirar dinero");
        console.log("4. Salir del programa");
        console.log("----------------------------------");

        opcion = prompt("Opción (1-4): ");

        switch (opcion) {
            case "1":
                // Mostrar saldo actual
                console.log(`\nTu saldo actual es: ${saldo.toFixed(2)}€`);
                break;

            case "2":
                // Ingresar dinero
                let ingreso = parseFloat(prompt("Ingrese la cantidad a depositar: "));

                if (isNaN(ingreso) || ingreso <= 0) {
                    console.log("Error: La cantidad ingresada debe ser un número positivo.");
                } else {
                    saldo += ingreso;
                    console.log(`Has ingresado ${ingreso.toFixed(2)}€. Tu nuevo saldo es: ${saldo.toFixed(2)}€`);
                }
                break;

            case "3":
                // Retirar dinero con comisión por cada 12€
                let retiro = parseFloat(prompt("Ingrese la cantidad a retirar: "));

                if (isNaN(retiro) || retiro <= 0) {
                    console.log("Error: La cantidad a retirar debe ser un número positivo.");
                } else {
                    // Cálculo de la comisión: 1€ por cada 12€ retirados (usando Math.floor)
                    let comision = Math.floor(retiro / 12);
                    let totalADescontar = retiro + comision;

                    if (totalADescontar > saldo) {
                        console.log(`Fondos insuficientes.`);
                        console.log(`Intentas retirar: ${retiro}€ + ${comision}€ (comisión) = ${totalADescontar}€`);
                        console.log(`Tu saldo actual es: ${saldo.toFixed(2)}€`);
                    } else {
                        saldo -= totalADescontar;
                        console.log(`\nHas retirado: ${retiro.toFixed(2)}€`);
                        console.log(`Comisión aplicada (1€ por cada 12€): ${comision.toFixed(2)}€`);
                        console.log(`Total descontado de tu cuenta: ${totalADescontar.toFixed(2)}€`);
                        console.log(`Tu nuevo saldo es: ${saldo.toFixed(2)}€`);
                    }
                }
                break;

            case "4":
                // Salir del programa
                console.log(`\nGracias por usar el cajero automático, ${usuario}. ¡Hasta pronto!`);
                break;

            default:
                console.log("Opción no válida. Por favor, seleccione un número del 1 al 4.");
        }
    }
}


