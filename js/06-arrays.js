//como declarar un array

const colores = []

const peliculas = ['DoomsDays', 'Los juegos del hambre',2026, true ,'Michael']
const pantalla = document.getElementById('pantalla') 
let textoHTML = ''

console.log(typeof('hola mundo'))
console.log('hola mundo'.length)
console.log(typeof(colores))
console.log(typeof(peliculas))
console.log(peliculas.length) //devuelve la cantidad de elementos de array

//mostrar el array
console.log(colores)
console.log(peliculas)

textoHTML = `<h1>Practica de arrays</h1>`
// textoHTML += peliculas // ❌ no mostramos el array de esta manera

//mostrar el array en el doc. HTML
textoHTML += `<ul class="list-group">`
for(let i=0; i < peliculas.length; i++){
    textoHTML +=  `<li class="list-group-item">${ peliculas[i] }</li>`
}
textoHTML += `</ul>`

//mando el html generado al documento
pantalla.innerHTML += textoHTML