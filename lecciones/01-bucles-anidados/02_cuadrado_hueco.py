# Figura 2: cuadrado hueco de lado 5.
# Dibuja solo el contorno de un cuadrado: las posiciones de los lados escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def es_tapa(fila, columna, tamano):
    # Tapa: la primera fila o la última (se cuenta desde 0: tamano - 1).
    return fila == 0 or fila == tamano - 1


def es_lateral(fila, columna, tamano):
    # Lateral: la primera columna o la última (se cuenta desde 0: tamano - 1).
    return columna == 0 or columna == tamano - 1


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    tamano = 5
    total_filas = tamano
    total_columnas = tamano

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Se pinta si la posición está en una tapa o en un lateral.
            if es_tapa(fila, columna, tamano) or es_lateral(fila, columna, tamano):
                # Posición pintada: un asterisco y un espacio.
                print("* ", end="")
            else:
                print("  ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
