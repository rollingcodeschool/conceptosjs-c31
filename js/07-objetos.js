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
        console.log(this)
        console.log(`Reproduciendo la peli: ${this.nombre} ▶️`)
    },
    detener: ()=>{
        console.log(this)
        console.log(`Detener pelicula ⏹️`)
    }
}

const pantalla = document.getElementById('pantalla')
let textoHTML = `<h1>Practica de objetos</h1>`

//mostrar el objeto
console.log(usuario)
console.log(pelicula)

//textoHTML += pelicula esta forma no funciona para enviar al doc. html mi objeto
//mostrar las propiedades de un objeto

textoHTML += `<p>Pelicula: ${ pelicula.nombre }</p>`
textoHTML += `<p>Fecha de estreno: ${ pelicula.fecha }</p>`
textoHTML += `<p>Duración: ${ pelicula['duracion'] }</p>`
textoHTML += `<p>Duración: ${ pelicula['duración'] }</p>`
textoHTML += `<p>Estado: ${ pelicula['estado'] }</p>`

//agregar una propiedad al objeto
pelicula.estado = true
textoHTML += `<p>Estado: ${ pelicula['estado'] }</p>`

//modificar una propiedad del objeto
pelicula.estado = false
textoHTML += `<p>Estado: ${ pelicula['estado'] }</p>`

//borrar una propiedad del objeto
delete pelicula.estado
textoHTML += `<p>Estado: ${ pelicula['estado'] }</p>`

//usar o implementar los métodos de un objeto
pelicula.reproducir()
pelicula.detener()

console.log(this)

pantalla.innerHTML = textoHTML 
