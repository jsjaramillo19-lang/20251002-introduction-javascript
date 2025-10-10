let rol = "user"; 

if (rol === "admin") {
  console.log("Acceso total");
} else if (rol === "user") {
  console.log("Acceso limitado");
} else if (rol === "guest") {
  console.log("Inicia sesión para continuar");
} else {
  console.log("Rol no válido");
}

//Ejemplifica control de flujo con if-else if-else para ejecutar código distinto según condiciones específicas.