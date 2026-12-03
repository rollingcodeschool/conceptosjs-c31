// Cree un programa al estilo de un cajero automatico con las siguientes opciones:
// 1- consultar el saldo
// 2- ingresar dinero
// 3- extraer dinero
 let saldo = 10000

do{
    const opcion = prompt('Ingresa una opción:  1- consultar el saldo; 2- ingresar dinero; 3- extraer dinero')
    
    switch(opcion){
        case 'saldo':
        case '1':
            alert('El saldo actual es $'+ saldo)
            break;
        case '2':
            const deposito = Number(prompt('Ingresa la cantidad a depositar'))
    
            //incrementar el saldo
            saldo = saldo + deposito // saldo += deposito
            alert(`Ingresaste $ ${deposito}. Tu saldo actual es $ ${saldo}`)
            break;
        case '3':
            const extraer = Number(prompt('Ingresa el monto a extraer'))
            //preguntar si el monto a extraer es menor o igual al saldo
            if(extraer <= saldo){
                saldo = saldo - extraer; // saldo -= extraer
                alert(`Extrajiste $${extraer}. Tu saldo actual es $${saldo}`)
            }else{
                alert('❌ Saldo insuficiente')
            }
            break;
        default:
            alert('❌ Ingresaste una opción erronea')
    }

}while(confirm('¿Quieres realizar otra operación?'))


// if( opcion === '1'){
//     console.log('Mostrar el saldo del usuario')
// }else if( opcion === '2'){
//     console.log('El usuario aqui ingresa su dinero')

// }else if(opcion === '3'){
//      console.log('El usuario aqui extrae su dinero')
     
// }else{
//     console.log('Ingresaste una opción erronea')
// }

// estructura switch

/*
    switch(opcion){
        case 'lunes':
            todas las lineas de codigo que quiero hacer para el lunes
            break;
         case 'martes':
            todas las lineas de codigo que quiero hacer para el martes
            break;
         case 'miercoles':
            todas las lineas de codigo que quiero hacer para el miercoles
            break;
         case 'N':
            todas las lineas de codigo que quiero hacer para el N
            break;
        default:
            las lineas de codigo que quiero ejecutar si la opcion no es ninguna de los casos anteriores.
    }
*/
