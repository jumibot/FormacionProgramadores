# El código se ve siempre entero, sin desplazamiento

En el documento de bucles, los cuadros de código nunca llevan desplazamiento: tienen la altura necesaria para mostrar todo el código.

**Porqué:** lo pidió el propietario el 2026-12-01 con un comentario en la página, sobre un código de la figura 14: «El codigo núnca con scroll dimensiona a la altura máxima el recuadro de código.» También responde a la pregunta sobre la última línea, que quedaba oculta en algunos depuradores.

**Cómo se aplica (Claude):** en todos los cuadros de código y a cualquier ancho, también en el móvil. Las líneas largas se parten. El depurador ya no mueve el código para seguir la línea actual, y la página tampoco se mueve sola.
