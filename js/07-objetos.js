//notacion literal POO
//usuario: nombre, apellido, email, estado, github, tel
//crear un objeto vacio
const usuario = {}

//declarar un objeto con datos
const titulo = 'DoomsDay'

const pelicula = {
    //propiedades => clave: valor
    cod: 123,
    nombre: titulo,
    fecha: '17 de dic. de 2026',
    actores: ['Robert Downey jr', 'Chris Evans', 'Patrick Stewart' ],
    duracion: '2h 45m',
    //metodos
    reproducir: function (){
        console.log(`Reproduciendo ▶️`)
    },
    detener: ()=>{
        console.log(`Detener pelicula ⏹️`)
    }
}

