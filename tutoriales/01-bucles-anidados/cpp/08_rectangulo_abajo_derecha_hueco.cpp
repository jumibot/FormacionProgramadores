// Figura 8: triángulo rectángulo con el ángulo recto abajo a la derecha, hueco, de lado 5.
// Dibuja solo el contorno de un triángulo: las posiciones de sus tres lados escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


bool es_diagonal(int fila, int columna, int tamano) {
    // Diagonal: al bajar una fila, la columna disminuye 1: la suma no cambia.
    return fila + columna == tamano - 1;
}


bool es_base(int fila, int columna, int tamano) {
    // Base: la fila de abajo, la última (se cuenta desde 0: tamano - 1).
    return fila == tamano - 1;
}


bool es_lateral(int fila, int columna, int tamano) {
    // Lateral: la columna de la derecha, la última (se cuenta desde 0: tamano - 1).
    return columna == tamano - 1;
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
            // Se pinta si la posición está en alguno de los tres lados.
            if (es_diagonal(fila, columna, tamano) || es_base(fila, columna, tamano) || es_lateral(fila, columna, tamano)) {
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
