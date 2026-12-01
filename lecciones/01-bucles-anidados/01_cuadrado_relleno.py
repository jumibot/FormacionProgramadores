# Figura 1: cuadrado relleno de lado 5.
# Dibuja un cuadrado de asteriscos: cada posición escribe "* " (un asterisco y un espacio).
# Se ejecuta con: python <este archivo>



def main():
    # Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    tamano = 5
    total_filas = tamano
    total_columnas = tamano

    # Recorre las filas de arriba abajo.
    for fila in range(total_filas):
        # En cada fila, recorre las columnas de izquierda a derecha.
        for columna in range(total_columnas):
            # end="" evita el salto de línea: toda la fila va en la misma línea.
            print("* ", end="")
        # Al acabar la fila, salta a la línea siguiente.
        print()


if __name__ == "__main__":
    main()
