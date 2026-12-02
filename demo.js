 const RegistroClinico = require("./src/dominio/registroclinico");
const Recepcion = require("./src/dominio/recepcion");
const Editor = require("./src/dominio/editor");
const {
  catalogoServicios,
  mostrarCatalogo,
  buscarServicio,
  calcularPaquete,
} = require("./src/dominio/catalogo");

console.log(" MOTOR CLÍNICO PATITAS v1.0 - DEMOSTRACIÓN  ");
console.log("\n1. CATÁLOGO DE SERVICIOS JERÁRQUICO");
mostrarCatalogo(catalogoServicios, 0);

console.log("\n2. SIMULACIÓN DE RECEPCIÓN (URGENCIAS PRIMERO)");
const clinica = new RegistroClinico();
const recepcion = new Recepcion(clinica);
recepcion.llegadaPaciente(
  { mascota: "Lola", fecha: "02/12", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  false
);
recepcion.llegadaPaciente(
  { mascota: "Toby", fecha: "02/12", motivo: "Accidente en parque", veterinario: "Dr. Gómez", costo: 150000 },
  true
);
recepcion.llegadaPaciente(
  { mascota: "Mía", fecha: "02/12", motivo: "Control de peso", veterinario: "Dra. Ríos", costo: 40000 },
  false
);
while (recepcion.pendientes() > 0) {
  const turnoAtendido = recepcion.atenderSiguiente();
  console.log(
    "Atendido [" + turnoAtendido.tipo + "]: " +
    turnoAtendido.paciente.mascota + " - " +
    turnoAtendido.paciente.motivo
  );
}

console.log("\n3. EDITOR: DESHACER Y REHACER REGISTROS");
const editor = new Editor(clinica);

editor.ejecutarRegistro("Lola", {
  fecha: "02/12",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});
console.log("Se registró Limpieza dental a Lola. Atenciones de Lola:", clinica.obtenerHistorial("Lola").obtenerTamanio());

editor.deshacer();
console.log("Después de DESHACER. Atenciones de Lola:", clinica.obtenerHistorial("Lola").obtenerTamanio());

editor.rehacer();
console.log("Después de REHACER. Atenciones de Lola:", clinica.obtenerHistorial("Lola").obtenerTamanio());

console.log("\n4. HISTORIALES CLÍNICOS FINALES ");
const listaPacientes = clinica.obtenerPacientes();

for (let i = 0; i < listaPacientes.length; i++) {
  const nombreMascota = listaPacientes[i];
  const historial = clinica.obtenerHistorial(nombreMascota);
  let totalMascota = 0;

  console.log("\nPaciente: " + nombreMascota);
  historial.recorrer(function (atencion) {
    console.log("  * [" + atencion.fecha + "] " + atencion.motivo + " (" + atencion.veterinario + ") -> $" + atencion.costo);
    totalMascota = totalMascota + atencion.costo;
  });
  console.log("  Total acumulado: $" + totalMascota);
}
console.log("\n5. BÚSQUEDA EN CATÁLOGO Y COTIZACIÓN DE PAQUETE");
const servicioBuscado = buscarServicio(catalogoServicios, "Limpieza dental", "");

if (servicioBuscado !== null) {
  console.log("Servicio encontrado:", servicioBuscado.servicio);
  console.log("Ruta en catálogo:", servicioBuscado.ruta);
  console.log("Precio individual: $" + servicioBuscado.precio);
}

const paquetePreventivo = ["Consulta básica", "Vacunación anual", "Desparasitación"];
const totalPaquete = calcularPaquete(paquetePreventivo);
console.log("Precio paquete preventivo (" + paquetePreventivo.join(", ") + "): $" + totalPaquete);