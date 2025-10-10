const nombres = ["ana", "luis", "pedro", "sol", "andres"];

const filtrados = nombres.filter(nombre => 
  nombre.length > 4 && nombre.includes("a")
);

console.log(filtrados);
