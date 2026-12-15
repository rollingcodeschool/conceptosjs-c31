// funcion tradicional
//funcion sin parametros
function saludar() {
  // todas las lineas de codigo que quiero que haga mi funcion
  console.log("Hola mundo 🌎");
  const prueba = "hola";
  console.log(prueba);
}

// funcion con parametro
function saludarPersona(nombre, apellido = "No definido") {
  console.log(`Hola ${apellido}, ${nombre}`);
}

//funciones que retornan un valor
// function sumar(numero1, numero2){
//     const resultado = numero1 + numero2
//     return resultado
//     //nunca se ejecuta nada de lo que este debajo del return
// }

// arrow functions o funcion en forma de flecha

// const sumar = (numero1, numero2) => {
//   const resultado = numero1 + numero2;
//   return resultado;
// };

const sumar = (numero1, numero2) => numero1 + numero2;


//invocar o llamar a una funcion
saludar();

console.log("linea de ejemplo");

const nombrePersona = prompt("Ingresa un nombre");
const apellido = prompt("Ingresa un apellido");

saludarPersona(nombrePersona, apellido);
saludarPersona("Agustin", "Romo");
saludarPersona("Rodrigo");

const numero1 = Number(prompt("Ingresa el primer número"));
const numero2 = Number(prompt("Ingresa el segundo número"));

// const respuesta = sumar(numero1, numero2)

// console.log(`El primer número ingresado es: ${numero1}, el segundo número  es: ${numero2}, el resultado de la suma es: ${respuesta}`)

console.log(
  `El primer número ingresado es: ${numero1}, el segundo número  es: ${numero2}, el resultado de la suma es: ${sumar(numero1, numero2)}`,
);
