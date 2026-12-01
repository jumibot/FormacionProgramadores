# Figura 17: tres cuadrados huecos anidados de lado 11, 7 y 3.
# Dibuja tres cuadrados huecos anidados: las posiciones de sus lados escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def distancia_al_eje(posicion, eje):
    # Distancia de una posición al eje: es la misma a los dos lados.
    if posicion < eje:
        return eje - posicion
    return posicion - eje


def es_tapa(distancia_fila, distancia_columna):
    # Tapa: los lados están a distancia impar, y la tapa llega hasta las esquinas (distancias iguales).
    return distancia_fila % 2 == 1 and distancia_columna <= distancia_fila


def es_lateral(distancia_fila, distancia_columna):
    # Lateral: los lados están a distancia impar, y el lateral llega hasta las esquinas (distancias iguales).
    return distancia_columna % 2 == 1 and distancia_fila <= distancia_columna


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña. Vale 7, 11, 15 y así, de 4 en 4.
    tamano = 11
    total_filas = tamano
    total_columnas = tamano

    # Ejes de simetría: la fila y la columna centrales.
    eje_fila = (total_filas - 1) // 2
    eje_columna = (total_columnas - 1) // 2

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Distancias de la fila y de la columna a sus ejes.
            distancia_fila = distancia_al_eje(fila, eje_fila)
            distancia_columna = distancia_al_eje(columna, eje_columna)

            # Se pinta si la posición está en un lado horizontal o en uno vertical.
            if es_tapa(distancia_fila, distancia_columna) or es_lateral(distancia_fila, distancia_columna):
                # Posición pintada: un asterisco y un espacio.
                print("* ", end="")
            else:
                print("  ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
