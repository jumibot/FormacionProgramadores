# 01 · Bucles anidados en Python

Vas a dibujar figuras geométricas con asteriscos en la consola, primero rellenas y después huecas; hueca es solo el contorno. Hay un programa por figura. Estas son dos de ellas:

**Triángulo isósceles con la punta hacia arriba, relleno (11)**

```text
        *         
      * * *       
    * * * * *     
  * * * * * * *   
* * * * * * * * * 
```

**Rombo hueco (16)**

```text
        *         
      *   *       
    *       *     
  *           *   
*               * 
  *           *   
    *       *     
      *   *       
        *         
```

## Objetivos

- Usar bucles anidados.
- Introducirte en los algoritmos.

## Dificultad

Todas las figuras usan la misma estructura general del algoritmo, que se irá ampliando poco a poco:

1. **Cuadrado relleno (1).** La estructura de doble bucle, uno para las filas y otro para las columnas.
2. **Cuadrado hueco (2).** Un `if` decide si se escribe un asterisco o un blanco. Sus condiciones van en funciones que devuelven `True` o `False` y se unen con `or`; cada una mira solo la fila o solo la columna.
3. **Primer triángulo rectángulo, relleno (3).** Las condiciones comparan la fila con la columna.
4. **Primer triángulo rectángulo, hueco (4).** Se unen tres condiciones, una por cada lado, en lugar de dos.
5. **Los demás triángulos rectángulos (5 a 10).** Aparece la otra diagonal, en la que se suman la fila y la columna (5 a 8). El 9 y el 10 no añaden nada nuevo.
6. **Triángulos isósceles (11 a 14).** Aparece la simetría vertical, con una función que devuelve una distancia en lugar de `True` o `False`.
7. **Rombos (15 y 16).** Se usan dos simetrías a la vez, la vertical y la horizontal.
8. **Cuadrados anidados (17).** Las condiciones combinan `and` y el resto de una división (`%`).

## Figuras

| N.º | Figura y programa |
| :-: | --- |
| 1 | [Cuadrado relleno](01_cuadrado_relleno.py) |
| 2 | [Cuadrado hueco](02_cuadrado_hueco.py) |
| 3 | [Triángulo rectángulo, ángulo recto abajo a la izquierda, relleno](03_rectangulo_abajo_izquierda_relleno.py) |
| 4 | [Triángulo rectángulo, ángulo recto abajo a la izquierda, hueco](04_rectangulo_abajo_izquierda_hueco.py) |
| 5 | [Triángulo rectángulo, ángulo recto arriba a la izquierda, relleno](05_rectangulo_arriba_izquierda_relleno.py) |
| 6 | [Triángulo rectángulo, ángulo recto arriba a la izquierda, hueco](06_rectangulo_arriba_izquierda_hueco.py) |
| 7 | [Triángulo rectángulo, ángulo recto abajo a la derecha, relleno](07_rectangulo_abajo_derecha_relleno.py) |
| 8 | [Triángulo rectángulo, ángulo recto abajo a la derecha, hueco](08_rectangulo_abajo_derecha_hueco.py) |
| 9 | [Triángulo rectángulo, ángulo recto arriba a la derecha, relleno](09_rectangulo_arriba_derecha_relleno.py) |
| 10 | [Triángulo rectángulo, ángulo recto arriba a la derecha, hueco](10_rectangulo_arriba_derecha_hueco.py) |
| 11 | [Triángulo isósceles con la punta hacia arriba, relleno](11_triangulo_isosceles_arriba_relleno.py) |
| 12 | [Triángulo isósceles con la punta hacia arriba, hueco](12_triangulo_isosceles_arriba_hueco.py) |
| 13 | [Triángulo isósceles con la punta hacia abajo, relleno](13_triangulo_isosceles_abajo_relleno.py) |
| 14 | [Triángulo isósceles con la punta hacia abajo, hueco](14_triangulo_isosceles_abajo_hueco.py) |
| 15 | [Rombo relleno](15_rombo_relleno.py) |
| 16 | [Rombo hueco](16_rombo_hueco.py) |
| 17 | [Tres cuadrados huecos anidados](17_cuadrados_huecos_anidados.py) |

## Cómo ejecutarlos

Necesitas Python 3. En la [portada](../../README.md#cómo-usar-los-programas) se explica cómo descargar los programas. Si has descargado todo el repositorio, abre una terminal en su carpeta y entra en la de la lección:

```
cd lecciones/01-bucles-anidados
```

Después, ejecuta el programa que quieras; por ejemplo:

```
python 16_rombo_hueco.py
```

## Cambia el tamaño

Cada programa guarda la medida de su figura en la variable `tamano`, al principio de `main()`. Abre el archivo con un editor, cambia el número, guarda el archivo y vuelve a ejecutarlo.

En la figura 17, `tamano` vale 7, 11, 15 y así, de 4 en 4.

---

[Volver a la portada](../../README.md) · by **Jumi**
