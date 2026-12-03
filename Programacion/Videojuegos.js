//determinar el rango de un jugadro despuezs de terminar una partida, datos nombre, puntuacion 1000, enemigos derrotatos y un boleanoa a la mision final, la partida se considerrar es falsa si es infeiror a cero o es mas de 1000 o si enel nivel de enimogs es negativo y da erro, rango legenda: completar la  mision final, consiguir al menos 900 puntos y derrotar al menos 20 enemigos, rango experto al menos 700 puntos al menos 10 enemigos o mas abuelo 400 puntos rango novato niguno de las condiciones anteriores, mensaje final con todos los datos, al termianl el proyecto si se completa la mision final se bonificara con 100 al menos que nos pasemos de fil y otro pequeña modificon que falta para obtener el soiguiente rango 

const prompt = require('prompt-sync')();

// 1. Entrada de datos
let nombre = prompt("Nombre del jugador: ");
let puntuacion = parseFloat(prompt("Puntuación obtenida: "));
let enemigos = parseInt(prompt("Enemigos derrotados: "));
let misionFinalInput = prompt("¿Completó la misión final? (si/no): ").toLowerCase().trim();

let misionFinal = (misionFinalInput === "si" || misionFinalInput === "sí");

// 2. Validaciones de la partida
if (isNaN(puntuacion) || isNaN(enemigos)) {
    console.log("\n Error: Debes ingresar números válidos para puntuación y enemigos.");
} else if (puntuacion < 0 || puntuacion > 1000) {
    console.log("\n Error: La partida no es válida. La puntuación no puede ser inferior a 0 ni superior a 1000.");
} else if (enemigos < 0) {
    console.log("\n Error: El nivel/número de enemigos derrotados no puede ser negativo.");
} else {

    // 3. Aplicar bonificación por misión final
    // (Se suman 100 puntos sin superar el límite de 1000)
    let puntuacionOriginal = puntuacion;
    if (misionFinal) {
        puntuacion = Math.min(1000, puntuacion + 100);
    }

    // 4. Determinar Rango y Cálculo de requisitos faltantes para el siguiente rango
    let rango = "";
    let mensajeSiguienteRango = "";

    // Evaluación de rangos desde el más alto hasta el más bajo
    if (misionFinal && puntuacion >= 900 && enemigos >= 20) {
        rango = "Leyenda";
        mensajeSiguienteRango = "¡Felicidades! Has alcanzado el rango máximo.";
    } else if (puntuacion >= 700 && enemigos >= 10) {
        rango = "Experto";
        
        // Requisitos para subir a 'Leyenda'
        let faltanPuntos = Math.max(0, 900 - puntuacion);
        let faltanEnemigos = Math.max(0, 20 - enemigos);
        let faltaMision = !misionFinal ? "completar la misión final" : "";

        let detalles = [];
        if (faltanPuntos > 0) detalles.push(`${faltanPuntos} puntos`);
        if (faltanEnemigos > 0) detalles.push(`${faltanEnemigos} enemigos`);
        if (faltaMision !== "") detalles.push(faltaMision);

        mensajeSiguienteRango = `Para subir al rango Leyenda te falta: ${detalles.join(", ")}.`;
    } else if (puntuacion >= 400) {
        rango = "Abuelo";

        // Requisitos para subir a 'Experto'
        let faltanPuntos = Math.max(0, 700 - puntuacion);
        let faltanEnemigos = Math.max(0, 10 - enemigos);

        let detalles = [];
        if (faltanPuntos > 0) detalles.push(`${faltanPuntos} puntos`);
        if (faltanEnemigos > 0) detalles.push(`${faltanEnemigos} enemigos`);

        mensajeSiguienteRango = `Para subir al rango Experto te falta: ${detalles.join(", ")}.`;
    } else {
        rango = "Novato";

        // Requisitos para subir a 'Abuelo'
        let faltanPuntos = 400 - puntuacion;
        mensajeSiguienteRango = `Para subir al rango Abuelo te falta: ${faltanPuntos} puntos.`;
    }

    // 5. Mensaje final con todos los datos
    console.log("\n========================================");
    console.log("       RESUMEN DE LA PARTIDA            ");
    console.log("========================================");
    console.log(`Jugador:               ${nombre}`);
    console.log(`Puntuación Inicial:    ${puntuacionOriginal}`);
    console.log(`Misión Final:          ${misionFinal ? "Sí (+100 bonificación)" : "No"}`);
    console.log(`Puntuación Final:      ${puntuacion}`);
    console.log(`Enemigos Derrotados:   ${enemigos}`);
    console.log(`Rango Obtenido:        ${rango}`);
    console.log("----------------------------------------");
    console.log(`Siguiente Rango:       ${mensajeSiguienteRango}`);
    console.log("========================================\n");
}