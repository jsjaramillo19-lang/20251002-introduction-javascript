const contarVocales = texto => {
  let contador = 0;
  for (let letra of texto) {
    if ("aeiouAEIOU".includes(letra)) contador++;
  }
  return contador;
};


console.log(contarVocales("Hola")); 
console.log(contarVocales("Mundo")); 

//Combina iteración con strings y condicional para procesar texto y contar caracteres específicos.