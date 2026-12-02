# Patitas Motor

## Descripción del proyecto
 es el sistema central de gestión para una clínica veterinaria, desarrollado en JavaScript (Node.js)
 sin librerías externas. Su objetivo es resolver las operaciones diarias de la clínica 
 —desde la llegada de pacientes a sala de espera hasta la consulta de historiales médicos y cotización de servicios
 — utilizando **estructuras de datos lineales y algoritmos recursivos implementados desde cero**.

---

## Funcionalidades principales

* **Gestión de historiales clínicos por mascota:** 
* **Recepción inteligente con prioridad de urgencias:** 
* **Editor con Deshacer y Rehacer:** 
* **Catálogo jerárquico de servicios y paquetes:** 
* **Suite de pruebas automatizadas:**
---

## Estructura del proyecto

El código está separado en dos capas principales: `estructuras/` (piezas genéricas de memoria) y `dominio/` (reglas de negocio de la clínica)[cite: 2].

```text
patitas-motor/
├── src/
│   ├── estructuras/
│   │   ├── nodo.js             # Unidad básica de datos con puntero al siguiente
│   │   ├── listaEnlazada.js    # Lista enlazada con cabeza, cola y métodos recursivos
│   │   ├── cola.js             # Estructura FIFO (First-In, First-Out)
│   │   └── pila.js             # Estructura LIFO (Last-In, First-Out)
│   └── dominio/
│       ├── registroclinico.js  # Mapa de mascotas hacia sus listas de historial
│       ├── recepcion.js        # Manejo de turnos con cola de urgencias y normal
│       ├── editor.js           # Control de acciones reversibles con dos pilas
│       ├── catalogo.js         # Árbol de servicios y búsquedas recursivas
│       └── reporte.js          # Generador de reportes de pacientes (v0.1)
├── pruebas/
│   ├── nodos.js                # Pruebas unitarias de enlaces entre nodos
│   ├── lista.js                # Pruebas de inserción y recorrido en lista
│   ├── operaciones.js          # Pruebas de búsqueda y eliminación en lista
│   ├── cola.js                 # Pruebas FIFO y benchmark de 100.000 turnos
│   └── todo.js                 # Suite integral de validación (casos normales y borde)
├── demo.js                     # Demostración ejecutiva completa del motor v1.0
├── bitacora.md                 # Trazas, mediciones de rendimiento y análisis técnico
└── readme.md                   # Documentación del producto

##Cómo utilizar el proyecto
Requisitos previos
Tener instalado Node.js (versión 16 o superior).
