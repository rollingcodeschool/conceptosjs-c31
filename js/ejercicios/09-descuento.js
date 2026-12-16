// Ejercicio: Calculadora de Descuentos en Tienda

// Una tienda online necesita automatizar el cálculo final de sus ventas:
// Crea una función llamada aplicarDescuento que reciba dos parámetros: el precioOriginal y el porcentajeDescuento.
// - La función debe calcular el precio final aplicando la rebaja y retornar ese nuevo valor.
// - Fuera de la función, simula dos compras distintas, guarda el resultado retornado en variables y muestra un mensaje en pantalla indicando cuánto debe abonar el cliente en cada caso

const aplicarDescuento = (precioOriginal, porcentajeDescuento)=>{
    const descuento = (precioOriginal * porcentajeDescuento)/ 100

    return precioOriginal - descuento
}

const precio = Number(prompt('Ingresa el precio total'))
const descuento = parseInt(prompt('Ingresa el porcentaje de descuento'))

const precioFinal = aplicarDescuento(precio, descuento)
console.log(`El monto de la compra es $${precio}, el descuento aplicado es de ${descuento}%. El monto final es $${precioFinal}`)

console.log(`El monto de la compra es $15000, el descuento aplicado es de 17%. El monto final es $${aplicarDescuento(15000, 17)}`)