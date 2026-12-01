# El cuadrado relleno se dibuja solo con los dos bucles, sin if

En el documento de bucles, el cuadrado relleno se resuelve solo con los dos bucles anidados, sin `if`. Como no hay nada que decidir, tampoco lleva funciones. Es una excepción a las decisiones 001 y 002, que siguen valiendo para las demás figuras. Ya no se usan `fila_esta_dentro` ni `columna_esta_dentro`, que estaban en la decisión 005.

**Porqué:** lo indicó el propietario el 2026-11-30: «en el caso del cuadrado lleno no necesitan ni if». Se pintan todas las posiciones.

**Propuesta de Claude, sin confirmar:** presentar el `if`, las funciones y `reflejar` en el cuadrado hueco, en pasos pequeños.

**Cambio posterior:** la decisión 037 quita la simetría y `reflejar` del cuadrado hueco y sustituye la propuesta de presentar ahí `reflejar`.
