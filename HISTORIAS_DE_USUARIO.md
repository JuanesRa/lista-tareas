# Historias de usuario

Producto: **Lista de tareas**. Cada historia se implementa en su propia rama y se une a `main` al terminar.

---

## HU-1: Marcar tareas como completadas

**Como** usuario, **quiero** marcar una tarea como completada **para** saber qué ya hice.

**Criterios de aceptación**
- Cada tarea tiene una casilla (checkbox) a su izquierda.
- Al marcarla, el texto de la tarea aparece tachado y en gris.
- Al desmarcarla, la tarea vuelve a verse como pendiente.

**Rama:** `feature/hu-1-completar-tarea`

---

## HU-2: Editar tareas

**Como** usuario, **quiero** editar el texto de una tarea **para** corregir errores o cambiar su descripción.

**Criterios de aceptación**
- Cada tarea tiene un botón "Editar".
- Al pulsarlo, se muestra el texto actual y se puede modificar.
- Si el nuevo texto está vacío, no se guarda el cambio.

**Rama:** `feature/hu-2-editar-tarea`

---

## HU-3: Eliminar tareas

**Como** usuario, **quiero** eliminar una tarea **para** quitar de la lista lo que ya no necesito.

**Criterios de aceptación**
- Cada tarea tiene un botón "Eliminar".
- Al pulsarlo, la tarea desaparece de la lista.
- Las demás tareas no se ven afectadas.

**Rama:** `feature/hu-3-eliminar-tarea`

---

## HU-4: Filtrar tareas por estado

**Como** usuario, **quiero** filtrar las tareas por estado **para** ver solo las pendientes o solo las completadas.

**Criterios de aceptación**
- Hay tres botones: "Todas", "Pendientes" y "Completadas".
- Al pulsar uno, la lista muestra únicamente las tareas de ese estado.
- Por defecto se muestran todas.

**Rama:** `feature/hu-4-filtrar-tareas`

---

## HU-5: Conservar las tareas al recargar la página

**Como** usuario, **quiero** que mis tareas se guarden **para** no perderlas al cerrar o recargar el navegador.

**Criterios de aceptación**
- Las tareas se guardan automáticamente cada vez que se agregan, editan, completan o eliminan.
- Al abrir la página de nuevo, se cargan las tareas guardadas.
- Si no hay datos guardados, la lista aparece vacía.

**Rama:** `feature/hu-5-guardar-tareas`
