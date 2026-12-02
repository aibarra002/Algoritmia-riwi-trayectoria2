const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.cantidad = this.cantidad + 1;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const datoSacado = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad = this.cantidad - 1;
    return datoSacado;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;