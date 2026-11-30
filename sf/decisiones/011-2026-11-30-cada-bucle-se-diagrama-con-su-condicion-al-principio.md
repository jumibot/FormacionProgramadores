# Cada bucle se diagrama con su condición al principio

En los diagramas de flujo del documento de bucles, cada bucle empieza por su condición y sigue el diagrama clásico de un `for(A;B;C) D` que dio el propietario como ejemplo:

1. A, la inicialización, antes del bucle.
2. B, la condición, en un rombo. Si es verdadera, se baja a D; si es falsa, se sale por la derecha.
3. D, lo que se repite.
4. C, el incremento, después de D. De ahí se vuelve por la izquierda a B.

En el ejemplo, el inicio y el final van en óvalos y los pasos, en rectángulos.

**Porqué:** lo pidió el propietario el 2026-11-30 al ver el diagrama de flujo, que preguntaba al final de cada bucle: «tienes que diagramar  cada loop con una condición al princio». Después envió una imagen con el diagrama de `for(A;B;C) D;`: «ejemplo de como hacerlo». Manda sobre la guía de la skill de diagramas, que pide que el bucle vuelva desde una decisión.

**Propuesta de Claude, sin confirmar:** aplicarlo a los dos bucles anidados con `fila` y `columna` (`fila = 0`, `fila < total_filas`, `fila = fila + 1`, y lo mismo con `columna`), y explicar que en Python esos tres pasos los hace `range`.
