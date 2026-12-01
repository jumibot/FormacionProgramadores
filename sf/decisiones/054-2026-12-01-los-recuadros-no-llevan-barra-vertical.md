# Los recuadros no llevan barra vertical

En el documento de bucles, los recuadros no llevan la barra vertical del lado izquierdo. Se quita en el tema, no con CSS del documento.

**Porqué:** lo pidió el propietario el 2026-12-01 con un comentario en la página, sobre el recuadro inicial: «En los chips no me gusta la barra vertical lateral que es muy estándar para contenidos generados con ia. Quítalo del tema.»

**Cómo se aplica (Claude):** con el ajuste `recuadros.filete = no` de la SF, en el estilo temporal azul con el que se genera el documento. Al quitar la barra, ese ajuste también redondea las cuatro esquinas. El estilo en prueba con los colores del Borja Moll no se ha tocado; el estilo definitivo del proyecto, cuando se decida, tiene que llevar este ajuste.
