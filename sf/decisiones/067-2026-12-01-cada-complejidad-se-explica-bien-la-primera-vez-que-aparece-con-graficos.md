# Cada complejidad se explica bien la primera vez que aparece, con gráficos

En el documento de bucles, cada complejidad se explica bien la primera vez que aparece. La figura 11, la primera con simetría, explica a fondo cómo se usa en el algoritmo. Donde ayuden, se añaden gráficos.

**Porqué:** lo pidió el propietario el 2026-12-01 con un comentario en la página, sobre el razonamiento de la figura 11: «Esta es la primera figura con simetría, requiere una explicación profusa de como se usará algorítmicamente. Si necesitas renderizar o crear algunos gráficos ilustrativos seguro que los chicos te lo agradecerán. Revisa todas las figuras asegurate que las complejidades introducidas estén bien explicadas la pinera vez que se introducen...»

**Cómo se aplica (propuesta de Claude, sin confirmar):** sin subsecciones nuevas y con los gráficos en dos columnas. En la 11, cinco pasos: qué es simétrico, para qué sirve, cómo se calcula la pareja, cómo se decide y cómo se pasa al código. Las demás primeras veces están en las figuras 1, 2, 3, 4, 5, 15 y 17. Las figuras siguientes enlazan a esa explicación.

**Cambio posterior:** el 2026-12-01, sobre la figura 11 en la versión 0.56, anterior a la ampliación, el propietario pidió en la página: «hay decir explicitamente cual es la complejidad y porqué la usamos. Es decir algo así como nos vamos a apoyar en la simetria x de la figura y porque .... luego explicamos como la usamos calculando disanticas al eje... Te pedi figuras explicativas de todo.» Cada novedad empieza diciendo cuál es y por qué se usa, y cada paso de la explicación lleva su figura. En la 11 se explican las distancias al eje y cómo se llega desde ellas a la fórmula de `reflejar()`, que no cambia (los detalles son propuesta de Claude).

**Cambio posterior:** el 2026-12-01, sobre «Qué es la simetría» en la figura 11, el propietario pidió en la página: «Añade como se calcula el número de la columna  de simetría...» Se explica con una figura: es la mitad de la última posición, `(total_columnas - 1) / 2`. El programa no la calcula (los detalles son propuesta de Claude).

**Cambio posterior:** el 2026-12-01, sobre el primer gráfico de la figura 11, el propietario comentó en la página: «Creo que la referéncia que haces a la "opuesta" no aporta...» Se quita la fila «opuesta» de ese gráfico. En las explicaciones se usa solo «pareja»; la variable `posicion_opuesta` no cambia (esto último, propuesta de Claude).
