const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const Cola = require("../src/estructuras/cola");
const Pila = require("../src/estructuras/pila");
const RegistroClinico = require("../src/dominio/registroclinico");
const Recepcion = require("../src/dominio/recepcion");
const Editor = require("../src/dominio/editor");
const { catalogoServicios, buscarServicio } = require("../src/dominio/catalogo");

// Función auxiliar que evalúa cada prueba e imprime OK o FALLA
function verificar(nombrePrueba, condicion) {
  if (condicion === true) {
    console.log("OK    - " + nombrePrueba);
  } else {
    console.log("FALLA - " + nombrePrueba);
  }
}

console.log("=== EJECUTANDO SUITE DE PRUEBAS PATITAS v1.0 ===\n");

// 1. PRUEBAS DE LISTA ENLAZADA
const lista = new ListaEnlazada();
verificar("Lista vacía al iniciar (caso borde)", lista.estaVacia() === true);
verificar("Eliminar en lista vacía devuelve null (caso borde)", lista.eliminar(() => true) === null);

lista.agregarAlFinal({ motivo: "Consulta", costo: 50000 });
lista.agregarAlInicio({ motivo: "Vacuna", costo: 85000 });
verificar(
  "Lista inserción inicio y final (caso normal)",
  lista.obtenerTamanio() === 2 && lista.cabeza.dato.motivo === "Vacuna"
);

// 2. PRUEBAS DE COLA (FIFO)
const cola = new Cola();
verificar("Cola desencolar vacía devuelve null (caso borde)", cola.desencolar() === null);

cola.encolar("Primero");
cola.encolar("Segundo");
verificar(
  "Cola respeta orden FIFO (caso normal)",
  cola.desencolar() === "Primero" && cola.tamanio() === 1
);

// 3. PRUEBAS DE PILA (LIFO)
const pila = new Pila();
verificar("Pila desapilar vacía devuelve null (caso borde)", pila.desapilar() === null);

pila.apilar("Acción 1");
pila.apilar("Acción 2");
verificar(
  "Pila respeta orden LIFO (caso normal)",
  pila.desapilar() === "Acción 2" && pila.tamanio() === 1
);

// 4. PRUEBAS DE DOMINIO: RECEPCIÓN Y EDITOR
const registro = new RegistroClinico();
const recepcion = new Recepcion(registro);

recepcion.llegadaPaciente(
  { mascota: "Toby", fecha: "01/01", motivo: "Normal", veterinario: "Dr. X", costo: 10 },
  false
);
recepcion.llegadaPaciente(
  { mascota: "Lola", fecha: "01/01", motivo: "Urgente", veterinario: "Dr. X", costo: 20 },
  true
);

const primeroAtendido = recepcion.atenderSiguiente();
verificar(
  "Recepción atiende urgencia antes que consulta normal",
  primeroAtendido.paciente.mascota === "Lola"
);

const editor = new Editor(registro);
verificar(
  "Editor deshacer sin acciones previas devuelve null (caso borde)",
  editor.deshacer() === null
);

editor.ejecutarRegistro("Toby", {
  fecha: "02/01",
  motivo: "Control",
  veterinario: "Dra. Y",
  costo: 30,
});
editor.deshacer();
verificar(
  "Editor deshacer elimina el último registro del historial",
  registro.obtenerHistorial("Toby").obtenerTamanio() === 1
);

// 5. PRUEBAS DE CATÁLOGO RECURSIVO
const existe = buscarServicio(catalogoServicios, "Esterilización", "");
const noExiste = buscarServicio(catalogoServicios, "Rayos láser", "");
verificar(
  "Catálogo encuentra servicio anidado (caso normal)",
  existe !== null && existe.precio === 280000
);
verificar(
  "Catálogo servicio inexistente devuelve null (caso borde)",
  noExiste === null
);