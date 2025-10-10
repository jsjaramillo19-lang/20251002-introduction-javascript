const contarVocales = texto => {
  let contador = 0;
  for (let letra of texto) {
    if ("aeiouAEIOU".includes(letra)) contador++;
  }
  return contador;
};


console.log(contarVocales("Hola")); 
console.log(contarVocales("Mundo")); 