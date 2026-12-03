# Figura 17: tres cuadrados huecos anidados de lado 11, 7 y 3.
# Dibuja tres cuadrados huecos anidados: las posiciones de sus lados escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def distancia_al_borde(posicion, total):
    # Distancia de una posición al borde más cercano: 0 en el borde, y la misma a los dos lados.
    if posicion < total - 1 - posicion:
        return posicion
    return total - 1 - posicion


def es_tapa(distancia_fila, distancia_columna):
    # Tapa: los lados están a distancia par del borde, y la tapa llega hasta las esquinas (distancias iguales).
    return distancia_fila % 2 == 0 and distancia_fila <= distancia_columna


def es_lateral(distancia_fila, distancia_columna):
    # Lateral: los lados están a distancia par del borde, y el lateral llega hasta las esquinas (distancias iguales).
    return distancia_columna % 2 == 0 and distancia_columna <= distancia_fila


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña. Vale cualquier tamaño, par o impar.
    tamano = 11
    total_filas = tamano
    total_columnas = tamano

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Distancias de la fila y de la columna al borde más cercano.
            distancia_fila = distancia_al_borde(fila, total_filas)
            distancia_columna = distancia_al_borde(columna, total_columnas)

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
