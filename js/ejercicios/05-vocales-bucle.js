// 9.- Escribe un programa que pida una frase y escriba las vocales que aparecen
// Nota: Tener en cuenta la función length y substring o charAt (developer mozilla)
// Ejemplo:

// input: Hola mundo
// Output: oauo

const frase = prompt("Ingresa un frase").toLowerCase();

console.log(frase.length); // devuelve cantidad de caracteres
console.log(frase.substring(0, 4));
console.log(frase.charAt(10));

//preguntar si el caracter X es es una vocal
for (let caracterer = 0; caracterer < frase.length; caracterer++) {
  if (
    frase.charAt(caracterer) === "a" ||
    frase.charAt(caracterer) === "e" ||
    frase.charAt(caracterer) === "i" ||
    frase.charAt(caracterer) === "o" ||
    frase.charAt(caracterer) === "u"
  ) {
    console.log(frase.charAt(caracterer));
  }
}
