# Las figuras con simetría deciden con la distancia al eje

En las figuras 11 a 17 del documento de bucles, el algoritmo decide si escribe un asterisco o un espacio según la distancia al eje de simetría. Se deja de usar la posición reflejada y `reflejar()`.

**Porqué:** lo pidió el propietario el 2026-12-01 con un comentario en la página, sobre «Para qué sirve» de la figura 11: «los algoritmos quiere que se basen para decidir si * o espacio en la distancia al eje de simetría. El concepto de distancia simplifica la comprensión bastante. Revisalo.»

**Cómo se aplica (propuesta de Claude, sin confirmar):** `distancia_al_eje(posicion, eje)` sustituye a `reflejar()` en los programas, los depuradores, los diagramas y las explicaciones. El eje se calcula en el programa con `(total - 1) // 2`. Las fórmulas de las figuras 11 a 16 dan el mismo dibujo que las anteriores con tamaños de 3 a 7. Las figuras 1 a 10 no cambian.

**Sin decidir:** la condición de la figura 17. La provisional, `distancia % 2 == eje % 2`, da el mismo dibujo que la anterior con los tamaños impares de 5 a 15. La alternativa, `distancia % 2 == 1`, es más sencilla, pero de los tamaños probados, de 5 a 15, solo lo da con 7, 11 y 15. Con tamaños pares no hay fila ni columna central, así que dejan de servir. Se le ha preguntado al propietario.

**Confirmada la idea:** el 2026-12-01, sobre «Para qué sirve» de la figura 11, el propietario aclaró en la página: «fijate si la distancia al eje es igual al número de la fila estás en el perfil del triangulo ;-) A esto me  refería con que te bases en la distancia al eje para estos algoritmos...» Es la condición `distancia_columna == fila` de las figuras 11 y 12. Confirma esa condición, no los nombres ni las fórmulas de las demás figuras.

**Decidido:** el propietario respondió el 2026-12-01 en el chat «si a todo» a cuatro preguntas. Claude lo interpreta como la opción recomendada en cada una. En las figuras 11 a 16, `es_diagonal()` pasa a llamarse `es_perfil()`; de la 3 a la 10 no cambia. La figura 17 usa «distancia impar» (`distancia % 2 == 1`), más sencilla. De los tamaños probados, de 5 a 15, da el mismo dibujo que antes con 7, 11 y 15.

**Confirmado para la figura 17:** el propietario dijo el 2026-12-01 en el chat: «incluso en los cuadrados anidados las distancias a los ejes de simetria simplifican saber si tapa o columna». La explicación compara las dos distancias: la mayor dice si es tapa o lateral, y si es impar, se pinta (el texto es propuesta de Claude). Se mantiene el nombre «lateral».

**Cambio posterior:** el 2026-12-01, el propietario pidió simplificar el cálculo de la distancia (comentario c90 de la página) y después lo anuló, sobre el caso 3 de «Cómo se calcula la distancia al eje»: «Asi está perfecto, no hagas caso al anterior comentario que te he enviado.» (c91). Esa explicación se queda como está.

**Cambio posterior:** el 2026-12-01, el propietario preguntó «¿Para que se usan las parejas en esta figura?» (comentario c93 de la página). Claude explicó que el algoritmo ya no las usa y propuso quitarlas en las figuras 11 y 15. El propietario respondió en el chat: «quitalas». Los textos hablan de la misma distancia al eje, y los gráficos de la simetría muestran las distancias como números normales, sin círculos. En «Cómo se calcula la distancia al eje», que el propietario dio por buena en c91, solo cambia la frase que nombraba la pareja.
