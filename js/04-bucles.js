//while, do-while, for

/* while = mientras

while(condicion logica){
    todas las lineas de codigo que quiero repetir muchas veces
    alguna linea que haga que la condicion logica se deje de cumplir en algun momento
}
*/

//queremos un programa que controle la carga de bateria de un smart phone

let bateria = 0

while(bateria <= 100){
console.log(`Bateria cargada al ${bateria}%`)
bateria++ //bateria = bateria + 1
}
