// Figura 5: triángulo rectángulo con el ángulo recto arriba a la izquierda, relleno, de lado 5.
// Dibuja un triángulo de asteriscos: las posiciones de la diagonal y del relleno escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


bool es_diagonal(int fila, int columna, int tamano) {
    // Diagonal: al bajar una fila, la columna disminuye 1: la suma no cambia.
    return fila + columna == tamano - 1;
}


bool es_relleno(int fila, int columna, int tamano) {
    // Relleno: está a la izquierda de la diagonal, y hacia la izquierda la suma disminuye.
    return fila + columna < tamano - 1;
}


int main() {
    // Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    int tamano = 5;
    int total_filas = tamano;
    int total_columnas = tamano;

    // Recorre las filas de arriba abajo.
    for (int fila = 0; fila < total_filas; fila++) {
        // En cada fila, recorre las columnas de izquierda a derecha.
        for (int columna = 0; columna < total_columnas; columna++) {
            // Se pinta si la posición está en la diagonal o en el relleno.
            if (es_diagonal(fila, columna, tamano) || es_relleno(fila, columna, tamano)) {
                // Posición pintada: un asterisco y un espacio.
                cout << "* ";
            } else {
                cout << "  ";
            }
        }
        // Al acabar la fila, salta a la línea siguiente.
        cout << endl;
    }

    return 0;
}
