const Cola = require("../src/Cola");

const recepcion = new Cola();

// --- 1. PRUEBA CON 5 TURNOS ---
recepcion.encolar({ mascota: "Lola", tutor: "Carolina", horaLlegada: "08:00", motivo: "Vacunación" });
recepcion.encolar({ mascota: "Toby", tutor: "Andrés", horaLlegada: "08:10", motivo: "Cojera" });
recepcion.encolar({ mascota: "Mía", tutor: "Valentina", horaLlegada: "08:15", motivo: "Control" });
recepcion.encolar({ mascota: "Max", tutor: "Carlos", horaLlegada: "08:25", motivo: "Desparasitación" });
recepcion.encolar({ mascota: "Luna", tutor: "Sofía", horaLlegada: "08:30", motivo: "Limpieza dental" });

console.log("Turnos en espera: " + recepcion.tamanio());
console.log("Siguiente en pasar: " + recepcion.verFrente().mascota);

// Atendemos a todos en orden de llegada
while (recepcion.estaVacia() === false) {
  const turnoActual = recepcion.desencolar();
  console.log("Atendiendo a: " + turnoActual.mascota + " | Quedan: " + recepcion.tamanio());
}

// Verificamos qué pasa cuando la cola ya está vacía
console.log("Desencolar vacía: " + recepcion.desencolar());
console.log("Frente: " + recepcion.frente);
console.log("Final: " + recepcion.final);

// --- 2. COMPARATIVA DE VELOCIDAD (100.000 TURNOS) ---
const TOTAL_TURNOS = 100000;

// Prueba A: Usando nuestra Cola con nodos
const colaNodos = new Cola();
const inicioCola = performance.now();

for (let i = 0; i < TOTAL_TURNOS; i++) {
  colaNodos.encolar({ mascota: "Mascota " + i, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta" });
}
while (colaNodos.estaVacia() === false) {
  colaNodos.desencolar();
}

const finCola = performance.now();
const tiempoCola = (finCola - inicioCola).toFixed(2);

// Prueba B: Usando un arreglo normal con push y shift
const colaArreglo = [];
const inicioArreglo = performance.now();

for (let i = 0; i < TOTAL_TURNOS; i++) {
  colaArreglo.push({ mascota: "Mascota " + i, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta" });
}
while (colaArreglo.length > 0) {
  colaArreglo.shift();
}

const finArreglo = performance.now();
const tiempoArreglo = (finArreglo - inicioArreglo).toFixed(2);

console.log("\n=== RESULTADOS 100.000 TURNOS ===");
console.log("Tiempo con Cola (nodos): " + tiempoCola + " ms");
console.log("Tiempo con Arreglo (shift): " + tiempoArreglo + " ms");

console.log("\n=== COMPARATIVA 100.000 TURNOS ===");
console.log(`Cola con Nodos: {tiempoCola} ms`);
console.log(`Arreglo (push + shift): ${tiempoArreglo} ms`);