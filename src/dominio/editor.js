const Pila = require("../estructuras/pila");

class Editor {
  constructor(registroClinico) {
    this.registroClinico = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  ejecutarRegistro(mascota, atencion) {
    this.registroClinico.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
      mascota: mascota,
      atencion: atencion,
    });

    this.pilaRehacer = new Pila();
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const ultimaAccion = this.pilaDeshacer.desapilar();

    const historial = this.registroClinico.obtenerHistorial(ultimaAccion.mascota);
    if (historial !== null) {
      historial.eliminar(function (item) {
        return (
          item.motivo === ultimaAccion.atencion.motivo &&
          item.fecha === ultimaAccion.atencion.fecha
        );
      });

    
      }  const accionRecuperada = this.pilaRehacer.desapilar();

    this.registroClinico.registrarAtencion(
      accionRecuperada.mascota,
      accionRecuperada.atencion
    );

    this.pilaDeshacer.apilar(accionRecuperada);
    return accionRecuperada;
  }
}

module.exports = Editor;