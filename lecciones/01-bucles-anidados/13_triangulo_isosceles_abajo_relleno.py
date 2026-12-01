# Figura 13: un triángulo isósceles con la punta hacia abajo, relleno, de lado 5.
# Dibuja un triángulo isósceles con la punta hacia abajo: las posiciones del perfil y del relleno escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def distancia_al_eje(posicion, eje):
    # Distancia de una posición al eje: es la misma a los dos lados.
    if posicion < eje:
        return eje - posicion
    return posicion - eje


def es_perfil(fila, distancia_columna, tamano):
    # Perfil: al bajar una fila, se acerca 1 al eje: la suma no cambia.
    return fila + distancia_columna == tamano - 1


def es_relleno(fila, distancia_columna, tamano):
    # Relleno: está dentro del perfil, más cerca del eje: la suma es menor.
    return fila + distancia_columna < tamano - 1


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    tamano = 5
    total_filas = tamano
    total_columnas = 2 * tamano - 1

    # Eje de simetría: la columna central.
    eje_columna = (total_columnas - 1) // 2

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Distancia de la columna al eje.
            distancia_columna = distancia_al_eje(columna, eje_columna)

            # Se pinta si la posición está en el perfil o en el relleno.
            if es_perfil(fila, distancia_columna, tamano) or es_relleno(fila, distancia_columna, tamano):
                # Posición pintada: un asterisco y un espacio.
                print("* ", end="")
            else:
                print("  ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
