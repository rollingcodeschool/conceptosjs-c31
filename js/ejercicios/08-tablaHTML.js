const pantalla = document.getElementById('pantalla') 
console.log(pantalla)
const filas = parseInt(prompt('Ingresa las filas'))
const columnas = parseInt(prompt('Ingresa las columnas'))
let celda = filas * columnas

let texto = `<h1 class="text-center">Tabla</h1>
<table class="table table-striped">
        <tbody>`

for(let indiceFilas=1; indiceFilas <= filas; indiceFilas++){
  texto += `<tr>`
    for(let indiceColumnas=1; indiceColumnas <= columnas; indiceColumnas++){
        texto += `<td>${celda}</td>`
        celda--
    }
    texto += `</tr>`
}

texto += `</tbody>
    </table>`




pantalla.innerHTML = texto