//mi primer programa en JavaScript
/*comentario de varias lineas*/

//Const - variable que no cambia su valor: Const PI: 3.1416
//Var - variable que puede cambiar su valor: Var nombre = "Juan";
//Let - variable que puede cambiar su valor pero solo dentro de un bloque: Let edad = 30;

const prompt = require('prompt-sync')();

console.log("Hola Mundo");

var may_edad="Si"
var numero=10
console.log(numero)
if(may_edad=="Si"){
    var numero=20;
}
else{
    numero=30}

var may_edad="Si"
var numero=8
console.log(numero)
if(may_edad=="Si"){
    let numero=18;
}
else{
    numero=3}

//Sting - cadena de texto: var nombre = "Juan";
//Number - numero: var edad = 30;
//Boolean - verdadero o falso: var mayor_edad = true;
//Null,null,NULL - valor nulo: var nombre = null;
//Undefined - valor indefinido: var nombre;
//Object - objeto: var persona = {nombre: "Juan", edad: 30};

//typeof - operador que devuelve el tipo de dato de una variable: var nombre = "Juan"; console.log(typeof nombre); //string

//Hoisting - elevación de variables y funciones: var nombre = "Juan"; console.log(nombre); 

//Scope - alcance de las variables: var nombre = "Juan"; function saludar() { var nombre = "Pedro"; console.log(nombre); } saludar(); console.log(nombre);

let nombre; typeof (nombre)
console.log("Tipo de dato de nombre:", typeof nombre);

let edad = 30;
console.log("Tipo de dato de edad:", typeof edad);

let mayor_edad = false;
console.log("Tipo de dato de mayor_edad:", typeof mayor_edad);

let persona = {nombre: "Juan", edad: 30};
console.log("Tipo de dato de persona:", typeof persona);

let prensa = null;
console.log("Tipo de dato de prensa:", typeof prensa);

var name = "Daniel";
var age = 22;
var email = "daniel@example.com";
var isStudent = true;

console.log("Name: " + name);
console.log("Age: " + age);
console.log("Email: " + email);
console.log("Is Student: " + isStudent);

var person = {
    name: name,
    age: age,
    email: email,
    isStudent: isStudent
};

//parseInt() - convierte un string a un número entero: var numero = parseInt("10"); //10
//parseFloat() - convierte un string a un número decimal: var numero = parseFloat("10.5"); //10.5
//toString() - convierte un número a un string: var numero = 10; var str = numero.toString(); //"10"
//toFixed() - redondea un número a un número específico de decimales: var numero = 10.5678; var redondeado = numero.toFixed(2); //10.57

var numero1 = "10";
var numero2 = "20";

var suma = parseInt(numero1) + parseInt(numero2);
console.log("Suma: " + suma);

var numero3 = "10.5";
var numero4 = "20.3";

var sumaDecimal = parseFloat(numero3) + parseFloat(numero4);
console.log("Suma Decimal: " + sumaDecimal);

var numero5 = 10;
var strNumero5 = numero5.toString();
console.log("Número a String: " + strNumero5);

var numero6 = 10.5678;
var redondeado = numero6.toFixed(2);
console.log("Número redondeado: " + redondeado);

//prompt() - muestra un cuadro de diálogo que solicita al usuario que ingrese un valor: var nombre = prompt("Ingrese su nombre:");
//alert() - muestra un cuadro de diálogo con un mensaje: alert("Hola Mundo");
//confirm() - muestra un cuadro de diálogo con un mensaje y dos botones: confirm("¿Está seguro?");

var nombreUsuario = prompt("Ingrese su nombre:");
// ✅ Correcto en Node.js
console.log("Hola " + nombreUsuario + "! Bienvenido al programa.");
// ✅ Opción simple preguntando un texto (por ejemplo 's' o 'n')
var respuesta = prompt("¿Desea continuar? (s/n): ");
var confirmacion = respuesta.toLowerCase() === 's';
if (confirmacion) {
    console.log("El usuario desea continuar.");
} else {
    console.log("El usuario no desea continuar.");
}   

//Operadores aritméticos: +, -, *, /, %, ++, --
var a = 10;
var b = 3;

console.log("Suma: " + (a + b));
console.log("Resta: " + (a - b));
console.log("Multiplicación: " + (a * b));
console.log("División: " + (a / b));
console.log("Módulo: " + (a % b));

