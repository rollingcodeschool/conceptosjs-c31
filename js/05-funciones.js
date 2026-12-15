// funcion tradicional
//funcion sin parametros

function saludar(){
    // todas las lineas de codigo que quiero que haga mi funcion
    console.log('Hola mundo 🌎')
    const prueba = 'hola'
    console.log(prueba)
}

// funcion con parametro
function saludarPersona(nombre , apellido = 'No definido'){
    console.log(`Hola ${apellido}, ${nombre}`)
}

//invocar o llamar a una funcion
saludar()

console.log('linea de ejemplo')

const nombrePersona = prompt('Ingresa un nombre')
const apellido = prompt('Ingresa un apellido')

saludarPersona(nombrePersona, apellido)
saludarPersona('Agustin', 'Romo')
saludarPersona('Rodrigo')