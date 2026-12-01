# Figura 8: triángulo rectángulo con el ángulo recto abajo a la derecha, hueco, de lado 5.
# Dibuja solo el contorno de un triángulo: las posiciones de sus tres lados escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def es_diagonal(fila, columna, tamano):
    # Diagonal: al bajar una fila, la columna disminuye 1: la suma no cambia.
    return fila + columna == tamano - 1


def es_base(fila, columna, tamano):
    # Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).
    return fila == tamano - 1


def es_lateral(fila, columna, tamano):
    # Lateral: la columna de la derecha, la última (se cuenta desde 0: tamano - 1).
    return columna == tamano - 1


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    tamano = 5
    total_filas = tamano
    total_columnas = tamano

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Se pinta si la posición está en alguno de los tres lados.
            if es_diagonal(fila, columna, tamano) or es_base(fila, columna, tamano) or es_lateral(fila, columna, tamano):
                # Posición pintada: un asterisco y un espacio.
                print("* ", end="")
            else:
                print("  ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
