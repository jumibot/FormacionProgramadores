// Figura 2: cuadrado hueco de lado 5.
// Dibuja solo el contorno de un cuadrado: las posiciones de los lados escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


bool es_tapa(int fila, int columna, int tamano) {
    // Tapa: la primera fila o la última (se cuenta desde 0: tamano - 1).
    return fila == 0 || fila == tamano - 1;
}


bool es_lateral(int fila, int columna, int tamano) {
    // Lateral: la primera columna o la última (se cuenta desde 0: tamano - 1).
    return columna == 0 || columna == tamano - 1;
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
            // Se pinta si la posición está en una tapa o en un lateral.
            if (es_tapa(fila, columna, tamano) || es_lateral(fila, columna, tamano)) {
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
