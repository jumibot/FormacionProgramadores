# La cuadrícula del depurador conserva su límite de la mitad del ancho

En los depuradores, la cuadrícula sigue ocupando como mucho la mitad del ancho. El código de la 11 y la 17 que se sale 3 px en pantallas de 320 px se queda igual.

**Porqué:** el límite se puso sin consultar al propietario. Según las medidas del subagente, a 1024 px no cambia nada y a 740 px hace falta: sin él, el cuadro del código llega a 9108 px de alto y en 14 de 20 casos hay que desplazarse. A 861 px, sin él las celdas serían algo más grandes, pero el código tendría menos ancho. Claude recomendó dejar las dos cosas como están y, el 2026-12-01, el propietario respondió: «acepto todas tus recomendacones».
