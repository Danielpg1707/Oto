// 1,2,3,4,5 dia laborable y 6,7 fin de semana

const prompt = require('prompt-sync')();


let dia = prompt("Introduce un número de día (1-7): ");

switch (dia) {
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
        console.log("Es un día laborable");
        break;
    case "6":
    case "7":
        console.log("Es fin de semana");
        break;
    default:
        console.log("Día no válido");
}