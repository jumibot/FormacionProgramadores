# Se quita el espacio fijo debajo de las explicaciones para centrarlas con su figura

En el documento de bucles se quita el espacio fijo de 1rem que había debajo de las explicaciones centradas. Así, cuando la figura es más alta, la explicación queda centrada con ella.

**Porqué:** en c44, el propietario pidió centrar la explicación cuando la figura es más alta. Ese espacio desviaba algunos bloques unos píxeles y, con la sangría de los textos con círculo, dos de ellos hasta unos 8 px. El 2026-12-01, Claude le recomendó quitarlo y le explicó que la página sería unos 1000 px más corta en ordenador. Él respondió: «ok a tu recomendacion».

**Cómo se aplica (Claude):** antes de publicar, se comprueba que ningún bloque quede demasiado junto al siguiente.

**Cambio posterior:** antes de publicarlo se vio que, sin ese espacio, la separación entre algunos bloques bajaba de unos 29 a 13 px. El mismo día, el propietario eligió la B1 («b1»): se quita el espacio y se dejan al menos 28,8 px entre dos bloques seguidos con explicación, solo en pantalla y desde 860 px de ancho. También separa algunos bloques que ya estaban a 13 px.

**Separación con los títulos:** al quitar el espacio, muchos títulos quedan hasta 16 px más cerca del bloque anterior. Claude se lo explicó antes de publicarlo y recomendó aceptarlo (T1) en vez de añadir otra regla (T2), que alargaba la página. El propietario respondió: «si». Claude lo entiende como la T1.