var c = 5;
c++;
console.log("Incremento: " + c);
c--;
console.log("Decremento: " + c);

//Operadores de comparación: ==, ===, !=, !==, >, <, >=, <=
var x = 10;
var y = "10";

console.log("Igualdad (==): " + (x == y)); // true
console.log("Igualdad estricta (===): " + (x === y)); // false
console.log("Desigualdad (!=): " + (x != y));
console.log("Desigualdad estricta (!==): " + (x !== y));
console.log("Mayor que (>): " + (x > y));
console.log("Menor que (<): " + (x < y));
console.log("Mayor o igual que (>=): " + (x >= y));
console.log("Menor o igual que (<=): " + (x <= y));

//Operadores lógicos: &&, ||, !
var p = true;
var q = false;

console.log("AND (&&): " + (p && q)); // false
console.log("OR (||): " + (p || q)); // true
console.log("NOT (!): " + (!p)); // false

//function - bloque de código que realiza una tarea específica: function saludar() { console.log("Hola Mundo"); }
function saludar() {
    console.log("Hola Mundo");
}
saludar();

//return - devuelve un valor desde una función: function sumar(a, b) { return a + b; }
function sumar(a, b) {
    return a + b;
}
var resultado = sumar(5, 10);
console.log("Resultado de la suma: " + resultado);

//if - estructura de control que ejecuta un bloque de código si se cumple una condición: if (edad >= 18) { console.log("Eres mayor de edad"); }
var edadUsuario = parseInt(prompt("Ingrese su edad:"));
if (edadUsuario >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}

var dia = prompt("Ingrese un día de la semana:").toLowerCase();

//switch - estructura de control que ejecuta un bloque de código según el valor de una variable:
//Case - define un caso dentro de un switch: case "lunes": console.log("Hoy es lunes"); break;
//break - termina la ejecución de un caso dentro de un switch: case "lunes": console.log("Hoy es lunes"); break;

switch (dia) {
    case "lunes":
        console.log("Hoy es lunes");
        break;
    case "martes":
        console.log("Hoy es martes");
        break;
    case "miércoles":
    case "miercoles": // También captura si no ponen tilde
        console.log("Hoy es miércoles");
        break;
    case "jueves":
        console.log("Hoy es jueves");
        break;
    case "viernes":
        console.log("Hoy es viernes");
        break;
    case "sábado":
    case "sabado":
        console.log("Hoy es sábado");
        break;
    case "domingo":
        console.log("Hoy es domingo");
        break;
    default:
        console.log("Día no válido");
}

//use strict - modo estricto que ayuda a escribir código más seguro y evitar errores: "use strict"; var nombre = "Juan"; // Sin "use strict", esto sería válido, pero con "use strict" lanzará un error si no se declara la variable correctamente.
"use strict";
var Japon = "Tokio"; // Sin "use strict", esto sería válido, pero con "use strict" lanzará un error si no se declara la variable correctamente.
console.log("Nombre: " + Japon);   

//ordenar de mayor a menor con prompt-sync

// 1. Pedir los números al usuario
let entrada = prompt("Ingresa números separados por comas (ej: 5, 12, 3, 89, 1): ");

// 2. Convertir el texto introducido en un array de números
let numeros = entrada
  .split(",") // Separa el texto por cada coma
  .map(num => parseFloat(num.trim())) // Limpia espacios y convierte a número
  .filter(num => !isNaN(num)); // Descarta entradas que no sean números válidos

// 3. Ordenar de mayor a menor usando sort()
numeros.sort((a, b) => b - a);

// 4. Mostrar el resultado
console.log("\nNúmeros ordenados de mayor a menor:");
console.log(numeros.join(", "));

//isNaN() - función que determina si un valor es NaN (Not-a-Number): var numero = "abc"; console.log(isNaN(numero)); // true
var numero = "abc";
console.log("¿Es NaN?: " + isNaN(numero)); // true

//toupperCase() - método que convierte una cadena de texto a mayúsculas: var texto = "hola"; console.log(texto.toUpperCase()); // "HOLA"
var texto = "hola";
console.log("Texto en mayúsculas: " + texto.toUpperCase()); // "HOLA"

//tolowerCase() - método que convierte una cadena de texto a minúsculas: var texto = "HOLA"; console.log(texto.toLowerCase()); // "hola"
var texto2 = "HOLA";
console.log("Texto en minúsculas: " + texto2.toLowerCase()); // "hola"

