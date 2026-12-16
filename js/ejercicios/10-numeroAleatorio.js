const numeroAleatorio = (min, max)=> {
    //Math.random 0 - 1(no incluye)
    return Math.floor(Math.random() * (max - min + 1)) + min
}

const numero1 = parseInt(prompt('Ingrese el número menor'))
const numero2 = parseInt(prompt('Ingrese el número mayor'))

console.log(numeroAleatorio(numero1, numero2))



