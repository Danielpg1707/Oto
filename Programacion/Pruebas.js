//Envio Express

const prompt = require("prompt-sync")();

let user = prompt("Ingrese su nombre de usuario: ");
let peso = parseFloat(prompt("Ingrese su peso en kg: "));
let urgente = prompt("Ingrese si es urgente (Si/No): ").toLowerCase().trim();

// 1. Validación del peso
if (isNaN(peso) || peso <= 0) {
    console.log("Error: El peso debe ser un número válido mayor a 0.");
} else {
    let tarifaBase = 0;

    // 2. Comprobación correcta de rangos numéricos con if/else if
    if (peso < 2) {
        tarifaBase = 5;
    } else if (peso <= 5) {
        tarifaBase = 10;
    } else if (peso <= 10) {
        tarifaBase = 18;
    } else {
        tarifaBase = 25;
    }

    // 3. Suplemento por urgencia
    let suplemento = 0;
    let esUrgente = (urgente === "si" || urgente === "sí");

    if (esUrgente) {
        suplemento = 8;
    }

    // 4. Cálculo del total final
    let total = tarifaBase + suplemento;

    // 5. Salida formateada con Template Literals correctos
    console.log("\n--- RESUMEN DEL ENVÍO ---");
    console.log(`Usuario: ${user}`);
    console.log(`Peso del equipaje: ${peso.toFixed(2)} kg`);
    console.log(`Tipo de envío: ${esUrgente ? "Urgente (+8€)" : "Estándar"}`);
    console.log(`Precio final: ${total.toFixed(2)}€`);
}