const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;   // El primero en ser atendido
    this.final = null;    // El último que llegó a la fila
    this.cantidad = 0;    // Contador de turnos en espera
  }

  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      // Si no había nadie, el nuevo es el primero y el último a la vez
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      // Si ya había fila, lo ponemos detrás del último y movemos el letrero "final"
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this.cantidad = this.cantidad + 1;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    // 1. Guardamos los datos del paciente que está al frente
    const pacienteAtendido = this.frente.dato;

    // 2. El segundo de la fila pasa a ser el nuevo frente
    this.frente = this.frente.siguiente;
    this.cantidad = this.cantidad - 1;

    // 3. Si ya no quedó nadie en la fila, limpiamos también "final"
    if (this.frente === null) {
      this.final = null;
    }

    return pacienteAtendido;
  }

  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;