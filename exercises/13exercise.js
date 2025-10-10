const numeros = [1, 2, 3, 4, 5, 6];

const resultado = numeros.map(num => 
  num % 2 === 0 ? num * 2 : num
);

console.log(resultado);


//Uso de programación funcional con map para crear un nuevo array basado en reglas sobre elementos.