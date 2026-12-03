---
antetitulo: Formación de Programadores · Guía de patrones · Diciembre 2026
lema: Primero la idea; // después, el código explicado.
subtitulo: Patrones para tutoriales y documentos técnicos de programación.
version: Versión 2.2 · 02/12/2026
estado: Borrador
destino: proyecto
herramientas: buscador lectura cabecera tablas
menu: secciones
tipo: Guía de patrones
pie: Borrador sin publicar. Lo marcado como propuesta está sin probar.
---
# Guía para documentos de programación

## Resumen | Explicar código en cualquier tutorial | Resumen {#resumen}

Esta guía servirá de base para **crear una skill nueva en la SF**, en una sesión de la SF. Reúne patrones para explicar programación con cualquier tema o lenguaje. Para usarla, acuerda el piloto, elige solo los patrones que ayuden y repasa la lista final. [Lo que haría la skill y lo que necesitaría la SF](#skill) es una propuesta.
{: .texto}

| Para… | Patrones principales |
| --- | --- |
| Explicar el código | [La explicación al lado](#codigo-lado) y [números que la unen al código](#numeros) |
| Ver el código en acción | [Paso a paso, estilo debug](#paso-a-paso), con [pasos útiles](#pasos-utiles) |
| Organizar el tutorial | [La misma estructura en cada caso](#estructura) y [las novedades, de una en una](#progresion) |
| Aclarar una idea | [Diagramas de flujo](#diagramas) y [datos a la vista](#datos) |
| Evitar rehacer el trabajo | [Un piloto antes de repetir](#piloto) y [la lista final](#lista) |

- **Usado en el documento de bucles:** la versión final lo usa y las fuentes lo confirman.
- **Propuesta:** es una generalización o no se ha probado.

«Usado» no significa que se haya probado que ayude a aprender: **no hay datos del alumnado**. Además, la guía sale de un solo documento. La marca se refiere a lo principal del patrón, no a cada consejo.

## Preparar | Antes de escribir | Preparar {#preparar}

### Un piloto antes de repetir {: #piloto}

Propuesta
{: .nota}

Para qué
:   Acordar el método cuando todavía es fácil cambiarlo.

Cuándo
:   Si varias partes comparten estructura. En un documento corto y sin partes repetidas, basta con acordar el esquema.

Cómo
:   Antes de empezar, acuerda para quién es, la estructura, los recursos, el aspecto y cómo se entregará. Prepara un caso fácil y el primero que tenga la idea más difícil. **Haz los demás solo cuando los dos estén aprobados**, y anota los acuerdos en una sola lista.

Ejemplo
:   En un tutorial de listas, el piloto puede incluir «sumar los números» y «buscar por mitades».

Comprobar
:   El piloto funciona en el formato final, y están decididos el método, la estructura y lo que se repite.

### Empezar por la idea que simplifica {: #concepto}

Propuesta
{: .nota}

Para qué
:   Evitar que el alumnado aprenda primero una solución complicada.

Cuándo
:   Si hay varias formas de resolver los casos. Si un recorrido sencillo basta, no hace falta comparar más.

Cómo
:   Compara las soluciones del caso difícil en el piloto. Elige la idea más fácil de explicar y úsala, con los mismos nombres, en las explicaciones, el código y los diagramas. Preséntala cuando haga falta, no antes.

Ejemplo
:   Al buscar por mitades, la idea es «qué parte queda por mirar». Con ella se entienden `inicio`, `mitad` y `fin`.

Comprobar
:   La solución da el resultado correcto, también en los límites, y se puede explicar sin empezar por la fórmula.

### Las novedades, de una en una {: #progresion}

Usado en el documento de bucles · Propuesta: separar las novedades de una en una y añadir un reto final
{: .nota}

Para qué
:   Ir de lo fácil a lo difícil.

Cuándo
:   En un tutorial con varios casos. Una referencia técnica puede ordenarse por tareas.

Cómo
:   Al principio, indica los objetivos y la progresión, sin explicar todavía la solución. Parte de lo que el alumnado ya sabe.

    Cuando aparezca algo nuevo, di **qué es y por qué se usa**, y explícalo a fondo. Después, enlaza a esa explicación. En la progresión, agrupa los casos que no aporten nada nuevo. Como propuesta, añade una sola novedad cada vez, si se puede, y termina con un reto.

Ejemplo
:   Con listas: recorrer, sumar, filtrar, buscar y parar al encontrarlo. El reto final combina varios pasos.

Comprobar
:   Nada se usa sin explicar si el alumnado no lo conoce, y cada enlace lleva a la primera explicación.

### La misma estructura en cada caso {: #estructura}

Usado en el documento de bucles · Propuesta: usarla con otros temas y quitar apartados
{: .nota}

Para qué
:   Encontrar siempre cada cosa en el mismo sitio.

Cuándo
:   En casos parecidos. Si una idea es difícil, dale un apartado propio antes del razonamiento. Como propuesta, quita los que no aporten nada.

Cómo
:   Sigue el orden de la tabla. **Primero la idea y después el código.** Si una función, una condición o un diagrama ya ha salido igual, pon como mucho una frase con el enlace.

| Orden | Apartado | Qué responde |
| --- | --- | --- |
| 1 | Presentación y características | Qué hace el programa y cómo son los datos o el resultado |
| 2 | Razonamiento | Cómo se llega a la solución |
| 3 | Diagrama de flujo | En qué orden se hacen y deciden las cosas |
| 4 | Cada función, en su apartado | Qué recibe, qué comprueba y qué devuelve |
| 5 | Decisión principal, si la hay | Cómo se usan esas funciones |
| 6 | Paso a paso | Cómo cambia el estado al ejecutarlo |
| 7 | Enlace al programa completo | Dónde descargarlo y cómo ejecutarlo |

Ejemplo
:   Para validar una edad, la presentación indica el rango. Después se razonan los límites y se explica `es_edad_valida()`. Si la condición ya se entiende, no hace falta el paso a paso.

Comprobar
:   Se conserva el orden, no quedan apartados vacíos y cada apartado responde solo a su pregunta.

## Aclarar ideas | Diagramas y datos antes del código | Ideas {#ideas}

### Diagramas de flujo que ayudan {: #diagramas}

Usado en el documento de bucles · Propuesta: elegir otra representación o ninguna
{: .nota}

Para qué
:   Ver el orden y las decisiones antes de leer el código.

Cuándo
:   Si hay bucles, caminos o decisiones. Como propuesta: usa una tabla para comparar casos, un dibujo del estado para ver cómo cambian los datos y un gráfico para ver cantidades o zonas. Si el paso se entiende con una frase, no añadas ninguno.

Cómo
:   Pon la condición al principio del bucle y el final junto a la condición que lo decide. **Cada función es una sola caja**; sus detalles van en su apartado. Centra el diagrama en la columna derecha, con la explicación a la izquierda y los mismos números en los dos. Si ya ha salido uno igual, enlázalo y di qué cambia.

Ejemplo
:   En una búsqueda, «¿Quedan datos?» va antes de mirar el siguiente. Si la respuesta es no, «No está» queda al lado.

Comprobar
:   El orden, los nombres y las condiciones coinciden con el código. El diagrama se lee entero, también en el móvil.

### Salidas y datos a la vista {: #datos}

Usado en el documento de bucles · Propuesta: usarlo con otros datos y adaptar las tablas al móvil
{: .nota}

Para qué
:   Conectar una idea difícil con valores concretos.

Cuándo
:   Si importa la posición, el formato o cómo cambian los datos. Si el resultado es un solo valor, basta con escribirlo.

Cómo
:   Muestra la salida como se vería al ejecutar el programa, también los espacios, si importan. Añade filas, columnas o posiciones si ayudan a situarse. Explica una idea difícil con un gráfico **antes del código**, con los mismos nombres y números. El color nunca es la única pista. Como propuesta, da espacio a las columnas de las tablas para no partir los datos. Si no caben en el móvil, muestra cada fila como una ficha.

Ejemplo
:   Para buscar `23` en `[2, 5, 8, 12, 16, 23, 38]`, la tabla muestra qué parte queda por mirar. Las posiciones empiezan en 0.

| Vuelta | inicio | mitad | fin | Dato en mitad | Decisión |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 3 | 6 | `12` | Es menor que `23`: sigue por la derecha |
| 2 | 4 | 5 | 6 | `23` | Encontrado |

Comprobar
:   Los valores salen de una ejecución real, y los nombres son los del código.

## Código explicado | La explicación, junto al código | Código {#codigo}

### La explicación al lado del código {: #codigo-lado}

Usado en el documento de bucles · Propuesta: usarlo solo si hay varias partes
{: .nota}

Para qué
:   Leer cada explicación sin perder de vista el código.

Cuándo
:   Si hay que explicar varias partes del código. Las líneas cortas van dentro de la explicación, sin partir el texto con un recuadro grande.

Cómo
:   Pon **la explicación a la izquierda y el código, o la figura, a la derecha**. Toda la explicación va en su columna, sin frases sueltas antes o después.

    Usa el mismo ancho para alinear el inicio de las segundas columnas en todo el documento. Si el código es más alto, centra la explicación. El código se queda a la vista al bajar.

Comprobar
:   En ordenador hay dos columnas legibles. En el móvil, el orden tiene sentido y el texto no queda en una columna estrecha.

#### Ejemplo: buscar un valor

::: columnas figura 40

`posicion_de()` mira los datos en orden. Con `"Luis"` y `["Ana", "Luis"]` devuelve `1`, porque empieza a contar en 0.

❶ Recorre a la vez las posiciones y los datos. Así puede devolver la posición sin llevar otra cuenta.

❷ Al encontrar el valor, devuelve su posición y termina. No necesita mirar los demás.

❸ Solo llega aquí si ha mirado todos los datos. `-1` indica que no está, porque ninguna posición de la lista es negativa.

|||

```python
def posicion_de(buscado, datos):
    # ❶ También hace falta la posición.
    for posicion, dato in enumerate(datos):
        # ❷ Encontrado: no hay que seguir.
        if dato == buscado:
            return posicion

    # ❸ Ningún dato coincide.
    return -1
```

:::

> **Qué cambia en este ejemplo**
>
> La SF pone las dos columnas, pero **no centra la explicación**. Cuando puede, centra el código en la parte visible de la pantalla. Tampoco añade círculos de color junto a las líneas, ni líneas en blanco antes y después del código. Aquí los números están en el texto y los comentarios, así que se copian con el código. En el móvil, las líneas largas se desplazan dentro del recuadro en lugar de partirse.

### Números que unen texto y código {: #numeros}

Usado en el documento de bucles · Propuesta: quitar el número si solo hay una parte
{: .nota}

Para qué
:   Saber qué línea, paso o zona se explica en cada momento.

Cuándo
:   Si la explicación trata varias partes. Si solo hay una, el número sobra.

Cómo
:   Usa **los mismos números en círculos** en el texto y en el código, el diagrama o el gráfico. En el código, cada número tiene el mismo color a los dos lados. En los gráficos, usa color si el número marca un grupo que se repite. Todos los círculos del texto, el código y los gráficos miden lo mismo. Si un párrafo empieza con uno, sangra todas sus líneas.

Ejemplo
:   En la búsqueda anterior, ❷ une «Al encontrar el valor» con su `if`. Si solo se explica `return -1`, no hacen falta números.

Comprobar
:   Cada número tiene su pareja y sigue un orden. El número basta para reconocer la parte, sin ver el color, y los círculos no tapan los botones.

### Código entero y fácil de leer {: #codigo-legible}

Usado en el documento de bucles · Propuesta: evitar líneas largas
{: .nota}

Para qué
:   Reconocer los bloques sin desplazarse dentro del recuadro.

Cuándo
:   En el código explicado, los fragmentos y el paso a paso.

Cómo
:   Muestra **todo el código**, sin desplazamiento. Deja un espacio de una línea antes y después, que no se copie, y líneas en blanco entre bloques. Añade comentarios breves, **como mucho uno por bloque o función**. Permite plegar funciones, bucles y condiciones. Como propuesta, da más ancho al código para no partir las líneas o escríbelas más cortas. En el móvil, las largas se parten y conservan la sangría.

Ejemplo
:   El [programa del paso a paso](#ejemplo-debug) separa los datos del bucle, y el comentario dice qué números se suman.

Comprobar
:   La última línea se ve entera y el código plegado se puede abrir. En el móvil, las líneas partidas conservan la sangría.

### Móvil e impresión {: #movil-papel}

Usado en el documento de bucles · Propuesta: poder elegir qué va primero en el móvil
{: .nota}

Para qué
:   Entender la explicación en una pantalla estrecha y en papel.

Cuándo
:   Siempre que haya columnas, bloques plegables o elementos interactivos.

Cómo
:   **En el móvil y al imprimir, usa una columna**; en los dos casos, la SF pone primero el código. Al imprimir, despliega todo, mantén los números y quita los botones. Como propuesta, la skill podría poner primero la explicación si trata una idea nueva.

Ejemplo
:   En `posicion_de()`, al ver primero el código se encuentran los números antes de leer su explicación. Para presentar la búsqueda por primera vez, sería mejor empezar por la idea.

Comprobar
:   En el PDF no falta código ni se separa de su explicación.

## Código en acción | El programa, paso a paso | En acción {#accion}

### Paso a paso, estilo debug {: #paso-a-paso}

Usado en el documento de bucles · Propuesta: usarlo solo cuando ayude y mostrar variables, condición, qué pasa y texto escrito
{: .nota}

Para qué
:   Ver cómo cada línea cambia los datos o el resultado.

Cuándo
:   Como propuesta, si cuesta seguir un bucle, una decisión o un cambio de valores. No hace falta si una frase lo explica. Ponlo al final del caso, cuando la idea y el código ya están explicados.

Cómo
:   En ordenador, el resultado que se va formando va a la izquierda; debajo, los controles; y el código, a la derecha. En la versión interactiva, la línea marcada es la siguiente que se va a ejecutar.

    Usa **Reiniciar, Anterior, Siguiente, Siguiente posición y Reproducir**, que cambia a Pausa, e indica el paso actual y el total. «Siguiente posición» avanza una parte completa; su nombre depende del tema. Los controles no se salen de su columna. Si la línea actual está en un bloque plegado, se despliega al avanzar.

    Como propuesta, muestra también las variables, la condición, qué pasa y el texto escrito si ayudan. Mantén a la vista la línea actual y los controles, también en el móvil. En el documento de bucles no siempre cabían juntos.

Comprobar
:   Cada paso coincide con la ejecución real. Se puede usar con el teclado, y sus cambios se anuncian a los lectores de pantalla.

#### Ejemplo completo: sumar solo los positivos {: #ejemplo-debug}

Esta tabla es **estática**: no tiene botones. Sus 11 pasos salen de una ejecución real. Empiezan después de las asignaciones, con `suma = 0`. Cada fila indica la línea que se ejecuta y cómo quedan las variables después.

```python
numeros = [4, -1, 3]
suma = 0

# Solo se suman los números positivos.
for numero in numeros:
    if numero > 0:
        suma = suma + numero
        print("Suma:", suma)
```

| Paso | Línea que se ejecuta | Qué pasa | Variables después | Salida hasta ahora |
| --- | --- | --- | --- | --- |
| 1 | `for numero in numeros:` | Toma el valor `4` | `numero = 4`<br>`suma = 0` | Nada todavía |
| 2 | `if numero > 0:` | `4 > 0` es `True` | `numero = 4`<br>`suma = 0` | Nada todavía |
| 3 | `suma = suma + numero` | Suma `0 + 4` | `numero = 4`<br>`suma = 4` | Nada todavía |
| 4 | `print("Suma:", suma)` | Escribe la suma | `numero = 4`<br>`suma = 4` | `Suma: 4` |
| 5 | `for numero in numeros:` | Toma el valor `-1` | `numero = -1`<br>`suma = 4` | `Suma: 4` |
| 6 | `if numero > 0:` | `-1 > 0` es `False` | `numero = -1`<br>`suma = 4` | `Suma: 4` |
| 7 | `for numero in numeros:` | Toma el valor `3` | `numero = 3`<br>`suma = 4` | `Suma: 4` |
| 8 | `if numero > 0:` | `3 > 0` es `True` | `numero = 3`<br>`suma = 4` | `Suma: 4` |
| 9 | `suma = suma + numero` | Suma `4 + 3` | `numero = 3`<br>`suma = 7` | `Suma: 4` |
| 10 | `print("Suma:", suma)` | Escribe la suma | `numero = 3`<br>`suma = 7` | `Suma: 4`<br>`Suma: 7` |
| 11 | `for numero in numeros:` | No quedan números: el bucle termina | `numero = 3`<br>`suma = 7` | `Suma: 4`<br>`Suma: 7` |

### Elegir los pasos útiles {: #pasos-utiles}

Usado en el documento de bucles · Propuesta: usar otros datos, mostrar el interior de una función y resumir repeticiones
{: .nota}

Para qué
:   Entender el proceso sin recorrer cientos de pasos iguales.

Cuándo
:   Siempre que haya paso a paso. Como propuesta, si una función es la idea principal del caso, muestra también su interior.

Cómo
:   Usa datos pequeños. Como propuesta, incluye un «sí», un «no» y el final. Empieza cuando los datos estén preparados. Los comentarios y las líneas en blanco no son pasos. **Ejecuta cada función en un solo paso** si ya se ha explicado. Permite saltar partes completas. Como propuesta, si se repiten muchas vueltas, muestra la primera, un cambio importante y la última, e indica cuáles faltan.

Ejemplo
:   La lista `[4, -1, 3]` muestra las dos respuestas de la condición y el final, en 11 pasos.

Comprobar
:   No falta ningún paso necesario para entender el resultado, y se indica qué se ha resumido.

### Sin JavaScript y al imprimir {: #sin-js}

Usado en el documento de bucles · Propuesta: añadir la tabla de pasos
{: .nota}

Para qué
:   Que la explicación sirva sin la parte interactiva.

Cuándo
:   En cualquier recurso interactivo. Si el original ya es una tabla estática, no hace falta otra versión.

Cómo
:   Muestra **el resultado y el código** en una versión fija, sin botones. Como propuesta, añade una tabla con los pasos principales.

Ejemplo
:   La [tabla de pasos](#ejemplo-debug) funciona sin botones y se puede imprimir.

Comprobar
:   Al desactivar JavaScript o imprimir, siguen estando el resultado y el código.

### Un componente para otros temas {: #componente}

Propuesta
{: .nota}

Para qué
:   No programar un paso a paso distinto para cada tema.

Cuándo
:   Si varios documentos lo necesitan. Para un caso único, puede bastar con una tabla.

Cómo
:   Separa los datos de la ejecución de cómo se muestran. Cada lenguaje necesita una forma de obtener su traza.

| Parte | Qué recibe o guarda |
| --- | --- |
| Entradas | Código, datos iniciales y líneas en las que se para |
| Estado | Antes y después: variables, estructura de datos y función en la que está |
| Pasos | Línea, condición y su resultado, y qué pasa |
| Salida | Texto o dibujo que se ha formado hasta ese momento |

Ejemplo
:   Una lista puede verse como una fila de valores y una búsqueda, como la zona que queda por mirar, sin cambiar los controles.

Comprobar
:   Compáralo con la ejecución real de dos programas distintos, sin reglas escritas solo para uno de ellos.

## Escribir | Textos que ayudan a entender | Texto {#texto}

### Completo, pero sin relleno {: #sin-relleno}

Usado en el documento de bucles
{: .nota}

Para qué
:   Que quien empieza pueda seguir el razonamiento sin leer dos veces lo mismo.

Cuándo
:   En todo el documento, según lo que ya sabe quien lo lee.

Cómo
:   Incluye lo necesario para seguir el caso y añade **un porqué breve** a los resultados que no se vean claros. Quita lo que el código no usa, los avisos que no ayudan y lo que el alumnado ya sabe. No repitas explicaciones: si hace falta recordar una, enlázala. Antes de quitar algo, comprueba que no falte para entender el caso.

Ejemplo
:   «`es_edad_valida(120)` devuelve `True`, porque el límite también vale». Si el código no usa meses, no expliques cómo calcularlos.

Comprobar
:   Al quitar cada frase, ¿falta algo para entenderlo? Si no, sobra.

### Nombres y comentarios con sentido {: #nombres}

Usado en el documento de bucles · Propuesta: usar los mismos nombres en los gráficos
{: .nota}

Para qué
:   Entender qué hace cada parte y adquirir buenos hábitos.

Cuándo
:   En todo el código y en las partes que hablen de él.

Cómo
:   Usa nombres que se entiendan y sean iguales en el texto, el código y los gráficos. Al nombrar funciones en textos, títulos y comentarios, escríbelas con `()`. El comentario explica **el porqué o para qué sirve el bloque**, sin repetir cada línea.

Ejemplo
:   `es_edad_valida()` se entiende mejor que `comprobar2()`. El comentario aclara los límites:

```python
def es_edad_valida(edad):
    # Los dos límites también valen.
    return 0 <= edad <= 120
```

Comprobar
:   El nombre se entiende sin leer la función, y los comentarios siguen siendo ciertos si cambia el código.

## Entregar | Programas, archivos y navegación | Entrega {#entrega}

### El programa completo, en el repositorio {: #programa}

Usado en el documento de bucles · Propuesta: organizar todos los tutoriales por lenguaje
{: .nota}

Para qué
:   Descargar y probar un programa actualizado sin repetir todo su código en el documento.

Cuándo
:   Si hay programas para ejecutar. El código que solo muestra una idea puede quedarse en la explicación.

Cómo
:   Guarda **un programa completo, ejecutable y con comentarios** por caso, con `main()` o lo equivalente en su lenguaje. Pon el enlace y cómo ejecutarlo al final del caso. Si se necesita, al copiar el código se puede ofrecer el enlace al programa actualizado. Eso no impide copiarlo.

    El README indica los objetivos, la dificultad, los programas y cómo ejecutarlos. Está decidido separar los tutoriales por lenguaje, con su propia numeración desde 01, pero **todavía no se aplica a todos**.

Ejemplo
:   Este programa calcula la media y escribe `Media: 7.0`:

```python
def media(notas):
    return sum(notas) / len(notas)


def main():
    notas = [6, 8, 7]
    print("Media:", media(notas))


if __name__ == "__main__":
    main()
```

Comprobar
:   El programa se ejecuta como indica el documento, su salida es la que se muestra y el enlace lleva a la versión correcta.

### Un archivo que funciona sin conexión {: #sin-conexion}

Usado en el documento de bucles · Propuesta: comprobar la licencia de la letra y decidir si hace falta un solo archivo para consultar en línea
{: .nota}

Para qué
:   Abrir el documento recibido sin internet ni otros archivos.

Cuándo
:   Si se envía por correo o se usará sin conexión. Si solo se va a consultar en línea, quizá no haga falta un único archivo. Los enlaces a los programas necesitan internet.

Cómo
:   Incluye en el HTML **los estilos, el código, las imágenes y la letra**. Comprueba antes que la letra tenga una licencia que lo permita. Quita las notas, la edición y los ajustes de los diagramas si el alumnado no los necesita. Conserva lo útil para leer, como el buscador.

Ejemplo
:   Un tutorial de listas se envía en un solo HTML. Los enlaces a sus programas son opcionales.

Comprobar
:   Abre solo ese archivo, sin red. Se ve igual, no intenta cargar nada y no muestra las herramientas que se han quitado.

### Navegar sin perderse {: #navegacion}

Usado en el documento de bucles · Propuesta: no poner los botones en documentos cortos
{: .nota}

Para qué
:   Volver arriba o cambiar de caso desde cualquier punto.

Cuándo
:   En documentos largos. Los botones flotantes no hacen falta en uno corto.

Cómo
:   Cada caso tiene su sección. Dos botones flotantes permiten **subir e ir a una sección**. La lista marca la sección actual y, al elegir otra, la abre si está plegada. Los botones se quedan sobre el contenido, no sobre la barra lateral, y no se imprimen. Los enlaces llevan al apartado exacto.

Ejemplo
:   Desde «Buscar por mitades» se puede volver a «Recorrer una lista» con la lista de secciones.

Comprobar
:   Cada enlace abre el destino, también si está plegado. Los botones funcionan con el teclado y no tapan el texto.

### Un aspecto sobrio y ajustable {: #aspecto}

Usado en el documento de bucles · Propuesta: acordar el aspecto en el piloto y usar estas preferencias como opciones
{: .nota}

Para qué
:   Que el aspecto ayude a leer y sea igual en todo el documento.

Cuándo
:   En todo el documento. Acuerda el aspecto en el piloto.

Cómo
:   Usa el estilo del proyecto y revisa el contraste en claro y oscuro. Los colores siguen el modo de la página, no el del sistema. **Estas preferencias se pueden cambiar:** recuadros sin barra lateral, código con borde, portada sin línea decorativa, un solo recuadro inicial y sin índice de casos en el menú. Si un dibujo ocupa demasiado, redúcelo un poco, pero que se siga leyendo.

Ejemplo
:   Otro proyecto puede cambiar los colores y los bordes sin cambiar la estructura ni los ejemplos.

Comprobar
:   Los elementos iguales se ven igual. El texto y los números se leen bien con los dos modos.

### Cambiar de lenguaje {: #lenguajes}

Propuesta
{: .nota}

Para qué
:   Aprovechar las mismas explicaciones en varios lenguajes. **Está pendiente: todavía no se ha hecho.**

Cuándo
:   Si los casos siguen la misma idea. Si la solución cambia mucho, es mejor hacer otra explicación.

Cómo
:   Mantén la idea, el algoritmo y las explicaciones. Cambia el código y todo lo que dependa de él: comentarios, pasos, textos de los diagramas, enlaces, formato de la salida y detalles del lenguaje.

Ejemplo
:   `for` y `enumerate()` pueden cambiar por un bucle con índices, pero la idea sigue siendo mirar los datos en orden. Aquí no se incluye ni se ha probado código de otro lenguaje.

Comprobar
:   Ejecuta los programas de cada lenguaje con los mismos datos y compara los resultados. Después, busca restos del otro lenguaje.

## Revisar | Cambios y comprobaciones | Revisar {#revisar}

### Cambios acotados y con seguimiento {: #cambios}

Propuesta
{: .nota}

Para qué
:   Cambiar lo pedido sin estropear otras partes.

Cuándo
:   Desde la primera revisión hasta la entrega.

Cómo
:   Anota qué se pide, qué puede cambiar y qué no. **Haz solo ese cambio**; si hay que tocar algo más, pregunta antes. En este proyecto, esa parte ya es una norma.

    Si una petición nueva sustituye un acuerdo, cámbialo también en la lista. Cada comentario puede estar recibido, encargado, publicado en una versión o comprobado en esa versión. Elige las pruebas según el cambio. Antes de entregar, revisa el documento completo.

Ejemplo
:   Si se pide mejorar un mensaje de la búsqueda, cambia solo ese texto. Comprueba dónde aparece y la versión en la que sale. Si también tiene que cambiar el algoritmo, pregunta antes.

Comprobar
:   Entre una versión y otra solo ha cambiado lo pedido, y no se ha perdido ningún acuerdo. Un comentario solo está «comprobado» si se ha revisado en esa versión.

### Lista final {: #lista}

Propuesta
{: .nota}

Marca solo lo que hayas comprobado en **la versión que se va a entregar**. Si algo no se aplica, indícalo.

| Qué | Pregunta final |
| --- | --- |
| Contenido | ¿Está todo lo necesario, sin repeticiones ni detalles que no se usan? |
| Progresión | ¿Las novedades se explican la primera vez y después se enlazan? |
| Código | ¿Se ejecuta, su salida es la que se muestra y se han probado los límites? |
| Paso a paso | ¿Coincide cada paso con la ejecución real, también el último? |
| Coincidencia | ¿Son iguales los nombres, las condiciones y los números en el texto, los diagramas y el código? |
| Pantallas | ¿Se lee bien en ordenador y móvil, en claro y oscuro, sin cortes ni tapar nada? |
| Sin conexión | Si lo necesita, ¿funciona solo con su archivo y con la misma letra? |
| Impresión | ¿Sale todo desplegado y completo? |
| Accesibilidad | ¿Funciona con teclado y lector de pantalla, sin depender del color? |
| Enlaces | ¿Llevan al apartado y al programa correctos? |
| Copia | ¿Se copia lo previsto, sin números ni símbolos que sobren? |
| Privacidad | ¿Se han revisado el texto, los datos ocultos y los archivos que se entregan? |

Además de pasar las pruebas automáticas, lee el documento entero. Si una prueba no encuentra nada que revisar, comprueba que detecta un error puesto a propósito. **Anota lo que no hayas probado.**

## Crear la skill | Qué haría la skill y qué cambiaría en la SF | Skill {#skill}

Todo este apartado es una **propuesta**. El nombre, el contenido y la estructura de la skill se deciden al crearla en una sesión de la SF.

| Parte | Qué incluiría la skill | Qué necesitaría la SF |
| --- | --- | --- |
| Antes de escribir | Preguntas y piloto | Pausa para aprobarlo antes de repetir |
| Contenido | Progresión y estructura que se pueden adaptar | Buscar repeticiones para revisarlas a mano |
| Código explicado | Cuándo y cómo usarlo | Explicación centrada, círculos de color enlazados, espacio alrededor, líneas partidas en el móvil y poder elegir qué va primero |
| Paso a paso | Cómo elegir y comprobar los pasos | Componente para cualquier tema, una forma de obtener la traza de cada lenguaje y una versión fija |
| Datos y salidas | Cuándo usar cada representación | Cuadrículas de consola y datos con medidas estables |
| Copia y programas | Dónde poner los enlaces | Aviso opcional al copiar, con un enlace al programa actualizado |
| Entrega | Cuándo debe funcionar sin conexión y qué herramientas se quitan | Incluir en el HTML la letra, con su licencia, y poder quitar solo el botón «Guardar» |
| Navegación y aspecto | Cuándo añadirlos y qué se puede ajustar | Botones flotantes y una opción para quitar la barra lateral de las opciones recomendadas |
| Revisión | La lista final y las pruebas según el cambio | Pruebas por recurso y versión de cada comentario al publicarlo y comprobarlo; corregir el error de JavaScript al imprimir |

Para probar la skill, se podrían crear dos documentos distintos. Uno puede tratar una búsqueda y el otro, la validación de datos. Así se vería si los patrones sirven sin copiar los casos del documento de bucles.

## Decidido | Lo que ya está decidido | Decidido {#decidido}

Está decidido qué es la guía y para qué servirá, pero los patrones no están aprobados. Lo marcado como propuesta sigue sin probar.

| Nº | Decisión | Qué fija aquí |
| --- | --- | --- |
| 104 | La experiencia del documento de bucles se entrega también como documento de la SF | Hay Markdown y HTML. La 108 cambia dónde se guarda la guía |
| 106 | La introducción del documento de la experiencia se orienta a crear una skill nueva en la SF | La skill se crea en una sesión de la SF. Su nombre y su contenido no están decididos |
| 107 | El documento de la experiencia pasa a ser una guía general para documentos de programación | Los recursos se explican para otros temas, con ejemplos generales |
| 108 | La guía para documentos de programación se guarda en su propia subcarpeta de docs | La guía se guarda en `docs/guia-documentos-programacion/` |
| 115 | La guía para documentos de programación se prepara para el commit sin detalles internos | Se quitan la sección de lo que quedaba por decidir y los detalles internos. Seis consejos pasan de «Usado» a «Propuesta», y el resumen aclara que la marca se refiere a lo principal de cada patrón. Los patrones, los ejemplos y la sección de la skill se mantienen |

## Anexo | Fuentes y límites | Fuentes {#fuentes}

La guía usa las decisiones del proyecto, la versión final del documento de bucles, sus componentes y notas de trabajo.

- Hay patrones con una parte usada y otra propuesta. Su marca indica cuál es la propuesta.
- Los ejemplos son nuevos. Se han ejecutado los de Python, y la tabla de pasos sale de una ejecución real.
- Los patrones no se han probado en otro documento, en otro lenguaje ni con alumnado.
- El paso a paso de esta guía es una tabla. El componente general no está hecho.
- Esta guía es un borrador. Antes de publicarla, hay que revisarla y pedir permiso.
