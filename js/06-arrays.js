const mostrarPeliculas = (titulo) => {
  textoHTML += `<h2>${titulo} - (${peliculas.length})</h2>`;
  textoHTML += `<ul class="list-group">`;
  for (let i = 0; i < peliculas.length; i++) {
    textoHTML += `<li class="list-group-item">${peliculas[i]}</li>`;
  }
  textoHTML += `</ul>`;
};
//como declarar un array
const colores = [];
//"Zootopia 2",  "La Odisea",  "Intensamente 2",  "El rey león" 

const peliculas = [
  "DoomsDays",
  "Los juegos del hambre",
  2026,
  true,
  "Michael",
  "Vengadores: Endgame", // 2019
  "Spider-Man: Un nuevo día", // 2026
  "Avatar: El camino del agua", // 2022
  "Ne Zha 2", // 2025
  "Vengadores: Infinity War", // 2018
  "Spider-Man: Sin camino a casa", // 2021
];
const pantalla = document.getElementById("pantalla");
let textoHTML = "";

console.log(typeof "hola mundo");
console.log("hola mundo".length);
console.log(typeof colores);
console.log(typeof peliculas);
console.log(peliculas.length); //devuelve la cantidad de elementos de array

//mostrar el array
console.log(colores);
console.log(peliculas);

textoHTML = `<h1>Practica de arrays</h1>`;
// textoHTML += peliculas // ❌ no mostramos el array de esta manera

//mostrar el array en el doc. HTML
mostrarPeliculas("Lista inicial de peliculas");
//mostrar los elementos del array en la consola
// for(let i=0; i < peliculas.length; i++){
//     console.log(peliculas[i])
// }

//agregar elementos al array
peliculas.unshift("Zootopia 2")
mostrarPeliculas('Agregamos una peli al inicio del array')
peliculas.push('La Odisea')
mostrarPeliculas('Agregamos una peli al final del array')
peliculas.splice(3,0,'Intensamente 2')
mostrarPeliculas('Agregamos una peli en la posición 3 del array')



//mando el html generado al documento
pantalla.innerHTML += textoHTML;
