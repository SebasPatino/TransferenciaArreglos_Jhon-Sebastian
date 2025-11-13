// ====== ACTIVIDAD TRANSFERENCIA EJERCICIO 6 ======
console.log(" === ACTIVIDAD TRANSFERENCIA === ")

console.log("\n\nEjercicio 6:")

// Cree un objeto que represente algo que lleve
// consigo todos los días (ej. audífonos, libreta, termo). Debe tener al menos cuatro propiedades.
let celular = {
    nombre: "Samsung Galaxy S23",
    marca: "Samsung",
    color: "Negro",
    estado: "Nuevo",
    precio: 4200000
}

// Recorra sus claves y valores usando un ciclo for...of sobre
// Object.entries().
console.log("Propiedades del objeto personal:");
for (let [clave, valor] of Object.entries(celular)) {
    console.log(`${clave}: ${valor}`);
}