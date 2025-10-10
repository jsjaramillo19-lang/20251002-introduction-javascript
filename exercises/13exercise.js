const numeros = [1, 2, 3, 4, 5, 6];

const resultado = numeros.map(num => 
  num % 2 === 0 ? num * 2 : num
);

console.log(resultado);


