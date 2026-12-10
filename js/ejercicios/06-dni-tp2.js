/*5- Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).

El algoritmo para calcular la letra del dni es el siguiente :

El número debe ser entre 0 y 99999999
Debemos calcular el resto de la división entera entre el número y el número 23.
Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes:  (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».

Ejemplo: Input:  40773821  Output: ‘L’ */

const dni = parseInt(prompt('Ingresa un DNI (entre 0 y 99999999)'))

const resultadoLetra = dni % 23
console.log(resultadoLetra)

switch(resultadoLetra){
    case 0:
        alert('La letra correspondiente es la T')
        break;
    case 1:
        alert('La letra correspondiente es la R')
        break;
    case 2:
        alert('La letra correspondiente es la w')
        break;
    case 3:
        alert('La letra correspondiente es la A')
        break;
    case 4:
        alert('La letra correspondiente es la G')
        break;
    case 5:
        alert('La letra correspondiente es la M')
        break;
    case 6:
        alert('La letra correspondiente es la Y')
        break;
    case 6:
        alert('La letra correspondiente es la Y')
        break;
    case 19:
        alert('La letra correspondiente es la L')
        break;
    default:
        alert('Ingresaste un valor erroneo')
}