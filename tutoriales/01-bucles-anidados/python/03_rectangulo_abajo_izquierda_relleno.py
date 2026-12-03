# Figura 3: triángulo rectángulo con el ángulo recto abajo a la izquierda, relleno, de lado 5.
# Dibuja un triángulo de asteriscos: las posiciones de la diagonal y del relleno escriben "* " y las demás, dos espacios.
# Se ejecuta con: python <este archivo>


def es_diagonal(fila, columna, tamano):
    # Diagonal: empieza en la fila 0, columna 0 y, al bajar una fila, la columna aumenta 1.
    return columna == fila


def es_relleno(fila, columna, tamano):
    # Relleno: está a la izquierda de la diagonal, y hacia la izquierda la columna disminuye.
    return columna < fila


def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    tamano = 5
    total_filas = tamano
    total_columnas = tamano

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # Se pinta si la posición está en la diagonal o en el relleno.
            if es_diagonal(fila, columna, tamano) or es_relleno(fila, columna, tamano):
                # Posición pintada: un asterisco y un espacio.
                print("* ", end="")
            else:
                print("  ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
