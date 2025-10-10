const nombres = ["ana", "luis", "pedro", "sol", "andres"];

const filtrados = nombres.filter(nombre => 
  nombre.length > 4 && nombre.includes("a")
);

console.log(filtrados);


//Filtrado avanzado de arrays con múltiples condiciones para extraer subconjuntos de datos.