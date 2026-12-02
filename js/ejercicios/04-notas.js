//Creá un programa en JavaScript que evalúe la calificación de un estudiante y determine si aprobó o no la materia.
// se aprueba con 6 

const nota = parseInt(prompt('Ingresa una nota del 1 al 10'))
console.log(nota)

// if(nota >= 6){
//     console.log('Aprobaste 😁')
// } else{
//      console.log('Desaprobaste 😅')
// }

//Operador ternario ? :

// (condicion logica)? que hacer si se cumple la condicion : que hacer si se NO cumple la condicion

// const respuesta = (nota >= 6)? 'Aprobaste 😁' :  'Desaprobaste 😅'

// console.log(respuesta)

console.log((nota >= 6)? 'Aprobaste 😁':  'Desaprobaste 😅')
