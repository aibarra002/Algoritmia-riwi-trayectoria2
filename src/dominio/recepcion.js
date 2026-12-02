 const Cola = require("../estructuras/cola");

class Recepcion {
  constructor(registroClinico) {
    this.colaUrgencias = new Cola();
    this.colaNormal = new Cola();
    this.registroClinico = registroClinico;
  }
  llegadaPaciente(turno, esUrgencia) {
    if (esUrgencia === true) {
      this.colaUrgencias.encolar(turno);
    } else {
      this.colaNormal.encolar(turno);
    }
  }

  atenderSiguiente() {
    let pacienteAtendido = null;
    let tipoAtencion = "";
    if (this.colaUrgencias.estaVacia() === false) {
      pacienteAtendido = this.colaUrgencias.desencolar();
      tipoAtencion = "URGENCIA";
    } else if (this.colaNormal.estaVacia() === false) {
      pacienteAtendido = this.colaNormal.desencolar();
      tipoAtencion = "NORMAL";
    } else {
      return null;
    }
    this.registroClinico.registrarAtencion(pacienteAtendido.mascota, {
      fecha: pacienteAtendido.fecha,
      motivo: pacienteAtendido.motivo,
      veterinario: pacienteAtendido.veterinario,
      costo: pacienteAtendido.costo,
    });

    return {
      paciente: pacienteAtendido,
      tipo: tipoAtencion,
    };
  }
  pendientes() {
    return this.colaUrgencias.tamanio() + this.colaNormal.tamanio();
  }
}

module.exports = Recepcion;