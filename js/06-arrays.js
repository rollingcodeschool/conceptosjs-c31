const mostrarPeliculas = (titulo) => {
  textoHTML += `<h2>${titulo} - (${peliculas.length})</h2>`;
  textoHTML += `<ul class="list-group">`;
  for (let i = 0; i < peliculas.length; i++) {
    textoHTML += `<li class="list-group-item">${peliculas[i]}</li>`;
  }
  textoHTML += `</ul>`;
};

const mostrarPelisFiltradas = () => {
  let texto = "";
  texto = "<h2>Pelis filtradas 🔎</h2>";
  texto += pelisFiltradas.map((item) => `<p>Peli: ${item} </p>`).join('')
  textoHTML += texto;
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
peliculas.unshift("Zootopia 2");
mostrarPeliculas("Agregamos una peli al inicio del array");
peliculas.push("La Odisea");
mostrarPeliculas("Agregamos una peli al final del array");
peliculas.splice(3, 0, "Intensamente 2");
mostrarPeliculas("Agregamos una peli en la posición 3 del array");

//borrar elementos del array
peliculas.shift();
mostrarPeliculas("Eliminamos la primer peli");
peliculas.pop();
mostrarPeliculas("Eliminamos la ultima peli");
//peliculas.splice(3,1) //borramos el elemento de la posicion 3
peliculas.splice(3, 2); //borramos dos elementos desde la posicion 3
//peliculas.splice(6) //borramos todos los elementos desde la posicion 6
mostrarPeliculas("Eliminamos dos pelis del medio del array");

//modificar un elemento del array
peliculas[7] = "Sonic";
mostrarPeliculas("Modificamos la peli de la posición 7");

//cargar dinamicamente el array de colores
// do{
//     const color = prompt('Ingresa un color')
//     colores.push(color)

// }while(confirm('¿Quieres cargar otro color?'))

//     console.log(colores)

// buscar un elemento en el array find()
const peliBuscada = prompt("Ingresa una peli").toLowerCase();

// const spiderMan = peliculas.find((peli)=> peli.toLowerCase() === peliBuscada)
const spiderMan = peliculas.find((peli) =>
  peli.toLowerCase().includes(peliBuscada),
);
console.log(spiderMan);
if (spiderMan) {
  alert(`pelicula ${spiderMan} encontrada`);
} else {
  alert(`No tenemos esa peli`);
}
console.log("hola mundo nuevo".includes("mundo n"));
console.log("hola mundo".includes("world"));

//filter devuelve un array con todos los elementos que cumplen una condicion logica
peliculas.push('spider-man 1', 'spider-man 2')

const NuevaPeliBuscada = prompt("Ingresa la peli que buscas").toLowerCase();

const pelisFiltradas = peliculas.filter((peli) =>
  peli.toLowerCase().includes(NuevaPeliBuscada),
);

//preguntar si el array tiene datos
if (pelisFiltradas.length > 0) {
  mostrarPelisFiltradas();
  console.log("Pelis encontradas: ", pelisFiltradas);
} else {
  console.log("No encontramos una peli con el termino enviado");
}

//mando el html generado al documento
pantalla.innerHTML += textoHTML;
