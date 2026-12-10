// 10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

const filas = parseInt(prompt('Ingresa las filas'))
const columnas = parseInt(prompt('Ingresa las columnas'))
let celda = filas * columnas

for(let indiceFilas=1; indiceFilas <= filas; indiceFilas++){
    let renglon =''
    for(let indiceColumnas=1; indiceColumnas <= columnas; indiceColumnas++){
        renglon += celda +'\t'
        celda--
    }
    console.log(renglon)
}
