---
antetitulo: Introducción a la programación
lema: Figuras con asteriscos en la consola. // by Jumi
version: Versión 0.86 · 02/12/2026
tipo: Apuntes
destino: usuario
herramientas: -leyenda -notas -nota-texto -nota-seccion -nota-global -nota-a-parrafo -edicion -diagramas
pie: Bucles anidados en Python y C++, by Jumi · Materiales y ejercicios para aprender a programar: github.com/jumibot/tutoriales_programacion · Hecho con mi Software Factory para Claude Code: github.com/jumibot/SoftwareFactory
---
# Bucles anidados en Python y C++

> **Antes de empezar**
> Objetivos:
>
> - Usar bucles anidados.
> - Introducirte en los algoritmos.
>
> Vas a dibujar figuras geométricas con asteriscos en la consola. Cada figura tiene su sección, primero rellena y después hueca; hueca es solo el contorno. Todas las figuras usan la misma estructura general del algoritmo, que se irá ampliando poco a poco. El programa completo de cada figura, con comentarios, es un archivo del repositorio que se descarga y se ejecuta.
>
> La dificultad aumenta poco a poco:
>
> <span class="tarjetas cols-2">
> <span class="tarjeta"><strong class="tarjeta-titulo">Cuadrado relleno (1)</strong> <span class="tarjeta-texto">La estructura de doble bucle, uno para las filas y otro para las columnas.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Cuadrado hueco (2)</strong> <span class="tarjeta-texto">Un <code>if</code> decide si se escribe un asterisco o un blanco. Sus condiciones van en funciones que devuelven <span class="solo-py"><code>True</code></span><span class="solo-cpp"><code>true</code></span> o <span class="solo-py"><code>False</code></span><span class="solo-cpp"><code>false</code></span> y se unen con <span class="solo-py"><code>or</code></span><span class="solo-cpp"><code>||</code></span>; cada una mira solo la fila o solo la columna.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Primer triángulo rectángulo, relleno (3)</strong> <span class="tarjeta-texto">Las condiciones comparan la fila con la columna.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Primer triángulo rectángulo, hueco (4)</strong> <span class="tarjeta-texto">Se unen tres condiciones, una por cada lado, en lugar de dos.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Los demás triángulos rectángulos (5 a 10)</strong> <span class="tarjeta-texto">Aparece la otra diagonal, en la que se suman la fila y la columna (5 a 8). El 9 y el 10 no añaden nada nuevo.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Triángulos isósceles (11 a 14)</strong> <span class="tarjeta-texto">Aparece la simetría vertical, con una función que devuelve una distancia en lugar de <span class="solo-py"><code>True</code></span><span class="solo-cpp"><code>true</code></span> o <span class="solo-py"><code>False</code></span><span class="solo-cpp"><code>false</code></span>. La 11 usa la división entera (<span class="solo-py"><code>//</code></span><span class="solo-cpp"><code>/</code></span>) para calcular el eje, y la 13 suma la fila y la distancia.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Rombos (15 y 16)</strong> <span class="tarjeta-texto">Se usan dos simetrías a la vez, la vertical y la horizontal.</span></span>
> <span class="tarjeta"><strong class="tarjeta-titulo">Cuadrados anidados (17)</strong> <span class="tarjeta-texto">Las condiciones combinan <span class="solo-py"><code>and</code></span><span class="solo-cpp"><code>&amp;&amp;</code></span> y el resto de una división (<code>%</code>).</span></span>
> </span>

## Cuadrado relleno {#e1}

### Introducción {#e1-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un cuadrado de lado 5, relleno.

El cuadrado de lado 5 tiene 5 filas, de la F0 a la F4, y 5 columnas, de la C0 a la C4. Las cabeceras empiezan en 0, como `fila` y `columna` en el código: F0 es `fila` = 0 y C0 es `columna` = 0. Solo ayudan a situarse: el programa no las escribe.

La consola escribe de izquierda a derecha y de arriba abajo, y no puede volver atrás: hay que recorrer las filas de arriba abajo y, en cada fila, las posiciones de izquierda a derecha. Cada posición ocupa dos caracteres, `* ` si está pintada y dos espacios si está vacía, porque un carácter de la consola es más o menos el doble de alto que de ancho.

**Características:**

- **Forma:** Un cuadrado: cuatro lados iguales y cuatro ángulos rectos.
- **Simetría:** 4 ejes: el vertical (coinciden izquierda y derecha), el horizontal (arriba y abajo) y los dos inclinados (por las diagonales). Un eje de simetría divide la figura en dos mitades que coinciden al doblarla por él. Se habla de la figura dibujada, sin las cabeceras.
- **Posiciones pintadas:** 25 en total, 5 en cada fila.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Cuadrado relleno de lado 5: cinco filas y cinco columnas, todas las posiciones pintadas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Cuadrado relleno de lado 5.</figcaption></figure>

:::

### El razonamiento algorítmico {#e1-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Un bucle para una fila.** Usamos un bucle `for`, porque en la fila se repite lo mismo en las cinco posiciones. Así la instrucción se escribe una sola vez y vale para cualquier tamaño.

`range(5)` da cinco números, del 0 al 4: empieza en 0 y no llega al 5. En cada vuelta, `columna` vale uno de ellos, en orden.
{: .solo-py}

El `for` empieza con `columna = 0` y sigue mientras `columna < 5`: da cinco números, del 0 al 4, y no llega al 5. En cada vuelta, `columna` vale uno de ellos, en orden.
{: .solo-cpp}

En el gráfico, en la vuelta 3 `columna` vale 2 y se escribe `* `. No hay ninguna vuelta en la que valga 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:3" aria-label="Las cinco vueltas del bucle: columna vale 0, 1, 2, 3 y 4, y en cada vuelta se escribe un asterisco."><thead></thead><tbody><tr><th scope="row" class="ft-et">vuelta</th><td class="ft-c ">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td><td class="ft-c ">5</td></tr><tr><th scope="row" class="ft-et">columna</th><td class="ft-c ">0</td><td class="ft-c ">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row" class="ft-et">escribe</th><td class="ft-c ft-r">*</td><td class="ft-c ft-r">*</td><td class="ft-c ft-r">*</td><td class="ft-c ft-r">*</td><td class="ft-c ft-r">*</td></tr></tbody></table><figcaption>Lo que vale columna en cada vuelta y lo que se escribe.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Empieza por una fila. Hay que escribir una posición por cada columna, de la 0 a la última (`total_columnas - 1`, porque se cuenta desde 0): un bucle recorre las columnas.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>En cada vuelta se escribe una posición, `* `. `end=""` evita el salto de línea, así que todas quedan en la misma línea.
{: .solo-py}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>En cada vuelta se escribe una posición, `* `. `cout` no salta de línea, así que todas quedan en la misma línea.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Parte 3. </span>Al acabar la fila, `print()` salta a la línea siguiente. Se ejecuta una sola vez, al acabar el bucle de las columnas.
{: .solo-py}

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Parte 3. </span>Al acabar la fila, `cout << endl;` salta a la línea siguiente. Se ejecuta una sola vez, al acabar el bucle de las columnas.
{: .solo-cpp}

</div>

|||

<div class="cm solo-py" role="group" aria-label="Código de una fila: tres partes, de la 1 a la 3"><pre class="cm-pre"><code><span class="cm-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cm-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cm-l" style="--h:4ch">total_filas = tamano</span><span class="cm-l" style="--h:4ch">total_columnas = tamano</span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:4ch"><span class="sx-c"># Recorre las columnas de la fila, de izquierda a derecha.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="7" style="--h:4ch"><span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span></span><span class="cm-l" style="--h:4ch"><span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cm-g" role="group" aria-label="Parte 3"><span class="cm-l cm-en" data-n="3" style="--h:4ch"><span class="sx-f">print</span>(<wbr>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Código de una fila: tres partes, de la 1 a la 3"><pre class="cm-pre"><code><span class="cm-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cm-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cm-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cm-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:4ch"><span class="sx-c">// Recorre las columnas de la fila, de izquierda a derecha.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="7" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span></span><span class="cm-l" style="--h:4ch">}</span><span class="cm-l" style="--h:4ch"><span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cm-g" role="group" aria-label="Parte 3"><span class="cm-l cm-en" data-n="3" style="--h:4ch"><span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span></span></code></pre></div>

:::

### Los dos bucles {#e1-bucles}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Un bucle dentro de otro.** Usamos dos bucles, porque hay que repetir dos cosas: las filas y, en cada fila, las columnas. El de las columnas va dentro del de las filas.

Por cada vuelta del bucle de fuera, el de dentro da todas las suyas. Con `fila` = 0 se escriben las posiciones 1 a 5, y con `fila` = 1, de la 6 a la 10. En total son 5 × 5 = 25 posiciones.

El gráfico lleva el orden en que se escriben. Por ejemplo, la (fila 2, columna 3) es la 14: antes van dos filas enteras, 10 posiciones, y tres de la suya.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="El orden en que se escriben las 25 posiciones: del 1 al 5 en la fila 0, del 6 al 10 en la fila 1, y así hasta el 25, de izquierda a derecha y de arriba abajo."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-2c ft-t0">1</td><td class="ft-c ft-2c ft-t0">2</td><td class="ft-c ft-2c ft-t0">3</td><td class="ft-c ft-2c ft-t0">4</td><td class="ft-c ft-2c ft-t0">5</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-2c ft-t1">6</td><td class="ft-c ft-2c ft-t1">7</td><td class="ft-c ft-2c ft-t1">8</td><td class="ft-c ft-2c ft-t1">9</td><td class="ft-c ft-2c ft-t1">10</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-2c ft-t0">11</td><td class="ft-c ft-2c ft-t0">12</td><td class="ft-c ft-2c ft-t0">13</td><td class="ft-c ft-2c ft-t0">14</td><td class="ft-c ft-2c ft-t0">15</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-2c ft-t1">16</td><td class="ft-c ft-2c ft-t1">17</td><td class="ft-c ft-2c ft-t1">18</td><td class="ft-c ft-2c ft-t1">19</td><td class="ft-c ft-2c ft-t1">20</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-2c ft-t0">21</td><td class="ft-c ft-2c ft-t0">22</td><td class="ft-c ft-2c ft-t0">23</td><td class="ft-c ft-2c ft-t0">24</td><td class="ft-c ft-2c ft-t0">25</td></tr></tbody></table><figcaption>El orden en que se escriben las posiciones.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Para repetir la fila cinco veces, un bucle recorre las filas, de arriba abajo.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Dentro va el bucle de las columnas. Al empezar la fila siguiente, las columnas vuelven a empezar desde 0: por eso cada fila tiene sus 5 posiciones.

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Parte 3. </span>Aquí se escribe cada posición.

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Parte 4. </span>El `print()` va dentro del bucle de las filas pero fuera del de las columnas: se ejecuta una vez por fila, tras la última columna.
{: .solo-py}

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Parte 4. </span>El `cout << endl;` va dentro del bucle de las filas pero fuera del de las columnas: se ejecuta una vez por fila, tras la última columna.
{: .solo-cpp}

</div>

|||

<div class="cm solo-py" role="group" aria-label="Código de los dos bucles: cuatro partes, de la 1 a la 4"><pre class="cm-pre"><code><span class="cm-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="6" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="4" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span></span><span class="cm-g" role="group" aria-label="Parte 3"><span class="cm-l cm-en" data-n="3" style="--h:12ch">        <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cm-g" role="group" aria-label="Parte 4"><span class="cm-l cm-en" data-n="4" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Código de los dos bucles: cuatro partes, de la 1 a la 4"><pre class="cm-pre"><code><span class="cm-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="7" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="4" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span></span><span class="cm-g" role="group" aria-label="Parte 3"><span class="cm-l cm-en" data-n="3" style="--h:12ch">        <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span></span><span class="cm-l" style="--h:8ch">    }</span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cm-g" role="group" aria-label="Parte 4"><span class="cm-l cm-en" data-n="4" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El diagrama de flujo {#e1-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El bucle de una fila como diagrama de flujo: el óvalo es el inicio o el fin, el rectángulo un paso y el rombo una pregunta con salidas VERDADERO y FALSO.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Paso 1. </span>La cuenta de las columnas empieza en 0.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Paso 2. </span>Pregunta si queda alguna columna.

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Paso 3. </span>Lo que se repite: escribir una posición.

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Paso 4. </span>Pasa a la columna siguiente y vuelve a <span class="cm-m cm-ref" aria-hidden="true">2</span><span class="cm-sr">paso 2</span>.

Cuando <span class="cm-m cm-ref" aria-hidden="true">2</span><span class="cm-sr">paso 2</span> es FALSO, el bucle termina.

En Python, el `for` hace <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span>, <span class="cm-m cm-ref" aria-hidden="true">2</span><span class="cm-sr">paso 2</span> y <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> por ti: no hace falta escribir `columna = 0` ni `columna = columna + 1`.

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical" viewBox="0 0 531 443.0" role="img" aria-label="Diagrama de flujo del bucle de las columnas de una fila: empieza en la columna 0, pregunta si queda alguna columna, escribe una posición y pasa a la siguiente." style="font-family:var(--fuente-texto);display:block;max-width:472px" xml:space="preserve">
<defs><marker id="pt-f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f1-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f1-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="155.0" y="10.0" width="140" height="40" rx="20.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="225" y="35.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="a">
<rect class="d-caja" x="115.0" y="70.0" width="220" height="58" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="187.0" cy="88.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="187.0" y="93.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="203.0" y="93.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="225" y="115.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="b">
<polygon class="d-caja" points="225,154.0 425.0,204.0 225,254.0 25.0,204.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="187.0" cy="193.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="187.0" y="198.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="203.0" y="198.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="225" y="220.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="b" data-a="d" d="M225,254.0 L225,288.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f1-si)"/>
<text x="237" y="276.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="b" data-a="d">VERDADERO</text>
<g data-nodo="d">
<rect class="d-caja" x="115.0" y="288.0" width="220" height="58" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="187.0" cy="306.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="187.0" y="311.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="203.0" y="311.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="225" y="333.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Escribir una posición</text>
</g>
<g data-nodo="c">
<rect class="d-caja" x="115.0" y="370.0" width="220" height="58" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="187.0" cy="388.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="187.0" y="393.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="203.0" y="393.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="225" y="415.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="475.0" y="184.0" width="54" height="40" rx="20.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="502" y="209.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="inicio" data-a="a" d="M225,50 L225,70" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f1)"/>
<path data-de="a" data-a="b" d="M225,128 L225,154.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f1)"/>
<path data-de="d" data-a="c" d="M225,346.0 L225,370.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f1)"/>
<path data-de="c" data-a="b" d="M115,399.0 L10,399.0 L10,204.0 L25,204.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f1)"/>
<path data-de="b" data-a="fin" d="M425,204.0 L475,204.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f1-no)"/>
<text x="450" y="194.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="b" data-a="fin">FALSO</text>
</svg>
<figcaption>El bucle de las columnas de una fila.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el bucle de una fila. Las medidas ya están fijadas: <code>tamano = 5</code>.</p></div>
<div data-ficha="a" data-nombre="Paso 1, columnas: inicialización"><p>La cuenta empieza en 0, porque la primera columna es la 0. <code>columna</code> dice en qué posición de la fila estamos.</p></div>
<div data-ficha="b" data-nombre="Paso 2, columnas: condición"><p>Pregunta si quedan columnas por escribir. Con 5 columnas, es verdadero de la 0 a la 4; cuando <code>columna</code> vale 5, es falso y el bucle termina. Así se escriben exactamente 5 posiciones.</p></div>
<div data-ficha="d" data-nombre="Paso 3, columnas: lo que se repite"><p>Lo que se repite en cada vuelta: escribe «* », un asterisco y un espacio, en la misma línea. Se ejecuta una vez por columna: 5 veces.</p></div>
<div data-ficha="c" data-nombre="Paso 4, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha. Sin este paso, <code>columna</code> valdría siempre 0 y el bucle no acabaría nunca.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>El bucle termina con las 5 posiciones de la fila escritas. Después, el salto de línea cierra la fila.</p></div>
</div>
</figure>

:::

### El depurador {#e1-depurador}

Observa en qué orden se recorren las posiciones. ▶ marca la siguiente línea que se va a ejecutar; «Siguiente posición» salta a la posición siguiente, y pulsar una casilla lleva a ella. La fila y la columna actuales se marcan en los bordes de la cuadrícula.

<div class="cuadricula solo-py" data-figura="cuadrado_lleno" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Cuadrado relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Cuadrado relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="cuadrado_lleno" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Cuadrado relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Cuadrado relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`01_cuadrado_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/01_cuadrado_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 01_cuadrado_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`01_cuadrado_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/01_cuadrado_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Cuadrado hueco {#e2}

### Introducción {#e2-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un cuadrado de lado 5, hueco: solo el contorno.

Con tamaño 5, solo están pintadas las filas F0 y F4 y las columnas C0 y C4.

**Características:**

- **Forma:** El contorno de un cuadrado: cuatro lados iguales y el centro vacío.
- **Simetría:** 4 ejes: el vertical (coinciden izquierda y derecha), el horizontal (arriba y abajo) y los dos inclinados (por las diagonales).
- **Posiciones pintadas:** 16 en total. Por filas, de la F0 a la F4: 5, 2, 2, 2, 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Cuadrado hueco de lado 5: solo el contorno está pintado."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Cuadrado hueco de lado 5.</figcaption></figure>

:::

### El razonamiento algorítmico {#e2-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Elegir con un `if`.** Los bucles pasan por todas las posiciones, pero ahora no se escribe lo mismo en todas. Usamos un `if`, porque hace una pregunta en cada posición y, según la respuesta, ejecuta una cosa u otra:

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 0, columna 3) se pinta. La respuesta es `True`: se ejecuta lo de dentro del `if`, que escribe `* `, y no lo del `else`.
{: .solo-py}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 0, columna 3) se pinta. La respuesta es `true`: se ejecuta lo de dentro del `if`, que escribe `* `, y no lo del `else`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 2, columna 2) no se pinta. La respuesta es `False`: se ejecuta lo del `else`, que escribe dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 2, columna 2) no se pinta. La respuesta es `false`: se ejecuta lo del `else`, que escribe dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Cuadrado hueco con dos posiciones marcadas: 1, fila 0, columna 3, que se pinta; y 2, fila 2, columna 2, que no se pinta."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr></tbody></table><figcaption>La <span class="cm-m cm-ref">1</span> se pinta y la <span class="cm-m cm-ref">2</span> no.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Qué tienen en común las posiciones de los lados.** La última fila y la última columna son la `tamano - 1`, porque se cuenta desde 0: con tamaño 5, la 4.

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>Los lados horizontales, que llamamos **tapas**, están en la fila 0 o en la última, como la (fila 0, columna 3) y la (fila 4, columna 2).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>Los lados verticales, que llamamos **laterales**, están en la columna 0 o en la última, como la (fila 2, columna 0) y la (fila 2, columna 4).

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Las **esquinas** están en una tapa y en un lateral a la vez.

La (fila 2, columna 2) no está ni en una tapa ni en un lateral, y no se pinta.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Cuadrado hueco con sus posiciones en tres grupos: 1, las tapas, en las filas 0 y 4; 2, los laterales, en las columnas 0 y 4; y 3, las cuatro esquinas, que están en los dos. El centro está vacío."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> solo tapa, <span class="cm-m cm-ref cm-color cm-c2">2</span> solo lateral y <span class="cm-m cm-ref cm-color cm-c3">3</span> esquina, en los dos.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Funciones que responden `True` o `False`.** Usamos una función para cada pregunta, porque así cada una tiene nombre y el `if` se lee casi como una frase.
{: .solo-py}

**Funciones que responden `true` o `false`.** Usamos una función para cada pregunta, porque así cada una tiene nombre y el `if` se lee casi como una frase.
{: .solo-cpp}

