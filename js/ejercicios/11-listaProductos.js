//queremos que el usuario pueda cargar una lista de productos.

// producto: cod, nombre, precio

const productos = []

do{
const cod = prompt('Ingrese un código')
const nombre = prompt('Ingrese un nombre de producto')
const precio = prompt('Ingrese un precio')

const producto = {
    //propiedad clave: valor
    cod: cod,
    nombre,
    precio //precio: precio
}

productos.push(producto)

console.log(productos)
}while(confirm('¿Quieres agregar otro producto?'))

