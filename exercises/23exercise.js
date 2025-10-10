const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(num => num === 7);

if (encontrado) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}


//Uso de find para obtener el primer elemento que cumpla una condición y control de flujo.