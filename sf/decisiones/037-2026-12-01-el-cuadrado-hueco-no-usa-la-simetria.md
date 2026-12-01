# El cuadrado hueco no usa la simetría

En el documento de bucles, el cuadrado hueco se resuelve todavía sin la idea de la simetría.

**Porqué:** lo pidió el propietario el 2026-12-01 con un comentario en la página, sobre el razonamiento de los lados de abajo y de la derecha: «En el caso concreto del cuadrado hueco no usaremos todavía la idea de las simetrías porque introduce una complejidad innecesaria.»

**Propuesta de Claude, sin confirmar:** en el cuadrado hueco, `es_tapa` es `fila == 0 or fila == tamano - 1` y `es_lateral` es `columna == 0 or columna == tamano - 1`, sin `reflejar`. La simetría y `reflejar` se explican por primera vez en el triángulo isósceles hacia arriba (figura 11), porque los triángulos rectángulos tampoco las usan. Las fórmulas de las demás figuras no cambian.

**Cambio posterior:** desde el 2026-12-01, la introducción puede nombrar las simetrías de la figura como característica, porque el propietario pidió destacarlas en las introducciones. El cuadrado hueco se sigue resolviendo sin usarlas. Es una interpretación de Claude, sin confirmar.
