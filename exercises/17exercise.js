let personas = [
  { nombre: "juan", edad: 25 },
  { nombre: "pedro", edad: 30 },
  { nombre: "joshue", edad: 35 },
  { nombre: "daniel", edad: 28 }
];



for (let i = 0; i < personas.length; i++) {
  if (personas[i].edad > 30) {
    console.log(personas[i]);
    break; 
  }
}


//Combina arrays, objetos, bucles y condiciones para encontrar y detener búsqueda (break).