La función [`es_tapa()`](#e2-es_tapa) recibe la fila, la columna y el tamaño de la figura. Responde con `return`: devuelve `True` si la posición está en una tapa y `False` si no. La función [`es_lateral()`](#e2-es_lateral) hace lo mismo con los laterales.
{: .solo-py}

La función [`es_tapa()`](#e2-es_tapa) recibe la fila, la columna y el tamaño de la figura. Responde con `return`: devuelve `true` si la posición está en una tapa y `false` si no. La función [`es_lateral()`](#e2-es_lateral) hace lo mismo con los laterales.
{: .solo-cpp}

El `if` usa directamente lo que devuelve la función: no hace falta compararlo con `True`.
{: .solo-py}

El `if` usa directamente lo que devuelve la función: no hace falta compararlo con `true`.
{: .solo-cpp}

La tabla tiene tres posiciones, con la respuesta de `es_tapa()` con tamaño 5.

</div>

|||

| Posición | Su fila | ¿Es la 0 o la 4? | Respuesta |
| --- | --- | --- | --- |
| F0, C3 | 0 | sí | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> |
| F4, C2 | 4 | sí | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> |
| F2, C2 | 2 | no | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> |

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Basta con una respuesta, `or`.** Para pintar una posición basta con que esté en una tapa o en un lateral. Por eso unimos las dos funciones con `or`: da `True` si al menos una de las dos es `True`, y `False` solo si las dos son `False`.
{: .solo-py}

**Basta con una respuesta, `||`.** Para pintar una posición basta con que esté en una tapa o en un lateral. Por eso unimos las dos funciones con `||`: da `true` si al menos una de las dos es `true`, y `false` solo si las dos son `false`.
{: .solo-cpp}

La tabla tiene los cuatro casos. La segunda función es `es_lateral()`. Si `es_tapa()` devuelve `True`, Python no ejecuta la segunda, porque el resultado ya es `True`. Si devuelve `False`, hay que ejecutarla para saberlo.
{: .solo-py}

La tabla tiene los cuatro casos. La segunda función es `es_lateral()`. Si `es_tapa()` devuelve `true`, C++ no ejecuta la segunda, porque el resultado ya es `true`. Si devuelve `false`, hay que ejecutarla para saberlo.
{: .solo-cpp}

Así, las esquinas no se tratan aparte. Dentro de cada función hay otro `or`, que une las dos filas o las dos columnas.
{: .solo-py}

Así, las esquinas no se tratan aparte. Dentro de cada función hay otro `||`, que une las dos filas o las dos columnas.
{: .solo-cpp}

</div>

|||

| Posición | En una tapa | En un lateral | Segunda función | Resultado |
| --- | --- | --- | --- | --- |
| F0, C0 | sí | sí | no se ejecuta | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> |
| F0, C3 | sí | no | no se ejecuta | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> |
| F2, C0 | no | sí | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> |
| F2, C2 | no | no | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> |

:::

### El diagrama de flujo {#e2-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El algoritmo del cuadrado hueco: los dos bucles y, dentro, la decisión. Cada bucle tiene los mismos pasos que el de la [sección 1](#e1-diagrama), pero con otros números, del 1 al 8, que son los mismos en todas las secciones siguientes. Un rombo con el nombre de una función, como `¿es_tapa()?`, llama a esa función y pregunta por lo que devuelve: sale por VERDADERO o por FALSO.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Pasos 1 y 2. </span>**Filas.** La fila empieza en 0 y se repite mientras quede alguna.

<span class="cm-m" aria-hidden="true">3</span><span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Pasos 3 y 4. </span>**Columnas.** Cada fila empieza otra vez en la columna 0 y recorre todas las columnas.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_tapa()`](#e2-es_tapa) (¿está en una tapa?). Si devuelve `True`, se escribe `* `; si devuelve `False`, se llama a [`es_lateral()`](#e2-es_lateral) (¿está en un lateral?), y con `True` se escribe `* ` y con `False`, dos espacios. Las dos ramas se juntan y siguen en <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span>.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_tapa()`](#e2-es_tapa) (¿está en una tapa?). Si devuelve `true`, se escribe `* `; si devuelve `false`, se llama a [`es_lateral()`](#e2-es_lateral) (¿está en un lateral?), y con `true` se escribe `* ` y con `false`, dos espacios. Las dos ramas se juntan y siguen en <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span>.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">6</span><span class="cm-sr">Paso 6. </span>**Columnas.** Pasa a la columna siguiente y vuelve a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span>. Cuando <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> es FALSO, se sale a <span class="cm-m cm-ref" aria-hidden="true">7</span><span class="cm-sr">paso 7</span>.

<span class="cm-m" aria-hidden="true">7</span><span class="cm-sr">Paso 7. </span>**Filas.** `print()` salta de línea: se ejecuta una vez por fila, al acabar las columnas.
{: .solo-py}

<span class="cm-m" aria-hidden="true">7</span><span class="cm-sr">Paso 7. </span>**Filas.** `cout << endl;` salta de línea: se ejecuta una vez por fila, al acabar las columnas.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">8</span><span class="cm-sr">Paso 8. </span>**Filas.** Pasa a la fila siguiente y vuelve a <span class="cm-m cm-ref" aria-hidden="true">2</span><span class="cm-sr">paso 2</span>. Cuando <span class="cm-m cm-ref" aria-hidden="true">2</span><span class="cm-sr">paso 2</span> es FALSO, el programa termina.

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 843.0" role="img" aria-label="Diagrama de flujo del cuadrado hueco: los dos bucles anidados y, dentro, un rombo que llama a es_tapa() y, si devuelve False, otro que llama a es_lateral(); cada rombo pregunta por lo que devuelve la función; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f2-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f2-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_tapa()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,584.0 L330,596.0 L220,596.0 L220,612.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-no)"/>
<text x="338" y="604.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g><circle cx="330" cy="684.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,662.0 L440,684.0 L336,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="pe" data-a="u" d="M220,662.0 L220,684.0 L324,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="u" data-a="cc" d="M330,690.0 L330,704.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="704.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="721.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="726.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="726.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="745.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="768.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="785.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="790.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="790.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="809.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,731.0 L34,731.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,795.0 L440,795.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="cf" data-a="bf" d="M220,795.0 L10,795.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 843.0" role="img" aria-label="Diagrama de flujo del cuadrado hueco: los dos bucles anidados y, dentro, un rombo que llama a es_tapa() y, si devuelve false, otro que llama a es_lateral(); cada rombo pregunta por lo que devuelve la función; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f2-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f2-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f2-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_tapa()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-cpp-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-cpp-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f2-cpp-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,584.0 L330,596.0 L220,596.0 L220,612.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-cpp-no)"/>
<text x="338" y="604.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g><circle cx="330" cy="684.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,662.0 L440,684.0 L336,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="pe" data-a="u" d="M220,662.0 L220,684.0 L324,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="u" data-a="cc" d="M330,690.0 L330,704.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="704.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="721.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="726.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="726.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="745.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="768.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="785.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="790.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="790.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="809.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,731.0 L34,731.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,795.0 L440,795.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,795.0 L10,795.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f2-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f2-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo del cuadrado hueco.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 5 filas y 5 columnas.</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 5 filas, es verdadero de la 0 a la 4; cuando <code>fila</code> vale 5, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. Con 5 columnas, es verdadero de la 0 a la 4; cuando <code>columna</code> vale 5, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_tapa()?"><p>Llama a <code>es_tapa()</code> y pregunta por lo que devuelve: si la posición está en una tapa, la fila de arriba (0) o la de abajo (4). Solo mira la fila. Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, aún puede estar en un lateral.</p></div>
<div data-ficha="f2" data-nombre="¿es_lateral()?"><p>Llama a <code>es_lateral()</code> y pregunta por lo que devuelve: si la posición está en un lateral, la columna de la izquierda (0) o la de la derecha (4). Solo se llega aquí si no está en una tapa. Con VERDADERO, la posición se pinta. Con FALSO, no está en ningún lado, es del hueco: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_tapa()` {#e2-es_tapa}

::: columnas figura 40

<div class="exp-centro" markdown="1">

La función pregunta si la posición está en la fila de arriba o en la de abajo: con la (fila 4, columna 2) devuelve `True`, porque está en la última fila; con la (fila 2, columna 2), `False`, porque no está ni en la primera fila ni en la última.
{: .solo-py}

La función pregunta si la posición está en la fila de arriba o en la de abajo: con la (fila 4, columna 2) devuelve `true`, porque está en la última fila; con la (fila 2, columna 2), `false`, porque no está ni en la primera fila ni en la última.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la posición y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Pregunta: ¿está la posición en la fila 0 o en la última?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_tapa(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_tapa</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Tapa: la primera fila o la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span> <span class="sx-k">or</span> fila == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_tapa(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_tapa</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Tapa: la primera fila o la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span> || fila == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_lateral()` {#e2-es_lateral}

::: columnas figura 40

<div class="exp-centro" markdown="1">

La función pregunta si la posición está en la columna de la izquierda o en la de la derecha: con la (fila 3, columna 0) devuelve `True`, porque está en la primera columna; con la (fila 3, columna 4), `True`, porque está en la última; con la (fila 3, columna 2), `False`, porque no está en ninguna de las dos.
{: .solo-py}

La función pregunta si la posición está en la columna de la izquierda o en la de la derecha: con la (fila 3, columna 0) devuelve `true`, porque está en la primera columna; con la (fila 3, columna 4), `true`, porque está en la última; con la (fila 3, columna 2), `false`, porque no está en ninguna de las dos.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Pregunta: ¿está la posición en la columna 0 o en la última?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Lateral: la primera columna o la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == <span class="sx-n">0</span> <span class="sx-k">or</span> columna == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_lateral</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Lateral: la primera columna o la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == <span class="sx-n">0</span> || columna == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e2-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en una tapa o en un lateral: se unen con `or`, como en [el razonamiento](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en una tapa o en un lateral: se unen con `||`, como en [el razonamiento](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_tapa()` y `es_lateral()`, unidas con `or`.
{: .solo-py}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_tapa()` y `es_lateral()`, unidas con `||`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Si la respuesta es verdadera escribe `* `; si no, dos espacios.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en una tapa o en un lateral.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> <span class="sx-f">es_tapa</span>(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en una tapa o en un lateral.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_tapa</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e2-depurador}

Observa cómo cada posición pasa por el `if`.

<div class="cuadricula solo-py" data-figura="cuadrado" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Cuadrado hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Cuadrado hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_tapa() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en una tapa o en un lateral.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> <span class="sx-f">es_tapa</span>(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="cuadrado" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Cuadrado hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Cuadrado hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_tapa() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en una tapa o en un lateral.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_tapa</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`02_cuadrado_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/02_cuadrado_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 02_cuadrado_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`02_cuadrado_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/02_cuadrado_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno {#e3}

### Introducción {#e3-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto abajo a la izquierda, relleno.

Un triángulo rectángulo tiene un ángulo recto, que puede estar en cualquiera de las cuatro esquinas. Aquí los dos lados que forman el ángulo recto son iguales: uno sigue una fila y el otro una columna.

La línea inclinada que cierra el triángulo es su diagonal.

**Características:**

- **Forma:** Un triángulo rectángulo con el ángulo recto abajo a la izquierda: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 15 en total. Por filas, de la F0 a la F4: 1, 2, 3, 4, 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno.</figcaption></figure>

:::

### El razonamiento algorítmico {#e3-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Comparar la fila con la columna.** Los lados del cuadrado estaban en una fila o en una columna fijas. La línea inclinada no: al bajar una fila, también avanza una columna. Por eso comparamos la columna con la fila de cada posición. Hay tres casos:

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>Si son iguales, `columna == fila`, la posición está en la **diagonal**, la línea inclinada. La (fila 2, columna 2) y la (fila 4, columna 4) se pintan.

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>Si la columna es menor, `columna < fila`, está en el **relleno**, por debajo de la diagonal. La (fila 3, columna 1) se pinta, porque 1 es menor que 3.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Si la columna es mayor, `columna > fila`, queda fuera. La (fila 1, columna 3) no se pinta, porque 3 es mayor que 1.

El programa no pregunta por el tercer caso: si no se cumple ninguno de los otros dos, escribe dos espacios.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Las 25 posiciones en tres grupos: 1, la diagonal, donde la columna es igual a la fila; 2, por debajo, donde la columna es menor; y 3, por encima, donde es mayor y no se pinta."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> relleno y <span class="cm-m cm-ref cm-color cm-c3">3</span> fuera: no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e3-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, son los del [diagrama de la sección 2](#e2-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>, la decisión.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_diagonal()`](#e3-es_diagonal) (¿está en la diagonal?). Si devuelve `True`, se escribe `* `; si devuelve `False`, se llama a [`es_relleno()`](#e3-es_relleno) (¿está dentro del triángulo?), y con `True` se escribe `* ` y con `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_diagonal()`](#e3-es_diagonal) (¿está en la diagonal?). Si devuelve `true`, se escribe `* `; si devuelve `false`, se llama a [`es_relleno()`](#e3-es_relleno) (¿está dentro del triángulo?), y con `true` se escribe `* ` y con `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 843.0" role="img" aria-label="Diagrama de flujo de la figura 3: los dos bucles anidados y, dentro, las llamadas a es_diagonal(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f3-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f3-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_diagonal()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,584.0 L330,596.0 L220,596.0 L220,612.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-no)"/>
<text x="338" y="604.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="684.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,662.0 L440,684.0 L336,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="pe" data-a="u" d="M220,662.0 L220,684.0 L324,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="u" data-a="cc" d="M330,690.0 L330,704.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="704.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="721.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="726.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="726.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="745.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="768.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="785.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="790.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="790.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="809.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,731.0 L34,731.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,795.0 L440,795.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="cf" data-a="bf" d="M220,795.0 L10,795.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 843.0" role="img" aria-label="Diagrama de flujo de la figura 3: los dos bucles anidados y, dentro, las llamadas a es_diagonal(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f3-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f3-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f3-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_diagonal()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-cpp-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-cpp-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,637.0 L530,637.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f3-cpp-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,584.0 L330,596.0 L220,596.0 L220,612.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-cpp-no)"/>
<text x="338" y="604.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="612.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="642.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="684.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,662.0 L440,684.0 L336,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="pe" data-a="u" d="M220,662.0 L220,684.0 L324,684.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="u" data-a="cc" d="M330,690.0 L330,704.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="704.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="721.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="726.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="726.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="745.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="768.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="785.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="790.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="790.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="809.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,731.0 L34,731.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,795.0 L440,795.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,795.0 L10,795.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f3-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f3-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 3.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 5 filas y 5 columnas.</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 5 filas, es verdadero de la 0 a la 4; cuando <code>fila</code> vale 5, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. Con 5 columnas, es verdadero de la 0 a la 4; cuando <code>columna</code> vale 5, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_diagonal()?"><p>Llama a <code>es_diagonal()</code>, que dice si la posición está en la diagonal, el lado inclinado del triángulo. En la diagonal la columna es igual a la fila: (0, 0), (1, 1), (2, 2)… Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, aún puede estar en el relleno.</p></div>
<div data-ficha="f2" data-nombre="¿es_relleno()?"><p>Llama a <code>es_relleno()</code>, que dice si la posición está a la izquierda de la diagonal, donde la columna es menor que la fila. Ahí está el interior del triángulo. Con VERDADERO, la posición se pinta. Con FALSO, la posición está a la derecha de la diagonal, fuera del triángulo: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_diagonal()` {#e3-es_diagonal}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 3, columna 3) devuelve `True`, porque la columna es igual que la fila; con la (fila 4, columna 2), `False`, porque 2 no es igual que 4.
{: .solo-py}

Con la (fila 3, columna 3) devuelve `true`, porque la columna es igual que la fila; con la (fila 4, columna 2), `false`, porque 2 no es igual que 4.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la posición y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la diagonal?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_diagonal(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_diagonal(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Diagonal: empieza en la fila 0, columna 0 y, al bajar una fila, la columna aumenta 1.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_diagonal(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_diagonal</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Diagonal: empieza en la fila 0, columna 0 y, al bajar una fila, la columna aumenta 1.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_relleno()` {#e3-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Llamamos relleno a las posiciones pintadas dentro del triángulo, sin la diagonal. Con la (fila 4, columna 2) devuelve `True`, porque 2 es menor que 4; con la (fila 3, columna 3), `False`, porque 3 no es menor que 3: está en la diagonal.
{: .solo-py}

Llamamos relleno a las posiciones pintadas dentro del triángulo, sin la diagonal. Con la (fila 4, columna 2) devuelve `true`, porque 2 es menor que 4; con la (fila 3, columna 3), `false`, porque 3 no es menor que 3: está en la diagonal.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición dentro del triángulo?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está a la izquierda de la diagonal, y hacia la izquierda la columna disminuye.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna &lt; fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está a la izquierda de la diagonal, y hacia la izquierda la columna disminuye.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna &lt; fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e3-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en la diagonal o en el relleno: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en la diagonal o en el relleno: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_diagonal()` y `es_relleno()`, unidas con `or`.
{: .solo-py}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_diagonal()` y `es_relleno()`, unidas con `||`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Si la respuesta es verdadera escribe `* `; si no, dos espacios.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, columna, tamano):</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, columna, tamano)) {</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e3-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_bi" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_bi" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`03_rectangulo_abajo_izquierda_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/03_rectangulo_abajo_izquierda_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 03_rectangulo_abajo_izquierda_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`03_rectangulo_abajo_izquierda_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/03_rectangulo_abajo_izquierda_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco {#e4}

### Introducción {#e4-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto abajo a la izquierda, hueco: solo el contorno.

El contorno del triángulo tiene tres lados: la diagonal, un lado horizontal y un lado vertical.

**Características:**

- **Forma:** El contorno de un triángulo rectángulo con el ángulo recto abajo a la izquierda: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 12 en total. Por filas, de la F0 a la F4: 1, 2, 2, 2, 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e4-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Unir tres preguntas.** El contorno tiene tres lados y cada uno tiene su propia condición. Por eso usamos tres funciones unidas con [`or`](#e2-razonamiento): basta con que la posición esté en uno de los lados.
{: .solo-py}

**Unir tres preguntas.** El contorno tiene tres lados y cada uno tiene su propia condición. Por eso usamos tres funciones unidas con [`||`](#e2-razonamiento): basta con que la posición esté en uno de los lados.
{: .solo-cpp}

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La **diagonal** es la línea inclinada de la [sección 3](#e3-razonamiento).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>La **base**, el lado horizontal, es la fila de abajo, la última (la 4 con tamaño 5).

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>El **lateral**, el lado vertical, es la columna 0.

<span class="cm-m cm-color cm-c4" aria-hidden="true">4</span><span class="cm-sr">Zona 4. </span>Las tres **esquinas** están cada una en dos lados. La (fila 4, columna 0), por ejemplo, está en la base y en el lateral.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo hueco con sus posiciones en cuatro grupos: 1, la diagonal; 2, la base, en la fila 4; 3, el lateral, en la columna 0; y 4, las tres esquinas, cada una en dos lados: fila 0, columna 0; fila 4, columna 0; y fila 4, columna 4."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> base, <span class="cm-m cm-ref cm-color cm-c3">3</span> lateral y <span class="cm-m cm-ref cm-color cm-c4">4</span> esquina, en dos lados.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**En qué orden se pregunta.** Las funciones se ejecutan de izquierda a derecha, en el orden del `if`. En cuanto una devuelve `True`, las siguientes no se ejecutan.
{: .solo-py}

**En qué orden se pregunta.** Las funciones se ejecutan de izquierda a derecha, en el orden del `if`. En cuanto una devuelve `true`, las siguientes no se ejecutan.
{: .solo-cpp}

La esquina de la (fila 4, columna 0) no está en la diagonal, pero sí en la base: se pinta sin ejecutar `es_lateral()`, aunque también esté en el lateral.

La tabla tiene lo que devuelve cada función, en el orden en que se ejecutan.

</div>

|||

| Posición | ¿Diagonal? | ¿Base? | ¿Lateral? | ¿Se pinta? |
| --- | --- | --- | --- | --- |
| F2, C2 | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> | no se ejecuta | no se ejecuta | sí |
| F4, C0 | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> | no se ejecuta | sí |
| F2, C0 | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`True`</span><span class="solo-cpp">`true`</span> | sí |
| F3, C1 | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | <span class="solo-py">`False`</span><span class="solo-cpp">`false`</span> | no |

:::

### El diagrama de flujo {#e4-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, son los del [diagrama de la sección 2](#e2-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>, la decisión.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_diagonal()`](#e4-es_diagonal) (¿está en la diagonal?). Si devuelve `True`, se escribe `* `; si devuelve `False`, se llama a [`es_base()`](#e4-es_base) (¿está en la base?) y, si tampoco, a [`es_lateral()`](#e4-es_lateral) (¿está en el lateral?). Si la última también devuelve `False`, se escriben dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Se llama a [`es_diagonal()`](#e4-es_diagonal) (¿está en la diagonal?). Si devuelve `true`, se escribe `* `; si devuelve `false`, se llama a [`es_base()`](#e4-es_base) (¿está en la base?) y, si tampoco, a [`es_lateral()`](#e4-es_lateral) (¿está en el lateral?). Si la última también devuelve `false`, se escriben dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 939.0" role="img" aria-label="Diagrama de flujo de la figura 4: los dos bucles anidados y, dentro, las llamadas a es_diagonal(), es_base(), es_lateral(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f4-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f4-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_diagonal()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_base()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="f3" d="M330,584.0 L330,608.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-no)"/>
<text x="342" y="601.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="f3">FALSO</text>
<g data-nodo="f3">
<polygon class="d-caja" points="330,608.0 425.0,644.0 330,680.0 235.0,644.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="649.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f3" data-a="pa" d="M425.0,644.0 L618,644.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-si)"/>
<text x="431.0" y="636.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f3" data-a="pa">VERDADERO</text>
<path data-de="f3" data-a="pe" d="M330,680.0 L330,692.0 L220,692.0 L220,708.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-no)"/>
<text x="338" y="700.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f3" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="708.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="738.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="708.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="738.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="780.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,758.0 L440,780.0 L336,780.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="pe" data-a="u" d="M220,758.0 L220,780.0 L324,780.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="u" data-a="cc" d="M330,786.0 L330,800.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="800.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="817.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="822.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="822.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="841.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="864.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="881.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="886.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="886.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="905.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,827.0 L34,827.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,891.0 L440,891.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="cf" data-a="bf" d="M220,891.0 L10,891.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 939.0" role="img" aria-label="Diagrama de flujo de la figura 4: los dos bucles anidados y, dentro, las llamadas a es_diagonal(), es_base(), es_lateral(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f4-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f4-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f4-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="bc" data-a="f1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="f1">VERDADERO</text>
<g data-nodo="f1">
<polygon class="d-caja" points="330,416.0 425.0,452.0 330,488.0 235.0,452.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="457.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_diagonal()?</text>
</g>
<circle cx="135.0" cy="452.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="457.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="457.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,452.0 L618,452.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-cpp-si)"/>
<text x="431.0" y="444.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,488.0 L330,512.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-cpp-no)"/>
<text x="342" y="505.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,512.0 425.0,548.0 330,584.0 235.0,548.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="553.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_base()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,548.0 L618,548.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-cpp-si)"/>
<text x="431.0" y="540.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="f3" d="M330,584.0 L330,608.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-cpp-no)"/>
<text x="342" y="601.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="f3">FALSO</text>
<g data-nodo="f3">
<polygon class="d-caja" points="330,608.0 425.0,644.0 330,680.0 235.0,644.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="649.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f3" data-a="pa" d="M425.0,644.0 L618,644.0 L618,733.0 L530,733.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f4-cpp-si)"/>
<text x="431.0" y="636.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f3" data-a="pa">VERDADERO</text>
<path data-de="f3" data-a="pe" d="M330,680.0 L330,692.0 L220,692.0 L220,708.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-cpp-no)"/>
<text x="338" y="700.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f3" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="708.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="738.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="708.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="738.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="780.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,758.0 L440,780.0 L336,780.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="pe" data-a="u" d="M220,758.0 L220,780.0 L324,780.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="u" data-a="cc" d="M330,786.0 L330,800.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="800.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="817.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="822.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="822.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="841.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="864.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="881.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="886.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="886.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="905.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,827.0 L34,827.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,891.0 L440,891.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,891.0 L10,891.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f4-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f4-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 4.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 5 filas y 5 columnas.</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 5 filas, es verdadero de la 0 a la 4; cuando <code>fila</code> vale 5, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. Con 5 columnas, es verdadero de la 0 a la 4; cuando <code>columna</code> vale 5, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_diagonal()?"><p>Llama a <code>es_diagonal()</code>, que dice si la posición está en la diagonal, el lado inclinado del triángulo. En la diagonal la columna es igual a la fila: (0, 0), (1, 1), (2, 2)… Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, se pregunta por la base.</p></div>
<div data-ficha="f2" data-nombre="¿es_base()?"><p>Llama a <code>es_base()</code>, que dice si la posición está en la base, la fila de abajo: la 4 (<code>tamano - 1</code>). Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, se pregunta por el lateral.</p></div>
<div data-ficha="f3" data-nombre="¿es_lateral()?"><p>Llama a <code>es_lateral()</code>, que dice si la posición está en el lateral, el lado vertical de la izquierda: la columna 0. Con VERDADERO, la posición se pinta. Con FALSO, la posición no está en ninguno de los tres lados, es del hueco o de fuera: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_diagonal()` {#e4-es_diagonal}

Es la misma que en la [sección 3](#e3-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_base()` {#e4-es_base}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 4, columna 1) devuelve `True`, porque la última fila es la 4; con la (fila 2, columna 1), `False`, porque está en la fila 2, que no es la última.
{: .solo-py}

Con la (fila 4, columna 1) devuelve `true`, porque la última fila es la 4; con la (fila 2, columna 1), `false`, porque está en la fila 2, que no es la última.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la posición y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la base?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_base(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_base</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_lateral()` {#e4-es_lateral}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 1, columna 0) devuelve `True`, porque está en la primera columna; con la (fila 1, columna 2), `False`, porque está en la columna 2, que no es la primera.
{: .solo-py}

Con la (fila 1, columna 0) devuelve `true`, porque está en la primera columna; con la (fila 1, columna 2), `false`, porque está en la columna 2, que no es la primera.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en el lado vertical?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Lateral: la columna de la izquierda, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == <span class="sx-n">0</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_lateral</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Lateral: la columna de la izquierda, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == <span class="sx-n">0</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e4-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en uno de los tres lados: se unen con `or`, como en [el razonamiento](#e4-razonamiento).
{: .solo-py}

Una posición se pinta si está en uno de los tres lados: se unen con `||`, como en [el razonamiento](#e4-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_diagonal()`, `es_base()` y `es_lateral()`, unidas con `or`.
{: .solo-py}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>El `if` pregunta con `es_diagonal()`, `es_base()` y `es_lateral()`, unidas con `||`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Si la respuesta es verdadera escribe `* `; si no, dos espacios.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="4" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e4-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_bi" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_bi" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`04_rectangulo_abajo_izquierda_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/04_rectangulo_abajo_izquierda_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 04_rectangulo_abajo_izquierda_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`04_rectangulo_abajo_izquierda_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/04_rectangulo_abajo_izquierda_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno {#e5}

### Introducción {#e5-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto arriba a la izquierda, relleno.

La línea inclinada va de arriba a la derecha a abajo a la izquierda.

**Características:**

- **Forma:** Un triángulo rectángulo con el ángulo recto arriba a la izquierda: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 15 en total. Por filas, de la F0 a la F4: 5, 4, 3, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno.</figcaption></figure>

:::

### El razonamiento algorítmico {#e5-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Sumar la fila y la columna.** Esta línea está inclinada hacia el otro lado: al bajar una fila, va una columna hacia la izquierda. Ya no vale `columna == fila`. Usamos la suma de la fila y la columna, porque en toda la línea es la misma: la fila aumenta 1 y la columna disminuye 1.

En la primera fila, la línea está en la última columna, y la suma es `0 + tamano - 1`. Por eso la diagonal es `fila + columna == tamano - 1`: con tamaño 5, suma 4. La (fila 1, columna 3) y la (fila 2, columna 2) suman 4 y se pintan.

El relleno está antes de la diagonal, donde la suma es menor: `fila + columna < tamano - 1`. La (fila 0, columna 0) suma 0 y se pinta. Las posiciones que suman más de 4 quedan fuera: la (fila 3, columna 3) suma 6 y no se pinta.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="La suma de la fila y la columna en cada posición, de 0 a 8. Las que suman 4 son la diagonal; las que suman menos de 4, el relleno; y las que suman más de 4 no se pintan."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td><td class="ft-c ">8</td></tr></tbody></table><figcaption>La suma de la fila y la columna. Subrayada: diagonal. Con fondo y sin subrayar: relleno.</figcaption></figure>

:::

### El diagrama de flujo {#e5-diagrama}

El diagrama es el mismo que en la [sección 3](#e3-diagrama): solo cambian las condiciones de `es_diagonal()` y `es_relleno()`.

### La función `es_diagonal()` {#e5-es_diagonal}

::: columnas figura 40

<div class="exp-centro" markdown="1">

La diagonal se explica en la [sección 3](#e3-razonamiento). Con la (fila 3, columna 1) devuelve `True`, porque `3 + 1 = 4`; con la (fila 2, columna 1), `False`, porque `2 + 1 = 3`.
{: .solo-py}

La diagonal se explica en la [sección 3](#e3-razonamiento). Con la (fila 3, columna 1) devuelve `true`, porque `3 + 1 = 4`; con la (fila 2, columna 1), `false`, porque `2 + 1 = 3`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la posición y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la diagonal?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_diagonal(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_diagonal(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Diagonal: al bajar una fila, la columna disminuye 1: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_diagonal(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_diagonal</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Diagonal: al bajar una fila, la columna disminuye 1: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_relleno()` {#e5-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 1, columna 2) devuelve `True`, porque `1 + 2 = 3`, menos de 4; con la (fila 3, columna 1), `False`, porque `3 + 1 = 4`: está en la diagonal.
{: .solo-py}

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 1, columna 2) devuelve `true`, porque `1 + 2 = 3`, menos de 4; con la (fila 3, columna 1), `false`, porque `3 + 1 = 4`: está en la diagonal.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición dentro del triángulo?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está a la izquierda de la diagonal, y hacia la izquierda la suma disminuye.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna &lt; tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está a la izquierda de la diagonal, y hacia la izquierda la suma disminuye.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna &lt; tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e5-if}

Es el mismo que en la [sección 3](#e3-if): se pinta si la posición está en la diagonal o en el relleno.

### El depurador {#e5-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_ai" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_ai" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`05_rectangulo_arriba_izquierda_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/05_rectangulo_arriba_izquierda_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 05_rectangulo_arriba_izquierda_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`05_rectangulo_arriba_izquierda_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/05_rectangulo_arriba_izquierda_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco {#e6}

### Introducción {#e6-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto arriba a la izquierda, hueco: solo el contorno.

El contorno del triángulo tiene tres lados: la diagonal, un lado horizontal y un lado vertical.

**Características:**

- **Forma:** El contorno de un triángulo rectángulo con el ángulo recto arriba a la izquierda: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 12 en total. Por filas, de la F0 a la F4: 5, 2, 2, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e6-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La línea inclinada, la diagonal, es la misma que en la [sección 5](#e5).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>El lado horizontal, que llamamos base, es la fila de arriba, la 0.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>El lado vertical, el lateral, es la columna 0.

<span class="cm-m cm-color cm-c4" aria-hidden="true">4</span><span class="cm-sr">Zona 4. </span>Las tres esquinas están cada una en dos lados.

Las tres preguntas se unen como en la [sección 4](#e4-razonamiento).

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Figura 6 con sus posiciones en cuatro grupos: 1, la diagonal; 2, la base; 3, el lateral; y 4, las tres esquinas, cada una en dos lados."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> base, <span class="cm-m cm-ref cm-color cm-c3">3</span> lateral y <span class="cm-m cm-ref cm-color cm-c4">4</span> esquina, en dos lados.</figcaption></figure>

:::

### El diagrama de flujo {#e6-diagrama}

El diagrama es el mismo que en la [sección 4](#e4-diagrama): solo cambian las condiciones de `es_diagonal()` y `es_base()`.

### La función `es_diagonal()` {#e6-es_diagonal}

Es la misma que en la [sección 5](#e5-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_base()` {#e6-es_base}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 0, columna 1) devuelve `True`, porque está en la primera fila; con la (fila 2, columna 1), `False`, porque está en la fila 2, que no es la primera.
{: .solo-py}

Con la (fila 0, columna 1) devuelve `true`, porque está en la primera fila; con la (fila 2, columna 1), `false`, porque está en la fila 2, que no es la primera.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la posición y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la base?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_base(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Base: la fila de arriba, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_base</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Base: la fila de arriba, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_lateral()` {#e6-es_lateral}

Es la misma que en la [sección 4](#e4-es_lateral): comprueba si la posición está en la primera columna.

### El `if` {#e6-if}

Es el mismo que en la [sección 4](#e4-if): se pinta si la posición está en uno de los tres lados.

### El depurador {#e6-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_ai" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_ai" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`06_rectangulo_arriba_izquierda_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/06_rectangulo_arriba_izquierda_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 06_rectangulo_arriba_izquierda_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`06_rectangulo_arriba_izquierda_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/06_rectangulo_arriba_izquierda_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto abajo a la derecha, relleno {#e7}

### Introducción {#e7-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto abajo a la derecha, relleno.

La línea inclinada va de arriba a la derecha a abajo a la izquierda.

**Características:**

- **Forma:** Un triángulo rectángulo con el ángulo recto abajo a la derecha: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 15 en total. Por filas, de la F0 a la F4: 1, 2, 3, 4, 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, relleno: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, relleno.</figcaption></figure>

:::

### El razonamiento algorítmico {#e7-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La diagonal cumple la misma condición que en la [sección 5](#e5-razonamiento).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>Dentro del triángulo, las demás posiciones pintadas, el [relleno](#e3-es_relleno), cumplen otra cosa. Las posiciones pintadas después de la diagonal suman más de 4: la (fila 4, columna 4) suma 8 y se pinta; la (fila 0, columna 0) suma 0 y no.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Las posiciones de fuera no se pintan.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Figura 7 con sus 25 posiciones en tres grupos: 1, la diagonal; 2, el relleno; y 3, las posiciones de fuera, que no se pintan."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td></tr><tr><th scope="row">F1</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F2</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F3</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> relleno y <span class="cm-m cm-ref cm-color cm-c3">3</span> fuera: no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e7-diagrama}

El diagrama es el mismo que en la [sección 3](#e3-diagrama): solo cambian las condiciones de `es_diagonal()` y `es_relleno()`.

### La función `es_diagonal()` {#e7-es_diagonal}

Es la misma que en la [sección 5](#e5-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_relleno()` {#e7-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 3, columna 2) devuelve `True`, porque `3 + 2 = 5`, más de 4; con la (fila 1, columna 3), `False`, porque `1 + 3 = 4`: está en la diagonal.
{: .solo-py}

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 3, columna 2) devuelve `true`, porque `3 + 2 = 5`, más de 4; con la (fila 1, columna 3), `false`, porque `1 + 3 = 4`: está en la diagonal.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición dentro del triángulo?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está a la derecha de la diagonal, y hacia la derecha la suma aumenta.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna &gt; tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está a la derecha de la diagonal, y hacia la derecha la suma aumenta.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + columna &gt; tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e7-if}

Es el mismo que en la [sección 3](#e3-if): se pinta si la posición está en la diagonal o en el relleno.

### El depurador {#e7-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_bd" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_bd" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`07_rectangulo_abajo_derecha_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/07_rectangulo_abajo_derecha_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 07_rectangulo_abajo_derecha_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`07_rectangulo_abajo_derecha_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/07_rectangulo_abajo_derecha_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto abajo a la derecha, hueco {#e8}

### Introducción {#e8-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto abajo a la derecha, hueco: solo el contorno.

El contorno del triángulo tiene tres lados: la diagonal, un lado horizontal y un lado vertical.

**Características:**

- **Forma:** El contorno de un triángulo rectángulo con el ángulo recto abajo a la derecha: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 12 en total. Por filas, de la F0 a la F4: 1, 2, 2, 2, 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, hueco: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e8-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La línea inclinada, la diagonal, es la misma que en la [sección 5](#e5-razonamiento).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>El lado horizontal, que llamamos base, es la fila de abajo, la última (la 4 con tamaño 5).

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>El lado vertical, el lateral, es la última columna (la 4 con tamaño 5).

<span class="cm-m cm-color cm-c4" aria-hidden="true">4</span><span class="cm-sr">Zona 4. </span>Las tres esquinas están cada una en dos lados.

Las tres preguntas se unen como en la [sección 4](#e4-razonamiento).

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Figura 8 con sus posiciones en cuatro grupos: 1, la diagonal; 2, la base; 3, el lateral; y 4, las tres esquinas, cada una en dos lados."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr><tr><th scope="row">F1</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F2</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F3</th><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> base, <span class="cm-m cm-ref cm-color cm-c3">3</span> lateral y <span class="cm-m cm-ref cm-color cm-c4">4</span> esquina, en dos lados.</figcaption></figure>

:::

### El diagrama de flujo {#e8-diagrama}

El diagrama es el mismo que en la [sección 4](#e4-diagrama): solo cambian las condiciones de `es_diagonal()` y `es_lateral()`.

### La función `es_diagonal()` {#e8-es_diagonal}

Es la misma que en la [sección 5](#e5-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_base()` {#e8-es_base}

Es la misma que en la [sección 4](#e4-es_base): comprueba si la posición está en la última fila.

### La función `es_lateral()` {#e8-es_lateral}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 1, columna 4) devuelve `True`, porque la última columna es la 4; con la (fila 1, columna 2), `False`, porque está en la columna 2, que no es la última.
{: .solo-py}

Con la (fila 1, columna 4) devuelve `true`, porque la última columna es la 4; con la (fila 1, columna 2), `false`, porque está en la columna 2, que no es la última.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en el lado vertical?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Lateral: la columna de la derecha, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_lateral</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Lateral: la columna de la derecha, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e8-if}

Es el mismo que en la [sección 4](#e4-if): se pinta si la posición está en uno de los tres lados.

### El depurador {#e8-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_bd" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_bd" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto abajo a la derecha, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="60">·</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto abajo a la derecha, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`08_rectangulo_abajo_derecha_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/08_rectangulo_abajo_derecha_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 08_rectangulo_abajo_derecha_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`08_rectangulo_abajo_derecha_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/08_rectangulo_abajo_derecha_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto arriba a la derecha, relleno {#e9}

### Introducción {#e9-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto arriba a la derecha, relleno.

La línea inclinada va de arriba a la izquierda a abajo a la derecha.

**Características:**

- **Forma:** Un triángulo rectángulo con el ángulo recto arriba a la derecha: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 15 en total. Por filas, de la F0 a la F4: 5, 4, 3, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, relleno: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, relleno.</figcaption></figure>

:::

### El razonamiento algorítmico {#e9-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La diagonal cumple la misma condición que en la [sección 3](#e3-razonamiento).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>Dentro del triángulo, las demás posiciones pintadas, el [relleno](#e3-es_relleno), cumplen otra cosa. Las posiciones pintadas por encima de la diagonal tienen la columna mayor que la fila: la (fila 1, columna 3) se pinta; la (fila 3, columna 1) no.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Las posiciones de fuera no se pintan.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Figura 9 con sus 25 posiciones en tres grupos: 1, la diagonal; 2, el relleno; y 3, las posiciones de fuera, que no se pintan."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F1</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F2</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F3</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F4</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> relleno y <span class="cm-m cm-ref cm-color cm-c3">3</span> fuera: no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e9-diagrama}

El diagrama es el mismo que en la [sección 3](#e3-diagrama): solo cambia la condición de `es_relleno()`.

### La función `es_diagonal()` {#e9-es_diagonal}

Es la misma que en la [sección 3](#e3-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_relleno()` {#e9-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 1, columna 4) devuelve `True`, porque 4 es mayor que 1; con la (fila 3, columna 3), `False`, porque 3 no es mayor que 3: está en la diagonal.
{: .solo-py}

El relleno se explica en la [sección 3](#e3-es_relleno). Con la (fila 1, columna 4) devuelve `true`, porque 4 es mayor que 1; con la (fila 3, columna 3), `false`, porque 3 no es mayor que 3: está en la diagonal.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma posición y el mismo tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición dentro del triángulo?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está a la derecha de la diagonal, y hacia la derecha la columna aumenta.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna &gt; fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está a la derecha de la diagonal, y hacia la derecha la columna aumenta.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> columna &gt; fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e9-if}

Es el mismo que en la [sección 3](#e3-if): se pinta si la posición está en la diagonal o en el relleno.

### El depurador {#e9-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_ad" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_ad" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, relleno: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en la diagonal o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`09_rectangulo_arriba_derecha_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/09_rectangulo_arriba_derecha_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 09_rectangulo_arriba_derecha_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`09_rectangulo_arriba_derecha_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/09_rectangulo_arriba_derecha_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo rectángulo, ángulo recto arriba a la derecha, hueco {#e10}

### Introducción {#e10-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo rectángulo de lado 5 con el ángulo recto arriba a la derecha, hueco: solo el contorno.

El contorno del triángulo tiene tres lados: la diagonal, un lado horizontal y un lado vertical.

**Características:**

- **Forma:** El contorno de un triángulo rectángulo con el ángulo recto arriba a la derecha: dos lados iguales que forman el ángulo recto y una línea inclinada.
- **Simetría:** Un solo eje, inclinado: pasa por la esquina del ángulo recto y por el centro de la diagonal. No tiene eje vertical ni horizontal.
- **Posiciones pintadas:** 12 en total. Por filas, de la F0 a la F4: 5, 2, 2, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, hueco: figura de 5 filas y 5 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e10-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>La línea inclinada, la diagonal, es la misma que en la [sección 3](#e3-razonamiento).

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>El lado horizontal, que llamamos base, es la fila de arriba, la 0.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>El lado vertical, el lateral, es la última columna (la 4 con tamaño 5).

<span class="cm-m cm-color cm-c4" aria-hidden="true">4</span><span class="cm-sr">Zona 4. </span>Las tres esquinas están cada una en dos lados.

Las tres preguntas se unen como en la [sección 4](#e4-razonamiento).

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:5;--rows:5" aria-label="Figura 10 con sus posiciones en cuatro grupos: 1, la diagonal; 2, la base; 3, el lateral; y 4, las tres esquinas, cada una en dos lados."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t1"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr><tr><th scope="row">F1</th><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F2</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F3</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F4</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t3"><span class="cm-m ft-m cm-color cm-c4">4</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> diagonal, <span class="cm-m cm-ref cm-color cm-c2">2</span> base, <span class="cm-m cm-ref cm-color cm-c3">3</span> lateral y <span class="cm-m cm-ref cm-color cm-c4">4</span> esquina, en dos lados.</figcaption></figure>

:::

### El diagrama de flujo {#e10-diagrama}

El diagrama es el mismo que en la [sección 4](#e4-diagrama): solo cambian las condiciones de `es_base()` y `es_lateral()`.

### La función `es_diagonal()` {#e10-es_diagonal}

Es la misma que en la [sección 3](#e3-es_diagonal): comprueba si la posición está en la diagonal.

### La función `es_base()` {#e10-es_base}

Es la misma que en la [sección 6](#e6-es_base): comprueba si la posición está en la primera fila.

### La función `es_lateral()` {#e10-es_lateral}

Es la misma que en la [sección 8](#e8-es_lateral): comprueba si la posición está en la última columna.

### El `if` {#e10-if}

Es el mismo que en la [sección 4](#e4-if): se pinta si la posición está en uno de los tres lados.

### El depurador {#e10-depurador}

Observa qué posiciones pinta cada fila.

<div class="cuadricula solo-py" data-figura="rect_ad" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_diagonal(<wbr>fila, columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila, columna, tamano) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rect_ad" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo rectángulo, ángulo recto arriba a la derecha, hueco: cuadrícula de 5 filas y 5 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="192" y="20">0</text>
<text class="cd-s-num" x="240" y="20">1</text>
<text class="cd-s-num" x="288" y="20">2</text>
<text class="cd-s-num" x="336" y="20">3</text>
<text class="cd-s-num" x="384" y="20">4</text>
<text class="cd-s-num" x="154" y="60">0</text>
<text class="cd-s-num" x="154" y="108">1</text>
<text class="cd-s-num" x="154" y="156">2</text>
<text class="cd-s-num" x="154" y="204">3</text>
<text class="cd-s-num" x="154" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda" x="168" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="156">·</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
</svg>
<figcaption>Triángulo rectángulo, ángulo recto arriba a la derecha, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// es_diagonal(), es_base() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en alguno de los tres lados.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_diagonal</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila, columna, tamano) || <span class="sx-f">es_lateral</span>(<wbr>fila, columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`10_rectangulo_arriba_derecha_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/10_rectangulo_arriba_derecha_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 10_rectangulo_arriba_derecha_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`10_rectangulo_arriba_derecha_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/10_rectangulo_arriba_derecha_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo isósceles hacia arriba (pirámide), relleno {#e11}

### Introducción {#e11-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo isósceles que apunta hacia arriba, la pirámide, de 5 filas, relleno.

Son isósceles porque tienen dos lados iguales; no son equiláteros porque la base es más larga que los otros dos lados.

Los triángulos rectángulos de las secciones 3 a 10 también tienen dos lados iguales, y estos tienen un ángulo recto en la punta. El nombre de cada grupo solo dice cómo están colocados: en los rectángulos, los dos lados iguales siguen una fila y una columna; en los isósceles, la base sigue una fila y la punta mira hacia arriba o hacia abajo.

La figura tiene 5 filas, de la F0 a la F4, y 9 columnas, de la C0 a la C8.

**Características:**

- **Forma:** Un triángulo isósceles con la punta arriba: una base y dos lados iguales.
- **Simetría:** Un solo eje, el vertical (coinciden izquierda y derecha), que pasa por la columna C4.
- **Posiciones pintadas:** 25 en total. Por filas, de la F0 a la F4: 1, 3, 5, 7, 9.
- **Curiosidad:** Pinta las mismas 25 posiciones que el cuadrado relleno de la sección 1: 1 + 3 + 5 + 7 + 9 = 25 = 5 × 5.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Triángulo isósceles hacia arriba (pirámide), relleno: figura de 5 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo isósceles hacia arriba (pirámide), relleno.</figcaption></figure>

:::

### La simetría vertical {#e11-simetria}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una figura tiene simetría vertical si tiene un [eje de simetría](#e1-introduccion) vertical. El de esta figura es la columna 4: si la doblas por esa columna, el lado izquierdo y el lado derecho coinciden.

La distancia de una columna al eje es el número de columnas que hay hasta él. Las columnas que están a la misma distancia, una a cada lado, se pintan igual en todas las filas. En el gráfico tienen el mismo tono.

Por ejemplo, la C2 y la C6 tienen asteriscos en las mismas filas, de la F2 a la F4.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:6" aria-label="Figura 11 con 5 filas y 9 columnas: el eje de simetría es la columna 4. La última fila tiene la distancia de cada columna al eje: 4, 3, 2, 1, 0, 1, 2, 3 y 4. Las columnas que están a la misma distancia tienen asteriscos en las mismas filas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-p ft-t4 ft-eje">*</td><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t0"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t4 ft-eje">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t0"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t4 ft-eje">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t0"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t4 ft-eje">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t0"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p ft-t0">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t4 ft-eje">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t0">*</td></tr><tr><th scope="row" class="ft-et">distancia</th><td class="ft-c ft-t0">4</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t2">2</td><td class="ft-c ft-t3">1</td><td class="ft-c ft-t4 ft-eje">0</td><td class="ft-c ft-t3">1</td><td class="ft-c ft-t2">2</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t0">4</td></tr></tbody></table><figcaption>La última fila es la distancia de cada columna al eje, la C4.</figcaption></figure>

:::

### Cómo se calcula la columna del eje {#e11-eje}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con 9 columnas, la primera es la C0 y la última, la C8. El eje está a la misma distancia de las dos: <span class="cm-m cm-ref cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">marca 1</span> a su izquierda hay 4 columnas, y <span class="cm-m cm-ref cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">marca 2</span> a su derecha, otras 4. Por eso la columna del eje es la mitad de la última: `8 // 2 = 4`.
{: .solo-py}

Con 9 columnas, la primera es la C0 y la última, la C8. El eje está a la misma distancia de las dos: <span class="cm-m cm-ref cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">marca 1</span> a su izquierda hay 4 columnas, y <span class="cm-m cm-ref cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">marca 2</span> a su derecha, otras 4. Por eso la columna del eje es la mitad de la última: `8 / 2 = 4`.
{: .solo-cpp}

La última columna es `total_columnas - 1`, así que la columna del eje es `(total_columnas - 1) // 2`. Aquí, `(9 - 1) // 2 = 4`. El programa hace esta cuenta una sola vez, antes de los bucles, y la guarda en `eje_columna`.
{: .solo-py}

La última columna es `total_columnas - 1`, así que la columna del eje es `(total_columnas - 1) / 2`. Aquí, `(9 - 1) / 2 = 4`. El programa hace esta cuenta una sola vez, antes de los bucles, y la guarda en `eje_columna`.
{: .solo-cpp}

`//` es la división entera: da un número entero, un `int`. Aquí el resultado es exacto porque el total de columnas es impar.
{: .solo-py}

`/` entre dos `int` es la división entera: da un número entero, otro `int`. Aquí el resultado es exacto porque el total de columnas es impar.
{: .solo-cpp}

En esta figura, `total_columnas` es `2 * tamano - 1`. La última columna es entonces `2 * tamano - 2`, y su mitad es `tamano - 1`: con tamaño 5, la C4.

Hay una sola columna central porque el total de columnas es impar: se quita la del eje y quedan las mismas a cada lado.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:6" aria-label="Figura 11 con 9 columnas, de la C0 a la C8. El eje es la C4: a su izquierda quedan 4 columnas, de la C0 a la C3 (marca 1), y a su derecha otras 4, de la C5 a la C8 (marca 2)."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-eje ft-t4">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-eje ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-eje ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-eje ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-eje ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr><tr><th scope="row" class="ft-et">lado</th><td class="ft-c "><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4 ft-eje"></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c "><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr></tbody></table><figcaption>El eje, la C4, con 4 columnas a su izquierda, las <span class="cm-m cm-ref cm-color cm-c1">1</span>, y 4 a su derecha, las <span class="cm-m cm-ref cm-color cm-c2">2</span>.</figcaption></figure>

:::

### Cómo se calcula la distancia al eje {#e11-distancia}

::: columnas figura 40

<div class="exp-centro" markdown="1">

La distancia al eje es el número de columnas que hay que moverse para llegar al eje. Nunca es negativa. Aquí, el eje es la C4, y hay tres casos:

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Caso 1. </span>A la izquierda, se resta la columna al eje. La C2 está a distancia 2: `4 - 2 = 2`.

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Caso 2. </span>En el eje, la distancia es 0. La C4: `4 - 4 = 0`.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Caso 3. </span>A la derecha, se resta el eje a la columna. La C6 está a distancia 2: `6 - 4 = 2`.

El orden de la resta cambia porque siempre se resta el número menor al mayor: así, el resultado nunca es negativo.

La C2 y la C6 están a la misma distancia: 2.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:2" aria-label="Distancias al eje, la C4, de la columna 0 a la 8: 4, 3, 2, 1, 0, 1, 2, 3 y 4. El caso 1 es la izquierda, de la C0 a la C3; el 2, el eje, la C4; y el 3, la derecha, de la C5 a la C8."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row" class="ft-et">caso</th><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4 ft-eje"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row" class="ft-et">distancia</th><td class="ft-c ft-t0">4</td><td class="ft-c ft-t0">3</td><td class="ft-c ft-t0">2</td><td class="ft-c ft-t0">1</td><td class="ft-c ft-t4 ft-eje">0</td><td class="ft-c ft-t2">1</td><td class="ft-c ft-t2">2</td><td class="ft-c ft-t2">3</td><td class="ft-c ft-t2">4</td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> izquierda, <span class="cm-m cm-ref cm-color cm-c2">2</span> eje y <span class="cm-m cm-ref cm-color cm-c3">3</span> derecha, con la distancia de cada columna.</figcaption></figure>

:::

### El razonamiento algorítmico {#e11-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Nos vamos a apoyar en la [simetría vertical](#e11-simetria) de la figura, porque nos permite decidir con un solo dato, la [distancia al eje](#e11-distancia), sin distinguir la izquierda de la derecha.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posiciones 1 y 2. </span>La (fila 2, columna 2) y la (fila 2, columna 6) están en lados distintos, pero a la misma distancia, 2. Se deciden igual: las dos se pintan.

Los bucles no cambian: recorren las 5 filas y las 9 columnas, y en cada posición se escribe un asterisco o dos espacios. La distancia solo sirve para decidir.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 11 con dos posiciones marcadas: la 1 es la fila 2, columna 2, y la 2 es la fila 2, columna 6. Las dos están a distancia 2 del eje y se pintan."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr></tbody></table><figcaption>La <span class="cm-m cm-ref">1</span> y la <span class="cm-m cm-ref">2</span> están a la misma distancia del eje.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**La idea: comparar la distancia con la fila.** En el gráfico, cada posición lleva su distancia al eje. El perfil del triángulo son sus dos líneas inclinadas. Fíjate a qué distancia está: en la F0, a 0; en la F1, a 1; en la F2, a 2; en la F3, a 3, y en la F4, a 4. Siempre es el número de la fila.

- Si la distancia al eje es **igual** al número de la fila, la posición está en el **perfil** y se pinta.
- Si es **menor**, está **dentro** del triángulo y se pinta.
- Si es **mayor**, está **fuera** y no se pinta.

En el código, el perfil es `distancia_columna == fila`, y lo comprueba `es_perfil()`. Lo de dentro, el relleno, es `distancia_columna < fila`.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 11 con la distancia al eje en cada posición: en todas las filas, 4, 3, 2, 1, 0, 1, 2, 3 y 4. En el perfil, a los dos lados, la distancia es igual al número de la fila; dentro es menor, y fuera es mayor."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F1</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ">2</td><td class="ft-c ft-d">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-d">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F2</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F3</th><td class="ft-c ">4</td><td class="ft-c ft-d">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-d">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td></tr></tbody></table><figcaption>Distancia al eje. Subrayada: igual al número de la fila (perfil). Negrita sin subrayar: menor (dentro).</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Cuatro posiciones, de principio a fin.** Primero se calcula la distancia y después se compara con la fila.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 2, columna 6) está a distancia 2: `6 - 4 = 2`. Es igual que la fila, 2: está en el perfil y se pinta.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 3, columna 6) está a distancia 2: `6 - 4 = 2`. Es menor que la fila, 3: está dentro y se pinta.

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Posición 3. </span>La (fila 1, columna 7) está a distancia 3: `7 - 4 = 3`. Es mayor que la fila, 1: está fuera y no se pinta.

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Posición 4. </span>La (fila 0, columna 4) está a distancia 0: `4 - 4 = 0`. Es igual que la fila, 0: está en el perfil y se pinta.

En el código, la distancia la calcula [`distancia_al_eje()`](#e11-distancia_al_eje); las comparaciones, [`es_perfil()`](#e11-es_perfil) y [`es_relleno()`](#e11-es_relleno), y el [`if`](#e11-if) decide si se pinta.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 11 con cuatro posiciones marcadas: 1, fila 2, columna 6; 2, fila 3, columna 6; 3, fila 1, columna 7, que no se pinta; y 4, fila 0, columna 4."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-r"><span class="cm-m ft-m">4</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "><span class="cm-m ft-m">3</span></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr></tbody></table><figcaption>Las cuatro posiciones. La <span class="cm-m cm-ref">3</span> no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e11-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, son los del [diagrama de la sección 2](#e2-diagrama): ya están explicados allí. Lo nuevo es lo que pasa dentro de cada posición: la llamada a `distancia_al_eje()` y el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>.

En cada posición, primero se llama a [`distancia_al_eje()`](#e11-distancia_al_eje), que calcula la distancia de la columna al eje.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después se llama a [`es_perfil()`](#e11-es_perfil) (¿está en el perfil?) y, si devuelve `False`, a [`es_relleno()`](#e11-es_relleno) (¿está en el relleno?). Con `True` se escribe `* `; si las dos devuelven `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después se llama a [`es_perfil()`](#e11-es_perfil) (¿está en el perfil?) y, si devuelve `false`, a [`es_relleno()`](#e11-es_relleno) (¿está en el relleno?). Con `true` se escribe `* `; si las dos devuelven `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 917.0" role="img" aria-label="Diagrama de flujo de la figura 11: los dos bucles anidados y, dentro, la llamada a distancia_al_eje() y las llamadas a es_perfil(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f11-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f11-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="f1" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,490.0 425.0,526.0 330,562.0 235.0,526.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="531.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="526.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="531.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="531.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,526.0 L618,526.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-si)"/>
<text x="431.0" y="518.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,562.0 L330,586.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-no)"/>
<text x="342" y="579.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,586.0 425.0,622.0 330,658.0 235.0,622.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="627.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,622.0 L618,622.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-si)"/>
<text x="431.0" y="614.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,658.0 L330,670.0 L220,670.0 L220,686.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-no)"/>
<text x="338" y="678.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="758.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,736.0 L440,758.0 L336,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="pe" data-a="u" d="M220,736.0 L220,758.0 L324,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="u" data-a="cc" d="M330,764.0 L330,778.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="778.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="795.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="800.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="800.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="819.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="842.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="859.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="864.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="864.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="883.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,805.0 L34,805.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,869.0 L440,869.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="cf" data-a="bf" d="M220,869.0 L10,869.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 917.0" role="img" aria-label="Diagrama de flujo de la figura 11: los dos bucles anidados y, dentro, la llamada a distancia_al_eje() y las llamadas a es_perfil(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f11-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f11-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f11-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="f1" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,490.0 425.0,526.0 330,562.0 235.0,526.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="531.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="526.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="531.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="531.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,526.0 L618,526.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-cpp-si)"/>
<text x="431.0" y="518.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,562.0 L330,586.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-cpp-no)"/>
<text x="342" y="579.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,586.0 425.0,622.0 330,658.0 235.0,622.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="627.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,622.0 L618,622.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f11-cpp-si)"/>
<text x="431.0" y="614.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,658.0 L330,670.0 L220,670.0 L220,686.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-cpp-no)"/>
<text x="338" y="678.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="758.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,736.0 L440,758.0 L336,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="pe" data-a="u" d="M220,736.0 L220,758.0 L324,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="u" data-a="cc" d="M330,764.0 L330,778.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="778.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="795.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="800.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="800.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="819.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="842.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="859.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="864.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="864.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="883.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,805.0 L34,805.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,869.0 L440,869.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,869.0 L10,869.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f11-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f11-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 11.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 5 filas y 9 columnas (<code>2 * tamano - 1</code>).</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 5 filas, es verdadero de la 0 a la 4; cuando <code>fila</code> vale 5, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. La figura ocupa 9 columnas (<code>2 * tamano - 1</code>), de la 0 a la 8: es verdadero hasta la 8; cuando <code>columna</code> vale 9, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="a1" data-nombre="distancia_al_eje()"><p>Calcula a cuántas columnas está la posición del eje, la columna central (la 4). Da lo mismo a la izquierda que a la derecha: así una sola condición vale para los dos lados de la pirámide.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_perfil()?"><p>Llama a <code>es_perfil()</code>, que dice si la posición está en el perfil, los dos lados inclinados. El perfil empieza en el eje y se aleja 1 en cada fila: en la fila 2 está a distancia 2. Por eso la distancia es igual a la fila. Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, aún puede estar en el relleno.</p></div>
<div data-ficha="f2" data-nombre="¿es_relleno()?"><p>Llama a <code>es_relleno()</code>, que dice si la posición está entre los dos lados, más cerca del eje que el perfil: la distancia es menor que la fila. Con VERDADERO, la posición se pinta. Con FALSO, la posición está más lejos del eje que el perfil, fuera de la pirámide: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_perfil()` {#e11-es_perfil}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 2, columna 6), que está a distancia 2, devuelve `True`, porque la distancia es igual que la fila; con la (fila 1, columna 7), que está a distancia 3, `False`, porque 3 no es igual que 1.
{: .solo-py}

Con la (fila 2, columna 6), que está a distancia 2, devuelve `true`, porque la distancia es igual que la fila; con la (fila 1, columna 7), que está a distancia 3, `false`, porque 3 no es igual que 1.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la fila y la distancia de la columna al eje.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿es la distancia igual que la fila?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_perfil(<wbr>fila, distancia_columna):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Perfil: empieza en el eje y, al bajar una fila, se aleja 1 de él.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna == fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_perfil</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> distancia_columna) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Perfil: empieza en el eje y, al bajar una fila, se aleja 1 de él.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna == fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_relleno()` {#e11-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 3, columna 6), que está a distancia 2, devuelve `True`, porque la distancia es menor que la fila; con la (fila 1, columna 7), que está a distancia 3, `False`, porque 3 no es menor que 1.
{: .solo-py}

Con la (fila 3, columna 6), que está a distancia 2, devuelve `true`, porque la distancia es menor que la fila; con la (fila 1, columna 7), que está a distancia 3, `false`, porque 3 no es menor que 1.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la misma fila y la misma distancia.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿es la distancia menor que la fila?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, distancia_columna):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está dentro del perfil, más cerca del eje.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna &lt; fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> distancia_columna) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está dentro del perfil, más cerca del eje.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna &lt; fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_eje()` {#e11-distancia_al_eje}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Hace la cuenta de [«Cómo se calcula la distancia al eje»](#e11-distancia). Devuelve un número, la distancia, y no `True` o `False`, porque no responde a una pregunta: calcula el dato con el que se pregunta después. Sus parámetros se llaman `posicion` y `eje`, y no `columna` y `eje_columna`, porque también servirá para las filas, en la [sección 15](#e15).
{: .solo-py}

Hace la cuenta de [«Cómo se calcula la distancia al eje»](#e11-distancia). Devuelve un número, la distancia, y no `true` o `false`, porque no responde a una pregunta: calcula el dato con el que se pregunta después. Sus parámetros se llaman `posicion` y `eje`, y no `columna` y `eje_columna`, porque también servirá para las filas, en la [sección 15](#e15).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>A la izquierda del eje, la posición es menor: la función devuelve `eje - posicion`. Con la posición 2 y el eje 4, devuelve 2.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Si no, está a la derecha o en el eje: devuelve `posicion - eje`. Con la posición 6 devuelve 2, y con la 4, que es el eje, devuelve 0.

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función distancia_al_eje(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" data-amb="4" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">distancia_al_eje</span>(<wbr>posicion, eje):</span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Distancia de una posición al eje: es la misma a los dos lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="3" style="--h:8ch">    <span class="sx-k">if</span> posicion &lt; eje:</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">return</span> eje - posicion</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> posicion - eje</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función distancia_al_eje(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" data-amb="5" style="--h:4ch"><span class="sx-k">int</span> <span class="sx-f">distancia_al_eje</span>(<wbr><span class="sx-k">int</span> posicion, <span class="sx-k">int</span> eje) {</span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Distancia de una posición al eje: es la misma a los dos lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="3" style="--h:8ch">    <span class="sx-k">if</span> (<wbr>posicion &lt; eje) {</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">return</span> eje - posicion;</span><span class="cm-l cm-en" style="--h:8ch">    }</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> posicion - eje;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e11-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil o en el relleno: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en el perfil o en el relleno: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calcula la distancia de la columna al eje y se guarda en `distancia_columna`. La fila se usa tal cual, porque esta figura no es simétrica de arriba abajo.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Se pregunta con la fila y con `distancia_columna`. Las funciones no reciben la columna: con la distancia les basta.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna) <span class="sx-k">or</span> es_relleno(<wbr>fila, distancia_columna):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna) || <span class="sx-f">es_relleno</span>(<wbr>fila, distancia_columna)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e11-depurador}

Observa cómo las columnas que están a la misma distancia del eje se deciden igual. «Ver la simetría» dibuja el eje vertical y la distancia de la posición actual.

<div class="cuadricula solo-py" data-figura="iso_arriba" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia arriba (pirámide), relleno: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
</svg>
<figcaption>Triángulo isósceles hacia arriba (pirámide), relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna) <span class="sx-k">or</span> es_relleno(<wbr>fila, distancia_columna):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="iso_arriba" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia arriba (pirámide), relleno: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
</svg>
<figcaption>Triángulo isósceles hacia arriba (pirámide), relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna) || <span class="sx-f">es_relleno</span>(<wbr>fila, distancia_columna)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`11_triangulo_isosceles_arriba_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/11_triangulo_isosceles_arriba_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 11_triangulo_isosceles_arriba_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`11_triangulo_isosceles_arriba_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/11_triangulo_isosceles_arriba_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo isósceles hacia arriba (pirámide), hueco {#e12}

### Introducción {#e12-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo isósceles que apunta hacia arriba, la pirámide, de 5 filas, hueco: solo el contorno.

La figura tiene 5 filas, de la F0 a la F4, y 9 columnas, de la C0 a la C8. Es el contorno de la pirámide de la [sección 11](#e11): dos lados inclinados y la base.

**Características:**

- **Forma:** El contorno de un triángulo isósceles con la punta arriba: una base y dos lados iguales.
- **Simetría:** Un solo eje, el vertical (coinciden izquierda y derecha), que pasa por la columna C4.
- **Posiciones pintadas:** 16 en total. Por filas, de la F0 a la F4: 1, 2, 2, 2, 9.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Triángulo isósceles hacia arriba (pirámide), hueco: figura de 5 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Triángulo isósceles hacia arriba (pirámide), hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e12-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>Los dos lados inclinados son el perfil de la [sección 11](#e11-razonamiento), y se deciden igual, con la [distancia al eje](#e11-distancia).

Ya no hay relleno.

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>El otro lado es la base, la última fila.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Las dos esquinas están en el perfil y en la base.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 12 con sus posiciones en tres grupos: 1, el perfil; 2, la base; y 3, las dos esquinas, que están en los dos."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F1</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> perfil, <span class="cm-m cm-ref cm-color cm-c2">2</span> base y <span class="cm-m cm-ref cm-color cm-c3">3</span> esquina, en los dos.</figcaption></figure>

:::

### El diagrama de flujo {#e12-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, y la llamada a [`distancia_al_eje()`](#e12-distancia_al_eje) son los del [diagrama de la sección 11](#e11-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular la distancia, se llama a [`es_perfil()`](#e12-es_perfil) (¿está en el perfil?) y, si devuelve `False`, a [`es_base()`](#e12-es_base) (¿está en la base?). Con `True` se escribe `* `; si las dos devuelven `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular la distancia, se llama a [`es_perfil()`](#e12-es_perfil) (¿está en el perfil?) y, si devuelve `false`, a [`es_base()`](#e12-es_base) (¿está en la base?). Con `true` se escribe `* `; si las dos devuelven `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 917.0" role="img" aria-label="Diagrama de flujo de la figura 12: los dos bucles anidados y, dentro, la llamada a distancia_al_eje() y las llamadas a es_perfil(), es_base(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f12" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f12-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f12-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="f1" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,490.0 425.0,526.0 330,562.0 235.0,526.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="531.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="526.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="531.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="531.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,526.0 L618,526.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-si)"/>
<text x="431.0" y="518.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,562.0 L330,586.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-no)"/>
<text x="342" y="579.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,586.0 425.0,622.0 330,658.0 235.0,622.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="627.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_base()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,622.0 L618,622.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-si)"/>
<text x="431.0" y="614.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,658.0 L330,670.0 L220,670.0 L220,686.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-no)"/>
<text x="338" y="678.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="758.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,736.0 L440,758.0 L336,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="pe" data-a="u" d="M220,736.0 L220,758.0 L324,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="u" data-a="cc" d="M330,764.0 L330,778.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="778.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="795.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="800.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="800.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="819.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="842.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="859.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="864.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="864.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="883.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,805.0 L34,805.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,869.0 L440,869.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="cf" data-a="bf" d="M220,869.0 L10,869.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 917.0" role="img" aria-label="Diagrama de flujo de la figura 12: los dos bucles anidados y, dentro, la llamada a distancia_al_eje() y las llamadas a es_perfil(), es_base(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f12-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f12-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f12-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="f1" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,490.0 425.0,526.0 330,562.0 235.0,526.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="531.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="526.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="531.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="531.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,526.0 L618,526.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-cpp-si)"/>
<text x="431.0" y="518.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,562.0 L330,586.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-cpp-no)"/>
<text x="342" y="579.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,586.0 425.0,622.0 330,658.0 235.0,622.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="627.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_base()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,622.0 L618,622.0 L618,711.0 L530,711.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f12-cpp-si)"/>
<text x="431.0" y="614.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,658.0 L330,670.0 L220,670.0 L220,686.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-cpp-no)"/>
<text x="338" y="678.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="686.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="716.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="758.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,736.0 L440,758.0 L336,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="pe" data-a="u" d="M220,736.0 L220,758.0 L324,758.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="u" data-a="cc" d="M330,764.0 L330,778.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="778.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="795.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="800.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="800.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="819.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="842.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="859.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="864.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="864.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="883.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,805.0 L34,805.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,869.0 L440,869.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,869.0 L10,869.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f12-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f12-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 12.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 5 filas y 9 columnas (<code>2 * tamano - 1</code>).</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 5 filas, es verdadero de la 0 a la 4; cuando <code>fila</code> vale 5, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. La figura ocupa 9 columnas (<code>2 * tamano - 1</code>), de la 0 a la 8: es verdadero hasta la 8; cuando <code>columna</code> vale 9, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="a1" data-nombre="distancia_al_eje()"><p>Calcula a cuántas columnas está la posición del eje, la columna central (la 4). Da lo mismo a la izquierda que a la derecha: así una sola condición vale para los dos lados de la pirámide.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_perfil()?"><p>Llama a <code>es_perfil()</code>, que dice si la posición está en el perfil, los dos lados inclinados. El perfil empieza en el eje y se aleja 1 en cada fila: en la fila 2 está a distancia 2. Por eso la distancia es igual a la fila. Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, se pregunta por la base.</p></div>
<div data-ficha="f2" data-nombre="¿es_base()?"><p>Llama a <code>es_base()</code>, que dice si la posición está en la base, la última fila (la 4), que cierra la pirámide por abajo. Con VERDADERO, la posición se pinta. Con FALSO, la posición es del hueco o de fuera de la pirámide: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_perfil()` {#e12-es_perfil}

Es la misma que en la [sección 11](#e11-es_perfil): devuelve `True` si la distancia es igual que la fila. `True` quiere decir que la posición está en el perfil, los dos lados inclinados de la pirámide, y se pinta; `False`, que no está en el perfil y se pregunta por la base.
{: .solo-py}

Es la misma que en la [sección 11](#e11-es_perfil): devuelve `true` si la distancia es igual que la fila. `true` quiere decir que la posición está en el perfil, los dos lados inclinados de la pirámide, y se pinta; `false`, que no está en el perfil y se pregunta por la base.
{: .solo-cpp}

### La función `es_base()` {#e12-es_base}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 4, columna 5) devuelve `True`, porque la última fila es la 4; con la (fila 3, columna 5), `False`, porque está en la fila 3, que no es la última.
{: .solo-py}

Con la (fila 4, columna 5) devuelve `true`, porque la última fila es la 4; con la (fila 3, columna 5), `false`, porque está en la fila 3, que no es la última.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la fila y el tamaño. No necesita la distancia.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la última fila?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_base(<wbr>fila, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_base</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_eje()` {#e12-distancia_al_eje}

Es la misma que en la [sección 11](#e11-distancia_al_eje): calcula la distancia de una posición al eje.

### El `if` {#e12-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil o en la base: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en el perfil o en la base: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calcula la distancia de la columna al eje, como en la sección 11.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>`es_perfil()` recibe la fila y la distancia; `es_base()`, la fila y el tamaño.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en la base.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna) <span class="sx-k">or</span> es_base(<wbr>fila, tamano):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en la base.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna) || <span class="sx-f">es_base</span>(<wbr>fila, tamano)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e12-depurador}

Observa qué posiciones de cada fila están en el perfil y cuáles en la base. «Ver la simetría» dibuja el eje vertical y la distancia de la posición actual.

<div class="cuadricula solo-py" data-figura="iso_arriba" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia arriba (pirámide), hueco: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
</svg>
<figcaption>Triángulo isósceles hacia arriba (pirámide), hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje(), es_perfil() y es_base(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en la base.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna) <span class="sx-k">or</span> es_base(<wbr>fila, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="iso_arriba" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia arriba (pirámide), hueco: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
</svg>
<figcaption>Triángulo isósceles hacia arriba (pirámide), hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje(), es_perfil() y es_base(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en la base.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna) || <span class="sx-f">es_base</span>(<wbr>fila, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`12_triangulo_isosceles_arriba_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/12_triangulo_isosceles_arriba_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 12_triangulo_isosceles_arriba_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`12_triangulo_isosceles_arriba_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/12_triangulo_isosceles_arriba_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo isósceles hacia abajo, relleno {#e13}

### Introducción {#e13-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo isósceles que apunta hacia abajo de 5 filas, relleno.

La figura tiene 5 filas, de la F0 a la F4, y 9 columnas, de la C0 a la C8.

**Características:**

- **Forma:** Un triángulo isósceles con la punta abajo: una base y dos lados iguales.
- **Simetría:** Un solo eje, el vertical (coinciden izquierda y derecha), que pasa por la columna C4.
- **Posiciones pintadas:** 25 en total. Por filas, de la F0 a la F4: 9, 7, 5, 3, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Triángulo isósceles hacia abajo, relleno: figura de 5 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Triángulo isósceles hacia abajo, relleno.</figcaption></figure>

:::

### El razonamiento algorítmico {#e13-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Partimos de la idea de la [sección 11](#e11-razonamiento): comparar la [distancia al eje](#e11-distancia) con la fila para saber si la posición está en el perfil, dentro o fuera. Aquí hay que sumarlas, porque la punta está abajo: al bajar una fila, el perfil está una columna más cerca del eje.

En la F0, el perfil está a distancia 4; en la F1, a 3; en la F2, a 2; en la F3, a 1, y en la F4, a 0. La fila sube en uno y la distancia baja en uno, así que en el perfil suman siempre 4, que es `tamano - 1`.

Por eso, el perfil se comprueba con `fila + distancia_columna == tamano - 1`. La (fila 1, columna 7) suma `1 + 3 = 4` y se pinta.

Dentro, que es el relleno, suman menos: `fila + distancia_columna < tamano - 1`. La (fila 1, columna 5) suma `1 + 1 = 2` y también se pinta. La (fila 3, columna 6) suma `3 + 2 = 5`, más de 4: está fuera y no se pinta.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 13 con la distancia al eje en cada posición. La del perfil, a los dos lados, baja en uno en cada fila: 4, 3, 2, 1 y 0."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td></tr><tr><th scope="row">F1</th><td class="ft-c ">4</td><td class="ft-c ft-d">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-d">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F2</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F3</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ">2</td><td class="ft-c ft-d">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-d">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr><tr><th scope="row">F4</th><td class="ft-c ">4</td><td class="ft-c ">3</td><td class="ft-c ">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td></tr></tbody></table><figcaption>Distancia al eje. Subrayada: el perfil. Negrita sin subrayar: dentro.</figcaption></figure>

:::

### El diagrama de flujo {#e13-diagrama}

El diagrama es el mismo que en la [sección 11](#e11-diagrama): solo cambian las condiciones de `es_perfil()` y `es_relleno()`, que ahora también reciben `tamano`.

### La función `es_perfil()` {#e13-es_perfil}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 1, columna 7), que está a distancia 3, devuelve `True`, porque `1 + 3 = 4`; con la (fila 3, columna 6), que está a distancia 2, `False`, porque `3 + 2 = 5`.
{: .solo-py}

Con la (fila 1, columna 7), que está a distancia 3, devuelve `true`, porque `1 + 3 = 4`; con la (fila 3, columna 6), que está a distancia 2, `false`, porque `3 + 2 = 5`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe la fila, la distancia de la columna al eje y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿suman la fila y la distancia `tamano - 1`?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_perfil(<wbr>fila, distancia_columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Perfil: al bajar una fila, se acerca 1 al eje: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + distancia_columna == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_perfil</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> distancia_columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Perfil: al bajar una fila, se acerca 1 al eje: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + distancia_columna == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_relleno()` {#e13-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 1, columna 5), que está a distancia 1, devuelve `True`, porque `1 + 1 = 2`, menos de 4; con la (fila 3, columna 6), que está a distancia 2, `False`, porque `3 + 2 = 5`, más de 4.
{: .solo-py}

Con la (fila 1, columna 5), que está a distancia 1, devuelve `true`, porque `1 + 1 = 2`, menos de 4; con la (fila 3, columna 6), que está a distancia 2, `false`, porque `3 + 2 = 5`, más de 4.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe los mismos datos.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿suman la fila y la distancia menos de `tamano - 1`?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>fila, distancia_columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está dentro del perfil, más cerca del eje: la suma es menor.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + distancia_columna &lt; tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> fila, <span class="sx-k">int</span> distancia_columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está dentro del perfil, más cerca del eje: la suma es menor.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila + distancia_columna &lt; tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_eje()` {#e13-distancia_al_eje}

Es la misma que en la [sección 11](#e11-distancia_al_eje): calcula la distancia de una posición al eje.

### El `if` {#e13-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil o en el relleno: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en el perfil o en el relleno: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calcula la distancia de la columna al eje, como en la sección 11.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Se pregunta con la fila, la distancia y el tamaño.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, distancia_columna, tamano):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, distancia_columna, tamano)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e13-depurador}

Observa cómo, al bajar de fila, se pintan menos distancias. «Ver la simetría» dibuja el eje vertical y la distancia de la posición actual.

<div class="cuadricula solo-py" data-figura="iso_abajo" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia abajo, relleno: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="60">*</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="108">*</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="204">·</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="204">·</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="252">·</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="252">·</text>
</svg>
<figcaption>Triángulo isósceles hacia abajo, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>fila, distancia_columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="iso_abajo" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia abajo, relleno: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="60">*</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="108">*</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="204">·</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="204">·</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="252">·</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="252">·</text>
</svg>
<figcaption>Triángulo isósceles hacia abajo, relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>fila, distancia_columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`13_triangulo_isosceles_abajo_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/13_triangulo_isosceles_abajo_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 13_triangulo_isosceles_abajo_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`13_triangulo_isosceles_abajo_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/13_triangulo_isosceles_abajo_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Triángulo isósceles hacia abajo, hueco {#e14}

### Introducción {#e14-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un triángulo isósceles que apunta hacia abajo de 5 filas, hueco: solo el contorno.

La figura tiene 5 filas, de la F0 a la F4, y 9 columnas, de la C0 a la C8. Es el contorno del triángulo de la [sección 13](#e13): dos lados inclinados y la base, que ahora es la primera fila.

**Características:**

- **Forma:** El contorno de un triángulo isósceles con la punta abajo: una base y dos lados iguales.
- **Simetría:** Un solo eje, el vertical (coinciden izquierda y derecha), que pasa por la columna C4.
- **Posiciones pintadas:** 16 en total. Por filas, de la F0 a la F4: 9, 2, 2, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Triángulo isósceles hacia abajo, hueco: figura de 5 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Triángulo isósceles hacia abajo, hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e14-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>Los dos lados inclinados son el perfil de la [sección 13](#e13-razonamiento): la fila y la [distancia al eje](#e11-distancia) suman `tamano - 1`.

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>La base es ahora la primera fila.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Las dos esquinas están en el perfil y en la base.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:5" aria-label="Figura 14 con sus posiciones en tres grupos: 1, el perfil; 2, la base; y 3, las dos esquinas, que están en los dos."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F1</th><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> perfil, <span class="cm-m cm-ref cm-color cm-c2">2</span> base y <span class="cm-m cm-ref cm-color cm-c3">3</span> esquina, en los dos.</figcaption></figure>

:::

### El diagrama de flujo {#e14-diagrama}

El diagrama es el mismo que en la [sección 12](#e12-diagrama): solo cambian las condiciones de `es_perfil()`, que ahora también recibe `tamano`, y de `es_base()`, que ya no lo recibe.

### La función `es_perfil()` {#e14-es_perfil}

Es la misma que en la [sección 13](#e13-es_perfil): devuelve `True` si la fila y la distancia suman `tamano - 1`. `True` quiere decir que la posición está en el perfil, los dos lados inclinados del triángulo, y se pinta; `False`, que no está en el perfil y se pregunta por la base.
{: .solo-py}

Es la misma que en la [sección 13](#e13-es_perfil): devuelve `true` si la fila y la distancia suman `tamano - 1`. `true` quiere decir que la posición está en el perfil, los dos lados inclinados del triángulo, y se pinta; `false`, que no está en el perfil y se pregunta por la base.
{: .solo-cpp}

### La función `es_base()` {#e14-es_base}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 0, columna 5) devuelve `True`, porque es la fila 0; con la (fila 1, columna 5), `False`, porque está en la fila 1, que no es la primera.
{: .solo-py}

Con la (fila 0, columna 5) devuelve `true`, porque es la fila 0; con la (fila 1, columna 5), `false`, porque está en la fila 1, que no es la primera.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe solo la fila.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿está la posición en la primera fila?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_base(<wbr>fila):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Base: la fila de arriba, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_base(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_base</span>(<wbr><span class="sx-k">int</span> fila) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Base: la fila de arriba, la primera (se cuenta desde 0).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> fila == <span class="sx-n">0</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_eje()` {#e14-distancia_al_eje}

Es la misma que en la [sección 11](#e11-distancia_al_eje): calcula la distancia de una posición al eje.

### El `if` {#e14-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil o en la base: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en el perfil o en la base: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calcula la distancia de la columna al eje, como en la sección 11.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>`es_perfil()` recibe la fila, la distancia y el tamaño; `es_base()`, solo la fila.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en la base.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en la base.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="5" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="7" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e14-depurador}

Observa qué posiciones de cada fila están en el perfil y cuáles en la base. «Ver la simetría» dibuja el eje vertical y la distancia de la posición actual.

<div class="cuadricula solo-py" data-figura="iso_abajo" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia abajo, hueco: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="60">*</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="108">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="108">*</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="204">·</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="204">·</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="252">·</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="252">·</text>
</svg>
<figcaption>Triángulo isósceles hacia abajo, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje(), es_perfil() y es_base(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en la base.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>fila, distancia_columna, tamano) <span class="sx-k">or</span> es_base(<wbr>fila):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="iso_abajo" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 294" role="img" aria-label="Triángulo isósceles hacia abajo, hueco: cuadrícula de 5 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<rect class="cd-s-celda cd-lleno" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="60">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="60">*</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="108">*</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="108">·</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="108">·</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="108">*</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="204">·</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="204">·</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="252">·</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="252">·</text>
</svg>
<figcaption>Triángulo isósceles hacia abajo, hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Eje de simetría: la columna central.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje(), es_perfil() y es_base(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancia de la columna al eje.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en la base.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>fila, distancia_columna, tamano) || <span class="sx-f">es_base</span>(<wbr>fila)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`14_triangulo_isosceles_abajo_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/14_triangulo_isosceles_abajo_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 14_triangulo_isosceles_abajo_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`14_triangulo_isosceles_abajo_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/14_triangulo_isosceles_abajo_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Rombo relleno {#e15}

### Introducción {#e15-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un rombo de 9 filas y 9 columnas, relleno.

La figura tiene 9 filas, de la F0 a la F8, y 9 columnas, de la C0 a la C8.

**Características:**

- **Forma:** Un rombo: cuatro lados inclinados iguales.
- **Simetría:** 4 ejes: el vertical (coinciden izquierda y derecha), el horizontal (arriba y abajo) y los dos inclinados (por las diagonales).
- **Posiciones pintadas:** 41 en total. Por filas, de la F0 a la F8: 1, 3, 5, 7, 9, 7, 5, 3, 1.
- **Curiosidad:** Sus dos diagonales miden lo mismo, 9 posiciones: es un cuadrado girado, y por eso tiene también dos ejes inclinados.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Rombo relleno: figura de 9 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F6</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F7</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F8</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Rombo relleno.</figcaption></figure>

:::

### La simetría horizontal {#e15-simetria}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una figura tiene simetría horizontal si la mitad de arriba y la de abajo coinciden al doblarla por la fila central. Esa fila es el eje horizontal. Se calcula [como la columna del eje](#e11-eje), pero con las filas: aquí hay 9, y `(9 - 1) // 2 = 4`, la F4.
{: .solo-py}

Una figura tiene simetría horizontal si la mitad de arriba y la de abajo coinciden al doblarla por la fila central. Esa fila es el eje horizontal. Se calcula [como la columna del eje](#e11-eje), pero con las filas: aquí hay 9, y `(9 - 1) / 2 = 4`, la F4.
{: .solo-cpp}

Las filas que están a la misma [distancia](#e11-distancia) del eje, una a cada lado, se pintan igual. En el gráfico tienen el mismo tono.

Por ejemplo, la F2 y la F6 tienen asteriscos en las mismas columnas, de la C2 a la C6.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:9" aria-label="Figura 15 con 9 filas y 9 columnas: el eje horizontal es la fila 4. La última columna tiene la distancia de cada fila al eje: 4, 3, 2, 1, 0, 1, 2, 3 y 4. Las filas que están a la misma distancia tienen asteriscos en las mismas columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col"><span class="cm-sr">distancia</span></th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0">*</td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-t0">4</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-t1">3</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-t2">2</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-t3">1</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-t4">0</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3">*</td><td class="ft-c ft-p ft-t3"></td><td class="ft-c ft-t3">1</td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2">*</td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-p ft-t2"></td><td class="ft-c ft-t2">2</td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1">*</td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-p ft-t1"></td><td class="ft-c ft-t1">3</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0">*</td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-p ft-t0"></td><td class="ft-c ft-t0">4</td></tr></tbody></table><figcaption>La última columna es la distancia de cada fila al eje, la F4.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

El rombo tiene las dos simetrías:

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Eje 1. </span>La [vertical](#e11-simetria), con el eje en la C4: coinciden la izquierda y la derecha.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Eje 2. </span>La horizontal, con el eje en la F4: coinciden la parte de arriba y la de abajo.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:10" aria-label="Figura 15 con sus dos ejes: la marca 1 es el vertical, la columna 4, y la marca 2 es el horizontal, la fila 4."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col"><span class="cm-sr">eje</span></th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-t4"><span class="cm-m ft-m">2</span></td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row" class="ft-et">eje</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t4"><span class="cm-m ft-m">1</span></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr></tbody></table><figcaption>El eje vertical, <span class="cm-m cm-ref">1</span>, y el horizontal, <span class="cm-m cm-ref">2</span>.</figcaption></figure>

:::

### El razonamiento algorítmico {#e15-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Nos vamos a apoyar en las dos simetrías, la [vertical](#e11-simetria) y la [horizontal](#e15-simetria), porque así se decide solo con las distancias a los dos ejes, sin distinguir la izquierda de la derecha ni la parte de arriba de la de abajo.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-m" aria-hidden="true">2</span><span class="cm-m" aria-hidden="true">3</span><span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Posiciones 1, 2, 3 y 4. </span>Estas cuatro posiciones están en partes distintas del rombo, pero todas están a distancia 2 del eje horizontal y a 1 del vertical. Se deciden igual: las cuatro se pintan.

El programa guarda los ejes en `eje_fila` y `eje_columna`. El de las filas es `(total_filas - 1) // 2`.
{: .solo-py}

El programa guarda los ejes en `eje_fila` y `eje_columna`. El de las filas es `(total_filas - 1) / 2`.
{: .solo-cpp}

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Figura 15 con cuatro posiciones marcadas, todas a distancia 2 del eje horizontal y a 1 del vertical: 1, fila 2, columna 3; 2, fila 2, columna 5; 3, fila 6, columna 3; y 4, fila 6, columna 5. Las cuatro se pintan."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">3</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">4</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr></tbody></table><figcaption>Las cuatro están a las mismas distancias de los ejes.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Las dos distancias.** `distancia_columna` se calcula como en la [sección 11](#e11-distancia). `distancia_fila` se calcula igual, con la fila y el eje de las filas: la F2 está a `4 - 2 = 2`, y la F6, a `6 - 4 = 2`.

Las dos van de 0 a 4.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Las distancias a los dos ejes: en la fila 4, las de las columnas, 4, 3, 2, 1, 0, 1, 2, 3 y 4; y en la columna 4, las de las filas, también 4, 3, 2, 1, 0, 1, 2, 3 y 4."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">4</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F1</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">3</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">2</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">1</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t1">4</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t1">2</td><td class="ft-c ft-t1">1</td><td class="ft-c ft-t4">0</td><td class="ft-c ft-t1">1</td><td class="ft-c ft-t1">2</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t1">4</td></tr><tr><th scope="row">F5</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">1</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F6</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">2</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F7</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">3</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr><tr><th scope="row">F8</th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ft-t2">4</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr></tbody></table><figcaption>En la F4, las distancias de las columnas; en la C4, las de las filas.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Por qué se suman.** Partimos de la idea de la [sección 11](#e11-razonamiento): saber si la posición está en el perfil, dentro o fuera. En la F4, que está a distancia 0, el perfil está a distancia 4 del eje vertical. En la F3 y la F5, que están a distancia 1, está a 3. Al alejarte una fila del eje horizontal, el perfil está una columna más cerca del vertical, hasta la F0 y la F8, donde está a 0.

Como una distancia sube en uno y la otra baja en uno, en el perfil las dos suman siempre 4, que es `tamano - 1`. El perfil son ahora cuatro líneas inclinadas: `distancia_fila + distancia_columna == tamano - 1`. Dentro, que es el relleno, suman menos: `distancia_fila + distancia_columna < tamano - 1`. Fuera suman más.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Figura 15 con la suma de las dos distancias en cada posición: 4 en el perfil, menos de 4 dentro y más de 4 fuera."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ">8</td><td class="ft-c ">7</td><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td><td class="ft-c ">8</td></tr><tr><th scope="row">F1</th><td class="ft-c ">7</td><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td></tr><tr><th scope="row">F2</th><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td></tr><tr><th scope="row">F3</th><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">0</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td></tr><tr><th scope="row">F5</th><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">1</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td></tr><tr><th scope="row">F6</th><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-r">2</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td></tr><tr><th scope="row">F7</th><td class="ft-c ">7</td><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ft-r">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td></tr><tr><th scope="row">F8</th><td class="ft-c ">8</td><td class="ft-c ">7</td><td class="ft-c ">6</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ">6</td><td class="ft-c ">7</td><td class="ft-c ">8</td></tr></tbody></table><figcaption>Suma de las dos distancias. Subrayada: 4 (perfil). Negrita sin subrayar: menos de 4 (dentro).</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Tres posiciones, de principio a fin.** Primero se calculan las dos distancias y después se suman.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 6, columna 3) está a distancia 2 del eje horizontal y a 1 del vertical: `2 + 1 = 3`, menos de 4: está dentro y se pinta.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 6, columna 6) está a distancia 2 del eje horizontal y a 2 del vertical: `2 + 2 = 4`, está en el perfil y se pinta.

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Posición 3. </span>La (fila 7, columna 7) está a distancia 3 del eje horizontal y a 3 del vertical: `3 + 3 = 6`, más de 4: está fuera y no se pinta.

En el código, la suma se compara en [`es_perfil()`](#e15-es_perfil) y en [`es_relleno()`](#e15-es_relleno).

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Figura 15 con tres posiciones marcadas: 1, fila 6, columna 3; 2, fila 6, columna 6; y 3, fila 7, columna 7, que no se pinta."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "><span class="cm-m ft-m">3</span></td><td class="ft-c ft-p"></td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td></tr></tbody></table><figcaption>Las tres posiciones. La <span class="cm-m cm-ref">3</span> no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e15-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, son los del [diagrama de la sección 2](#e2-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>. Antes de él se llama dos veces a [`distancia_al_eje()`](#e15-distancia_al_eje): primero para la fila y después para la columna.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_perfil()`](#e15-es_perfil) (¿está en el perfil?) y, si devuelve `False`, a [`es_relleno()`](#e15-es_relleno) (¿está en el relleno?). Con `True` se escribe `* `; si las dos devuelven `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_perfil()`](#e15-es_perfil) (¿está en el perfil?) y, si devuelve `false`, a [`es_relleno()`](#e15-es_relleno) (¿está en el relleno?). Con `true` se escribe `* `; si las dos devuelven `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 991.0" role="img" aria-label="Diagrama de flujo de la figura 15: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_eje() y las llamadas a es_perfil(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f15-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f15-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<g data-nodo="a2">
<rect class="d-caja" x="235.0" y="490.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="490.0" x2="244.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="490.0" x2="416.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,636.0 L330,660.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-no)"/>
<text x="342" y="653.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,660.0 425.0,696.0 330,732.0 235.0,696.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="701.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,696.0 L618,696.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-si)"/>
<text x="431.0" y="688.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,732.0 L330,744.0 L220,744.0 L220,760.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-no)"/>
<text x="338" y="752.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="832.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,810.0 L440,832.0 L336,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="pe" data-a="u" d="M220,810.0 L220,832.0 L324,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="u" data-a="cc" d="M330,838.0 L330,852.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="852.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="869.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="874.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="874.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="893.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="916.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="933.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="938.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="938.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="957.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,879.0 L34,879.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,943.0 L440,943.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="cf" data-a="bf" d="M220,943.0 L10,943.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 991.0" role="img" aria-label="Diagrama de flujo de la figura 15: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_eje() y las llamadas a es_perfil(), es_relleno(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f15-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f15-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f15-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<g data-nodo="a2">
<rect class="d-caja" x="235.0" y="490.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="490.0" x2="244.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="490.0" x2="416.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-cpp-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,636.0 L330,660.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-cpp-no)"/>
<text x="342" y="653.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,660.0 425.0,696.0 330,732.0 235.0,696.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="701.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_relleno()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,696.0 L618,696.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f15-cpp-si)"/>
<text x="431.0" y="688.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,732.0 L330,744.0 L220,744.0 L220,760.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-cpp-no)"/>
<text x="338" y="752.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="832.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,810.0 L440,832.0 L336,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="pe" data-a="u" d="M220,810.0 L220,832.0 L324,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="u" data-a="cc" d="M330,838.0 L330,852.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="852.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="869.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="874.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="874.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="893.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="916.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="933.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="938.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="938.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="957.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,879.0 L34,879.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,943.0 L440,943.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,943.0 L10,943.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f15-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f15-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 15.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 9 filas y 9 columnas (<code>2 * tamano - 1</code>).</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 9 filas, es verdadero de la 0 a la 8; cuando <code>fila</code> vale 9, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. La figura ocupa 9 columnas (<code>2 * tamano - 1</code>), de la 0 a la 8: es verdadero hasta la 8; cuando <code>columna</code> vale 9, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="a1" data-nombre="distancia_al_eje()"><p>Calcula a cuántas filas está la posición del eje horizontal, la fila central (la 4). Da lo mismo arriba que abajo.</p></div>
<div data-ficha="a2" data-nombre="distancia_al_eje()"><p>Calcula a cuántas columnas está la posición del eje vertical, la columna central (la 4). Da lo mismo a la izquierda que a la derecha. Con las dos distancias, una sola condición vale para las cuatro partes del rombo.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_perfil()?"><p>Llama a <code>es_perfil()</code>, que dice si la posición está en el perfil, el borde del rombo. En el perfil, al alejarse 1 de un eje se acerca 1 al otro: la suma de las dos distancias es siempre 4 (<code>tamano - 1</code>). Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, aún puede estar en el relleno.</p></div>
<div data-ficha="f2" data-nombre="¿es_relleno()?"><p>Llama a <code>es_relleno()</code>, que dice si la posición está dentro del rombo, más cerca del centro que el perfil: la suma de las dos distancias es menor que 4. Con VERDADERO, la posición se pinta. Con FALSO, la suma es mayor que 4 y la posición está fuera, en una esquina: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_perfil()` {#e15-es_perfil}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 6, columna 6), que está a distancia 2 de cada eje, devuelve `True`, porque `2 + 2 = 4`; con la (fila 7, columna 7), que está a distancia 3 de cada eje, `False`, porque `3 + 3 = 6`.
{: .solo-py}

Con la (fila 6, columna 6), que está a distancia 2 de cada eje, devuelve `true`, porque `2 + 2 = 4`; con la (fila 7, columna 7), que está a distancia 3 de cada eje, `false`, porque `3 + 3 = 6`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe las dos distancias y el tamaño.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿suman las dos distancias `tamano - 1`?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_perfil(<wbr>distancia_fila, distancia_columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Perfil: al alejarse 1 de un eje, se acerca 1 al otro: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila + distancia_columna == tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_perfil(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_perfil</span>(<wbr><span class="sx-k">int</span> distancia_fila, <span class="sx-k">int</span> distancia_columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Perfil: al alejarse 1 de un eje, se acerca 1 al otro: la suma no cambia.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila + distancia_columna == tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_relleno()` {#e15-es_relleno}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 6, columna 3), que está a distancias 2 y 1, devuelve `True`, porque `2 + 1 = 3`, menos de 4; con la (fila 7, columna 7), que está a distancia 3 de cada eje, `False`, porque `3 + 3 = 6`, más de 4.
{: .solo-py}

Con la (fila 6, columna 3), que está a distancias 2 y 1, devuelve `true`, porque `2 + 1 = 3`, menos de 4; con la (fila 7, columna 7), que está a distancia 3 de cada eje, `false`, porque `3 + 3 = 6`, más de 4.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe los mismos datos.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿suman las dos distancias menos de `tamano - 1`?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> es_relleno(<wbr>distancia_fila, distancia_columna, tamano):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Relleno: está dentro del perfil, más cerca del centro: la suma es menor.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila + distancia_columna &lt; tamano - <span class="sx-n">1</span></span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_relleno(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_relleno</span>(<wbr><span class="sx-k">int</span> distancia_fila, <span class="sx-k">int</span> distancia_columna, <span class="sx-k">int</span> tamano) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Relleno: está dentro del perfil, más cerca del centro: la suma es menor.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila + distancia_columna &lt; tamano - <span class="sx-n">1</span>;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_eje()` {#e15-distancia_al_eje}

Es la misma que en la [sección 11](#e11-distancia_al_eje): calcula la distancia de una posición al eje; se usa con la fila y con la columna.

### El `if` {#e15-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil o en el relleno: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en el perfil o en el relleno: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calculan las dos distancias: la de la fila al eje horizontal y la de la columna al eje vertical.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Se pregunta con las dos distancias y el tamaño.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna a sus ejes.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila)</span><span class="cm-l cm-en" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>distancia_fila, distancia_columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>distancia_fila, distancia_columna, tamano):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna a sus ejes.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila);</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>distancia_fila, distancia_columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>distancia_fila, distancia_columna, tamano)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e15-depurador}

Observa cómo se decide cada posición con sus dos distancias. «Ver la simetría» dibuja los dos ejes y las dos distancias de la posición actual.

<div class="cuadricula solo-py" data-figura="rombo" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 486" role="img" aria-label="Rombo relleno: cuadrícula de 9 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<text class="cd-s-num" x="58" y="300">5</text>
<text class="cd-s-num" x="58" y="348">6</text>
<text class="cd-s-num" x="58" y="396">7</text>
<text class="cd-s-num" x="58" y="444">8</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
<rect class="cd-s-celda" x="72" y="276" width="48" height="48" data-fila="5" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="276" width="48" height="48" data-fila="5" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="276" width="48" height="48" data-fila="5" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="276" width="48" height="48" data-fila="5" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="276" width="48" height="48" data-fila="5" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="276" width="48" height="48" data-fila="5" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="276" width="48" height="48" data-fila="5" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="276" width="48" height="48" data-fila="5" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="300">*</text>
<rect class="cd-s-celda" x="456" y="276" width="48" height="48" data-fila="5" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="300">·</text>
<rect class="cd-s-celda" x="72" y="324" width="48" height="48" data-fila="6" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="348">·</text>
<rect class="cd-s-celda" x="120" y="324" width="48" height="48" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="324" width="48" height="48" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="324" width="48" height="48" data-fila="6" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="324" width="48" height="48" data-fila="6" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="324" width="48" height="48" data-fila="6" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="324" width="48" height="48" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="348">*</text>
<rect class="cd-s-celda" x="408" y="324" width="48" height="48" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="348">·</text>
<rect class="cd-s-celda" x="456" y="324" width="48" height="48" data-fila="6" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="348">·</text>
<rect class="cd-s-celda" x="72" y="372" width="48" height="48" data-fila="7" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="396">·</text>
<rect class="cd-s-celda" x="120" y="372" width="48" height="48" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="396">·</text>
<rect class="cd-s-celda" x="168" y="372" width="48" height="48" data-fila="7" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="372" width="48" height="48" data-fila="7" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="396">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="372" width="48" height="48" data-fila="7" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="396">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="372" width="48" height="48" data-fila="7" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="396">*</text>
<rect class="cd-s-celda" x="360" y="372" width="48" height="48" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="396">·</text>
<rect class="cd-s-celda" x="408" y="372" width="48" height="48" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="396">·</text>
<rect class="cd-s-celda" x="456" y="372" width="48" height="48" data-fila="7" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="396">·</text>
<rect class="cd-s-celda" x="72" y="420" width="48" height="48" data-fila="8" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="444">·</text>
<rect class="cd-s-celda" x="120" y="420" width="48" height="48" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="444">·</text>
<rect class="cd-s-celda" x="168" y="420" width="48" height="48" data-fila="8" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="444">·</text>
<rect class="cd-s-celda" x="216" y="420" width="48" height="48" data-fila="8" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="420" width="48" height="48" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="444">*</text>
<rect class="cd-s-celda" x="312" y="420" width="48" height="48" data-fila="8" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="444">·</text>
<rect class="cd-s-celda" x="360" y="420" width="48" height="48" data-fila="8" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="444">·</text>
<rect class="cd-s-celda" x="408" y="420" width="48" height="48" data-fila="8" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="444">·</text>
<rect class="cd-s-celda" x="456" y="420" width="48" height="48" data-fila="8" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="444">·</text>
</svg>
<figcaption>Rombo relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Ejes de simetría: la fila y la columna centrales.</span></span><span class="cd-s-l" style="--h:4ch">eje_fila = (<wbr>total_filas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna a sus ejes.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila)</span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>distancia_fila, distancia_columna, tamano) <span class="sx-k">or</span> es_relleno(<wbr>distancia_fila, distancia_columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rombo" data-modos="relleno" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 486" role="img" aria-label="Rombo relleno: cuadrícula de 9 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<text class="cd-s-num" x="58" y="300">5</text>
<text class="cd-s-num" x="58" y="348">6</text>
<text class="cd-s-num" x="58" y="396">7</text>
<text class="cd-s-num" x="58" y="444">8</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="108">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="156">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="204">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="252">*</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
<rect class="cd-s-celda" x="72" y="276" width="48" height="48" data-fila="5" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="276" width="48" height="48" data-fila="5" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="168" y="276" width="48" height="48" data-fila="5" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="276" width="48" height="48" data-fila="5" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="276" width="48" height="48" data-fila="5" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="276" width="48" height="48" data-fila="5" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="276" width="48" height="48" data-fila="5" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="300">*</text>
<rect class="cd-s-celda cd-lleno" x="408" y="276" width="48" height="48" data-fila="5" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="300">*</text>
<rect class="cd-s-celda" x="456" y="276" width="48" height="48" data-fila="5" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="300">·</text>
<rect class="cd-s-celda" x="72" y="324" width="48" height="48" data-fila="6" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="348">·</text>
<rect class="cd-s-celda" x="120" y="324" width="48" height="48" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="324" width="48" height="48" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="216" y="324" width="48" height="48" data-fila="6" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="324" width="48" height="48" data-fila="6" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="324" width="48" height="48" data-fila="6" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="348">*</text>
<rect class="cd-s-celda cd-lleno" x="360" y="324" width="48" height="48" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="348">*</text>
<rect class="cd-s-celda" x="408" y="324" width="48" height="48" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="348">·</text>
<rect class="cd-s-celda" x="456" y="324" width="48" height="48" data-fila="6" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="348">·</text>
<rect class="cd-s-celda" x="72" y="372" width="48" height="48" data-fila="7" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="396">·</text>
<rect class="cd-s-celda" x="120" y="372" width="48" height="48" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="396">·</text>
<rect class="cd-s-celda" x="168" y="372" width="48" height="48" data-fila="7" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="372" width="48" height="48" data-fila="7" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="396">*</text>
<rect class="cd-s-celda cd-lleno" x="264" y="372" width="48" height="48" data-fila="7" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="396">*</text>
<rect class="cd-s-celda cd-lleno" x="312" y="372" width="48" height="48" data-fila="7" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="396">*</text>
<rect class="cd-s-celda" x="360" y="372" width="48" height="48" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="396">·</text>
<rect class="cd-s-celda" x="408" y="372" width="48" height="48" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="396">·</text>
<rect class="cd-s-celda" x="456" y="372" width="48" height="48" data-fila="7" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="396">·</text>
<rect class="cd-s-celda" x="72" y="420" width="48" height="48" data-fila="8" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="444">·</text>
<rect class="cd-s-celda" x="120" y="420" width="48" height="48" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="444">·</text>
<rect class="cd-s-celda" x="168" y="420" width="48" height="48" data-fila="8" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="444">·</text>
<rect class="cd-s-celda" x="216" y="420" width="48" height="48" data-fila="8" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="420" width="48" height="48" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="444">*</text>
<rect class="cd-s-celda" x="312" y="420" width="48" height="48" data-fila="8" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="444">·</text>
<rect class="cd-s-celda" x="360" y="420" width="48" height="48" data-fila="8" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="444">·</text>
<rect class="cd-s-celda" x="408" y="420" width="48" height="48" data-fila="8" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="444">·</text>
<rect class="cd-s-celda" x="456" y="420" width="48" height="48" data-fila="8" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="444">·</text>
</svg>
<figcaption>Rombo relleno resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Ejes de simetría: la fila y la columna centrales.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_fila = (<wbr>total_filas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje(), es_perfil() y es_relleno(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna a sus ejes.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila);</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil o en el relleno.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>distancia_fila, distancia_columna, tamano) || <span class="sx-f">es_relleno</span>(<wbr>distancia_fila, distancia_columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`15_rombo_relleno.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/15_rombo_relleno.py), en el repositorio. Descárgalo, ejecútalo con `python 15_rombo_relleno.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`15_rombo_relleno.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/15_rombo_relleno.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Rombo hueco {#e16}

### Introducción {#e16-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja un rombo de 9 filas y 9 columnas, hueco: solo el contorno.

La figura tiene 9 filas, de la F0 a la F8, y 9 columnas, de la C0 a la C8. Es el contorno del rombo de la [sección 15](#e15).

**Características:**

- **Forma:** El contorno de un rombo: cuatro lados inclinados iguales y el centro vacío.
- **Simetría:** 4 ejes: el vertical (coinciden izquierda y derecha), el horizontal (arriba y abajo) y los dos inclinados (por las diagonales).
- **Posiciones pintadas:** 16 en total. Por filas, de la F0 a la F8: 1, 2, 2, 2, 2, 2, 2, 2, 1.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:9;--rows:9" aria-label="Rombo hueco: figura de 9 filas y 9 columnas."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F1</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F2</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F3</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td></tr><tr><th scope="row">F6</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F7</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr><tr><th scope="row">F8</th><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td></tr></tbody></table><figcaption>Rombo hueco.</figcaption></figure>

:::

### El razonamiento algorítmico {#e16-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

El contorno son los cuatro lados inclinados, que son el perfil de la [sección 15](#e15-razonamiento). No hay base ni laterales: basta con una pregunta, la del perfil.

Las dos distancias se calculan como en la [sección 11](#e11-distancia).

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 7, columna 5) está a distancias 3 y 1, que suman 4: se pinta.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:10" aria-label="Figura 16 con sus dos ejes, la fila 4 y la columna 4. La marca 1 es la fila 7, columna 5, que se pinta. La última columna tiene su distancia al eje horizontal, 3, y la última fila, su distancia al vertical, 1."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col"><span class="cm-sr">distancia</span></th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c "></td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p ft-t4"></td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ">3</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p ft-t4">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "></td></tr><tr><th scope="row" class="ft-et ft-et-dentro"><span>distancia</span></th><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c ">1</td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td><td class="ft-c "></td></tr></tbody></table><figcaption>La <span class="cm-m cm-ref">1</span>, a distancia 3 de la F4 y a 1 de la C4.</figcaption></figure>

:::

### El diagrama de flujo {#e16-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, y las dos llamadas a [`distancia_al_eje()`](#e16-distancia_al_eje) son los del [diagrama de la sección 15](#e15-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_perfil()`](#e16-es_perfil) (¿está en el perfil?). Con `True` se escribe `* `; con `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_perfil()`](#e16-es_perfil) (¿está en el perfil?). Con `true` se escribe `* `; con `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 895.0" role="img" aria-label="Diagrama de flujo de la figura 16: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_eje() y las llamadas a es_perfil(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f16" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f16-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f16-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<g data-nodo="a2">
<rect class="d-caja" x="235.0" y="490.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="490.0" x2="244.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="490.0" x2="416.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,689.0 L530,689.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="pe" d="M330,636.0 L330,648.0 L220,648.0 L220,664.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-no)"/>
<text x="338" y="656.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="664.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="694.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="664.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="694.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="736.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,714.0 L440,736.0 L336,736.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="pe" data-a="u" d="M220,714.0 L220,736.0 L324,736.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="u" data-a="cc" d="M330,742.0 L330,756.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="756.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="773.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="778.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="778.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="797.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="820.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="837.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="842.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="842.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="861.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,783.0 L34,783.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,847.0 L440,847.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="cf" data-a="bf" d="M220,847.0 L10,847.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 895.0" role="img" aria-label="Diagrama de flujo de la figura 16: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_eje() y las llamadas a es_perfil(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f16-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f16-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f16-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="235.0" y="416.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="416.0" x2="244.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="416.0" x2="416.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<g data-nodo="a2">
<rect class="d-caja" x="235.0" y="490.0" width="190" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="244.0" y1="490.0" x2="244.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="416.0" y1="490.0" x2="416.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_eje()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_perfil()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,689.0 L530,689.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f16-cpp-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="pe" d="M330,636.0 L330,648.0 L220,648.0 L220,664.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-cpp-no)"/>
<text x="338" y="656.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="664.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="694.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="664.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="694.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="736.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,714.0 L440,736.0 L336,736.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="pe" data-a="u" d="M220,714.0 L220,736.0 L324,736.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="u" data-a="cc" d="M330,742.0 L330,756.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="756.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="773.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="778.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="778.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="797.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="820.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="837.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="842.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="842.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="861.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,783.0 L34,783.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,847.0 L440,847.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,847.0 L10,847.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f16-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f16-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 16.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 5</code>, con 9 filas y 9 columnas (<code>2 * tamano - 1</code>).</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 9 filas, es verdadero de la 0 a la 8; cuando <code>fila</code> vale 9, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. La figura ocupa 9 columnas (<code>2 * tamano - 1</code>), de la 0 a la 8: es verdadero hasta la 8; cuando <code>columna</code> vale 9, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="a1" data-nombre="distancia_al_eje()"><p>Calcula a cuántas filas está la posición del eje horizontal, la fila central (la 4). Da lo mismo arriba que abajo.</p></div>
<div data-ficha="a2" data-nombre="distancia_al_eje()"><p>Calcula a cuántas columnas está la posición del eje vertical, la columna central (la 4). Da lo mismo a la izquierda que a la derecha. Con las dos distancias, una sola condición vale para las cuatro partes del rombo.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_perfil()?"><p>Llama a <code>es_perfil()</code>, que dice si la posición está en el perfil, el borde del rombo. En el perfil, al alejarse 1 de un eje se acerca 1 al otro: la suma de las dos distancias es siempre 4 (<code>tamano - 1</code>). En el rombo hueco es lo único que se dibuja. Con VERDADERO, la posición se pinta. Con FALSO, la posición está dentro del rombo (suma menor que 4) o fuera (mayor): se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_perfil()` {#e16-es_perfil}

Es la misma que en la [sección 15](#e15-es_perfil): devuelve `True` si las dos distancias suman `tamano - 1`. `True` quiere decir que la posición está en el perfil, el borde del rombo, y se pinta; `False`, que está dentro o fuera y va en blanco.
{: .solo-py}

Es la misma que en la [sección 15](#e15-es_perfil): devuelve `true` si las dos distancias suman `tamano - 1`. `true` quiere decir que la posición está en el perfil, el borde del rombo, y se pinta; `false`, que está dentro o fuera y va en blanco.
{: .solo-cpp}

### La función `distancia_al_eje()` {#e16-distancia_al_eje}

Es la misma que en la [sección 11](#e11-distancia_al_eje): calcula la distancia de una posición al eje; se usa con la fila y con la columna.

### El `if` {#e16-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en el perfil: solo hay una pregunta.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calculan las dos distancias, como en la sección 15.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Se pregunta con las dos distancias y el tamaño.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna a sus ejes.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila)</span><span class="cm-l cm-en" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>distancia_fila, distancia_columna, tamano):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna a sus ejes.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila);</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>distancia_fila, distancia_columna, tamano)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e16-depurador}

Observa cómo los cuatro lados salen de una sola pregunta. «Ver la simetría» dibuja los dos ejes y las dos distancias de la posición actual.

<div class="cuadricula solo-py" data-figura="rombo" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 486" role="img" aria-label="Rombo hueco: cuadrícula de 9 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<text class="cd-s-num" x="58" y="300">5</text>
<text class="cd-s-num" x="58" y="348">6</text>
<text class="cd-s-num" x="58" y="396">7</text>
<text class="cd-s-num" x="58" y="444">8</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
<rect class="cd-s-celda" x="72" y="276" width="48" height="48" data-fila="5" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="276" width="48" height="48" data-fila="5" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="300">*</text>
<rect class="cd-s-celda" x="168" y="276" width="48" height="48" data-fila="5" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="300">·</text>
<rect class="cd-s-celda" x="216" y="276" width="48" height="48" data-fila="5" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="300">·</text>
<rect class="cd-s-celda" x="264" y="276" width="48" height="48" data-fila="5" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="300">·</text>
<rect class="cd-s-celda" x="312" y="276" width="48" height="48" data-fila="5" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="300">·</text>
<rect class="cd-s-celda" x="360" y="276" width="48" height="48" data-fila="5" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="276" width="48" height="48" data-fila="5" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="300">*</text>
<rect class="cd-s-celda" x="456" y="276" width="48" height="48" data-fila="5" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="300">·</text>
<rect class="cd-s-celda" x="72" y="324" width="48" height="48" data-fila="6" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="348">·</text>
<rect class="cd-s-celda" x="120" y="324" width="48" height="48" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="324" width="48" height="48" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="348">*</text>
<rect class="cd-s-celda" x="216" y="324" width="48" height="48" data-fila="6" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="348">·</text>
<rect class="cd-s-celda" x="264" y="324" width="48" height="48" data-fila="6" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="348">·</text>
<rect class="cd-s-celda" x="312" y="324" width="48" height="48" data-fila="6" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="324" width="48" height="48" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="348">*</text>
<rect class="cd-s-celda" x="408" y="324" width="48" height="48" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="348">·</text>
<rect class="cd-s-celda" x="456" y="324" width="48" height="48" data-fila="6" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="348">·</text>
<rect class="cd-s-celda" x="72" y="372" width="48" height="48" data-fila="7" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="396">·</text>
<rect class="cd-s-celda" x="120" y="372" width="48" height="48" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="396">·</text>
<rect class="cd-s-celda" x="168" y="372" width="48" height="48" data-fila="7" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="372" width="48" height="48" data-fila="7" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="396">*</text>
<rect class="cd-s-celda" x="264" y="372" width="48" height="48" data-fila="7" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="372" width="48" height="48" data-fila="7" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="396">*</text>
<rect class="cd-s-celda" x="360" y="372" width="48" height="48" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="396">·</text>
<rect class="cd-s-celda" x="408" y="372" width="48" height="48" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="396">·</text>
<rect class="cd-s-celda" x="456" y="372" width="48" height="48" data-fila="7" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="396">·</text>
<rect class="cd-s-celda" x="72" y="420" width="48" height="48" data-fila="8" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="444">·</text>
<rect class="cd-s-celda" x="120" y="420" width="48" height="48" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="444">·</text>
<rect class="cd-s-celda" x="168" y="420" width="48" height="48" data-fila="8" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="444">·</text>
<rect class="cd-s-celda" x="216" y="420" width="48" height="48" data-fila="8" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="420" width="48" height="48" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="444">*</text>
<rect class="cd-s-celda" x="312" y="420" width="48" height="48" data-fila="8" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="444">·</text>
<rect class="cd-s-celda" x="360" y="420" width="48" height="48" data-fila="8" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="444">·</text>
<rect class="cd-s-celda" x="408" y="420" width="48" height="48" data-fila="8" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="444">·</text>
<rect class="cd-s-celda" x="456" y="420" width="48" height="48" data-fila="8" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="444">·</text>
</svg>
<figcaption>Rombo hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">5</span></span><span class="cd-s-l" style="--h:4ch">total_filas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch">total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Ejes de simetría: la fila y la columna centrales.</span></span><span class="cd-s-l" style="--h:4ch">eje_fila = (<wbr>total_filas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch">eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) // <span class="sx-n">2</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_eje() y es_perfil(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna a sus ejes.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila)</span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en el perfil.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> es_perfil(<wbr>distancia_fila, distancia_columna, tamano):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="rombo" data-modos="hueco" data-tamanos="3,4,5,6,7" data-defecto="5" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 486" role="img" aria-label="Rombo hueco: cuadrícula de 9 filas y 9 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="96" y="20">0</text>
<text class="cd-s-num" x="144" y="20">1</text>
<text class="cd-s-num" x="192" y="20">2</text>
<text class="cd-s-num" x="240" y="20">3</text>
<text class="cd-s-num" x="288" y="20">4</text>
<text class="cd-s-num" x="336" y="20">5</text>
<text class="cd-s-num" x="384" y="20">6</text>
<text class="cd-s-num" x="432" y="20">7</text>
<text class="cd-s-num" x="480" y="20">8</text>
<text class="cd-s-num" x="58" y="60">0</text>
<text class="cd-s-num" x="58" y="108">1</text>
<text class="cd-s-num" x="58" y="156">2</text>
<text class="cd-s-num" x="58" y="204">3</text>
<text class="cd-s-num" x="58" y="252">4</text>
<text class="cd-s-num" x="58" y="300">5</text>
<text class="cd-s-num" x="58" y="348">6</text>
<text class="cd-s-num" x="58" y="396">7</text>
<text class="cd-s-num" x="58" y="444">8</text>
<rect class="cd-s-celda" x="72" y="36" width="48" height="48" data-fila="0" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="60">·</text>
<rect class="cd-s-celda" x="120" y="36" width="48" height="48" data-fila="0" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="60">·</text>
<rect class="cd-s-celda" x="168" y="36" width="48" height="48" data-fila="0" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="60">·</text>
<rect class="cd-s-celda" x="216" y="36" width="48" height="48" data-fila="0" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="60">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="36" width="48" height="48" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="60">*</text>
<rect class="cd-s-celda" x="312" y="36" width="48" height="48" data-fila="0" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="60">·</text>
<rect class="cd-s-celda" x="360" y="36" width="48" height="48" data-fila="0" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="60">·</text>
<rect class="cd-s-celda" x="408" y="36" width="48" height="48" data-fila="0" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="60">·</text>
<rect class="cd-s-celda" x="456" y="36" width="48" height="48" data-fila="0" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="60">·</text>
<rect class="cd-s-celda" x="72" y="84" width="48" height="48" data-fila="1" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="108">·</text>
<rect class="cd-s-celda" x="120" y="84" width="48" height="48" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="108">·</text>
<rect class="cd-s-celda" x="168" y="84" width="48" height="48" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="84" width="48" height="48" data-fila="1" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="108">*</text>
<rect class="cd-s-celda" x="264" y="84" width="48" height="48" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="108">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="84" width="48" height="48" data-fila="1" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="108">*</text>
<rect class="cd-s-celda" x="360" y="84" width="48" height="48" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="108">·</text>
<rect class="cd-s-celda" x="408" y="84" width="48" height="48" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="108">·</text>
<rect class="cd-s-celda" x="456" y="84" width="48" height="48" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="108">·</text>
<rect class="cd-s-celda" x="72" y="132" width="48" height="48" data-fila="2" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="156">·</text>
<rect class="cd-s-celda" x="120" y="132" width="48" height="48" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="132" width="48" height="48" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="156">*</text>
<rect class="cd-s-celda" x="216" y="132" width="48" height="48" data-fila="2" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="156">·</text>
<rect class="cd-s-celda" x="264" y="132" width="48" height="48" data-fila="2" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="156">·</text>
<rect class="cd-s-celda" x="312" y="132" width="48" height="48" data-fila="2" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="156">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="132" width="48" height="48" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="156">*</text>
<rect class="cd-s-celda" x="408" y="132" width="48" height="48" data-fila="2" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="156">·</text>
<rect class="cd-s-celda" x="456" y="132" width="48" height="48" data-fila="2" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="156">·</text>
<rect class="cd-s-celda" x="72" y="180" width="48" height="48" data-fila="3" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="180" width="48" height="48" data-fila="3" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="204">*</text>
<rect class="cd-s-celda" x="168" y="180" width="48" height="48" data-fila="3" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="204">·</text>
<rect class="cd-s-celda" x="216" y="180" width="48" height="48" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="204">·</text>
<rect class="cd-s-celda" x="264" y="180" width="48" height="48" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="204">·</text>
<rect class="cd-s-celda" x="312" y="180" width="48" height="48" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="204">·</text>
<rect class="cd-s-celda" x="360" y="180" width="48" height="48" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="180" width="48" height="48" data-fila="3" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="204">*</text>
<rect class="cd-s-celda" x="456" y="180" width="48" height="48" data-fila="3" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="204">·</text>
<rect class="cd-s-celda cd-lleno" x="72" y="228" width="48" height="48" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="96" y="252">*</text>
<rect class="cd-s-celda" x="120" y="228" width="48" height="48" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="252">·</text>
<rect class="cd-s-celda" x="168" y="228" width="48" height="48" data-fila="4" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="252">·</text>
<rect class="cd-s-celda" x="216" y="228" width="48" height="48" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="252">·</text>
<rect class="cd-s-celda" x="264" y="228" width="48" height="48" data-fila="4" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="252">·</text>
<rect class="cd-s-celda" x="312" y="228" width="48" height="48" data-fila="4" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="252">·</text>
<rect class="cd-s-celda" x="360" y="228" width="48" height="48" data-fila="4" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="252">·</text>
<rect class="cd-s-celda" x="408" y="228" width="48" height="48" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="252">·</text>
<rect class="cd-s-celda cd-lleno" x="456" y="228" width="48" height="48" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="480" y="252">*</text>
<rect class="cd-s-celda" x="72" y="276" width="48" height="48" data-fila="5" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="120" y="276" width="48" height="48" data-fila="5" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="144" y="300">*</text>
<rect class="cd-s-celda" x="168" y="276" width="48" height="48" data-fila="5" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="300">·</text>
<rect class="cd-s-celda" x="216" y="276" width="48" height="48" data-fila="5" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="300">·</text>
<rect class="cd-s-celda" x="264" y="276" width="48" height="48" data-fila="5" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="300">·</text>
<rect class="cd-s-celda" x="312" y="276" width="48" height="48" data-fila="5" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="300">·</text>
<rect class="cd-s-celda" x="360" y="276" width="48" height="48" data-fila="5" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="300">·</text>
<rect class="cd-s-celda cd-lleno" x="408" y="276" width="48" height="48" data-fila="5" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="432" y="300">*</text>
<rect class="cd-s-celda" x="456" y="276" width="48" height="48" data-fila="5" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="300">·</text>
<rect class="cd-s-celda" x="72" y="324" width="48" height="48" data-fila="6" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="348">·</text>
<rect class="cd-s-celda" x="120" y="324" width="48" height="48" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="168" y="324" width="48" height="48" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="192" y="348">*</text>
<rect class="cd-s-celda" x="216" y="324" width="48" height="48" data-fila="6" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="348">·</text>
<rect class="cd-s-celda" x="264" y="324" width="48" height="48" data-fila="6" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="348">·</text>
<rect class="cd-s-celda" x="312" y="324" width="48" height="48" data-fila="6" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="348">·</text>
<rect class="cd-s-celda cd-lleno" x="360" y="324" width="48" height="48" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="384" y="348">*</text>
<rect class="cd-s-celda" x="408" y="324" width="48" height="48" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="348">·</text>
<rect class="cd-s-celda" x="456" y="324" width="48" height="48" data-fila="6" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="348">·</text>
<rect class="cd-s-celda" x="72" y="372" width="48" height="48" data-fila="7" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="396">·</text>
<rect class="cd-s-celda" x="120" y="372" width="48" height="48" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="396">·</text>
<rect class="cd-s-celda" x="168" y="372" width="48" height="48" data-fila="7" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="216" y="372" width="48" height="48" data-fila="7" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="240" y="396">*</text>
<rect class="cd-s-celda" x="264" y="372" width="48" height="48" data-fila="7" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="288" y="396">·</text>
<rect class="cd-s-celda cd-lleno" x="312" y="372" width="48" height="48" data-fila="7" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="336" y="396">*</text>
<rect class="cd-s-celda" x="360" y="372" width="48" height="48" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="396">·</text>
<rect class="cd-s-celda" x="408" y="372" width="48" height="48" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="396">·</text>
<rect class="cd-s-celda" x="456" y="372" width="48" height="48" data-fila="7" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="396">·</text>
<rect class="cd-s-celda" x="72" y="420" width="48" height="48" data-fila="8" data-columna="0" data-partes="·"/>
<text class="cd-s-letra" x="96" y="444">·</text>
<rect class="cd-s-celda" x="120" y="420" width="48" height="48" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="144" y="444">·</text>
<rect class="cd-s-celda" x="168" y="420" width="48" height="48" data-fila="8" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="192" y="444">·</text>
<rect class="cd-s-celda" x="216" y="420" width="48" height="48" data-fila="8" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="240" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="264" y="420" width="48" height="48" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="288" y="444">*</text>
<rect class="cd-s-celda" x="312" y="420" width="48" height="48" data-fila="8" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="336" y="444">·</text>
<rect class="cd-s-celda" x="360" y="420" width="48" height="48" data-fila="8" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="384" y="444">·</text>
<rect class="cd-s-celda" x="408" y="420" width="48" height="48" data-fila="8" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="432" y="444">·</text>
<rect class="cd-s-celda" x="456" y="420" width="48" height="48" data-fila="8" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="480" y="444">·</text>
</svg>
<figcaption>Rombo hueco resuelto con tamano = 5.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">5</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = <span class="sx-n">2</span> * tamano - <span class="sx-n">1</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Ejes de simetría: la fila y la columna centrales.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_fila = (<wbr>total_filas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> eje_columna = (<wbr>total_columnas - <span class="sx-n">1</span>) / <span class="sx-n">2</span>;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_eje() y es_perfil(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna a sus ejes.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_eje</span>(<wbr>fila, eje_fila);</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_eje</span>(<wbr>columna, eje_columna);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en el perfil.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_perfil</span>(<wbr>distancia_fila, distancia_columna, tamano)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`16_rombo_hueco.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/16_rombo_hueco.py), en el repositorio. Descárgalo, ejecútalo con `python 16_rombo_hueco.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`16_rombo_hueco.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/16_rombo_hueco.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}

## Cuadrados huecos anidados {#e17}

### Introducción {#e17-introduccion}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Dibuja cuadrados huecos, uno dentro de otro, separados por una fila y una columna vacías. Con tamaño 7 son dos, de lado 7 y 3. Con tamaño 6 también son dos, de lado 6 y 2: con un tamaño par, el del centro es un bloque de 2 × 2. Cuanto mayor es el tamaño, más cuadrados caben.

Con tamaño 7 la figura tiene 7 filas, de la F0 a la F6, y 7 columnas, de la C0 a la C6. Los dos cuadrados comparten el centro: el de lado 7 va de la F0 a la F6 y el de lado 3, de la F2 a la F4. Con tamaño 6, el de lado 6 va de la F0 a la F5 y el bloque del centro ocupa la F2 y la F3.

En el resto de la sección se usa el tamaño 11, con tres cuadrados: de lado 11, 7 y 3.

**Características:**

- **Forma:** Cuadrados huecos, uno dentro de otro y con el mismo centro.
- **Posiciones pintadas:** con tamaño 7, 32. Por filas, de la F0 a la F6: 7, 2, 5, 4, 5, 2, 7. Con tamaño 6, 24: 6, 2, 4, 4, 2, 6.

</div>

|||

<div class="ft-pareja"><figure class="ft-fig"><table class="ft" style="--cols:6;--rows:6" aria-label="Cuadrados huecos anidados de tamaño 6: figura de 6 filas y 6 columnas. Un cuadrado de lado 6 y, en el centro, un bloque de 2 por 2."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Tamaño 6, par: en el centro, un bloque de 2 × 2.</figcaption></figure><figure class="ft-fig"><table class="ft" style="--cols:7;--rows:7" aria-label="Cuadrados huecos anidados de tamaño 7: figura de 7 filas y 7 columnas. Un cuadrado de lado 7 y, dentro, otro de lado 3."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-p">*</td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-v"></td><td class="ft-p">*</td></tr><tr><th scope="row">F6</th><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td><td class="ft-p">*</td></tr></tbody></table><figcaption>Tamaño 7, impar: dos cuadrados, de lado 7 y 3.</figcaption></figure></div>

:::

### El razonamiento algorítmico {#e17-razonamiento}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los tres cuadrados tienen el mismo centro, y entre uno y otro queda una fila o una columna vacía. Para saber si una posición está en una tapa o en un lateral, nos fijamos en lo lejos que está del borde.

La **distancia al borde** de una fila es la menor de dos: hasta la fila de arriba, que es `fila`, y hasta la de abajo, que es `total_filas - 1 - fila`. Con 11 filas, la F2 está a 2 de arriba y a 8 de abajo: su distancia al borde es 2. Con las columnas es igual.

Como con la [simetría vertical](#e11-simetria) y la [horizontal](#e15-simetria), la distancia es la misma a los dos lados: la F2 y la F8 están las dos a 2. Aquí no hace falta el eje, y por eso vale también con tamaños pares, que no tienen fila ni columna central.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:11;--rows:11" aria-label="Figura 17 con las distancias al borde. En la fila 5 están las de las columnas, 0, 1, 2, 3, 4, 5, 4, 3, 2, 1 y 0; y en la columna 5, las de las filas, que son iguales."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col">C9</th><th scope="col">C10</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">0</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-t2">1</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">2</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-t2">3</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">4</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-t1">0</td><td class="ft-c ft-t1">1</td><td class="ft-c ft-t1">2</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t1">4</td><td class="ft-c ft-t4">5</td><td class="ft-c ft-t1">4</td><td class="ft-c ft-t1">3</td><td class="ft-c ft-t1">2</td><td class="ft-c ft-t1">1</td><td class="ft-c ft-t1">0</td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">4</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-t2">3</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">2</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F9</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-t2">1</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F10</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-t2">0</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr></tbody></table><figcaption>En la F5, las distancias al borde de las columnas; en la C5, las de las filas.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**La idea: ver qué distancia es menor.** En cada posición se comparan la distancia de la fila y la de la columna:

<span class="cm-m cm-color cm-c1" aria-hidden="true">1</span><span class="cm-sr">Zona 1. </span>Si la de la **fila** es menor, la posición está más cerca de arriba o de abajo: solo puede estar en una **tapa**, un lado horizontal.

<span class="cm-m cm-color cm-c2" aria-hidden="true">2</span><span class="cm-sr">Zona 2. </span>Si la de la **columna** es menor, está más cerca de la izquierda o de la derecha: solo puede estar en un **lateral**, un lado vertical.

<span class="cm-m cm-color cm-c3" aria-hidden="true">3</span><span class="cm-sr">Zona 3. </span>Si son **iguales**, está en la línea de las **esquinas**. Si se pinta, es una esquina y está a la vez en una tapa y en un lateral.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:11;--rows:11" aria-label="Las 121 posiciones de la figura 17 en tres zonas. Arriba y abajo, la 1: la distancia de la fila es menor. A izquierda y derecha, la 2: la distancia de la columna es menor. En las dos líneas inclinadas que se cruzan en el centro, la 3: son iguales."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col">C9</th><th scope="col">C10</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr><tr><th scope="row">F1</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F2</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F3</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F4</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F5</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F6</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F7</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F8</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F9</th><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t2"><span class="cm-m ft-m cm-color cm-c2">2</span></td></tr><tr><th scope="row">F10</th><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t0"><span class="cm-m ft-m cm-color cm-c1">1</span></td><td class="ft-c ft-t4"><span class="cm-m ft-m cm-color cm-c3">3</span></td></tr></tbody></table><figcaption><span class="cm-m cm-ref cm-color cm-c1">1</span> zona de las tapas, <span class="cm-m cm-ref cm-color cm-c2">2</span> de los laterales y <span class="cm-m cm-ref cm-color cm-c3">3</span> de las esquinas.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Cuándo se pinta.** Se mira la menor de las dos distancias, o cualquiera si son iguales. En el gráfico, cada posición lleva ese número.

Si es **par**, la posición está en un lado y se pinta: los lados están a distancia 0, 2 y 4 del borde. Si es **impar**, la posición queda vacía.

Así, cada función comprueba dos cosas: si su distancia es menor o igual que la otra, y si es par.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:11;--rows:11" aria-label="La menor de las dos distancias al borde en cada posición de la figura 17. Las posiciones con 0, 2 o 4 son los tres cuadrados y se pintan; las que tienen 1, 3 o 5 quedan vacías."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col">C9</th><th scope="col">C10</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ft-d">4</td><td class="ft-c ">5</td><td class="ft-c ft-d">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F6</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F7</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F9</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F10</th><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td></tr></tbody></table><figcaption>La menor de las dos distancias. Subrayada: par, se pinta.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Con un tamaño par.** Con tamaño 10 no hay fila ni columna central, pero la cuenta es la misma. La F4 y la F5 están las dos a distancia 4 del borde.

En el centro queda un bloque de 2 × 2, que también se pinta: es el cuadrado más pequeño, de lado 2.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:10;--rows:10" aria-label="La menor de las dos distancias al borde con tamaño 10. Se pintan las posiciones con 0, 2 o 4: los tres cuadrados, y el del centro es un bloque de 2 por 2."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col">C9</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ft-d">4</td><td class="ft-c ft-d">4</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F6</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ">3</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F7</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ft-d">2</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-d">0</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ">1</td><td class="ft-c ft-d">0</td></tr><tr><th scope="row">F9</th><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td><td class="ft-c ft-d">0</td></tr></tbody></table><figcaption>Con tamaño 10, la menor de las dos distancias. Subrayada: par, se pinta.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**El resto de una división, `%`.** Para saber si un número es par usamos `%`, porque `numero % 2` es el resto de dividirlo entre 2: 0 si es par y 1 si es impar.

Con las filas preguntamos `distancia_fila % 2 == 0`, y con las columnas, `distancia_columna % 2 == 0`. A distancia 2 hay un lado, porque `2 % 2` es 0. A distancia 3 no lo hay, porque `3 % 2` es 1.

El cuadrado de fuera está siempre a distancia 0, que es par. Por eso el programa vale para cualquier tamaño, par o impar.

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:7;--rows:3" aria-label="Distancias de 0 a 5 y el resto de dividirlas entre 2: 0, 1, 0, 1, 0 y 1. Hay un lado a distancia 0, 2 y 4, donde el resto es 0."><thead></thead><tbody><tr><th scope="row" class="ft-et">distancia</th><td class="ft-c ">0</td><td class="ft-c ">1</td><td class="ft-c ">2</td><td class="ft-c ">3</td><td class="ft-c ">4</td><td class="ft-c ">5</td></tr><tr><th scope="row" class="ft-et">resto</th><td class="ft-c ft-r">0</td><td class="ft-c ">1</td><td class="ft-c ft-r">0</td><td class="ft-c ">1</td><td class="ft-c ft-r">0</td><td class="ft-c ">1</td></tr><tr><th scope="row" class="ft-et">lado</th><td class="ft-c ">*</td><td class="ft-c "></td><td class="ft-c ">*</td><td class="ft-c "></td><td class="ft-c ">*</td><td class="ft-c "></td></tr></tbody></table><figcaption>El resto de dividir cada distancia entre 2. En las que llevan * hay un lado.</figcaption></figure>

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Dos condiciones a la vez, `and`.** Para estar en una tapa hacen falta las dos cosas, y por eso las unimos con `and`: solo da `True` si las dos condiciones son `True`.
{: .solo-py}

**Dos condiciones a la vez, `&&`.** Para estar en una tapa hacen falta las dos cosas, y por eso las unimos con `&&`: solo da `true` si las dos condiciones son `true`.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Condición 1. </span>La distancia de la fila es par: `distancia_fila % 2 == 0`.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Condición 2. </span>La distancia de la fila es la menor, o las dos son iguales: `distancia_fila <= distancia_columna`. Lleva `<=`, y no `<`, para incluir las esquinas.

La tabla tiene los cuatro casos, con lo que vale cada condición. Si la primera es `False`, Python no comprueba la segunda, porque el resultado ya es `False`: lo dice la columna «¿Se mira la 2?».
{: .solo-py}

La tabla tiene los cuatro casos, con lo que vale cada condición. Si la primera es `false`, C++ no comprueba la segunda, porque el resultado ya es `false`: lo dice la columna «¿Se mira la 2?».
{: .solo-cpp}

Con los laterales es igual, cambiando la fila por la columna: `distancia_columna % 2 == 0 and distancia_columna <= distancia_fila`.
{: .solo-py}

Con los laterales es igual, cambiando la fila por la columna: `distancia_columna % 2 == 0 && distancia_columna <= distancia_fila`.
{: .solo-cpp}

</div>

|||

| Posición | Condición 1 | Condición 2 | ¿Se mira la 2? | Resultado |
| --- | --- | --- | --- | --- |
| F0, C3 | <span class="solo-py">True</span><span class="solo-cpp">true</span> | <span class="solo-py">True</span><span class="solo-cpp">true</span> | sí | <span class="solo-py">True</span><span class="solo-cpp">true</span> |
| F2, C1 | <span class="solo-py">True</span><span class="solo-cpp">true</span> | <span class="solo-py">False</span><span class="solo-cpp">false</span> | sí | <span class="solo-py">False</span><span class="solo-cpp">false</span> |
| F1, C5 | <span class="solo-py">False</span><span class="solo-cpp">false</span> | <span class="solo-py">True</span><span class="solo-cpp">true</span> | no | <span class="solo-py">False</span><span class="solo-cpp">false</span> |
| F1, C0 | <span class="solo-py">False</span><span class="solo-cpp">false</span> | <span class="solo-py">False</span><span class="solo-cpp">false</span> | no | <span class="solo-py">False</span><span class="solo-cpp">false</span> |

:::

::: columnas figura 40

<div class="exp-centro" markdown="1">

**Los dos `and` y el `or`.** Cada función une sus dos condiciones con `and`, y el [`if`](#e17-if) une las dos funciones con `or`: basta con que una devuelva `True`. Por eso las esquinas no se tratan aparte. En cada posición, la primera distancia es la de la fila:
{: .solo-py}

**Los dos `&&` y el `||`.** Cada función une sus dos condiciones con `&&`, y el [`if`](#e17-if) une las dos funciones con `||`: basta con que una devuelva `true`. Por eso las esquinas no se tratan aparte. En cada posición, la primera distancia es la de la fila:
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 0, columna 3): distancias 0 y 3. Es menor la de la fila, y 0 es par: está en una tapa. `es_tapa()` devuelve `True` y se pinta; `es_lateral()` no se ejecuta.
{: .solo-py}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Posición 1. </span>La (fila 0, columna 3): distancias 0 y 3. Es menor la de la fila, y 0 es par: está en una tapa. `es_tapa()` devuelve `true` y se pinta; `es_lateral()` no se ejecuta.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 4, columna 2): distancias 4 y 2. Es menor la de la columna, y 2 es par: está en un lateral. `es_tapa()` devuelve `False`, `es_lateral()` devuelve `True` y se pinta.
{: .solo-py}

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Posición 2. </span>La (fila 4, columna 2): distancias 4 y 2. Es menor la de la columna, y 2 es par: está en un lateral. `es_tapa()` devuelve `false`, `es_lateral()` devuelve `true` y se pinta.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Posición 3. </span>La (fila 2, columna 2): distancias 2 y 2. Son iguales, y 2 es par: es una esquina. `es_tapa()` devuelve `True` y se pinta; `es_lateral()` no se ejecuta.
{: .solo-py}

<span class="cm-m" aria-hidden="true">3</span><span class="cm-sr">Posición 3. </span>La (fila 2, columna 2): distancias 2 y 2. Son iguales, y 2 es par: es una esquina. `es_tapa()` devuelve `true` y se pinta; `es_lateral()` no se ejecuta.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Posición 4. </span>La (fila 1, columna 4): distancias 1 y 4. Es menor la de la fila, pero 1 es impar. Las dos funciones devuelven `False` y no se pinta.
{: .solo-py}

<span class="cm-m" aria-hidden="true">4</span><span class="cm-sr">Posición 4. </span>La (fila 1, columna 4): distancias 1 y 4. Es menor la de la fila, pero 1 es impar. Las dos funciones devuelven `false` y no se pinta.
{: .solo-cpp}

</div>

|||

<figure class="ft-fig"><table class="ft" style="--cols:11;--rows:11" aria-label="Figura 17 con cuatro posiciones marcadas: 1, fila 0, columna 3; 2, fila 4, columna 2; 3, fila 2, columna 2, una esquina; y 4, fila 1, columna 4, que no se pinta."><thead><tr><td class="ft-esq"></td><th scope="col">C0</th><th scope="col">C1</th><th scope="col">C2</th><th scope="col">C3</th><th scope="col">C4</th><th scope="col">C5</th><th scope="col">C6</th><th scope="col">C7</th><th scope="col">C8</th><th scope="col">C9</th><th scope="col">C10</th></tr></thead><tbody><tr><th scope="row">F0</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-r"><span class="cm-m ft-m">1</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F1</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c "><span class="cm-m ft-m">4</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F2</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-r"><span class="cm-m ft-m">3</span></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F3</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F4</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-r"><span class="cm-m ft-m">2</span></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F5</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F6</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F7</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F8</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F9</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p"></td><td class="ft-c ft-p">*</td></tr><tr><th scope="row">F10</th><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td><td class="ft-c ft-p">*</td></tr></tbody></table><figcaption>Las cuatro posiciones. La <span class="cm-m cm-ref">4</span> no se pinta.</figcaption></figure>

:::

### El diagrama de flujo {#e17-diagrama}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Los pasos <span class="cm-m cm-ref" aria-hidden="true">1</span><span class="cm-sr">paso 1</span> a <span class="cm-m cm-ref" aria-hidden="true">4</span><span class="cm-sr">paso 4</span> y <span class="cm-m cm-ref" aria-hidden="true">6</span><span class="cm-sr">paso 6</span> a <span class="cm-m cm-ref" aria-hidden="true">8</span><span class="cm-sr">paso 8</span>, los de los bucles, son los del [diagrama de la sección 15](#e15-diagrama): ya están explicados allí. Lo nuevo es el <span class="cm-m cm-ref" aria-hidden="true">5</span><span class="cm-sr">paso 5</span>. Las dos llamadas a [`distancia_al_borde()`](#e17-distancia_al_borde) ocupan el lugar de las de `distancia_al_eje()`.

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_tapa()`](#e17-es_tapa) (¿está en una tapa?) y, si devuelve `False`, a [`es_lateral()`](#e17-es_lateral) (¿está en un lateral?). Con `True` se escribe `* `; si las dos devuelven `False`, dos espacios.
{: .solo-py}

<span class="cm-m" aria-hidden="true">5</span><span class="cm-sr">Paso 5. </span>**Columnas.** Después de calcular las dos distancias, se llama a [`es_tapa()`](#e17-es_tapa) (¿está en una tapa?) y, si devuelve `false`, a [`es_lateral()`](#e17-es_lateral) (¿está en un lateral?). Con `true` se escribe `* `; si las dos devuelven `false`, dos espacios.
{: .solo-cpp}

</div>

|||

<figure class="diagrama fd-centro" data-diagrama>
<svg class="vertical solo-py" viewBox="0 0 660 991.0" role="img" aria-label="Diagrama de flujo de la figura 17: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_borde() y las llamadas a es_tapa(), es_lateral(), cada una en un rombo que pregunta por lo que devuelve; con True se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f17" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f17-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f17-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="220.0" y="416.0" width="220" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="229.0" y1="416.0" x2="229.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="431.0" y1="416.0" x2="431.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_borde()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<g data-nodo="a2">
<rect class="d-caja" x="220.0" y="490.0" width="220" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="229.0" y1="490.0" x2="229.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="431.0" y1="490.0" x2="431.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_borde()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_tapa()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,636.0 L330,660.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-no)"/>
<text x="342" y="653.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,660.0 425.0,696.0 330,732.0 235.0,696.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="701.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,696.0 L618,696.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-si)"/>
<text x="431.0" y="688.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,732.0 L330,744.0 L220,744.0 L220,760.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-no)"/>
<text x="338" y="752.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("* ", end="")</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print("  ", end="")</text>
</g>
<g><circle cx="330" cy="832.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,810.0 L440,832.0 L336,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="pe" data-a="u" d="M220,810.0 L220,832.0 L324,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="u" data-a="cc" d="M330,838.0 L330,852.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="852.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="869.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="874.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="874.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="893.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="562.0" y="322.0" width="90" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="587.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="587.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="603.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="607" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">print()</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="916.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="933.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="938.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="938.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="957.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,879.0 L34,879.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L562,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-no)"/>
<text x="533" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,943.0 L440,943.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="cf" data-a="bf" d="M220,943.0 L10,943.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<svg class="vertical solo-cpp" viewBox="0 0 682 991.0" role="img" aria-label="Diagrama de flujo de la figura 17: los dos bucles anidados y, dentro, las dos llamadas a distancia_al_borde() y las llamadas a es_tapa(), es_lateral(), cada una en un rombo que pregunta por lo que devuelve; con true se escribe un asterisco y un espacio, y si ninguna lo devuelve, dos espacios." style="font-family:var(--fuente-texto);display:block" xml:space="preserve">
<defs><marker id="pt-f17-cpp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--texto-suave)"/></marker><marker id="pt-f17-cpp-si" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-si, #1f812d)"/></marker><marker id="pt-f17-cpp-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0.0 L10,5.0 L0,10.0 z" style="fill:var(--flecha-no, #c62828)"/></marker></defs>
<g data-nodo="inicio">
<rect class="d-caja" x="270.0" y="2.0" width="120" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="330" y="31.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Inicio</text>
</g>
<g data-nodo="af">
<rect class="d-caja" x="220.0" y="64.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="81.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="86.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">1</text>
<text x="326.0" y="86.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="105.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = 0</text>
</g>
<path data-de="inicio" data-a="af" d="M330,50.0 L330,64.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<g data-nodo="bf">
<polygon class="d-caja" points="330,132.0 510.0,173.0 330,214.0 150.0,173.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="163.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="168.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">2</text>
<text x="326.0" y="168.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="187.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila &lt; total_filas</text>
</g>
<path data-de="af" data-a="bf" d="M330,118.0 L330,132.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="bf" data-a="ac" d="M330,214.0 L330,240.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-cpp-si)"/>
<text x="342" y="232.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bf" data-a="ac">VERDADERO</text>
<g data-nodo="ac">
<rect class="d-caja" x="220.0" y="240.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="257.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="262.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">3</text>
<text x="308.0" y="262.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="281.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = 0</text>
</g>
<g data-nodo="bc">
<polygon class="d-caja" points="330,308.0 520.0,349.0 330,390.0 140.0,349.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">4</text>
<text x="308.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna &lt; total_columnas</text>
</g>
<path data-de="ac" data-a="bc" d="M330,294.0 L330,308.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="bc" data-a="a1" d="M330,390.0 L330,416.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-cpp-si)"/>
<text x="342" y="408.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="bc" data-a="a1">VERDADERO</text>
<g data-nodo="a1">
<rect class="d-caja" x="220.0" y="416.0" width="220" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="229.0" y1="416.0" x2="229.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="431.0" y1="416.0" x2="431.0" y2="466.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="446.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_borde()</text>
</g>
<path data-de="a1" data-a="a2" d="M330,466.0 L330,490.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<g data-nodo="a2">
<rect class="d-caja" x="220.0" y="490.0" width="220" height="50" rx="3" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<line x1="229.0" y1="490.0" x2="229.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<line x1="431.0" y1="490.0" x2="431.0" y2="540.0" stroke-width="2" style="stroke:var(--borde-campo, #777)"/>
<text x="330" y="520.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">distancia_al_borde()</text>
</g>
<path data-de="a2" data-a="f1" d="M330,540.0 L330,564.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<g data-nodo="f1">
<polygon class="d-caja" points="330,564.0 425.0,600.0 330,636.0 235.0,600.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="605.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_tapa()?</text>
</g>
<circle cx="135.0" cy="600.0" r="10" style="fill:var(--texto);stroke:none"/>
<text x="135.0" y="605.0" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">5</text>
<text x="151.0" y="605.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<path data-de="f1" data-a="pa" d="M425.0,600.0 L618,600.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-cpp-si)"/>
<text x="431.0" y="592.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f1" data-a="pa">VERDADERO</text>
<path data-de="f1" data-a="f2" d="M330,636.0 L330,660.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-cpp-no)"/>
<text x="342" y="653.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f1" data-a="f2">FALSO</text>
<g data-nodo="f2">
<polygon class="d-caja" points="330,660.0 425.0,696.0 330,732.0 235.0,696.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="330" y="701.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">¿es_lateral()?</text>
</g>
<path data-de="f2" data-a="pa" d="M425.0,696.0 L618,696.0 L618,785.0 L530,785.0" fill="none" stroke-width="2" style="stroke:var(--flecha-si, #1f812d)" marker-end="url(#pt-f17-cpp-si)"/>
<text x="431.0" y="688.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-si, #1f812d);white-space:pre" data-de="f2" data-a="pa">VERDADERO</text>
<path data-de="f2" data-a="pe" d="M330,732.0 L330,744.0 L220,744.0 L220,760.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-cpp-no)"/>
<text x="338" y="752.0" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="f2" data-a="pe">FALSO</text>
<g data-nodo="pa">
<rect class="d-caja" x="350.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="440" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "* ";</text>
</g>
<g data-nodo="pe">
<rect class="d-caja" x="130.0" y="760.0" width="180" height="50" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<text x="220" y="790.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; "  ";</text>
</g>
<g><circle cx="330" cy="832.0" r="6" style="fill:var(--texto-suave);stroke:var(--texto-suave)"/></g>
<path data-de="pa" data-a="u" d="M440,810.0 L440,832.0 L336,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="pe" data-a="u" d="M220,810.0 L220,832.0 L324,832.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="u" data-a="cc" d="M330,838.0 L330,852.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<g data-nodo="cc">
<rect class="d-caja" x="220.0" y="852.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--borde-campo, #777)"/>
<circle cx="292.0" cy="869.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="292.0" y="874.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">6</text>
<text x="308.0" y="874.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">columnas</text>
<text x="330" y="893.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">columna = columna + 1</text>
</g>
<g data-nodo="pn">
<rect class="d-caja" x="554.0" y="322.0" width="126" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="579.0" cy="339.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="579.0" y="344.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">7</text>
<text x="595.0" y="344.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="617" y="363.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">cout &lt;&lt; endl;</text>
</g>
<g data-nodo="cf">
<rect class="d-caja" x="220.0" y="916.0" width="220" height="54" rx="6" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<circle cx="310.0" cy="933.5" r="10" style="fill:var(--texto);stroke:none"/>
<text x="310.0" y="938.5" font-size="15" text-anchor="middle" style="font-family:var(--fuente-texto);fill:var(--fondo);font-weight:700">8</text>
<text x="326.0" y="938.5" font-size="15" text-anchor="start" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto-suave);white-space:pre;font-weight:700">filas</text>
<text x="330" y="957.5" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--texto);white-space:pre">fila = fila + 1</text>
</g>
<g data-nodo="fin">
<rect class="d-caja" x="562.0" y="149.0" width="90" height="48" rx="24.0" stroke-width="2" style="fill:var(--superficie);stroke:var(--primario-linea)"/>
<text x="607" y="178.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:var(--fuente-texto);fill:var(--texto);white-space:pre">Fin</text>
</g>
<path data-de="cc" data-a="bc" d="M220,879.0 L34,879.0 L34,349.0 L140,349.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="bc" data-a="pn" d="M520,349.0 L554,349.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-cpp-no)"/>
<text x="530" y="339.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bc" data-a="pn">FALSO</text>
<path data-de="pn" data-a="cf" d="M636,376.0 L636,943.0 L440,943.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="cf" data-a="bf" d="M220,943.0 L10,943.0 L10,173.0 L150,173.0" fill="none" stroke-width="2" style="stroke:var(--texto-suave)" marker-end="url(#pt-f17-cpp)"/>
<path data-de="bf" data-a="fin" d="M510,173.0 L562,173.0" fill="none" stroke-width="2" style="stroke:var(--flecha-no, #c62828)" marker-end="url(#pt-f17-cpp-no)"/>
<text x="535" y="163.0" font-size="15" text-anchor="middle" xml:space="preserve" style="font-family:ui-monospace,Consolas,'Courier New',monospace;fill:var(--flecha-no, #c62828);white-space:pre" data-de="bf" data-a="fin">FALSO</text>
</svg>
<figcaption>El algoritmo de la figura 17.</figcaption>
<div class="d-fichas" hidden>
<div data-ficha="inicio" data-nombre="Inicio"><p>Empieza el programa, con las medidas ya fijadas: <code>tamano = 11</code>, con 11 filas y 11 columnas.</p></div>
<div data-ficha="af" data-nombre="Paso 1, filas: inicialización"><p>La primera fila que se dibuja es la 0, la de arriba. <code>fila</code> dice en qué fila estamos.</p></div>
<div data-ficha="bf" data-nombre="Paso 2, filas: condición"><p>Pregunta si quedan filas por dibujar. Con 11 filas, es verdadero de la 0 a la 10; cuando <code>fila</code> vale 11, es falso y el programa termina.</p></div>
<div data-ficha="ac" data-nombre="Paso 3, columnas: inicialización"><p>Cada fila vuelve a empezar por la columna 0, la de la izquierda. Por eso este paso está dentro del bucle de las filas.</p></div>
<div data-ficha="bc" data-nombre="Paso 4, columnas: condición"><p>Pregunta si quedan columnas en esta fila. Con 11 columnas, es verdadero de la 0 a la 10; cuando <code>columna</code> vale 11, la fila está completa y se pasa al salto de línea.</p></div>
<div data-ficha="pa" data-nombre="Escribir un asterisco"><p>La posición es de la figura: se escribe un asterisco y un espacio, en la misma línea.</p></div>
<div data-ficha="pe" data-nombre="Escribir dos espacios"><p>La posición no es de la figura: se escriben dos espacios, el mismo ancho que «* ». Así las posiciones siguientes no se corren a la izquierda.</p></div>
<div data-ficha="cc" data-nombre="Paso 6, columnas: incremento"><p>Suma 1 a <code>columna</code> para pasar a la posición de la derecha y vuelve a preguntar si quedan columnas.</p></div>
<div data-ficha="pn" data-nombre="Paso 7, filas: salto de línea"><p>La fila está completa: salta a la línea siguiente para escribir la otra fila debajo. Se ejecuta una vez por fila, fuera del bucle de las columnas.</p></div>
<div data-ficha="cf" data-nombre="Paso 8, filas: incremento"><p>Suma 1 a <code>fila</code> para bajar a la fila siguiente y vuelve a preguntar si quedan filas.</p></div>
<div data-ficha="fin" data-nombre="Fin"><p>Ya no quedan filas: la figura está completa en la consola.</p></div>
<div data-ficha="a1" data-nombre="distancia_al_borde()"><p>Calcula a cuántas filas está la posición del borde más cercano, el de arriba o el de abajo. En el borde, la distancia es 0.</p></div>
<div data-ficha="a2" data-nombre="distancia_al_borde()"><p>Calcula a cuántas columnas está la posición del borde más cercano, el izquierdo o el derecho. Con las dos distancias se tratan igual los cuatro lados de cada cuadrado.</p></div>
<div data-ficha="f1" data-nombre="Paso 5, columnas: ¿es_tapa()?"><p>Llama a <code>es_tapa()</code>, que dice si la posición está en un lado horizontal de alguno de los cuadrados. Sus lados están a distancia par del borde (0, 2 y 4), y la tapa llega hasta las esquinas: la distancia de la fila no pasa de la de la columna. Con VERDADERO, la posición se pinta y no se pregunta nada más. Con FALSO, aún puede estar en un lado vertical.</p></div>
<div data-ficha="f2" data-nombre="¿es_lateral()?"><p>Llama a <code>es_lateral()</code>, que dice si la posición está en un lado vertical: la distancia de la columna es par y no pasa de la de la fila. Con VERDADERO, la posición se pinta. Con FALSO, la posición está entre dos cuadrados, a distancia impar del borde: se escriben dos espacios.</p></div>
</div>
</figure>

:::

### La función `es_tapa()` {#e17-es_tapa}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 0, columna 3), que está a distancias 0 y 3, devuelve `True`: 0 es par, y menor que 3. Con la (fila 1, columna 4), que está a distancias 1 y 4, `False`, porque 1 es impar.
{: .solo-py}

Con la (fila 0, columna 3), que está a distancias 0 y 3, devuelve `true`: 0 es par, y menor que 3. Con la (fila 1, columna 4), que está a distancias 1 y 4, `false`, porque 1 es impar.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe las dos distancias.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿es par la distancia de la fila, y menor o igual que la de la columna?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_tapa(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_tapa</span>(<wbr>distancia_fila, distancia_columna):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Tapa: los lados están a distancia par del borde, y la tapa llega hasta las esquinas (distancias iguales).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila % <span class="sx-n">2</span> == <span class="sx-n">0</span> <span class="sx-k">and</span> distancia_fila &lt;= distancia_columna</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_tapa(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_tapa</span>(<wbr><span class="sx-k">int</span> distancia_fila, <span class="sx-k">int</span> distancia_columna) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Tapa: los lados están a distancia par del borde, y la tapa llega hasta las esquinas (distancias iguales).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_fila % <span class="sx-n">2</span> == <span class="sx-n">0</span> &amp;&amp; distancia_fila &lt;= distancia_columna;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `es_lateral()` {#e17-es_lateral}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Con la (fila 4, columna 2), que está a distancias 4 y 2, devuelve `True`: 2 es par, y menor que 4. Con la (fila 4, columna 1), que está a distancias 4 y 1, `False`, porque 1 es impar.
{: .solo-py}

Con la (fila 4, columna 2), que está a distancias 4 y 2, devuelve `true`: 2 es par, y menor que 4. Con la (fila 4, columna 1), que está a distancias 4 y 1, `false`, porque 1 es impar.
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>La función recibe las mismas dos distancias.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Responde a la pregunta: ¿es par la distancia de la columna, y menor o igual que la de la fila?

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">es_lateral</span>(<wbr>distancia_fila, distancia_columna):</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Lateral: los lados están a distancia par del borde, y el lateral llega hasta las esquinas (distancias iguales).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna % <span class="sx-n">2</span> == <span class="sx-n">0</span> <span class="sx-k">and</span> distancia_columna &lt;= distancia_fila</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función es_lateral(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="2" style="--h:4ch"><span class="sx-k">bool</span> <span class="sx-f">es_lateral</span>(<wbr><span class="sx-k">int</span> distancia_fila, <span class="sx-k">int</span> distancia_columna) {</span></span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Lateral: los lados están a distancia par del borde, y el lateral llega hasta las esquinas (distancias iguales).</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> distancia_columna % <span class="sx-n">2</span> == <span class="sx-n">0</span> &amp;&amp; distancia_columna &lt;= distancia_fila;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### La función `distancia_al_borde()` {#e17-distancia_al_borde}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Hace la cuenta del [razonamiento](#e17-razonamiento): devuelve a cuántas posiciones está una fila, o una columna, del borde más cercano. Recibe la posición y el total de filas, o de columnas, porque la última posición es `total - 1`.

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Si está más cerca del principio, devuelve `posicion`. Con la fila 2 y 11 filas, 2 es menor que 8: devuelve 2.

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Si no, devuelve `total - 1 - posicion`. Con la fila 8 devuelve `10 - 8`, que es 2, lo mismo que la fila 2.

</div>

|||

<div class="cm solo-py" role="group" aria-label="Función distancia_al_borde(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" data-amb="4" style="--h:4ch"><span class="sx-k">def</span> <span class="sx-f">distancia_al_borde</span>(<wbr>posicion, total):</span><span class="cm-l" style="--h:8ch">    <span class="sx-c"># Distancia de una posición al borde más cercano: 0 en el borde, y la misma a los dos lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="3" style="--h:8ch">    <span class="sx-k">if</span> posicion &lt; total - <span class="sx-n">1</span> - posicion:</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">return</span> posicion</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> total - <span class="sx-n">1</span> - posicion</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="Función distancia_al_borde(): dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" data-amb="5" style="--h:4ch"><span class="sx-k">int</span> <span class="sx-f">distancia_al_borde</span>(<wbr><span class="sx-k">int</span> posicion, <span class="sx-k">int</span> total) {</span><span class="cm-l" style="--h:8ch">    <span class="sx-c">// Distancia de una posición al borde más cercano: 0 en el borde, y la misma a los dos lados.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" data-amb="3" style="--h:8ch">    <span class="sx-k">if</span> (<wbr>posicion &lt; total - <span class="sx-n">1</span> - posicion) {</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">return</span> posicion;</span><span class="cm-l cm-en" style="--h:8ch">    }</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" style="--h:8ch">    <span class="sx-k">return</span> total - <span class="sx-n">1</span> - posicion;</span></span><span class="cm-l" style="--h:4ch">}</span></code></pre></div>

:::

### El `if` {#e17-if}

::: columnas figura 40

<div class="exp-centro" markdown="1">

Una posición se pinta si está en una tapa o en un lateral: se unen con [`or`](#e2-razonamiento).
{: .solo-py}

Una posición se pinta si está en una tapa o en un lateral: se unen con [`||`](#e2-razonamiento).
{: .solo-cpp}

<span class="cm-m" aria-hidden="true">1</span><span class="cm-sr">Parte 1. </span>Se calculan las dos distancias al borde, con [`distancia_al_borde()`](#e17-distancia_al_borde).

<span class="cm-m" aria-hidden="true">2</span><span class="cm-sr">Parte 2. </span>Las dos funciones reciben las dos distancias.

</div>

|||

<div class="cm solo-py" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna al borde más cercano.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_borde</span>(<wbr>fila, total_filas)</span><span class="cm-l cm-en" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_borde</span>(<wbr>columna, total_columnas)</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en un lado horizontal o en uno vertical.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> <span class="sx-f">es_tapa</span>(<wbr>distancia_fila, distancia_columna) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>distancia_fila, distancia_columna):</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span></span></code></pre></div>
<div class="cm solo-cpp" role="group" aria-label="El if y las distancias que necesita: dos partes, la 1 y la 2"><pre class="cm-pre"><code><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna al borde más cercano.</span></span><span class="cm-g" role="group" aria-label="Parte 1"><span class="cm-l cm-en" data-n="1" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_borde</span>(<wbr>fila, total_filas);</span><span class="cm-l cm-en" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_borde</span>(<wbr>columna, total_columnas);</span></span><span class="cm-l" style="--h:4ch"><br></span><span class="cm-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en un lado horizontal o en uno vertical.</span></span><span class="cm-g" role="group" aria-label="Parte 2"><span class="cm-l cm-en" data-n="2" data-amb="6" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_tapa</span>(<wbr>distancia_fila, distancia_columna) || <span class="sx-f">es_lateral</span>(<wbr>distancia_fila, distancia_columna)) {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cm-l cm-en" data-amb="8" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cm-l cm-en" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cm-l cm-en" style="--h:12ch">        }</span></span></code></pre></div>

:::

### El depurador {#e17-depurador}

Observa cómo cada posición pasa por las dos funciones. «Ver la simetría» dibuja las dos distancias al borde de la posición actual. Con los tamaños del 6 al 11 cambia el número de cuadrados; con los pares, el del centro es un bloque de 2 × 2.

<div class="cuadricula solo-py" data-figura="anidados" data-modos="hueco" data-tamanos="6,7,8,9,10,11" data-defecto="11" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 527" role="img" aria-label="Cuadrados huecos anidados: cuadrícula de 11 filas y 11 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="72" y="20">0</text>
<text class="cd-s-num" x="115" y="20">1</text>
<text class="cd-s-num" x="158" y="20">2</text>
<text class="cd-s-num" x="201" y="20">3</text>
<text class="cd-s-num" x="244" y="20">4</text>
<text class="cd-s-num" x="287" y="20">5</text>
<text class="cd-s-num" x="330" y="20">6</text>
<text class="cd-s-num" x="373" y="20">7</text>
<text class="cd-s-num" x="416" y="20">8</text>
<text class="cd-s-num" x="459" y="20">9</text>
<text class="cd-s-num" x="502" y="20">10</text>
<text class="cd-s-num" x="37" y="57">0</text>
<text class="cd-s-num" x="37" y="100">1</text>
<text class="cd-s-num" x="37" y="143">2</text>
<text class="cd-s-num" x="37" y="186">3</text>
<text class="cd-s-num" x="37" y="229">4</text>
<text class="cd-s-num" x="37" y="272">5</text>
<text class="cd-s-num" x="37" y="315">6</text>
<text class="cd-s-num" x="37" y="358">7</text>
<text class="cd-s-num" x="37" y="401">8</text>
<text class="cd-s-num" x="37" y="444">9</text>
<text class="cd-s-num" x="37" y="487">10</text>
<rect class="cd-s-celda cd-lleno" x="51" y="36" width="43" height="43" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="94" y="36" width="43" height="43" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="115" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="137" y="36" width="43" height="43" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="36" width="43" height="43" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="36" width="43" height="43" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="36" width="43" height="43" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="36" width="43" height="43" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="36" width="43" height="43" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="36" width="43" height="43" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="438" y="36" width="43" height="43" data-fila="0" data-columna="9" data-partes="*"/>
<text class="cd-s-letra" x="459" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="481" y="36" width="43" height="43" data-fila="0" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="79" width="43" height="43" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="100">*</text>
<rect class="cd-s-celda" x="94" y="79" width="43" height="43" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="100">·</text>
<rect class="cd-s-celda" x="137" y="79" width="43" height="43" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="158" y="100">·</text>
<rect class="cd-s-celda" x="180" y="79" width="43" height="43" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="100">·</text>
<rect class="cd-s-celda" x="223" y="79" width="43" height="43" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="100">·</text>
<rect class="cd-s-celda" x="266" y="79" width="43" height="43" data-fila="1" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="100">·</text>
<rect class="cd-s-celda" x="309" y="79" width="43" height="43" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="100">·</text>
<rect class="cd-s-celda" x="352" y="79" width="43" height="43" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="100">·</text>
<rect class="cd-s-celda" x="395" y="79" width="43" height="43" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="416" y="100">·</text>
<rect class="cd-s-celda" x="438" y="79" width="43" height="43" data-fila="1" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="100">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="79" width="43" height="43" data-fila="1" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="100">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="122" width="43" height="43" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="143">*</text>
<rect class="cd-s-celda" x="94" y="122" width="43" height="43" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="143">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="122" width="43" height="43" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="122" width="43" height="43" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="122" width="43" height="43" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="122" width="43" height="43" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="122" width="43" height="43" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="122" width="43" height="43" data-fila="2" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="122" width="43" height="43" data-fila="2" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="143">*</text>
<rect class="cd-s-celda" x="438" y="122" width="43" height="43" data-fila="2" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="143">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="122" width="43" height="43" data-fila="2" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="165" width="43" height="43" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="186">*</text>
<rect class="cd-s-celda" x="94" y="165" width="43" height="43" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="165" width="43" height="43" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="186">*</text>
<rect class="cd-s-celda" x="180" y="165" width="43" height="43" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="186">·</text>
<rect class="cd-s-celda" x="223" y="165" width="43" height="43" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="186">·</text>
<rect class="cd-s-celda" x="266" y="165" width="43" height="43" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="186">·</text>
<rect class="cd-s-celda" x="309" y="165" width="43" height="43" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="186">·</text>
<rect class="cd-s-celda" x="352" y="165" width="43" height="43" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="165" width="43" height="43" data-fila="3" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="186">*</text>
<rect class="cd-s-celda" x="438" y="165" width="43" height="43" data-fila="3" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="165" width="43" height="43" data-fila="3" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="186">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="208" width="43" height="43" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="229">*</text>
<rect class="cd-s-celda" x="94" y="208" width="43" height="43" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="208" width="43" height="43" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="229">*</text>
<rect class="cd-s-celda" x="180" y="208" width="43" height="43" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="208" width="43" height="43" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="208" width="43" height="43" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="208" width="43" height="43" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="229">*</text>
<rect class="cd-s-celda" x="352" y="208" width="43" height="43" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="208" width="43" height="43" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="229">*</text>
<rect class="cd-s-celda" x="438" y="208" width="43" height="43" data-fila="4" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="208" width="43" height="43" data-fila="4" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="251" width="43" height="43" data-fila="5" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="272">*</text>
<rect class="cd-s-celda" x="94" y="251" width="43" height="43" data-fila="5" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="251" width="43" height="43" data-fila="5" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="272">*</text>
<rect class="cd-s-celda" x="180" y="251" width="43" height="43" data-fila="5" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="251" width="43" height="43" data-fila="5" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="272">*</text>
<rect class="cd-s-celda" x="266" y="251" width="43" height="43" data-fila="5" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="309" y="251" width="43" height="43" data-fila="5" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="272">*</text>
<rect class="cd-s-celda" x="352" y="251" width="43" height="43" data-fila="5" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="251" width="43" height="43" data-fila="5" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="272">*</text>
<rect class="cd-s-celda" x="438" y="251" width="43" height="43" data-fila="5" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="251" width="43" height="43" data-fila="5" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="272">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="294" width="43" height="43" data-fila="6" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="315">*</text>
<rect class="cd-s-celda" x="94" y="294" width="43" height="43" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="294" width="43" height="43" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="315">*</text>
<rect class="cd-s-celda" x="180" y="294" width="43" height="43" data-fila="6" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="294" width="43" height="43" data-fila="6" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="294" width="43" height="43" data-fila="6" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="294" width="43" height="43" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="315">*</text>
<rect class="cd-s-celda" x="352" y="294" width="43" height="43" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="294" width="43" height="43" data-fila="6" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="315">*</text>
<rect class="cd-s-celda" x="438" y="294" width="43" height="43" data-fila="6" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="294" width="43" height="43" data-fila="6" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="337" width="43" height="43" data-fila="7" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="358">*</text>
<rect class="cd-s-celda" x="94" y="337" width="43" height="43" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="337" width="43" height="43" data-fila="7" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="358">*</text>
<rect class="cd-s-celda" x="180" y="337" width="43" height="43" data-fila="7" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="358">·</text>
<rect class="cd-s-celda" x="223" y="337" width="43" height="43" data-fila="7" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="358">·</text>
<rect class="cd-s-celda" x="266" y="337" width="43" height="43" data-fila="7" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="358">·</text>
<rect class="cd-s-celda" x="309" y="337" width="43" height="43" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="358">·</text>
<rect class="cd-s-celda" x="352" y="337" width="43" height="43" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="337" width="43" height="43" data-fila="7" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="358">*</text>
<rect class="cd-s-celda" x="438" y="337" width="43" height="43" data-fila="7" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="337" width="43" height="43" data-fila="7" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="358">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="380" width="43" height="43" data-fila="8" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="401">*</text>
<rect class="cd-s-celda" x="94" y="380" width="43" height="43" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="401">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="380" width="43" height="43" data-fila="8" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="380" width="43" height="43" data-fila="8" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="380" width="43" height="43" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="380" width="43" height="43" data-fila="8" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="380" width="43" height="43" data-fila="8" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="380" width="43" height="43" data-fila="8" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="380" width="43" height="43" data-fila="8" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="401">*</text>
<rect class="cd-s-celda" x="438" y="380" width="43" height="43" data-fila="8" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="401">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="380" width="43" height="43" data-fila="8" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="423" width="43" height="43" data-fila="9" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="444">*</text>
<rect class="cd-s-celda" x="94" y="423" width="43" height="43" data-fila="9" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="444">·</text>
<rect class="cd-s-celda" x="137" y="423" width="43" height="43" data-fila="9" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="158" y="444">·</text>
<rect class="cd-s-celda" x="180" y="423" width="43" height="43" data-fila="9" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="444">·</text>
<rect class="cd-s-celda" x="223" y="423" width="43" height="43" data-fila="9" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="444">·</text>
<rect class="cd-s-celda" x="266" y="423" width="43" height="43" data-fila="9" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="444">·</text>
<rect class="cd-s-celda" x="309" y="423" width="43" height="43" data-fila="9" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="444">·</text>
<rect class="cd-s-celda" x="352" y="423" width="43" height="43" data-fila="9" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="444">·</text>
<rect class="cd-s-celda" x="395" y="423" width="43" height="43" data-fila="9" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="416" y="444">·</text>
<rect class="cd-s-celda" x="438" y="423" width="43" height="43" data-fila="9" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="423" width="43" height="43" data-fila="9" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="444">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="466" width="43" height="43" data-fila="10" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="94" y="466" width="43" height="43" data-fila="10" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="115" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="137" y="466" width="43" height="43" data-fila="10" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="466" width="43" height="43" data-fila="10" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="466" width="43" height="43" data-fila="10" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="466" width="43" height="43" data-fila="10" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="466" width="43" height="43" data-fila="10" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="466" width="43" height="43" data-fila="10" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="466" width="43" height="43" data-fila="10" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="438" y="466" width="43" height="43" data-fila="10" data-columna="9" data-partes="*"/>
<text class="cd-s-letra" x="459" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="481" y="466" width="43" height="43" data-fila="10" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="487">*</text>
</svg>
<figcaption>Cuadrados huecos anidados resuelto con tamano = 11.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch">tamano = <span class="sx-n">11</span></span><span class="cd-s-l" style="--h:4ch">total_filas = tamano</span><span class="cd-s-l" style="--h:4ch">total_columnas = tamano</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># distancia_al_borde(), es_tapa() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c"># Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> fila <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_filas):</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> columna <span class="sx-k">in</span> <span class="sx-f">range</span>(<wbr>total_columnas):</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Distancias de la fila y de la columna al borde más cercano.</span></span><span class="cd-s-l" style="--h:12ch">        distancia_fila = <span class="sx-f">distancia_al_borde</span>(<wbr>fila, total_filas)</span><span class="cd-s-l" style="--h:12ch">        distancia_columna = <span class="sx-f">distancia_al_borde</span>(<wbr>columna, total_columnas)</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c"># Se pinta si la posición está en un lado horizontal o en uno vertical.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> <span class="sx-f">es_tapa</span>(<wbr>distancia_fila, distancia_columna) <span class="sx-k">or</span> <span class="sx-f">es_lateral</span>(<wbr>distancia_fila, distancia_columna):</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"* "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">else</span>:</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">print</span>(<wbr><span class="sx-s">"  "</span>, end=<span class="sx-s">""</span>)</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c"># Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">print</span>(<wbr>)</span></code></pre>
</div>
</div>
<div class="cuadricula solo-cpp" data-lenguaje="cpp" data-figura="anidados" data-modos="hueco" data-tamanos="6,7,8,9,10,11" data-defecto="11" data-colores="si">
<div class="cuadricula-fija">
<figure class="vertical">
<svg viewBox="0 0 560 527" role="img" aria-label="Cuadrados huecos anidados: cuadrícula de 11 filas y 11 columnas, con las posiciones pintadas y la parte de la figura a la que pertenece cada una">
<text class="cd-s-num" x="72" y="20">0</text>
<text class="cd-s-num" x="115" y="20">1</text>
<text class="cd-s-num" x="158" y="20">2</text>
<text class="cd-s-num" x="201" y="20">3</text>
<text class="cd-s-num" x="244" y="20">4</text>
<text class="cd-s-num" x="287" y="20">5</text>
<text class="cd-s-num" x="330" y="20">6</text>
<text class="cd-s-num" x="373" y="20">7</text>
<text class="cd-s-num" x="416" y="20">8</text>
<text class="cd-s-num" x="459" y="20">9</text>
<text class="cd-s-num" x="502" y="20">10</text>
<text class="cd-s-num" x="37" y="57">0</text>
<text class="cd-s-num" x="37" y="100">1</text>
<text class="cd-s-num" x="37" y="143">2</text>
<text class="cd-s-num" x="37" y="186">3</text>
<text class="cd-s-num" x="37" y="229">4</text>
<text class="cd-s-num" x="37" y="272">5</text>
<text class="cd-s-num" x="37" y="315">6</text>
<text class="cd-s-num" x="37" y="358">7</text>
<text class="cd-s-num" x="37" y="401">8</text>
<text class="cd-s-num" x="37" y="444">9</text>
<text class="cd-s-num" x="37" y="487">10</text>
<rect class="cd-s-celda cd-lleno" x="51" y="36" width="43" height="43" data-fila="0" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="94" y="36" width="43" height="43" data-fila="0" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="115" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="137" y="36" width="43" height="43" data-fila="0" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="36" width="43" height="43" data-fila="0" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="36" width="43" height="43" data-fila="0" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="36" width="43" height="43" data-fila="0" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="36" width="43" height="43" data-fila="0" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="36" width="43" height="43" data-fila="0" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="36" width="43" height="43" data-fila="0" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="438" y="36" width="43" height="43" data-fila="0" data-columna="9" data-partes="*"/>
<text class="cd-s-letra" x="459" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="481" y="36" width="43" height="43" data-fila="0" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="57">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="79" width="43" height="43" data-fila="1" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="100">*</text>
<rect class="cd-s-celda" x="94" y="79" width="43" height="43" data-fila="1" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="100">·</text>
<rect class="cd-s-celda" x="137" y="79" width="43" height="43" data-fila="1" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="158" y="100">·</text>
<rect class="cd-s-celda" x="180" y="79" width="43" height="43" data-fila="1" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="100">·</text>
<rect class="cd-s-celda" x="223" y="79" width="43" height="43" data-fila="1" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="100">·</text>
<rect class="cd-s-celda" x="266" y="79" width="43" height="43" data-fila="1" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="100">·</text>
<rect class="cd-s-celda" x="309" y="79" width="43" height="43" data-fila="1" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="100">·</text>
<rect class="cd-s-celda" x="352" y="79" width="43" height="43" data-fila="1" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="100">·</text>
<rect class="cd-s-celda" x="395" y="79" width="43" height="43" data-fila="1" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="416" y="100">·</text>
<rect class="cd-s-celda" x="438" y="79" width="43" height="43" data-fila="1" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="100">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="79" width="43" height="43" data-fila="1" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="100">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="122" width="43" height="43" data-fila="2" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="143">*</text>
<rect class="cd-s-celda" x="94" y="122" width="43" height="43" data-fila="2" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="143">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="122" width="43" height="43" data-fila="2" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="122" width="43" height="43" data-fila="2" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="122" width="43" height="43" data-fila="2" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="122" width="43" height="43" data-fila="2" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="122" width="43" height="43" data-fila="2" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="122" width="43" height="43" data-fila="2" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="122" width="43" height="43" data-fila="2" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="143">*</text>
<rect class="cd-s-celda" x="438" y="122" width="43" height="43" data-fila="2" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="143">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="122" width="43" height="43" data-fila="2" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="143">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="165" width="43" height="43" data-fila="3" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="186">*</text>
<rect class="cd-s-celda" x="94" y="165" width="43" height="43" data-fila="3" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="165" width="43" height="43" data-fila="3" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="186">*</text>
<rect class="cd-s-celda" x="180" y="165" width="43" height="43" data-fila="3" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="186">·</text>
<rect class="cd-s-celda" x="223" y="165" width="43" height="43" data-fila="3" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="186">·</text>
<rect class="cd-s-celda" x="266" y="165" width="43" height="43" data-fila="3" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="186">·</text>
<rect class="cd-s-celda" x="309" y="165" width="43" height="43" data-fila="3" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="186">·</text>
<rect class="cd-s-celda" x="352" y="165" width="43" height="43" data-fila="3" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="165" width="43" height="43" data-fila="3" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="186">*</text>
<rect class="cd-s-celda" x="438" y="165" width="43" height="43" data-fila="3" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="186">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="165" width="43" height="43" data-fila="3" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="186">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="208" width="43" height="43" data-fila="4" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="229">*</text>
<rect class="cd-s-celda" x="94" y="208" width="43" height="43" data-fila="4" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="208" width="43" height="43" data-fila="4" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="229">*</text>
<rect class="cd-s-celda" x="180" y="208" width="43" height="43" data-fila="4" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="208" width="43" height="43" data-fila="4" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="208" width="43" height="43" data-fila="4" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="208" width="43" height="43" data-fila="4" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="229">*</text>
<rect class="cd-s-celda" x="352" y="208" width="43" height="43" data-fila="4" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="208" width="43" height="43" data-fila="4" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="229">*</text>
<rect class="cd-s-celda" x="438" y="208" width="43" height="43" data-fila="4" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="229">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="208" width="43" height="43" data-fila="4" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="229">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="251" width="43" height="43" data-fila="5" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="272">*</text>
<rect class="cd-s-celda" x="94" y="251" width="43" height="43" data-fila="5" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="251" width="43" height="43" data-fila="5" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="272">*</text>
<rect class="cd-s-celda" x="180" y="251" width="43" height="43" data-fila="5" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="251" width="43" height="43" data-fila="5" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="272">*</text>
<rect class="cd-s-celda" x="266" y="251" width="43" height="43" data-fila="5" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="309" y="251" width="43" height="43" data-fila="5" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="272">*</text>
<rect class="cd-s-celda" x="352" y="251" width="43" height="43" data-fila="5" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="251" width="43" height="43" data-fila="5" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="272">*</text>
<rect class="cd-s-celda" x="438" y="251" width="43" height="43" data-fila="5" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="272">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="251" width="43" height="43" data-fila="5" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="272">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="294" width="43" height="43" data-fila="6" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="315">*</text>
<rect class="cd-s-celda" x="94" y="294" width="43" height="43" data-fila="6" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="294" width="43" height="43" data-fila="6" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="315">*</text>
<rect class="cd-s-celda" x="180" y="294" width="43" height="43" data-fila="6" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="223" y="294" width="43" height="43" data-fila="6" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="294" width="43" height="43" data-fila="6" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="294" width="43" height="43" data-fila="6" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="315">*</text>
<rect class="cd-s-celda" x="352" y="294" width="43" height="43" data-fila="6" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="294" width="43" height="43" data-fila="6" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="315">*</text>
<rect class="cd-s-celda" x="438" y="294" width="43" height="43" data-fila="6" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="315">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="294" width="43" height="43" data-fila="6" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="315">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="337" width="43" height="43" data-fila="7" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="358">*</text>
<rect class="cd-s-celda" x="94" y="337" width="43" height="43" data-fila="7" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="337" width="43" height="43" data-fila="7" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="358">*</text>
<rect class="cd-s-celda" x="180" y="337" width="43" height="43" data-fila="7" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="358">·</text>
<rect class="cd-s-celda" x="223" y="337" width="43" height="43" data-fila="7" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="358">·</text>
<rect class="cd-s-celda" x="266" y="337" width="43" height="43" data-fila="7" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="358">·</text>
<rect class="cd-s-celda" x="309" y="337" width="43" height="43" data-fila="7" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="358">·</text>
<rect class="cd-s-celda" x="352" y="337" width="43" height="43" data-fila="7" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="395" y="337" width="43" height="43" data-fila="7" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="358">*</text>
<rect class="cd-s-celda" x="438" y="337" width="43" height="43" data-fila="7" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="358">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="337" width="43" height="43" data-fila="7" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="358">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="380" width="43" height="43" data-fila="8" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="401">*</text>
<rect class="cd-s-celda" x="94" y="380" width="43" height="43" data-fila="8" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="401">·</text>
<rect class="cd-s-celda cd-lleno" x="137" y="380" width="43" height="43" data-fila="8" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="380" width="43" height="43" data-fila="8" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="380" width="43" height="43" data-fila="8" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="380" width="43" height="43" data-fila="8" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="380" width="43" height="43" data-fila="8" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="380" width="43" height="43" data-fila="8" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="380" width="43" height="43" data-fila="8" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="401">*</text>
<rect class="cd-s-celda" x="438" y="380" width="43" height="43" data-fila="8" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="401">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="380" width="43" height="43" data-fila="8" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="401">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="423" width="43" height="43" data-fila="9" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="444">*</text>
<rect class="cd-s-celda" x="94" y="423" width="43" height="43" data-fila="9" data-columna="1" data-partes="·"/>
<text class="cd-s-letra" x="115" y="444">·</text>
<rect class="cd-s-celda" x="137" y="423" width="43" height="43" data-fila="9" data-columna="2" data-partes="·"/>
<text class="cd-s-letra" x="158" y="444">·</text>
<rect class="cd-s-celda" x="180" y="423" width="43" height="43" data-fila="9" data-columna="3" data-partes="·"/>
<text class="cd-s-letra" x="201" y="444">·</text>
<rect class="cd-s-celda" x="223" y="423" width="43" height="43" data-fila="9" data-columna="4" data-partes="·"/>
<text class="cd-s-letra" x="244" y="444">·</text>
<rect class="cd-s-celda" x="266" y="423" width="43" height="43" data-fila="9" data-columna="5" data-partes="·"/>
<text class="cd-s-letra" x="287" y="444">·</text>
<rect class="cd-s-celda" x="309" y="423" width="43" height="43" data-fila="9" data-columna="6" data-partes="·"/>
<text class="cd-s-letra" x="330" y="444">·</text>
<rect class="cd-s-celda" x="352" y="423" width="43" height="43" data-fila="9" data-columna="7" data-partes="·"/>
<text class="cd-s-letra" x="373" y="444">·</text>
<rect class="cd-s-celda" x="395" y="423" width="43" height="43" data-fila="9" data-columna="8" data-partes="·"/>
<text class="cd-s-letra" x="416" y="444">·</text>
<rect class="cd-s-celda" x="438" y="423" width="43" height="43" data-fila="9" data-columna="9" data-partes="·"/>
<text class="cd-s-letra" x="459" y="444">·</text>
<rect class="cd-s-celda cd-lleno" x="481" y="423" width="43" height="43" data-fila="9" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="444">*</text>
<rect class="cd-s-celda cd-lleno" x="51" y="466" width="43" height="43" data-fila="10" data-columna="0" data-partes="*"/>
<text class="cd-s-letra" x="72" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="94" y="466" width="43" height="43" data-fila="10" data-columna="1" data-partes="*"/>
<text class="cd-s-letra" x="115" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="137" y="466" width="43" height="43" data-fila="10" data-columna="2" data-partes="*"/>
<text class="cd-s-letra" x="158" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="180" y="466" width="43" height="43" data-fila="10" data-columna="3" data-partes="*"/>
<text class="cd-s-letra" x="201" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="223" y="466" width="43" height="43" data-fila="10" data-columna="4" data-partes="*"/>
<text class="cd-s-letra" x="244" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="266" y="466" width="43" height="43" data-fila="10" data-columna="5" data-partes="*"/>
<text class="cd-s-letra" x="287" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="309" y="466" width="43" height="43" data-fila="10" data-columna="6" data-partes="*"/>
<text class="cd-s-letra" x="330" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="352" y="466" width="43" height="43" data-fila="10" data-columna="7" data-partes="*"/>
<text class="cd-s-letra" x="373" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="395" y="466" width="43" height="43" data-fila="10" data-columna="8" data-partes="*"/>
<text class="cd-s-letra" x="416" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="438" y="466" width="43" height="43" data-fila="10" data-columna="9" data-partes="*"/>
<text class="cd-s-letra" x="459" y="487">*</text>
<rect class="cd-s-celda cd-lleno" x="481" y="466" width="43" height="43" data-fila="10" data-columna="10" data-partes="*"/>
<text class="cd-s-letra" x="502" y="487">*</text>
</svg>
<figcaption>Cuadrados huecos anidados resuelto con tamano = 11.</figcaption>
</figure>
<pre class="cd-s-codigo"><code><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Medidas de la figura.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> tamano = <span class="sx-n">11</span>;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_filas = tamano;</span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">int</span> total_columnas = tamano;</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// distancia_al_borde(), es_tapa() y es_lateral(): están en el programa completo</span></span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:4ch"><span class="sx-c">// Recorre las filas de arriba abajo.</span></span><span class="cd-s-l" style="--h:4ch"><span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> fila = <span class="sx-n">0</span>; fila &lt; total_filas; fila++) {</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// En cada fila, recorre las columnas de izquierda a derecha.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-k">for</span> (<wbr><span class="sx-k">int</span> columna = <span class="sx-n">0</span>; columna &lt; total_columnas; columna++) {</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Distancias de la fila y de la columna al borde más cercano.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_fila = <span class="sx-f">distancia_al_borde</span>(<wbr>fila, total_filas);</span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">int</span> distancia_columna = <span class="sx-f">distancia_al_borde</span>(<wbr>columna, total_columnas);</span><span class="cd-s-l" style="--h:4ch"><br></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-c">// Se pinta si la posición está en un lado horizontal o en uno vertical.</span></span><span class="cd-s-l" style="--h:12ch">        <span class="sx-k">if</span> (<wbr><span class="sx-f">es_tapa</span>(<wbr>distancia_fila, distancia_columna) || <span class="sx-f">es_lateral</span>(<wbr>distancia_fila, distancia_columna)) {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"* "</span>;</span><span class="cd-s-l" style="--h:12ch">        } <span class="sx-k">else</span> {</span><span class="cd-s-l" style="--h:16ch">            <span class="sx-f">cout</span> &lt;&lt; <span class="sx-s">"  "</span>;</span><span class="cd-s-l" style="--h:12ch">        }</span><span class="cd-s-l" style="--h:8ch">    }</span><span class="cd-s-l" style="--h:8ch">    <span class="sx-c">// Al acabar la fila, salta a la línea siguiente.</span></span><span class="cd-s-l" style="--h:8ch">    <span class="sx-f">cout</span> &lt;&lt; <span class="sx-f">endl</span>;</span><span class="cd-s-l" style="--h:4ch">}</span></code></pre>
</div>
</div>

Para el código completo, ejecutable directamente: [`17_cuadrados_huecos_anidados.py`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/python/17_cuadrados_huecos_anidados.py), en el repositorio. Descárgalo, ejecútalo con `python 17_cuadrados_huecos_anidados.py` y cambia `tamano`.
{: .solo-py}

Para el código completo: [`17_cuadrados_huecos_anidados.cpp`](https://github.com/jumibot/tutoriales_programacion/blob/main/tutoriales/01-bucles-anidados/cpp/17_cuadrados_huecos_anidados.cpp), en el repositorio. Descárgalo y cambia `tamano`.
{: .solo-cpp}
